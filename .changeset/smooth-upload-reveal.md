---
"tessera-server": patch
"web": patch
---

The upload reveal runs smoothly on phones again. The result's QR code is drawn on a canvas instead of as several hundred separately animated elements, which cost a phone most of every frame while the circle opened; the ripple looks the same. The reveal is back to how it looked before 1.0.0 (#196 changed it and made it slower), and resizing the window or rotating the phone while the result is showing still keeps the page covered.
