---
"tessera-server": patch
---

The Windows `tess.exe` no longer needs the Visual C++ Redistributable. It linked the C runtime dynamically, so on a Windows without `VCRUNTIME140.dll` it exited at start-up with `0xC0000135` (DLL not found) and no message; this showed up when winget's clean validation machine failed to run it. The runtime is now linked into the executable, which is a little larger (5.7 MB to 5.9 MB) and depends only on DLLs that ship with Windows.
