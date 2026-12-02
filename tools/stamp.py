"""Write the size and version of app.js into index.html (run after every change to app.js).
The loading screen uses the size to show real progress, and the version so phones fetch the new file."""
import hashlib, os, re, sys
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "prototype")
js = open(os.path.join(here, "app.js"), "rb").read()
ver = hashlib.sha256(js).hexdigest()[:10]
p = os.path.join(here, "index.html"); s = open(p, encoding="utf-8").read()
s = re.sub(r"var SIZE = \d+, VER = \"[0-9a-f]*\";", f'var SIZE = {len(js)}, VER = "{ver}";', s)
open(p, "w", encoding="utf-8").write(s)
w = os.path.join(here, "sw.js"); sw = open(w, encoding="utf-8").read()
sw = re.sub(r'const APP_VER = "[0-9a-f]*";', f'const APP_VER = "{ver}";', sw)
open(w, "w", encoding="utf-8").write(sw)
print("app.js", len(js), "bytes, version", ver)
