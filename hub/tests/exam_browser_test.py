"""Exam skills: criteria calibration, Build a sentence, Speak for 2 minutes, Write a message, readiness card."""
import subprocess, time, json
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
srv = subprocess.Popen(["python3", "-m", "http.server", "8773", "--directory", __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
MOCK = """window.__say=''; window.SpeechRecognition = window.webkitSpeechRecognition = class {
  start(){ setTimeout(()=>{ if (window.__say){ const r=[{transcript: window.__say, confidence: 0.88}]; r.isFinal=true; window.__say=''; this.onresult && this.onresult({resultIndex:0, results:[r]}); } setTimeout(()=>this.onend && this.onend(), 200); }, 40); }
  stop(){ setTimeout(()=>this.onend && this.onend(), 10); } abort(){} };"""
errs = []
SH = __import__("os").environ.get("SHOTS", "/tmp/")
SAMPLES = {
 "A1": ["I like rice.", "I play football.", "My name is Grace.", "I live in camp."],
 "A2": ["Yesterday I went to the market with my mother.", "We bought tomatoes and bananas.", "It was very hot but I was happy."],
 "B1": ["I think learning English is important because it helps me find a job.", "When I was younger, I did not have a teacher, so I studied alone with old books.", "However, now I can practise every day with my phone."],
 "C1": ["I partly agree with Amina, but I would argue that the most effective approach combines both.", "Online lessons are flexible, which matters considerably here, since many of us support our families during the day.", "Nevertheless, as Patrick suggests, sustaining motivation is the genuine obstacle; when I studied independently last year, I abandoned my course within weeks because nobody monitored my progress.", "Consequently, I believe the camp should combine online practice with brief weekly classes where a facilitator keeps everyone accountable."],
}
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None)
        ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
        p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
        p.goto("http://127.0.0.1:8773/index.html")
        # 1. calibration of the four criteria
        prev = -1
        for lv, texts in SAMPLES.items():
            for mode in ("write", "speak"):
                rc = p.evaluate("([t, m]) => rateCriteria({texts:t, mode:m, task:1, org:0.7, wpm: m==='speak' ? ({A1:50,A2:75,B1:100,C1:135})[document.title && 'x' && arguments] : null})", [texts, mode]) if False else \
                     p.evaluate("([t, m, w]) => rateCriteria({texts:t, mode:m, task:1, org:0.7, wpm:w, conf:0.85})", [texts, mode, {"A1": 50, "A2": 75, "B1": 100, "C1": 135}[lv] if mode == "speak" else None])
                print(f"  {lv} {mode:5} -> {rc['lv']} {rc['pct']}%", {c['k']: c.get('pct') for c in rc['crit']})
                if mode == "write":
                    assert rc["pct"] > prev, f"{lv} should score higher than the level below"
                    prev = rc["pct"]
        lvs = {lv: p.evaluate("t => rateCriteria({texts:t, mode:'write', org:0.6}).lv", t) for lv, t in SAMPLES.items()}
        order = ["A1", "A2", "B1", "B2", "C1", "C2"]
        for lv, got in lvs.items():
            assert abs(order.index(got) - order.index(lv)) <= 1, f"{lv} text rated {got}"
        # readiness estimates
        est = p.evaluate("[examEst(10), examEst(40), examEst(60), examEst(76), examEst(95)]")
        print("  estimates", est)
        assert est[0]["ielts"] == "below 4.0" and est[0]["toefl"] in ("1", "1.5")
        assert est[2]["lv"] == "B2" and 5.5 <= float(est[2]["ielts"]) <= 6.5 and est[2]["toefl"] in ("4", "4.5")
        assert est[4]["lv"] == "C2" and float(est[4]["ielts"]) >= 8.5 and est[4]["toefl"] == "6"

        # onboarding with a B1 learner
        p.click('[data-a="setLang"][data-v="en"]'); p.fill("#name", "Gabriel"); p.click('[data-a="pickAv"]'); p.click('[data-a="saveProfile"]'); p.click('[data-a="skipTest"]')
        p.evaluate("S.results = {listen:48, read:45, write:40, speak:38}; save(); go('home')")
        p.click('[data-a="openExam"]'); p.wait_for_selector("text=Exam readiness")
        txt = p.inner_text("main"); assert "IELTS" in txt and "TOEFL" in txt and "not an official score" in txt
        p.screenshot(path=SH + "x-exam.png", full_page=True)

        # 2. Build a sentence: 6 adaptive items, answer all correctly
        p.click('[data-a="bsStart"]')
        levels = []
        for i in range(6):
            it = p.evaluate("BUILD[BS.cur]"); levels.append(it["lv"])
            for k in range(len(it["w"])):
                p.locator(f'[data-a="bsPick"][data-v="{k}"]').click()
            p.click('[data-a="bsCheck"]'); assert "Correct" in p.inner_text(".fb")
            if i == 0: p.screenshot(path=SH + "x-bs.png", full_page=True)
            p.click('[data-a="bsNext"]')
        print("  build path", levels)
        assert levels[0] == "B1" and levels[-1] == "C1", levels
        assert "6 of 6" in p.inner_text("main")
        p.click('.foot [data-a="examBack"]')
        # a wrong answer lowers the level
        p.click('[data-a="bsStart"]'); it = p.evaluate("BUILD[BS.cur]"); n = len(it["w"])
        for k in reversed(range(n)): p.locator(f'[data-a="bsPick"][data-v="{k}"]').click()
        p.click('[data-a="bsCheck"]'); assert "Not quite" in p.inner_text(".fb"); p.click('[data-a="bsNext"]')
        assert p.evaluate("BUILD[BS.cur].lv") == "A2"
        p.click('[data-a="examBack"]')

        # 3. Speak for 2 minutes
        p.click('[data-a="ltStartCard"]'); p.wait_for_selector("#ltnotes")
        assert "Describe a person who has helped you" in p.inner_text(".cue")
        assert p.inner_text("#ltclock") in ("1:00", "0:59")
        p.fill("#ltnotes", "teacher Claire, school, taught me English, grateful")
        p.wait_for_timeout(1200); assert p.inner_text("#ltclock") in ("0:59", "0:58")
        p.screenshot(path=SH + "x-lt-prep.png", full_page=True)
        p.evaluate("""() => { window.__say = "I want to talk about my teacher Claire who helped me a lot when I arrived in the camp. I have known her since 2021 because she taught English at our school. She gave me old books and showed me how to practise every day, so my English improved quickly. I felt very grateful and proud, and I still thank her when I see her." }""")
        p.click('[data-a="ltGo"]'); p.wait_for_timeout(900)
        assert "teacher Claire" in p.inner_text("#ltlive")
        p.screenshot(path=SH + "x-lt-talk.png", full_page=True)
        p.wait_for_timeout(1200)
        p.click('[data-a="ltEnd"]'); p.wait_for_selector("text=Your scores by criterion")
        out = p.inner_text("main"); p.screenshot(path=SH + "x-lt-done.png", full_page=True)
        assert out.count("✓") >= 4, "all four points should be covered"
        assert "Clear speech" in out and "Use the microphone" not in out, "confidence should give a clear-speech score"
        lt = p.evaluate("LT.rc"); print("  long turn", lt["lv"], lt["pct"], {c['k']: c.get('pct') for c in lt['crit']})
        assert lt["lv"] in ("A2", "B1", "B2"), lt
        assert p.evaluate("S.exam.lt.pct") == lt["pct"]
        p.click('.foot [data-a="examBack"]')
        assert "Last time" in p.inner_text("main")

        # 4. Write a message (no Hub here)
        p.click('[data-a="wtStart"]'); p.wait_for_selector("#wttext")
        assert "Missed class" in p.inner_text(".cue")
        assert p.locator("#wtsend").is_disabled()
        p.fill("#wttext", "Dear Mr Habimana,\n\nI am sorry i missed the class yesterday because I was sick and I had to go to the clinic. Could you tell me which pages I should study for homework? I will come back on Monday, and I will copy the notes from my friend Aline before the next lesson.\n\nThank you for your help.\n\nYours sincerely,\nGabriel")
        assert "words (aim for 60–110)" in p.inner_text("#wtwc")
        p.click("#wtsend"); p.wait_for_selector("text=Answering the task")
        out = p.inner_text("main"); p.screenshot(path=SH + "x-wt-done.png", full_page=True)
        wt = p.evaluate("WT.rc"); print("  writing", wt["lv"], wt["pct"], {c['k']: c.get('pct') for c in wt['crit']})
        task = next(c for c in wt["crit"] if c["k"] == "task"); org = next(c for c in wt["crit"] if c["k"] == "org")
        assert task["pct"] >= 90 and org["pct"] >= 60, wt
        assert "Yours sincerely" in out and "A good answer" in out
        assert "capital letter" in out, "lowercase i should be corrected"
        # an off-task short answer scores lower on task
        p.click('[data-a="wtStart"]'); p.wait_for_selector("#wttext")
        p.fill("#wttext", "hello teacher i like football very much and music too"); p.click("#wtsend"); p.wait_for_selector("text=Answering the task")
        wt2 = p.evaluate("WT.rc"); t2 = next(c for c in wt2["crit"] if c["k"] == "task")
        assert t2["pct"] < 40 and wt2["pct"] < wt["pct"], wt2

        # 5. results screen shows readiness; reload mid-task returns to exam list
        p.click('[data-a="wtStart"]'); p.reload(); p.wait_for_timeout(500)
        assert "Exam skills" in p.inner_text(".top")
        b.close()
    assert not errs, errs
    print("EXAM CHECKS PASSED")
finally:
    srv.terminate()
