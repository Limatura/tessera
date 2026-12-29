# tessera-server

## 1.0.2

### Patch Changes

- [#215](https://github.com/Limatura/tessera/pull/215) [`a268254`](https://github.com/Limatura/tessera/commit/a268254dd769c2dff7c0d779d548e1f05fd9557a) Thanks [@sao-coding](https://github.com/sao-coding)! - The Windows `tess.exe` no longer needs the Visual C++ Redistributable. It linked the C runtime dynamically, so on a Windows without `VCRUNTIME140.dll` it exited at start-up with `0xC0000135` (DLL not found) and no message; this showed up when winget's clean validation machine failed to run it. The runtime is now linked into the executable, which is a little larger (5.7 MB to 5.9 MB) and depends only on DLLs that ship with Windows.

## 1.0.1

### Patch Changes

- [#199](https://github.com/Limatura/tessera/pull/199) [`8b4485d`](https://github.com/Limatura/tessera/commit/8b4485d2e07f300cff4cd421a299ee1542db6e39) Thanks [@sao-coding](https://github.com/sao-coding)! - The upload reveal runs smoothly on phones again. The result's QR code is drawn on a canvas instead of as several hundred separately animated elements, which cost a phone most of every frame while the circle opened; the ripple looks the same. The reveal is back to how it looked before 1.0.0 ([#196](https://github.com/Limatura/tessera/issues/196) changed it and made it slower), and resizing the window or rotating the phone while the result is showing still keeps the page covered.

## 1.0.0

### Major Changes

- [#169](https://github.com/Limatura/tessera/pull/169) [`e3f5d5b`](https://github.com/Limatura/tessera/commit/e3f5d5bd312c2fe297fb2c573cf09c7e04ecd79b) Thanks [@sao-coding](https://github.com/sao-coding)! - Tessera 1.0. Anonymous and signed-in sharing, end-to-end encryption, the `tess` command-line client, the browser extension, webhooks and the admin panel are the feature set 1.0 stands for. From here on, a change that breaks the HTTP API (`openapi.json`), a configuration key or an upgrade from the previous version ships only in a new major version. Back up the database before upgrading; downgrades are not supported.

### Minor Changes

- [#169](https://github.com/Limatura/tessera/pull/169) [`e3f5d5b`](https://github.com/Limatura/tessera/commit/e3f5d5bd312c2fe297fb2c573cf09c7e04ecd79b) Thanks [@sao-coding](https://github.com/sao-coding)! - The admin panel has a Logs page for the server log: filter by level, time range and text, follow new lines as they arrive, and open an entry to see all of its fields. The log's retention and minimum level are set under Settings, Logs. It needs the `logs:read` permission, which the owner and admin roles have.

- [#187](https://github.com/Limatura/tessera/pull/187) [`fe29379`](https://github.com/Limatura/tessera/commit/fe29379e553e76d0d4d71a4e9e70fb123322a6a6) Thanks [@sao-coding](https://github.com/sao-coding)! - Bandwidth limits. `bandwidth.upload` / `bandwidth.download` cap every transfer in that direction together, and `bandwidth.upload_per_transfer` / `bandwidth.download_per_transfer` cap each one on its own, in bytes per second (`0`, the default, is unlimited). They cover share uploads (direct, `curl -T` and resumable), share downloads and the speed test, and a change applies to transfers already running. Single-file downloads that are redirected to a signed object-store URL go straight from the store and are not limited. A per-transfer cap is per connection. The new Transfer speed settings page edits them in Mbit/s and suggests half of the last speed test result from this browser as a starting value.

- [#170](https://github.com/Limatura/tessera/pull/170) [`d9060a2`](https://github.com/Limatura/tessera/commit/d9060a2ed06b2472b22650b154ca935e048bf4af) Thanks [@sao-coding](https://github.com/sao-coding)! - `GET /api/v1/capabilities` reports `public_url`, the configured `server.public_url` without its trailing slash, or `null` when it is unset. The uploader configs offered with a new API key use it, so a downloaded config points at the instance's public address instead of whichever host the browser happened to be on.

- [#171](https://github.com/Limatura/tessera/pull/171) [`a93f6f0`](https://github.com/Limatura/tessera/commit/a93f6f083c56af0cc5bfde1cfb2a806ef36df64f) Thanks [@sao-coding](https://github.com/sao-coding)! - Creating an API key that can upload offers a ShareX config (`.sxcu`) with the instance's address and the key already filled in, so setting up ShareX is one double-click. Uploads use the instance's default lifetime. The file holds the key, so keep it as private as the key itself.

- [#172](https://github.com/Limatura/tessera/pull/172) [`b963e59`](https://github.com/Limatura/tessera/commit/b963e593a6198dc506f49dbad401808d36317d9c) Thanks [@sao-coding](https://github.com/sao-coding)! - Creating an API key that can upload also offers `tessera-upload`, a POSIX `sh` script with the instance's address and the key filled in: `tessera-upload report.pdf`, `flameshot gui --raw | tessera-upload --name shot.png`, or `echo hello | tessera-upload` for a note. It prints the link and copies it with whichever of `wl-copy`, `xclip`, `xsel`, `pbcopy` or `clip.exe` exists; on a failed upload it prints the server's error and exits 1, so nothing wrong lands on the clipboard. `TESSERA_URL` and `TESSERA_TOKEN` in the environment override the values in the file, for keeping the key out of it.

- [#181](https://github.com/Limatura/tessera/pull/181) [`3670eb2`](https://github.com/Limatura/tessera/commit/3670eb2e20f4399d0b021ee9a0d990d7f15e38dd) Thanks [@sao-coding](https://github.com/sao-coding)! - A speed test page. `/speed` measures download, upload, latency and jitter against the instance, with a live trace for each direction and a gauge that ends on the measured result; the admin panel has the same test at `/admin/speed`, linked from the sidebar and the command menu. It appears where `speed.enabled` is on, and for signed-out visitors only with `speed.anonymous`. The upload is sent in parts and timed by each reply, so a proxy that buffers the request no longer makes it look instant; all the parts of one run still count as a single test against `speed.max_bytes` and `auth.throttle.speed`, whose settings now sit with the speed test on the Features page instead of the rate limits page.

### Patch Changes

- [#179](https://github.com/Limatura/tessera/pull/179) [`80abdac`](https://github.com/Limatura/tessera/commit/80abdac3aec7498a7f3b75fb7d48971dd578f7aa) Thanks [@sao-coding](https://github.com/sao-coding)! - An audit log: who signed in or failed to, who changed which setting, account, role, invite or API token, and what happened to shares (created, retrieved, downloaded, removed). Admins with the new `audit:read` permission (owner and admin roles) read it at `/admin/audit-log`, filtered by category, outcome, account, target and time, and can export it as CSV; the export is itself recorded. The users and all-shares pages link to the log filtered to one account or share. Entries are kept for `audit.retention_days` (180); share activity can be switched off with `audit.record_share_events`, sign-ins and admin changes cannot. Secrets, invite codes, typed sign-in names and wrong retrieval codes are never recorded, and an anonymous visitor's address is only kept while `share.access_log.enabled` is on.

- [#196](https://github.com/Limatura/tessera/pull/196) [`0fd183d`](https://github.com/Limatura/tessera/commit/0fd183d6d5a50fc20566b71fef1ef6fc2d64fc3a) Thanks [@sao-coding](https://github.com/sao-coding)! - The circle that opens over the page when an upload finishes no longer stutters on phones. It also re-sizes itself when the window is resized or the phone is rotated while the result is showing, instead of leaving part of the page uncovered.

- [#178](https://github.com/Limatura/tessera/pull/178) [`c27f975`](https://github.com/Limatura/tessera/commit/c27f9759995b869dd7b59c00357ec927e03e729e) Thanks [@sao-coding](https://github.com/sao-coding)! - On My shares, a long share name is cut off with an ellipsis instead of widening the table and making the page scroll sideways. The full name is still shown on hover.

- [#194](https://github.com/Limatura/tessera/pull/194) [`1e504ec`](https://github.com/Limatura/tessera/commit/1e504ec29b405e2807adc91d513aa780f80d2a18) Thanks [@sao-coding](https://github.com/sao-coding)! - Security updates: sqlx 0.9.1, which lets the bundled SQLite go up to the release fixing RUSTSEC-2026-0459, and patch releases of `url` (RUSTSEC-2026-0592) and `cookie` (RUSTSEC-2026-0594).

## 0.3.2

### Patch Changes

- [#133](https://github.com/Limatura/tessera/pull/133) [`b337ea7`](https://github.com/Limatura/tessera/commit/b337ea7b8994aa9bffa4eb0f5f6dd327e30123c6) Thanks [@Koimsurai](https://github.com/Koimsurai)! - Refuse file types by extension with `share.blocked_extensions`. Windows, Linux and macOS programs are also caught by their first bytes when renamed. Checked on upload and again on download. Files in end-to-end encrypted shares go through.

- [#135](https://github.com/Limatura/tessera/pull/135) [`bad8b3b`](https://github.com/Limatura/tessera/commit/bad8b3b418b24e76757b686a3a99d86945cbaccb) Thanks [@Koimsurai](https://github.com/Koimsurai)! - Update `ctutils` to 0.4.5 for RUSTSEC-2026-0385.

- [#132](https://github.com/Limatura/tessera/pull/132) [`4a9316a`](https://github.com/Limatura/tessera/commit/4a9316a9cf4b1f906013842dede91e6cf47401f4) Thanks [@Koimsurai](https://github.com/Koimsurai)! - `tess`: the "No instance to send to" dialog no longer suggests a `--server` flag the view does not take.

- [#121](https://github.com/Limatura/tessera/pull/121) [`9f0f290`](https://github.com/Limatura/tessera/commit/9f0f290002e7586305baa68c493fba298b6158ee) Thanks [@Koimsurai](https://github.com/Koimsurai)! - `tess send --encrypt` seals about ten times faster, and the server hashes uploads about twice as fast. The release build optimised the crates doing this for size, which held encryption to about 100 MB/s.

- [#124](https://github.com/Limatura/tessera/pull/124) [`9d85a69`](https://github.com/Limatura/tessera/commit/9d85a69de19532a846414060c344d870a57d44c0) Thanks [@Koimsurai](https://github.com/Koimsurai)! - The server hashes passwords with argon2 0.6, the version the encryption code already used, so the binary no longer carries two copies. Stored passwords keep working.

- [#130](https://github.com/Limatura/tessera/pull/130) [`0dc4755`](https://github.com/Limatura/tessera/commit/0dc47559ddcfcdb8d84333dced62b7dfad1fda54) Thanks [@Koimsurai](https://github.com/Koimsurai)! - `tess send` removes the metadata from JPEG, PNG and WebP photos before they leave the machine: where they were taken, the camera, the time, comments. The orientation stays, so a photo still shows the right way up. `--keep-metadata` sends them as they are. Whether sending starts out removing it is the new `share.strip_metadata` setting, on by default and reported in `GET /api/v1/capabilities`. The web app will follow.

- [#143](https://github.com/Limatura/tessera/pull/143) [`0386264`](https://github.com/Limatura/tessera/commit/0386264bb72d7b63ac09a554ffed1d99989f56d5) Thanks [@Koimsurai](https://github.com/Koimsurai)! - Update `tokio` to 1.54.1 for RUSTSEC-2026-0386.

- [#129](https://github.com/Limatura/tessera/pull/129) [`4fdf794`](https://github.com/Limatura/tessera/commit/4fdf79417109eb9938496848da55f027b180e9bd) Thanks [@Koimsurai](https://github.com/Koimsurai)! - A share holding one video downloads with its video type (`video/mp4`, `video/webm`, `video/quicktime`, `video/x-matroska` or `video/ogg`, from the file's extension) instead of `application/octet-stream`, so Safari, iOS and Chromecast can play it. Encrypted shares and everything else stay `application/octet-stream`.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - The share settings in the admin panel have a field for `share.blocked_extensions`, the file types the instance refuses.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - API keys and the admin panel show a name for the `logs:read` permission instead of its raw value.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - Mermaid diagrams in shared Markdown render with Pele Mermaid, which replaces the Mermaid library and makes the web bundle smaller.

- [#151](https://github.com/Limatura/tessera/pull/151) [`79284a4`](https://github.com/Limatura/tessera/commit/79284a44b5debe38db30b1cbbd87ac1ff6a0bfca) Thanks [@sao-coding](https://github.com/sao-coding)! - The web app removes the metadata from JPEG, PNG and WebP photos before they are uploaded, the same as `tess send`, when the instance has `share.strip_metadata` on. For an end-to-end encrypted share it happens before sealing. A switch on the upload card keeps the metadata instead. The share settings in the admin panel have a switch for `share.strip_metadata`.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - Webhooks have pages in the web app. Account settings lists your webhooks and lets you add one, pick its events, see its delivery history and remove it; the admin panel has the same for the instance's own webhooks.

- [#134](https://github.com/Limatura/tessera/pull/134) [`a38706a`](https://github.com/Limatura/tessera/commit/a38706aecba1b34416a09a437470b9ffdc712def) Thanks [@Koimsurai](https://github.com/Koimsurai)! - Webhooks. An account can be told when its shares are created, downloaded or expire (`/api/v1/webhooks`), and an administrator about every share (`/api/v1/admin/webhooks`). Bodies follow Standard Webhooks and are signed; `"format": "discord"` posts to a Discord channel instead. Failed events are retried for a day. An account's webhooks only go to public addresses, and only the instance's are told who downloaded something, while `share.access_log.enabled` is on.

## 0.3.1

### Patch Changes

- [#117](https://github.com/Limatura/tessera/pull/117) [`2d7b299`](https://github.com/Limatura/tessera/commit/2d7b299bb432239e37148a56247295b51522a165) Thanks [@Koimsurai](https://github.com/timo9378)! - In the full-screen view, sending looks more like printing a ticket. While a transfer runs, a ticket machine prints the ticket as far as the upload has got. When it ends, the QR code prints from the top under a print head, also when the terminal draws it as an image. The stub then hangs on through a few gusts of autumn wind, comes loose, and turns over as it falls to the ground among the leaves. The footer shows a small progress bar instead of a moving block, and signing in waits with a spinner.

- [#114](https://github.com/Limatura/tessera/pull/114) [`1a9af03`](https://github.com/Limatura/tessera/commit/1a9af038544e46cc6464631da6a0395a73a95966) Thanks [@Koimsurai](https://github.com/timo9378)! - In the full-screen view, a send or a download opens a dialog that follows it: the small ticket rides a track as far as the transfer has got, with how much, how fast and which file; Hide leaves it running in the background as before. When a send ends, the stub tears along its perforation and falls away, the link types itself out, and the QR code prints row by row beside it when the window has room. The small ticket is redrawn to match the logo. The footer gives up buttons before it cuts short what it says, and VS Code's terminal, which draws pictures only when `terminal.integrated.enableImages` is on, gets its QR codes in half blocks unless it says otherwise.

## 0.3.0

### Minor Changes

- [#86](https://github.com/Limatura/tessera/pull/86) [`15c24b5`](https://github.com/Limatura/tessera/commit/15c24b59315fb6c885cc99a332ca71bb1a39ed32) Thanks [@Koimsurai](https://github.com/timo9378)! - The server keeps its log on disk as well as on stdout: one JSON-lines file per day under `data_dir/logs`, 3 days by default (`logs.retention_days`, `logs.min_level`). Accounts with the new `logs:read` permission, given to the owner and admin roles, can read, filter, stream and download it under `/api/v1/admin/logs`. Request lines now record the matched route (`/s/{code}`) instead of the raw path, so share codes stay out of the log.

- [#93](https://github.com/Limatura/tessera/pull/93) [`0030069`](https://github.com/Limatura/tessera/commit/0030069bc32fc0568c3f2602b5a72cc8ef9c5037) Thanks [@Koimsurai](https://github.com/timo9378)! - `GET /api/v1/capabilities` reports the instance's look (`appearance`: mode, theme, accent), so a client that draws its own screen can match the site. The full-screen view takes its accent from there, after the account's own choice on the site and `[ui] accent` in the config file. Its send form follows the instance too: no encryption switch where encryption is off, no expiry longer than allowed, what the default expiry is, and a word to sign in first where uploads need an account.

- [#89](https://github.com/Limatura/tessera/pull/89) [`afa15cc`](https://github.com/Limatura/tessera/commit/afa15cc408c1b550c2a0ec710b8c396bf35e57e8) Thanks [@Koimsurai](https://github.com/timo9378)! - Adds a full-screen view, opened by `tess` on its own, for picking what to send without typing paths: browse folders, filter by typing, find any file under a folder by a few letters of its path (skipping what `.gitignore` skips), mark files across folders, and send them. Pasting a share link downloads it into the folder you are in, and a second tab lists your shares to copy or delete. It works with the mouse, including selecting text to copy it over SSH, and with vim keys if you prefer; keys can be changed under `[ui]` in the config file. The OpenTUI prototype in `apps/tui` is gone.

### Patch Changes

- [#91](https://github.com/Limatura/tessera/pull/91) [`b59876f`](https://github.com/Limatura/tessera/commit/b59876fecd850959a5e92b12e4697b5a9d2d592b) Thanks [@Koimsurai](https://github.com/timo9378)! - `tess login` and `--server` take an instance's host alone (`share.example.com`), meaning HTTPS. In the full-screen view's send form, Enter and the arrow keys flip the encryption switch instead of sending, and the field the keys go to is marked.

- [#96](https://github.com/Limatura/tessera/pull/96) [`6a9b958`](https://github.com/Limatura/tessera/commit/6a9b958467ea0a02ed89c6a42e199741f9e29f1b) Thanks [@Koimsurai](https://github.com/timo9378)! - The full-screen view lists each share's expiry as a date and time on this machine's clock (`2026-10-26 09:56  7d`), not only as days left. `tess --help` and the README name `tess` on its own as the way into the full-screen view.

- [#100](https://github.com/Limatura/tessera/pull/100) [`cb89874`](https://github.com/Limatura/tessera/commit/cb898745ad4cbfc73c549c15895016066dc04d53) Thanks [@Koimsurai](https://github.com/timo9378)! - In the full-screen view, what is inside a marked folder shows as marked, and unmarking something there leaves it out of the share while the rest of the folder keeps its place. The send form counts a password that a key comes from up to the 12 characters it needs, and says so before sending rather than after. The QR codes are framed by a narrower margin, and `tess login` shows one even when it opens a browser.

- [#95](https://github.com/Limatura/tessera/pull/95) [`9cf7eb7`](https://github.com/Limatura/tessera/commit/9cf7eb7e039435addec8b6c699d538e227c9d9f2) Thanks [@Koimsurai](https://github.com/timo9378)! - `tess` on its own opens the full-screen view on a terminal, as a full-screen tool opens on its name; piped, it prints the help. The view's welcome, shown until there is an instance, carries the tilted ticket when the screen holds it, and the install script ends by saying to run `tess`. In it, Alt-← and Alt-→ go back and forward through the folders visited (`H` and `L` with the vim keys); Backspace still goes up one.

- [#101](https://github.com/Limatura/tessera/pull/101) [`463b63b`](https://github.com/Limatura/tessera/commit/463b63b638f5573ae4b69930ee300ac393782c4a) Thanks [@Koimsurai](https://github.com/timo9378)! - In the full-screen view, a QR code sits beside a share's details when the window is wide enough, under them when it is tall enough, and is left out with a word when neither, instead of being cut off. It is printed in the ticket's paper and ink, and with the lowest error correction, so it comes out smaller. Esc and Backspace close a share's details, which neither did, and the other dialogs. A share sealed with a password no longer says it opens only with its link.

- [#102](https://github.com/Limatura/tessera/pull/102) [`6577c80`](https://github.com/Limatura/tessera/commit/6577c80ed6cd08a781bfaf9819314857347f4f31) Thanks [@Koimsurai](https://github.com/timo9378)! - In the full-screen view, a QR code is drawn as a picture where the terminal can show one (kitty, Ghostty, WezTerm, iTerm2, Windows Terminal, foot and others with sixel), so it comes out square whatever the font; elsewhere it stays in half blocks. Its three corner squares take the accent, darkened where a light accent would not scan.

- [#103](https://github.com/Limatura/tessera/pull/103) [`0ef711d`](https://github.com/Limatura/tessera/commit/0ef711d4892380c43bad2d5302e2cb22bb81f639) Thanks [@Koimsurai](https://github.com/timo9378)! - The full-screen view's ticket moves: when something is sent, the dialog shows a small ticket whose stub tears off and falls away; while signing in or while a transfer runs, a small ticket crosses a short track in place of the spinner; and on the welcome screen, light passes over the large ticket every few seconds.

- [#92](https://github.com/Limatura/tessera/pull/92) [`4b9fdc5`](https://github.com/Limatura/tessera/commit/4b9fdc53788c026726bd7878dfc27b972317ec83) Thanks [@Koimsurai](https://github.com/timo9378)! - `tess` wears the site's ticket: `tess` on its own shows it with the commands to start with (and the install script ends with it), and the full-screen view is drawn in the site's orange, with the ticket on its welcome screen, in empty folders and lists, and atop the keys.

- [#98](https://github.com/Limatura/tessera/pull/98) [`d142a78`](https://github.com/Limatura/tessera/commit/d142a78a2b53eac7db03fd336ce7e47f9a5f426b) Thanks [@Koimsurai](https://github.com/timo9378)! - The full-screen view sends and downloads in the background: the view stays usable while they run, several can run at once, the footer shows how far the oldest has got, and F4 lists them all with their progress and a way to stop each. When one ends, its link (or what went wrong) shows as soon as the dialog in front is closed, and only the files it sent are unmarked.

- [#94](https://github.com/Limatura/tessera/pull/94) [`a9c6c43`](https://github.com/Limatura/tessera/commit/a9c6c434ddd15817f45aabdb945d9857a4de76fd) Thanks [@Koimsurai](https://github.com/timo9378)! - In the full-screen view, the buttons of a dialog take the arrow keys and Tab, and a question to delete or stop starts on the harmless answer. In the send form Ctrl-S sends from any field and the arrows go across Send and Cancel. A drag that leaves the window is still copied. F3 opens settings (keys, mouse, dotfiles, colour), saved to the config file as they change.

- [#99](https://github.com/Limatura/tessera/pull/99) [`aab7b6b`](https://github.com/Limatura/tessera/commit/aab7b6b358caed83e5c95f18626d2d37ff2ee1ad) Thanks [@Koimsurai](https://github.com/timo9378)! - The full-screen view makes the site's other two kinds of share: Ctrl-N (`n` with the vim keys) writes a note, with a title and a language for its highlighting taken from the title's extension, or makes a link that sends its visitors on. Enter on one of your shares shows it in full: kind, size, when it was made and expires, downloads so far and left, whether it is sealed or asks a password, its link and a QR code. Folders can be ordered newest or largest first (F6, `o` with the vim keys, or the label beside the path), saved with the other settings; the settings' Account row now does what it says. When the instance cannot be reached, the header says so and F5 tries again. `tess ls` names a link share `(link)` instead of `(note)`.

- [#97](https://github.com/Limatura/tessera/pull/97) [`1337da3`](https://github.com/Limatura/tessera/commit/1337da38c3c9f8dbd4d90d0f17fccce409e6ca32) Thanks [@Koimsurai](https://github.com/timo9378)! - The full-screen view signs in without leaving it: from the welcome screen, from a send that needs an account, from the Shares tab, or from the settings. It shows the code, the link and a QR code to approve on any device, waits, and saves the token as `tess login` does. With no instance yet, it asks for the address first.

- [#107](https://github.com/Limatura/tessera/pull/107) [`90bc12e`](https://github.com/Limatura/tessera/commit/90bc12e9e265984aa87814b25bf467cd08a65bf2) Thanks [@Koimsurai](https://github.com/Koimsurai)! - Security update: rustls-webpki 0.103.16 and webpki-roots 1.0.10, for RUSTSEC-2026-0381 and RUSTSEC-2026-0382 (the emSign certificate advisories).

## 0.2.0

### Patch Changes

- [#81](https://github.com/Limatura/tessera/pull/81) [`1d70d03`](https://github.com/Limatura/tessera/commit/1d70d03f51838b10137445d94837b7907db3d280) Thanks [@sao-coding](https://github.com/sao-coding)! - An instance that doesn't allow anonymous uploads now says so when you try to upload without signing in, instead of asking you to sign in again. A failed upload also says why when the request never got an answer, or when a proxy in front of the server refused it, instead of a generic "try again".

## 0.1.0

### Minor Changes

- [`446a7a7`](https://github.com/Limatura/tessera/commit/446a7a757c03d9c80962aeccf5a2cf63dc22631d) Thanks [@sao-coding](https://github.com/sao-coding)! - First release candidate.

- [#73](https://github.com/Limatura/tessera/pull/73) [`4aa8f7c`](https://github.com/Limatura/tessera/commit/4aa8f7c4e9284f6ecef69578cea7b3520bdc77d6) Thanks [@Koimsurai](https://github.com/timo9378)! - Adds `tess`, a command-line client: `tess send` (files or a directory, optional end-to-end encryption, resumes an interrupted upload), `tess get`, `tess ls`, `tess rm`, and `tess login`, which signs in through the new `/device` page in the browser. Releases now carry `tess` and server binaries for Linux, macOS and Windows, with an install script. The server also accepts uploads from plain `curl -T` and serves `/llms.txt`.

- [#57](https://github.com/Limatura/tessera/pull/57) [`2f55f94`](https://github.com/Limatura/tessera/commit/2f55f94da0e6e54170ce9870bb32410994351e59) Thanks [@sao-coding](https://github.com/sao-coding)! - The site installs as an app (PWA), with its name and colours taken from the instance's title and appearance. Installed on Android, it shows up in the system share sheet: a photo, file, link or text shared from another app opens Tessera on the matching tab, ready to upload once the lifetime, password and encryption are set. The header has an install button where the browser offers one, and on iOS it explains Share → Add to Home Screen.

- [#75](https://github.com/Limatura/tessera/pull/75) [`30be239`](https://github.com/Limatura/tessera/commit/30be2396cc5053a89a12a804e9e3c06749684818) Thanks [@sao-coding](https://github.com/sao-coding)! - `site.language` is the instance's default language for the web app as well as for share link previews, and can be set in the admin panel under Settings → Site; Simplified Chinese (`zh-CN`) can now be chosen there. A visitor's language cookie and browser language still come first. A visitor whose browser asks for none of the shipped languages used to get Traditional Chinese, and now gets the instance's default (English unless it is changed).

### Patch Changes

- [#4](https://github.com/Limatura/tessera/pull/4) [`224cb0a`](https://github.com/Limatura/tessera/commit/224cb0aae893298ae1847d8c7016978e1abfc605) Thanks [@sao-coding](https://github.com/sao-coding)! - The retrieval page (`/s`) now draws as many code boxes as `share.code_length` says, instead of a hard-coded 8; `GET /api/v1/capabilities` reports it as `code_length`. The code input asks phones for an ASCII keyboard, and the redundant Continue button is gone (a full code submits on its own). On the login page, Tab now goes username → password → "Forgot password?".

## 0.1.0-rc.2

### Minor Changes

- [#73](https://github.com/Limatura/tessera/pull/73) [`4aa8f7c`](https://github.com/Limatura/tessera/commit/4aa8f7c4e9284f6ecef69578cea7b3520bdc77d6) Thanks [@Koimsurai](https://github.com/timo9378)! - Adds `tess`, a command-line client: `tess send` (files or a directory, optional end-to-end encryption, resumes an interrupted upload), `tess get`, `tess ls`, `tess rm`, and `tess login`, which signs in through the new `/device` page in the browser. Releases now carry `tess` and server binaries for Linux, macOS and Windows, with an install script. The server also accepts uploads from plain `curl -T` and serves `/llms.txt`.

- [#57](https://github.com/Limatura/tessera/pull/57) [`2f55f94`](https://github.com/Limatura/tessera/commit/2f55f94da0e6e54170ce9870bb32410994351e59) Thanks [@sao-coding](https://github.com/sao-coding)! - The site installs as an app (PWA), with its name and colours taken from the instance's title and appearance. Installed on Android, it shows up in the system share sheet: a photo, file, link or text shared from another app opens Tessera on the matching tab, ready to upload once the lifetime, password and encryption are set. The header has an install button where the browser offers one, and on iOS it explains Share → Add to Home Screen.

## 0.1.0-rc.1

### Patch Changes

- [#4](https://github.com/Limatura/tessera/pull/4) [`224cb0a`](https://github.com/Limatura/tessera/commit/224cb0aae893298ae1847d8c7016978e1abfc605) Thanks [@sao-coding](https://github.com/sao-coding)! - The retrieval page (`/s`) now draws as many code boxes as `share.code_length` says, instead of a hard-coded 8; `GET /api/v1/capabilities` reports it as `code_length`. The code input asks phones for an ASCII keyboard, and the redundant Continue button is gone (a full code submits on its own). On the login page, Tab now goes username → password → "Forgot password?".

## 0.1.0-rc.0

### Minor Changes

- [`446a7a7`](https://github.com/Limatura/tessera/commit/446a7a757c03d9c80962aeccf5a2cf63dc22631d) Thanks [@sao-coding](https://github.com/sao-coding)! - First release candidate.
