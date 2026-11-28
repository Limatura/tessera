# web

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
