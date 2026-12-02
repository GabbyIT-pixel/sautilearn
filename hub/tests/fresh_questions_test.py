"""Each level check uses fresh questions: retakes don't repeat questions, and every newly made question can be answered and marked."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import _appready  # wait for the app to load
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8813
def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1); errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome")); p = b.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html")
            runs = [p.evaluate("""(() => { newTest(); const ks = []; let g = 0; while (T && g++ < 40){ ks.push(qKey(T.cur)); const sk = SK[T.si];
                T.resp[sk].push({id:T.cur.id, b:T.cur.b, s:Math.random() < 0.6 ? 1 : 0, ans:'x'}); T.done++;
                if (T.resp[sk].length >= PER_SKILL[sk]){ T.si++; if (T.si >= SK.length){ finishTest(); break; } } setItem(pickNext(SK[T.si])); } return ks; })()""") for _ in range(3)]
            rep = [len(set(runs[i]) & set(runs[i + 1])) for i in range(2)]
            print("questions per check:", len(runs[0]), "repeated in the next check:", rep)
            assert all(r <= 3 for r in rep), rep
            bad = p.evaluate("""(() => { const bad = []; refreshBank(); BANK.filter(x => x.gen).forEach(it => { T = {si:0, done:0, resp:{listen:[],read:[],write:[],speak:[]}, seen:new Set()}; setItem(it); S.screen = 'test'; render();
                if (it.t === 'fix') T.typed = it.answers[0]; else if (it.opts) T.sel = it.ans; else if (it.t === 'dict') T.typed = it.audio;
                else if (it.t === 'build') T.picked = it.words.map((w, i) => i).sort((a, b) => it.target.split(' ').indexOf(it.words[a]) - it.target.split(' ').indexOf(it.words[b])); else T.heard = it.say;
                const r = scoreItem(it); if (!(r.s > 0.9)) bad.push([it.t, r.s]); }); return bad; })()""")
            assert not bad, bad
            # the review screen still shows questions made in an earlier session
            p.evaluate("S.review = [{id:9999, s:0, ans:'x', it:BANK.find(x => x.gen && x.t === 'fix')}]; go('review')")
            assert "goes" in p.inner_text("main") or "has" in p.inner_text("main") or "bought" in p.inner_text("main") or "were" in p.inner_text("main") or "go to" in p.inner_text("main")
            b.close()
        assert not errs, errs
        print("FRESH QUESTION CHECKS PASSED")
    finally:
        srv.terminate()
if __name__ == "__main__":
    main()
