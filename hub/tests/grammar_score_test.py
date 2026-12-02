"""Grammar checking finds typical learner mistakes without flagging correct English, and conversation
scores show the level the answers really showed (simple answers can't get high marks)."""
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "data"))
from grammar_corpus import BAD, BAD2, GOOD, CASES
ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8808
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME); p = b.new_page(); errs = []
            p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html"); p.wait_for_timeout(400)
            chk = lambda xs: p.evaluate("xs => xs.map(s => [s, findMistakes(s, false).map(m => m.fixed)])", xs)
            bad = chk(BAD); bad2 = chk(BAD2); good = chk(GOOD)
            miss = [s for s, f in bad if not f]; miss2 = [s for s, f in bad2 if not f]; fa = [s for s, f in good if f]
            print(f"known mistakes caught {len(BAD)-len(miss)}/{len(BAD)}, new mistakes {len(BAD2)-len(miss2)}/{len(BAD2)}, false alarms {len(fa)}/{len(GOOD)}")
            assert not miss, miss
            assert len(miss2) <= 3, miss2
            assert not fa, fa
            fixes = dict(bad)
            for s, want in [("My brother he go to school every day.", "My brother goes to school every day."), ("He can sings well.", "He can sing well."),
                            ("Did you went to the market?", "Did you go to the market?"), ("I have 19 years.", "I am 19 years old."),
                            ("People is friendly here.", "People are friendly here."), ("My teacher make me to understand.", "My teacher makes me understand.")]:
                assert fixes[s][0] == want, (s, fixes[s])
            # all correct English inside the app: no false alarms
            hits = p.evaluate("""async () => {
              const texts = []; const walk = (o, d) => { if (d > 6 || !o) return; if (typeof o === 'string'){ if (/[a-z]{3,} [a-z]{2,}/i.test(o) && !/[<>{}$]/.test(o)) texts.push(o); return; }
                if (Array.isArray(o)) o.forEach(x => walk(x, d + 1)); else if (typeof o === 'object') for (const k in o){ if (['wrong','why','rw','re','fix','hint'].includes(k)) continue; walk(o[k], d + 1); } };
              walk(BANK.filter(x => x.t !== 'fix'), 0); walk(PRACTICE, 0); walk(CUES, 0); walk(Object.fromEntries(Object.entries(TX).map(([k,v]) => [k, v[0]])), 0);
              try { walk(CONVOS, 0); } catch(e){} try { walk(AI_CONVOS, 0); } catch(e){}
              for (let i = 0; i < 100; i++) ['A','B','C'].forEach(b => walk(LX.buildSet(b), 0));
              walk((await (await fetch('content.json')).json()).listen, 0);
              const sents = [...new Set(texts.flatMap(t => t.split(/(?<=[.!?])\\s+|\\n+/)).map(x => x.trim()).filter(x => x.split(' ').length >= 3))];
              return {n:sents.length, hits:sents.filter(s => findMistakes(s, false).length)}; }""")
            print(f"app sentences checked: {hits['n']}, false alarms: {len(hits['hits'])}")
            assert not hits["hits"], hits["hits"][:10]
            # conversation scores
            out = {}
            for name, lines in CASES.items():
                for lvl in (20, 50):
                    out[(name, lvl)] = p.evaluate("""([lines, lvl]) => {
                      S.profile = {name:'G', av:'🦁'}; S.results = {listen:lvl, read:lvl, write:lvl, speak:lvl}; S.partner = 'f';
                      startConvo('ai-free', 'audio', {}); C.lv = levelOf(lvl);
                      for (const l of lines){ C.log.push({who:'me', text:l, how:'typed', step:C.step, q:'Tell me more.'}); C.log.push({who:'them', text:'Can you tell me more?'}); }
                      const a = analyzeConvo(); return {score:a.score, lv:levelOf(a.score), capped:a.capped, errs:a.errs}; }""", [lines, lvl])
                    print(f"  {name:18s} learner {lvl}%: {out[(name, lvl)]}")
            for lvl in (20, 50):
                assert out[("simple correct", lvl)]["lv"] == "A1" and out[("simple, mistakes", lvl)]["lv"] == "A1"
                assert out[("longer, mistakes", lvl)]["lv"] in ("A1", "A2"), out[("longer, mistakes", lvl)]
                assert out[("longer, mistakes", lvl)]["errs"] >= 8
                assert out[("strong B2", lvl)]["score"] > out[("longer, mistakes", lvl)]["score"] + 25
            assert out[("strong B2", 20)]["capped"] is True and out[("strong B2", 20)]["lv"] == "B1"   # a simple chat can't prove B2
            assert out[("strong B2", 50)]["lv"] == "B2"
            # the feedback screen explains the score honestly
            p.evaluate("S.convo=null; startConvo('ai-free','audio',{}); C.lv='A2'; [" + ",".join(repr(x) for x in CASES["strong B2"]) + "].forEach(l => { C.log.push({who:'me', text:l, how:'typed', step:0, q:'?'}); C.log.push({who:'them', text:'Tell me more.'}); }); finishConvo()")
            p.wait_for_timeout(600)
            txt = p.inner_text("main"); assert "B1 · 50%" in txt and "can show at most B1" in txt and "mistake" in txt, txt[:600]
            p.screenshot(path="/tmp/honest_feedback.png")
            b.close()
            assert not errs, errs
        print("GRAMMAR AND HONEST SCORING CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
