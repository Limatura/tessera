# web

## 1.0.2

No changes in this release.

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

## 0.3.2

### Patch Changes

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - The share settings in the admin panel have a field for `share.blocked_extensions`, the file types the instance refuses.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - API keys and the admin panel show a name for the `logs:read` permission instead of its raw value.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - Mermaid diagrams in shared Markdown render with Pele Mermaid, which replaces the Mermaid library and makes the web bundle smaller.

- [#151](https://github.com/Limatura/tessera/pull/151) [`79284a4`](https://github.com/Limatura/tessera/commit/79284a44b5debe38db30b1cbbd87ac1ff6a0bfca) Thanks [@sao-coding](https://github.com/sao-coding)! - The web app removes the metadata from JPEG, PNG and WebP photos before they are uploaded, the same as `tess send`, when the instance has `share.strip_metadata` on. For an end-to-end encrypted share it happens before sealing. A switch on the upload card keeps the metadata instead. The share settings in the admin panel have a switch for `share.strip_metadata`.

- [#163](https://github.com/Limatura/tessera/pull/163) [`45ec340`](https://github.com/Limatura/tessera/commit/45ec340d2d7581292182ed1ae0265386e63a4631) Thanks [@sao-coding](https://github.com/sao-coding)! - Webhooks have pages in the web app. Account settings lists your webhooks and lets you add one, pick its events, see its delivery history and remove it; the admin panel has the same for the instance's own webhooks.

## 0.3.1

No changes in this release.

## 0.3.0

### Patch Changes

- [#104](https://github.com/Limatura/tessera/pull/104) [`2da4a90`](https://github.com/Limatura/tessera/commit/2da4a90cf3422188f56d4e84690745ef5d64115c) Thanks [@sao-coding](https://github.com/sao-coding)! - My shares now shows each share's file name or title, with the code beneath it, so a share can be found without remembering its code. On phones the card's top half puts the kind and code on one line with the time left on the right. The account and My shares pages get a "Back to home" button, and the code tab's language picker shows the language's name (JavaScript) instead of its internal value (javascript).

- [#109](https://github.com/Limatura/tessera/pull/109) Thanks [@sao-coding](https://github.com/sao-coding)! - A shared audio file plays on the share page, in a player with the video player's timeline, speed menu and keyboard shortcuts. A file the browser can't decode shows a note to download it instead.

- [#108](https://github.com/Limatura/tessera/pull/108) Thanks [@sao-coding](https://github.com/sao-coding)! - The copy buttons work over plain http, such as a LAN address. They fell back to nothing where the browser has no clipboard API, and now show the checkmark only when the text was copied.

## 0.2.0

### Minor Changes

- [#84](https://github.com/Limatura/tessera/pull/84) [`1684139`](https://github.com/Limatura/tessera/commit/1684139a3705caee7694050c0e6e5a17a80a5d4e) Thanks [@sao-coding](https://github.com/sao-coding)! - A shared video now plays on the share page. The player keeps the picture covered until you press play, sizes itself to the video, and has its own controls: seeking, volume, speed, picture in picture, casting where the browser offers it, fullscreen, keyboard shortcuts and double tap to skip on phones. A file the browser can't decode shows a note to download it instead.

### Patch Changes

- [#81](https://github.com/Limatura/tessera/pull/81) [`1d70d03`](https://github.com/Limatura/tessera/commit/1d70d03f51838b10137445d94837b7907db3d280) Thanks [@sao-coding](https://github.com/sao-coding)! - An instance that doesn't allow anonymous uploads now says so when you try to upload without signing in, instead of asking you to sign in again. A failed upload also says why when the request never got an answer, or when a proxy in front of the server refused it, instead of a generic "try again".

## 0.1.0

### Minor Changes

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

No changes in this release.
