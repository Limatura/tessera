---
"tessera-server": minor
"web": minor
---

pr: #181

commit: 3670eb2e20f4399d0b021ee9a0d990d7f15e38dd

author: @sao-coding

A speed test page. `/speed` measures download, upload, latency and jitter against the instance, with a live trace for each direction and a gauge that ends on the measured result; the admin panel has the same test at `/admin/speed`, linked from the sidebar and the command menu. It appears where `speed.enabled` is on, and for signed-out visitors only with `speed.anonymous`. The upload is sent in parts and timed by each reply, so a proxy that buffers the request no longer makes it look instant; all the parts of one run still count as a single test against `speed.max_bytes` and `auth.throttle.speed`, whose settings now sit with the speed test on the Features page instead of the rate limits page.
