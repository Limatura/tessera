---
"tessera-server": minor
"web": minor
---

pr: #172

commit: b963e593a6198dc506f49dbad401808d36317d9c

author: @sao-coding

Creating an API key that can upload also offers `tessera-upload`, a POSIX `sh` script with the instance's address and the key filled in: `tessera-upload report.pdf`, `flameshot gui --raw | tessera-upload --name shot.png`, or `echo hello | tessera-upload` for a note. It prints the link and copies it with whichever of `wl-copy`, `xclip`, `xsel`, `pbcopy` or `clip.exe` exists; on a failed upload it prints the server's error and exits 1, so nothing wrong lands on the clipboard. `TESSERA_URL` and `TESSERA_TOKEN` in the environment override the values in the file, for keeping the key out of it.
