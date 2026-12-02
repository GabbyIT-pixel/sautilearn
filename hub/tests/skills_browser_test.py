"""Skills practice: pick Reading, Listening, Writing or Speaking at a level; feedback and level update."""
import os, subprocess, time
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
PROTO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "prototype")
srv = subprocess.Popen(["python3", "-m", "http.server", "8783", "--directory", PROTO], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
MOCK = """window.__say=''; window.SpeechRecognition = window.webkitSpeechRecognition = class {
  start(){ setTimeout(()=>{ if (window.__say){ const r=[{transcript: window.__say, confidence: 0.9}]; r.isFinal=true; window.__say=''; this.onresult && this.onresult({resultIndex:0, results:[r]}); } setTimeout(()=>this.onend && this.onend(), 200); }, 40); }
  stop(){ setTimeout(()=>this.onend && this.onend(), 10); } abort(){} };"""
SH = os.environ.get("SHOTS", "/tmp/"); errs = []
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROME") or None)
        ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
        p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
        p.goto("http://127.0.0.1:8783/index.html")
        p.click('[data-a="setLang"][data-v="en"]'); p.fill("#name", "Gabriel"); p.click('[data-a="pickAv"]'); p.click('[data-a="saveProfile"]'); p.click('[data-a="skipTest"]')
        p.evaluate("S.results = {listen:40, read:45, write:38, speak:36}; save(); go('home')")
        assert p.locator(".mini4 .skbtn").count() == 4, "four skill buttons on Home"
        # Learn tab = skills hub
        p.click('.nav [data-a="openSkills"]'); assert p.locator(".skgrid .skbtn").count() == 4
        assert "Your level: B1" in p.inner_text(".skgrid .sk-read")
        p.screenshot(path=SH + "k-skills.png", full_page=True)

        # READING at B: answer all correctly
        p.click('[data-a="prxOpen"][data-v="read"]'); p.click('[data-a="prxGo"][data-v="B"]')
        n = p.evaluate("PRX.set.qs.length")
        for i in range(n):
            ans = p.evaluate("PRX.set.qs[PRX.i].ans")
            p.click(f'[data-a="prxSel"][data-v="{ans}"]'); p.click('[data-a="prxCheck"]')
            assert "Why:" in p.inner_text(".fb")
            if i == 0: p.screenshot(path=SH + "k-read.png", full_page=True)
            p.click('[data-a="prxNext"]')
        out = p.inner_text("main"); assert f"{n} of {n} correct" in out and "Next steps for you" in out
        assert p.evaluate("PRX.pct") == 67 and "Try the next level" in out
        assert p.evaluate("S.results.read") == round(45 * 0.8 + 67 * 0.2)
        p.screenshot(path=SH + "k-read-done.png", full_page=True)
        # another task gives a different passage
        first = p.evaluate("PRX.set.id"); p.click('.foot [data-a="prxGo"]'); assert p.evaluate("PRX.set.id") != first

        # LISTENING at A, one wrong answer, dictation, exam-style play once
        p.click('[data-a="openSkills"]'); p.click('[data-a="toggleOnce"]')
        p.click('[data-a="prxOpen"][data-v="listen"]'); p.click('[data-a="prxGo"][data-v="A"]')
        p.click('[data-a="prxPlay"][data-v="0.9"]'); p.click('[data-a="prxPlay"][data-v="0.7"]')
        assert "only once" in p.inner_text("#toast") and p.evaluate("PRX.plays") == 1
        for i in range(p.evaluate("PRX.set.qs.length")):
            ans = p.evaluate("PRX.set.qs[PRX.i].ans"); pick = (ans + 1) % 3 if i == 0 else ans
            p.click(f'[data-a="prxSel"][data-v="{pick}"]'); p.click('[data-a="prxCheck"]'); p.click('[data-a="prxNext"]')
        assert p.locator("#prxdict").count() == 1
        p.fill("#prxdict", p.evaluate("PRX.set.dict")); p.click('[data-a="prxDictDone"]')
        out = p.inner_text("main"); assert "You chose:" in out and "100% of the words" in out and "What was said" in out
        p.screenshot(path=SH + "k-listen-done.png", full_page=True)

        # WRITING at B
        p.click('[data-a="openSkills"]'); p.click('[data-a="prxOpen"][data-v="write"]'); p.click('[data-a="prxGo"][data-v="B"]')
        assert p.locator("#prxsend").is_disabled()
        p.fill("#prxtext", "Dear Water Committee,\n\nI am writing because the water point near Block C has been broken for a week. Families now walk far to get water and many children are late for school because they help their mothers. Could you please send someone to repair it soon? My brother he go to school late. i can show the technician the problem.\n\nYours faithfully,\nGabriel")
        p.click("#prxsend"); out = p.inner_text("main")
        assert "Your scores by criterion" in out and "A good answer" in out and out.count("✓") >= 4 and "capital letter" in out
        p.screenshot(path=SH + "k-write-done.png", full_page=True)

        # SPEAKING read-aloud at A, then talk at B
        p.click('[data-a="openSkills"]'); p.click('[data-a="prxOpen"][data-v="speak"]'); p.click('[data-a="prxGo"][data-v="A"]')
        assert p.evaluate("PRX.set.kind") == "read"
        p.evaluate("() => { window.__say = 'My name is Grace. I live in Rwanda. Every morning I walk to school with my friends. My favourite subject is maths.' }")
        p.click('[data-a="prxRecStart"]'); p.wait_for_timeout(500); p.click('[data-a="prxSpeakDone"]')
        out = p.inner_text("main"); assert "Words read correctly" in out and "english" in out.lower(), out[:400]
        p.click('[data-a="openSkills"]'); p.click('[data-a="prxOpen"][data-v="speak"]'); p.click('[data-a="prxGo"][data-v="B"]')
        if p.evaluate("PRX.set.kind") == "read": p.click('.top button') if False else p.evaluate("prxStart('speak','B')")
        p.evaluate("() => { window.__say = 'I really admire my aunt because she started a small business and helped all her children finish school. She taught me never to give up.' }")
        p.click('[data-a="prxRecStart"]'); p.wait_for_timeout(500); p.click('[data-a="prxSpeakDone"]')
        out = p.inner_text("main"); assert "Clear speech" in out and "A good answer" in out
        p.screenshot(path=SH + "k-speak-done.png", full_page=True)
        assert len(p.evaluate("S.mk || []")) >= 1, "writing mistakes go to review"
        # reload mid-task returns to skills hub
        p.evaluate("prxStart('read','A')"); p.reload(); p.wait_for_timeout(400); assert p.locator(".skgrid .skbtn").count() == 4
        b.close()
    assert not errs, errs
    print("SKILLS CHECKS PASSED")
finally:
    srv.terminate()
