from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
import subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8778","--directory",__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
MOCK="""const V=[{name:'Microsoft Aria Online (Natural) - English (United States)',lang:'en-US'},{name:'Microsoft Asilia Online (Natural) - English (Kenya)',lang:'en-KE'},
{name:'Microsoft Imani Online (Natural) - English (Tanzania)',lang:'en-TZ'},{name:'Microsoft Chilemba Online (Natural) - English (Kenya)',lang:'en-KE'}];
window.speechSynthesis.getVoices=()=>V; window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}}; window.__spoken=[]; speechSynthesis.speak=u=>window.__spoken.push([u.voice&&u.voice.name,u.pitch]);"""
errs=[]
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None);c=b.new_context(viewport={"width":400,"height":860});c.add_init_script(MOCK);p=c.new_page();p.on("pageerror",lambda e:errs.append(str(e)))
  p.goto("http://127.0.0.1:8778/index.html")
  p.click('[data-a="setLang"][data-v="en"]'); p.fill("#name","Gabriel"); p.click('[data-a="pickAv"]'); p.click('[data-a="saveProfile"]'); p.click('[data-a="skipTest"]')
  p.click('.nav [data-a="openTalk"]'); p.click('[data-a="openVoices"]')
  txt=p.inner_text(".sheet"); assert "Talia's voice" in txt and "Imani" in txt and "Chilemba" not in txt, txt
  p.click('[data-a="voiceTry"][data-v="2"]'); print("errs", errs, p.evaluate("__spoken"), p.evaluate("typeof A.voiceTry"))
  p.click('[data-a="voicePick"][data-v="2"]'); p.click('[data-a="voiceTone"][data-v="soft"]')
  pass
  print(p.evaluate("S.voice"))
  p.click('[data-a="closeSheet"]'); p.click('[data-a="chooseMode"][data-v="meet"]'); p.click('[data-a="startConvo"][data-v="meet|audio"]'); p.wait_for_timeout(300)
  last=p.evaluate("__spoken[__spoken.length-1]"); print(last); assert "Imani" in last[0] and last[1] in (0.92,)
  b.close()
srv.terminate(); assert not errs, errs; print("VOICE OK")
