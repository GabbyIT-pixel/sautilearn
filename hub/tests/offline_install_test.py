from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
import subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8788","--directory",__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
errs=[]
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None);c=b.new_context(viewport={"width":400,"height":800});p=c.new_page();p.on("pageerror",lambda e:errs.append(str(e)))
  p.goto("http://localhost:8788/index.html"); p.wait_for_timeout(2000)
  assert p.locator(".install").count() == 1, "install card shown"
  p.reload(); p.wait_for_timeout(1500)
  print("sw:", p.evaluate("navigator.serviceWorker.controller ? 'controlling' : 'registered'"))
  srv.terminate(); time.sleep(0.5)
  c.set_offline(True); p.reload(); p.wait_for_timeout(1000)
  assert p.title().startswith("SautiLearn") and p.locator(".applogo svg").count()==1, "works offline"
  b.close()
assert not errs, errs; print("OFFLINE AND INSTALL OK")
