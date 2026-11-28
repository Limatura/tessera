---
"tessera-server": patch
"web": patch
---

pr: #196

commit: 0fd183d6d5a50fc20566b71fef1ef6fc2d64fc3a

author: @sao-coding

The circle that opens over the page when an upload finishes no longer stutters on phones. It also re-sizes itself when the window is resized or the phone is rotated while the result is showing, instead of leaving part of the page uncovered.
