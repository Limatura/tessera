---
"tessera-server": minor
"web": minor
---

pr: #170

commit: d9060a2ed06b2472b22650b154ca935e048bf4af

author: @sao-coding

`GET /api/v1/capabilities` reports `public_url`, the configured `server.public_url` without its trailing slash, or `null` when it is unset. The uploader configs offered with a new API key use it, so a downloaded config points at the instance's public address instead of whichever host the browser happened to be on.
