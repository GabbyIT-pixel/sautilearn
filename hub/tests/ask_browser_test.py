from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
import subprocess,time
srv=subprocess.Popen(["python3","-m","http.server","8780","--directory",__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
errs=[]
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None);p=b.new_page();p.on("pageerror",lambda e:errs.append(str(e)));p.goto("http://127.0.0.1:8780/index.html")
  p.evaluate("S.profile={name:'Gabriel'}; S.partner='f'; startConvo('any','audio',{topic:'friendship'}); C.step=6; S.screen='convo'; render()")
  def say(t):
    p.evaluate("t => learnerSays(t, 'typed')", t); p.wait_for_timeout(200); return p.evaluate("C.log[C.log.length-1].text")
  print("A", say("Can you give me advice on how to get a job?"))
  r = say("I want you to advice me on how could I get a girl friend"); assert "becoming real friends" in r, r
  print("B", say("What is the capital of Japan?"))
  print("step", p.evaluate("C.step"))
  # simulate the on-phone AI
  p.evaluate("""LAI = {state:'ready', engine:{chat:{completions:{create: async (o) => { window.__lastPrompt = o.messages; return {choices:[{message:{content:'[smile] The capital of Japan is Tokyo. Have you ever wanted to visit Asia?'}}]}; }}}}}""")
  print("C", say("What is the capital of Japan?")); p.wait_for_timeout(300); print("C2", p.evaluate("C.log[C.log.length-1].text"))
  print("prompt has rule:", "ANY subject" in p.evaluate("__lastPrompt[0].content"))
  print("step", p.evaluate("C.step"))
  # open AI convo uses local engine
  p.evaluate("C=null; startConvo('ai-free','audio',{topic:''}); S.screen='convo'")
  p.evaluate("learnerSays('How can I improve my English quickly?','typed')"); p.wait_for_timeout(400)
  print("D", p.evaluate("C.log[C.log.length-1].text"))
  p.evaluate("go('talk')"); print("talk AI section:", "Open conversations" in p.inner_text("main"), "Smart conversations are on" in p.inner_text("main"))
  b.close()
srv.terminate(); assert not errs, errs; print("ASK CHECKS PASSED")
