"""Streak, daily goal, rest days and spaced mistake review."""
import subprocess, time
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
srv = subprocess.Popen(["python3", "-m", "http.server", "8776", "--directory", __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..", "..", "prototype")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
errs = []; SH = __import__("os").environ.get("SHOTS", "/tmp/")
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=__import__("os").environ.get("CHROME") or None)
        p = b.new_context(viewport={"width": 400, "height": 860}).new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
        p.goto("http://127.0.0.1:8776/index.html")
        p.click('[data-a="setLang"][data-v="en"]'); p.fill("#name", "Gabriel"); p.click('[data-a="pickAv"]'); p.click('[data-a="saveProfile"]'); p.click('[data-a="skipTest"]')
        p.evaluate("go('home')"); assert "Start your streak today" in p.inner_text(".habit")
        # one activity starts the streak and earns points
        p.evaluate("earn(10)"); p.evaluate("render()")
        h = p.inner_text(".habit"); assert "1-day streak" in h and "10 of 20" in h, h
        # yesterday active -> today extends
        p.evaluate("S.habit.last = new Date(Date.now()-86400000).toISOString().slice(0,10); S.habit.streak = 6; S.habit.rest = 1; earn(5)")
        assert p.evaluate("S.habit.streak") == 7 and p.evaluate("S.habit.rest") == 2, "7 days earns a rest day"
        # missed 2 days with 2 rest days -> streak safe
        p.evaluate("S.habit.last = new Date(Date.now()-3*86400000).toISOString().slice(0,10); checkStreak()")
        assert p.evaluate("S.habit.streak") == 7 and p.evaluate("S.habit.rest") == 0
        p.evaluate("render()"); assert "rest day kept your streak" in p.inner_text(".habit")
        # missed 3 days with none left -> reset
        p.evaluate("S.habit.last = new Date(Date.now()-4*86400000).toISOString().slice(0,10); checkStreak()")
        assert p.evaluate("S.habit.streak") == 0
        # daily goal options
        p.click('[data-a="openGoal"]'); p.click('[data-a="setGoal"][data-v="40"]'); assert p.evaluate("S.habit.goal") == 40
        # mistakes collected from a writing task flow into review
        p.evaluate("""addMistakes([{orig:'He go to school every day.', fixed:'He goes to school every day.', why:['After he, add -s.','Nyuma ya he, ongeraho -s.'], key:'3rd'},
                                  {orig:'i like rice', fixed:'I like rice', why:['x','x'], key:'capitals'},
                                  {orig:'I have 19 years.', fixed:'I am 19 years old.', why:['Use be for age.','Koresha be ku myaka.'], key:'age'}], 'Write a message'); go('home')""")
        assert p.evaluate("S.mk.length") == 2, "capital-letter-only mistakes are skipped"
        assert "2 to review today" in p.inner_text("main")
        p.screenshot(path=SH + "h-home.png", full_page=True)
        p.click('[data-a="openReview"]')
        p.fill("#rvtext", "He goes to school every day"); p.click('[data-a="reviewCheck"]'); assert "Correct" in p.inner_text(".fb")
        p.screenshot(path=SH + "h-review.png", full_page=True)
        p.click('[data-a="reviewNext"]')
        p.fill("#rvtext", "I have 19 years old"); p.click('[data-a="reviewCheck"]'); assert "I am 19 years old." in p.inner_text(".fb")
        p.click('[data-a="reviewNext"]'); assert "1 of 2 correct" in p.inner_text("main")
        due = p.evaluate("S.mk.map(m => [m.box, m.due])")
        today = p.evaluate("today()")
        assert due[0][0] == 1 and due[0][1] > today and due[1][0] == 0 and due[1][1] > today, due
        p.click('[data-a="reviewEnd"]'); assert "No mistakes to review today" in p.inner_text("main")
        b.close()
    assert not errs, errs
    print("HABIT CHECKS PASSED")
finally:
    srv.terminate()
