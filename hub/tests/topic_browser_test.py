from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
import subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8782","--directory",__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None);p=b.new_page();p.goto("http://127.0.0.1:8782/index.html")
  p.evaluate("S.profile={name:'Gabriel'}; S.partner='f'; startConvo('any','audio',{topic:'friendship'}); C.step=4")
  out = []
  for t in ["you are going out of the topic please","football","I love Arsenal because they play beautiful football.","Let's talk about music"]:
    p.evaluate("t => learnerSays(t,'typed')", t); p.wait_for_timeout(150)
    out.append(p.evaluate("C.log[C.log.length-1].text")); print(t,'=>',out[-1])
  assert out[0].startswith("Sorry about that") and out[1].startswith("Great, football it is! Why did you choose") and out[3].startswith("Sure, let's talk about music!")
  b.close()
srv.terminate(); print("TOPIC CHECKS PASSED")
