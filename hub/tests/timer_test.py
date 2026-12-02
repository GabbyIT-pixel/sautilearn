"""Every part has a time limit: level-check sections and skills practice end when time runs out."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "prototype")
PORT = 8798
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME)
            p = b.new_page(viewport={"width": 400, "height": 860})
            p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html"); p.wait_for_timeout(300)
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.screen='testIntro'; render()")
            assert "min" in p.inner_text("main") and "international" in p.inner_text("main")
            p.click('[data-a="startTest"]'); p.wait_for_timeout(300)
            assert p.locator("#tclock").count() == 1, "clock not shown in level check"
            print("level check clock:", p.inner_text("#tclock"))
            # each question has its own short timer: when it runs out the test moves on
            sec = p.evaluate("(T.secEnd - Date.now()) / 1000"); assert sec <= p.evaluate("ITEM_SEC[T.cur.t]"), sec
            p.evaluate("if (T.order) T.sel = T.order[0]; else T.typed = 'x'; testNext()")
            for k in range(30):
                if p.evaluate("S.screen") != "test": break
                p.evaluate("T.secEnd = Date.now() - 10"); p.wait_for_timeout(1150)
            assert p.evaluate("S.screen") in ("results", "review"), p.evaluate("S.screen")
            res = p.evaluate("S.results"); print("results after time-outs:", res)
            assert all(v == v and v is not None for v in res.values())
            assert res["speak"] <= 30 and res["write"] <= 30, res

            # practice: writing ends when time is up and the text written so far is marked
            p.evaluate("S.screen='home'; render(); prxStart('write','B')"); p.wait_for_timeout(200)
            assert p.locator("#prxclock").count() == 1
            assert "8:00" in p.inner_text("#prxclock") or "7:5" in p.inner_text("#prxclock"), p.inner_text("#prxclock")
            p.fill("#prxtext", "I think young people should learn English because it helps them find work")
            p.evaluate("PRX.end = Date.now() + 1100"); p.wait_for_timeout(1500)
            assert p.locator("#prxclock.warn").count() == 1   # last minute turns red
            p.wait_for_timeout(1200)
            assert p.evaluate("S.screen") == "prxDone", p.evaluate("S.screen")
            txt = p.inner_text("main"); assert "Time ran out" in txt, txt[:300]
            print("writing time-up ok, score", p.evaluate("PRX.pct"))
            # practice: reading with nothing answered
            p.evaluate("prxStart('read','A')"); p.wait_for_timeout(200)
            p.evaluate("PRX.end = Date.now() - 10"); p.wait_for_timeout(1300)
            assert p.evaluate("S.screen") == "prxDone" and p.evaluate("PRX.extra.right") == 0
            # practice: reading finished in time shows the time used
            p.evaluate("prxStart('read','B')"); p.wait_for_timeout(200)
            p.evaluate("PRX.end -= 65000; prxFinish()"); p.wait_for_timeout(200)
            assert "You finished in 1:0" in p.inner_text("main"), p.inner_text("main")[:300]
            # speaking practice is timed too, leaving stops the clock
            p.evaluate("prxStart('speak','B')"); p.wait_for_timeout(200)
            assert p.locator("#prxclock").count() == 1
            p.click('[data-a="openSkills"]') if p.locator('[data-a="openSkills"]').count() else p.evaluate("A.openSkills()")
            p.wait_for_timeout(1300); assert p.evaluate("S.screen") == "skills"
            p.screenshot(path="/tmp/timer.png")
            b.close()
        assert not errs, errs
        print("TIMER CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
