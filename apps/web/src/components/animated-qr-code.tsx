import { useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { encode } from "uqr";

// Spec requires a 4-module quiet zone around the symbol.
const QUIET_ZONE = 2;
// Seconds of stagger per module of distance from the centre.
const RIPPLE_STEP = 0.018;
// Each module overlaps its neighbours slightly so no seams show between them.
const MODULE_SIZE = 1.02;
// Both stops are the accent pulled dark (OKLCH lightness <= 0.38, about 8:1
// against white) so the gradient never costs a scanner its contrast. The
// plain hex is the fallback for browsers without relative colour syntax.
const INK_START = "oklch(from var(--primary) 0.38 c h)";
const INK_END = "oklch(from var(--primary) 0.3 c calc(h + 50))";
const INK_START_FALLBACK = "#1f1f1f";
const INK_END_FALLBACK = "#111111";

// The pop each module makes: a spring from 0 to 1 (stiffness 420, damping 18,
// mass 1), the same one motion ran per module before this was a canvas.
const SPRING_STIFFNESS = 420;
const SPRING_DAMPING = 18;
const SPRING_W0 = Math.sqrt(SPRING_STIFFNESS);
const SPRING_ZETA = SPRING_DAMPING / (2 * SPRING_W0);
const SPRING_WD = SPRING_W0 * Math.sqrt(1 - SPRING_ZETA ** 2);
// By then the spring is within 0.1% of rest.
const SPRING_SETTLE = 0.8;

interface AnimatedQRCodeProps {
  value: string;
  size: number;
  bgColor?: string;
  /** Pop the modules in on mount; off renders the finished code at once. */
  animated?: boolean;
  /** Delay before the ripple starts, in seconds, counted from when `play` turns on. */
  delay?: number;
  /** Holds the modules hidden until true, so the ripple can wait for its container to show. */
  play?: boolean;
  /**
   * A wave already moving across the screen (viewport px) that the ripple should
   * continue: it starts at the code's point nearest the wave's centre, at the
   * moment `arrival(distance)` (seconds after `play`) says the wave gets there.
   * Without it the ripple starts from the centre after `delay`.
   */
  wave?: { x: number; y: number; arrival: (distance: number) => number };
}

/** Where the ripple starts, in module coordinates, and when, in seconds. */
interface RippleStart {
  x: number;
  y: number;
  at: number;
}

interface Cell {
  x: number;
  y: number;
  /** Seconds after the ripple's clock starts that this module begins to pop. */
  delay: number;
}

/**
 * A QR code whose modules pop in as a ripple. Drawn on a canvas: the code has
 * several hundred modules, and animating each as its own element cost phones
 * most of every frame in style recalculation, while the ripple usually plays
 * during the upload reveal.
 */
export function AnimatedQRCode({
  value,
  size,
  bgColor = "#ffffff",
  animated = true,
  delay = 0,
  play = true,
  wave,
}: AnimatedQRCodeProps) {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Resolves the ink colours: canvas cannot read var() or relative colours.
  const inkRef = useRef<HTMLSpanElement>(null);

  const { dark, count } = useMemo(() => {
    const { data, size: modules } = encode(value, { ecc: "M", border: 0 });
    const cells = data.flatMap((row, y) =>
      row.flatMap((on, x) => (on ? [{ x, y }] : []))
    );
    return { count: modules, dark: cells };
  }, [value]);

  const total = count + QUIET_ZONE * 2;
  const centre = (count - 1) / 2;
  const still = Boolean(reduced) || !animated;
  // With a wave, unknown until measured; the modules hold still until then
  const [start, setStart] = useState<RippleStart | null>(
    wave ? null : { at: delay, x: centre, y: centre }
  );

  // Measured as play turns on, before paint, so the modules never animate from
  // a stale start
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!(play && wave && canvas)) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const nearestX = Math.min(Math.max(wave.x, rect.left), rect.right);
    const nearestY = Math.min(Math.max(wave.y, rect.top), rect.bottom);
    const scale = total / rect.width;
    setStart({
      at: wave.arrival(Math.hypot(nearestX - wave.x, nearestY - wave.y)),
      x: (nearestX - rect.left) * scale - QUIET_ZONE,
      y: (nearestY - rect.top) * scale - QUIET_ZONE,
    });
    // Only the moment play turns on matters; the wave is fixed by then
    // oxlint-disable-next-line react-hooks/exhaustive-deps, react/exhaustive-effect-dependencies
  }, [play]);

  const cells = useMemo<Cell[]>(
    () =>
      dark.map(({ x, y }) => ({
        delay: start
          ? start.at + Math.hypot(x - start.x, y - start.y) * RIPPLE_STEP
          : 0,
        x,
        y,
      })),
    [dark, start]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!(canvas && ctx)) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const unit = (size * dpr) / total;

    const ink = ctx.createLinearGradient(
      QUIET_ZONE * unit,
      QUIET_ZONE * unit,
      (QUIET_ZONE + count) * unit,
      (QUIET_ZONE + count) * unit
    );
    const [inkStart, inkEnd] = resolveInk(inkRef.current);
    ink.addColorStop(0, inkStart);
    ink.addColorStop(1, inkEnd);

    // Every module at `elapsed` seconds into the ripple; Infinity draws the
    // finished code. Returns whether any module is still moving.
    const draw = (elapsed: number) => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = ink;
      let moving = false;
      for (const cell of cells) {
        const local = elapsed - cell.delay;
        if (local <= 0) {
          moving = true;
          continue;
        }
        const progress = local >= SPRING_SETTLE ? 1 : springAt(local);
        if (local < SPRING_SETTLE) {
          moving = true;
        }
        const side = MODULE_SIZE * Math.max(0, progress) * unit;
        // Scaled about the module's centre, as transform-origin: center did
        ctx.globalAlpha = Math.min(1, Math.max(0, progress));
        const centreX = (QUIET_ZONE + cell.x + MODULE_SIZE / 2) * unit;
        const centreY = (QUIET_ZONE + cell.y + MODULE_SIZE / 2) * unit;
        // Edges on whole pixels: a module is rarely a whole number of pixels
        // wide, and anti-aliased edges would show as faint grid lines between
        // neighbours.
        const left = Math.round(centreX - side / 2);
        const top = Math.round(centreY - side / 2);
        ctx.fillRect(
          left,
          top,
          Math.round(centreX + side / 2) - left,
          Math.round(centreY + side / 2) - top
        );
      }
      return moving;
    };

    if (still) {
      draw(Number.POSITIVE_INFINITY);
      return;
    }
    // Before play (or before the wave is measured) the modules stay hidden.
    draw(Number.NEGATIVE_INFINITY);
    if (!(play && start)) {
      return;
    }

    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      if (draw((now - began) / 1000)) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [bgColor, cells, count, play, size, start, still, total]);

  return (
    <>
      <canvas
        aria-label="QR code"
        height={size}
        ref={canvasRef}
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a drawn canvas cannot be an <img>; role="img" names it the same way
        role="img"
        style={{ display: "block", height: size, width: size }}
        width={size}
      />
      <span
        aria-hidden="true"
        hidden
        ref={inkRef}
        style={{ borderColor: INK_END, color: INK_START }}
      />
    </>
  );
}

/** The spring's position (0 at rest at the start, settling on 1) after `t` seconds. */
function springAt(t: number): number {
  const decay = Math.exp(-SPRING_ZETA * SPRING_W0 * t);
  return (
    1 -
    decay *
      (Math.cos(SPRING_WD * t) +
        ((SPRING_ZETA * SPRING_W0) / SPRING_WD) * Math.sin(SPRING_WD * t))
  );
}

/** The two ink stops as colours a canvas accepts, or the plain fallbacks. */
function resolveInk(probe: HTMLElement | null): [string, string] {
  if (!probe) {
    return [INK_START_FALLBACK, INK_END_FALLBACK];
  }
  const style = getComputedStyle(probe);
  // An unsupported relative colour leaves the property at its initial value,
  // which is not the colour asked for; the fallback is closer to the design.
  const supported = CSS.supports("color", INK_START);
  return supported
    ? [style.color, style.borderTopColor]
    : [INK_START_FALLBACK, INK_END_FALLBACK];
}
