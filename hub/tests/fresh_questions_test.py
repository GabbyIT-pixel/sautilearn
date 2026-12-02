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
            for name, pr in [("beginner", 0.15), ("middle", 0.6), ("very strong", 0.97)]:
                p.evaluate("S.seenQ = []; save()")
                runs = []
                for k in range(5):
                    half = k in (1, 3)   # some checks are left half way
                    runs.append(p.evaluate("""([pr, half]) => { newTest(); const ks = [], cores = []; let g = 0;
                      while (T && g++ < 40){ ks.push(qKey(T.cur)); cores.push(qCore(T.cur)); const sk = SK[T.si];
                        T.resp[sk].push({id:T.cur.id, b:T.cur.b, s:Math.random() < pr ? 1 : 0, ans:'x'}); T.done++;
                        if (half && g >= 10){ T = null; break; }
                        if (T.resp[sk].length >= PER_SKILL[sk]){ T.si++; if (T.si >= SK.length){ finishTest(); break; } } setItem(pickNext(SK[T.si])); }
                      return {ks, dup:cores.length - new Set(cores).size}; }""", [pr, half]))
                for r in runs: assert r["dup"] == 0, (name, "a sentence or passage came back in the same check")
                rep = [len(set(runs[i]["ks"]) & set(runs[i + 1]["ks"])) for i in range(4)]
                print(f"{name}: questions repeated from the check before:", rep)
                assert all(x <= 1 for x in rep), (name, rep)
            bad = p.evaluate("""(() => { const bad = []; refreshBank(); BANK.filter(x => x.gen).forEach(it => { T = {si:0, done:0, resp:{listen:[],read:[],write:[],speak:[]}, seen:new Set()}; setItem(it); S.screen = 'test'; render();
                if (it.t === 'fix') T.typed = it.answers[0]; else if (it.opts) T.sel = it.ans; else if (it.t === 'dict') T.typed = it.audio;
                else if (it.t === 'build'){ const left = it.words.map((w, i) => i); T.picked = it.target.split(' ').map(w => { const k = left.findIndex(i => it.words[i] === w); return left.splice(k, 1)[0]; }); } else T.heard = it.say;
                const r = scoreItem(it); if (!(r.s > 0.9)) bad.push([it.t, r.s]); }); return bad; })()""")
            assert not bad, bad
            # the review screen still shows questions made in an earlier session
            ans = p.evaluate("(() => { const it = BANK.find(x => x.gen && x.t === 'fix'); S.review = [{id:9999, s:0, ans:'x', it}]; go('review'); return it.answers[0]; })()")
            assert ans in p.inner_text("main"), ans
            b.close()
        assert not errs, errs
        print("FRESH QUESTION CHECKS PASSED")
    finally:
        srv.terminate()
if __name__ == "__main__":
    main()
