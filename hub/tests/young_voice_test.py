from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
import subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8785","--directory",__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
MOCK="""const V=[{name:'Microsoft Jenny Online (Natural) - English (United States)',lang:'en-US'},{name:'Microsoft Ana Online (Natural) - English (United States)',lang:'en-US'},{name:'Microsoft Asilia Online (Natural) - English (Kenya)',lang:'en-KE'}];
window.speechSynthesis.getVoices=()=>V;"""
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None);c=b.new_context();c.add_init_script(MOCK);p=c.new_page();p.goto("http://127.0.0.1:8785/index.html")
  r = {}
  for cid in ["any","date"]:
    r[cid] = p.evaluate("id => { S.profile={name:'G',adult:true}; C = {partner:'f', id}; const u = {rate:1}; partnerVoice(u); C = null; return [u.voice && u.voice.name, u.pitch]; }", cid)
  assert "Ana" in r["any"][0] and "Ana" not in r["date"][0], r
  b.close()
srv.terminate(); print("YOUNG VOICE OK")
