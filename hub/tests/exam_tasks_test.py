"""New exam-style tasks in reading (True/False/Not Given, gap fill, headings, missing sentence),
writing (IELTS Task 1 chart, Duolingo two-part writing) and speaking (questions heard once, timed answers)."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8810
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
MOCK = """window.__spoken = []; window.__say = 'I think young people find it hard because they need to work and help their families, for example my cousin left school to sell tomatoes.';
const fakeSynth = {speak(u){ window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }, cancel(){}, getVoices(){ return [{name:'Google UK English Female', lang:'en-GB'}, {name:'Google UK English Male', lang:'en-GB'}]; }, addEventListener(){}, speaking:false};
Object.defineProperty(window, 'speechSynthesis', {value: fakeSynth, configurable:true}); window.SpeechSynthesisUtterance = function(t){ this.text = t; };
function FakeSR(){} FakeSR.prototype.start = function(){ const me = this; setTimeout(() => { me.onresult && me.onresult({resultIndex:0, results:[Object.assign([{transcript:window.__say, confidence:0.9}], {isFinal:true})]}); }, 30); };
FakeSR.prototype.stop = function(){ this.onend && this.onend(); }; FakeSR.prototype.abort = function(){};
window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;"""

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1); errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME); ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html"); p.wait_for_timeout(300)
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:50,read:50,write:50,speak:50}; save(); go('skills')")
            # ---- reading: every set, all answers right then a T/F/NG + gap check
            for band in ("A", "B", "C"):
                for st in p.evaluate(f"PRACTICE.read.{band}"):
                    p.evaluate(f"prxStart('read', '{band}'); PRX.set = PRACTICE.read.{band}.find(x => x.id === '{st['id']}'); PRX.i = 0; render()")
                    for i, q in enumerate(st["qs"]):
                        if "gap" in q: p.fill("#prxgap", q["gap"][-1])
                        else: p.click(f'[data-a="prxSel"][data-v="{q["ans"]}"]')
                        p.click('[data-a="prxCheck"]'); assert p.evaluate("PRX.fb") == "good", (st["id"], q["q"])
                        p.click('[data-a="prxNext"]')
                    assert p.evaluate("S.screen") == "prxDone" and p.evaluate("PRX.extra.right") == len(st["qs"])
                    kinds = {("gap" if "gap" in q else "tfng" if q.get("opts") == ["True", "False", "Not Given"] else "mc") for q in st["qs"]}
                    print("reading", st["id"], len(st["qs"]), "questions", sorted(kinds), "->", p.evaluate("PRX.pct"))
            p.evaluate("prxStart('read','C'); PRX.set = PRACTICE.read.C.find(x => x.id === 'rC3'); PRX.i = 0; render()")
            assert p.locator(".gapmark").count() == 1
            p.evaluate("prxStart('read','B'); PRX.set = PRACTICE.read.B.find(x => x.id === 'rB2'); PRX.i = 5; render()")
            p.fill("#prxgap", "15 March"); p.click('[data-a="prxCheck"]'); assert p.evaluate("PRX.fb") == "no" and "14 March" in p.inner_text("main")
            # ---- writing: chart task shows a chart; two-part task asks a follow-up
            p.evaluate("prxStart('write','B'); PRX.set = PRACTICE.write.B.find(x => x.id === 'wB3'); render()")
            assert p.locator(".chartfig svg rect").count() == 4; p.screenshot(path="/tmp/chart_task.png")
            p.fill("#prxtext", "The bar chart shows how 500 young people travel to school. Overall, the majority walk. 58% walk, which is much more than the 22% who cycle. Only 12% take the bus and the smallest group, 8%, go by motorbike. In general walking and cycling are the main ways.")
            p.evaluate("document.getElementById('prxsend').disabled = false"); p.click('[data-a="prxSubmit"]')
            covered = p.evaluate("PRX.extra.cov"); print("chart points covered:", covered, "->", p.evaluate("PRX.pct")); assert all(covered), covered
            p.evaluate("prxStart('write','C'); PRX.set = PRACTICE.write.C.find(x => x.id === 'wC3'); render()")
            p.fill("#prxtext", "In my opinion young refugees should be free to choose, because a trade gives money quickly. However, university opens doors, for example to nursing jobs. I believe both are useful.")
            p.evaluate("document.getElementById('prxsend').disabled = false"); p.click('[data-a="prxSubmit"]')
            assert "Follow-up question" in p.inner_text("main") and p.evaluate("PRX.mins") == 3 and p.evaluate("S.screen") == "prx"
            p.fill("#prxtext", "Organisations could offer scholarships that pay for transport, because fees are not the only problem.")
            p.evaluate("document.getElementById('prxsend').disabled = false"); p.click('[data-a="prxSubmit"]')
            cov = p.evaluate("PRX.extra.cov"); print("two-part writing points:", cov); assert len(cov) == 6 and all(cov), cov
            # ---- speaking: questions heard once, not shown, timed answers
            p.evaluate("prxStart('speak','C'); PRX.set = PRACTICE.speak.C.find(x => x.id === 'sC2'); PRX.typed = false; render()")
            p.evaluate("window.__spoken = []"); p.click('[data-a="prxInterGo"]')
            says = ["I think young people find it hard because they need to work and help their families, for example my cousin left school to sell tomatoes.",
                    "In my view the government should pay most of the fees, because education helps the whole country and families are poor.",
                    "Technology will change learning because students will study online with phones and apps at any time.",
                    "Good schools are more important because educated people get better jobs and understand health better."]
            for i in range(4):
                p.evaluate("s => window.__say = s", says[i])
                p.wait_for_function("PRX.stage === 'answer'", timeout=5000)
                q = p.evaluate("PRX.set.iq[PRX.iqI]")
                assert q in p.evaluate("window.__spoken") and q not in p.inner_text("main"), "question heard, not shown"
                left = p.evaluate("(PRX.end - Date.now()) / 1000"); assert 40 < left <= 45, left
                p.wait_for_timeout(150)
                if i == 2: p.evaluate("PRX.end = Date.now() - 5"); p.wait_for_timeout(1300)   # time runs out: moves on by itself
                else: p.click('[data-a="prxInterNext"]')
            p.wait_for_function("S.screen === 'prxDone'", timeout=5000)
            print("interactive speaking ->", p.evaluate("PRX.pct"), p.evaluate("PRX.extra.cov"))
            assert p.evaluate("PRX.ians.length") == 4 and all(p.evaluate("PRX.extra.cov"))
            assert "Why do you think some young people" in p.inner_text("main")
            b.close()
        assert not errs, errs
        print("EXAM TASK CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
