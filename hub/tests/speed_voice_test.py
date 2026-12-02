from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
import subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8791","--directory",__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
errs=[]
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None)
  # 1. male voice
  for voices,label in [("[{name:'English United States',lang:'en_US'},{name:'English United Kingdom',lang:'en_GB'}]","no male voice"),
                       ("[{name:'en-us-x-iog-local',lang:'en-US'},{name:'en-us-x-iom-local',lang:'en-US'}]","android voices"),
                       ("[{name:'Microsoft Jenny Online (Natural) - English (United States)',lang:'en-US'},{name:'Microsoft Christopher Online (Natural) - English (United States)',lang:'en-US'}]","edge")]:
    c=b.new_context(); c.add_init_script(f"window.speechSynthesis.getVoices=()=>{voices};"); p=c.new_page(); p.goto("http://localhost:8791/index.html")
    r=p.evaluate("() => { C={partner:'m', id:'any'}; const u={rate:1}; partnerVoice(u); const out=[u.voice&&u.voice.name, u.pitch]; C={partner:'f', id:'any'}; const v={rate:1}; partnerVoice(v); C=null; return [out,[v.voice&&v.voice.name, v.pitch]]; }")
    print(label, "-> Rowan", r[0], "| Talia", r[1]); c.close()
    assert r[0][1] <= 0.95 and (r[0][0] is None or "Jenny" not in r[0][0] and "iog" not in r[0][0]), "Rowan must never use a woman's voice"
    if label == "no male voice": assert r[0][1] < 0.7, "deeper voice when no man's voice exists"
  # 2. slow mobile network: first and second open
  c=b.new_context(viewport={"width":400,"height":800}); p=c.new_page(); p.on("pageerror",lambda e:errs.append(str(e)))
  cdp=c.new_cdp_session(p); cdp.send("Network.enable")
  cdp.send("Network.emulateNetworkConditions",{"offline":False,"latency":400,"downloadThroughput":400*1024/8,"uploadThroughput":200*1024/8})
  t=time.time(); p.goto("http://localhost:8791/index.html", wait_until="domcontentloaded"); p.wait_for_selector('[data-a="setLang"]'); t1=time.time()-t
  p.wait_for_timeout(4000)
  t=time.time(); p.reload(wait_until="domcontentloaded"); p.wait_for_selector('[data-a="setLang"]'); t2=time.time()-t
  print(f"slow 3G: first open {t1:.1f}s, second open {t2:.2f}s; offlineReady={p.evaluate('S.offlineReady')}")
  srv.terminate(); time.sleep(0.5); c.set_offline(True)
  p.reload(); p.wait_for_selector('[data-a="setLang"]'); p.evaluate("S.profile={name:'G',av:'🦁'}; S.partner='m'; go('talk')"); p.wait_for_timeout(500)
  print("offline: talk photo loaded =", p.evaluate("[...document.querySelectorAll('.pphoto')].every(i=>i.complete&&i.naturalWidth>0)"))
  b.close()
assert t2 < 1.5 and not errs, (t2, errs); print("SPEED, OFFLINE AND VOICE OK")
