"""Every part of the app shows clear feedback: what was said or written (mistakes marked), the corrected
version, what to do for full marks, and a full-marks answer. No exam brand names appear anywhere."""
import os, re, subprocess, time, sys
from playwright.sync_api import sync_playwright
import _appready  # wait for the app to load
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8811
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
MOCK = """window.__spoken = [];
const fakeSynth = {speak(u){ window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }, cancel(){}, getVoices(){ return [{name:'Google UK English Female', lang:'en-GB'}]; }, addEventListener(){}, speaking:false};
Object.defineProperty(window, 'speechSynthesis', {value: fakeSynth, configurable:true}); window.SpeechSynthesisUtterance = function(t){ this.text = t; };"""
BRANDS = re.compile(r"ielts|toefl|duolingo", re.I)

def fm_ok(p, where, need_model=True):
    html = p.inner_html("main"); txt = p.inner_text("main")
    assert "How to get full marks" in txt or "For full marks" in txt, (where, txt[:400])
    assert "<del>" in html and "<ins>" in html, (where, "mistakes and corrections are marked")
    if need_model: assert "revised for full marks" in txt or "For full marks" in txt or "should have read" in txt, where
    assert not BRANDS.search(txt), (where, BRANDS.search(txt).group(0))
    print("ok:", where)

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1); errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME); ctx = b.new_context(viewport={"width": 400, "height": 900}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html")
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:50,read:50,write:50,speak:50}; save(); go('skills')")
            # writing practice
            p.evaluate("prxStart('write','B'); PRX.set = PRACTICE.write.B.find(x => x.id === 'wB1'); render()")
            p.fill("#prxtext", "dear committee. the water point near my house is broken. my mother she go far to get water and the childrens are tired. please send someone.")
            p.evaluate("document.getElementById('prxsend').disabled = false"); p.click('[data-a="prxSubmit"]')
            fm_ok(p, "writing practice"); t = p.inner_text("main")
            assert "Add this point" in t and "add: say how long" in t and "Yours sincerely" in t and "water point near my house is broken" in t, t[:1200]
            assert "Dear Water Committee" not in t, "no unrelated model answer"
            assert "My mother goes" in t and "children are" in t, "corrected sentence"
            p.screenshot(path="/tmp/fm_write.png", full_page=True)
            # speaking: talk (typed)
            p.evaluate("prxStart('speak','B'); PRX.set = PRACTICE.speak.B.find(x => x.kind === 'talk'); PRX.typed = true; PRX.stage = 'qs'; render()")
            p.fill("#prxtext", "I admire my aunt. She have a small shop and she help many people in the camp."); p.click('[data-a="prxSpeakDone"]'); p.wait_for_function("S.screen === 'prxDone'", timeout=5000)
            fm_ok(p, "speaking talk"); assert p.locator('[data-a="fmHear"]').count() == 1
            # speaking: questions heard once
            p.evaluate("prxStart('speak','A'); PRX.set = PRACTICE.speak.A.find(x => x.kind === 'inter'); PRX.typed = true; render()")
            p.click('[data-a="prxInterGo"]')
            for ans in ["i live in camp with my mother", "I like play football", "my friend he is Eric", "last weekend i go to church"]:
                p.wait_for_function("PRX.stage === 'answer'"); p.fill("#prxtext", ans); p.click('[data-a="prxInterNext"]')
            p.wait_for_function("S.screen === 'prxDone'")
            fm_ok(p, "speaking questions"); assert p.locator('[data-a="fmHearI"]').count() == 4 and "I live in camp with my mother" in p.inner_text("main") and "I like playing football" in p.inner_text("main")
            # read aloud
            p.evaluate("prxStart('speak','A'); PRX.set = PRACTICE.speak.A.find(x => x.kind === 'read'); PRX.typed = true; PRX.stage = 'qs'; render()")
            p.fill("#prxtext", "My name is Grace. I live in Rwanda. Every morning I walk to school."); p.click('[data-a="prxSpeakDone"]'); p.wait_for_function("S.screen === 'prxDone'", timeout=5000)
            fm_ok(p, "read aloud"); assert "Practise these words" in p.inner_text("main")
            # 2-minute talk (exam skills)
            p.evaluate("ltNew(); LT.typed = true; ltStart(); S.screen = 'lt'; render()")
            p.fill("#lttype", "My favourite food is rice. I eats it every day. It is more good than beans."); p.evaluate("ltStop()")
            fm_ok(p, "2-minute talk"); assert "I eat it every day" in p.inner_text("main") and "better than beans" in p.inner_text("main")
            # exam writing task
            p.evaluate("WT = {task:0, text:'', stage:'write'}; S.screen = 'wt'; render()")
            p.fill("#wttext", "hi eric. you want come to watch football with me. we meet at field. bring water"); p.evaluate("document.getElementById('wtsend').disabled = false"); p.click('[data-a="wtSend"]')
            p.wait_for_function("S.screen === 'wtDone'", timeout=10000); fm_ok(p, "exam writing")
            # conversation: every answer gets a full-marks version
            p.evaluate("S.convo=null; startConvo('ai-free','audio',{}); C.lv='A2'")
            for l in ["yes", "I like play football with my friend", "i have 19 years"]:
                p.evaluate("l => { C.log.push({who:'me', text:l, how:'typed', step:0, q:C.log.filter(x => x.who === 'them').slice(-1)[0].text}); C.log.push({who:'them', text:'What do you like about football?'}); }", l)
            p.evaluate("finishConvo()"); p.wait_for_timeout(500)
            txt = p.inner_text("main")
            assert txt.count("For full marks, say it like this") >= 3 and "I like playing football" in txt and "I am 19 years old" in txt, txt[:1500]
            assert p.locator(".slot").count() >= 2 and not BRANDS.search(txt); print("ok: conversation")
            p.screenshot(path="/tmp/fm_convo.png", full_page=True)
            # listening: listen and type
            p.evaluate("llStart('A'); LL.ti = 0; llEnter(); render()")
            p.fill("#lltype", "the bus come at nine"); p.click('[data-a="llCheck"]')
            html = p.inner_html("main"); assert "<del>" in html and "<ins>" in html and "Exactly what was said" in p.inner_text("main"); print("ok: listen and type")
            p.evaluate("LL = null; go('skills')")
            # level check review
            p.evaluate("""S.review = [{id: BANK.findIndex(x => x.t === 'free'), s:0.4, ans:'i like my school because it have many teacher'}, {id: BANK.findIndex(x => x.t === 'dict'), s:0.5, ans:'the bus comes at nine'}]; go('review')""")
            html = p.inner_html("main"); assert "<del>" in html and "<ins>" in html and "revised for full marks" in p.inner_text("main") and "it has many teachers" in p.inner_text("main"); print("ok: level check review")
            # no brand names on any screen
            for scr in ["home", "skills", "exam", "progress", "talk"]:
                p.evaluate(f"go('{scr}')"); assert not BRANDS.search(p.inner_text("body")), scr
            for sk in ["listen", "read", "write", "speak"]:
                p.evaluate(f"PRX = {{skill:'{sk}'}}; go('prxPick')"); assert not BRANDS.search(p.inner_text("body")), sk
            code = open(os.path.join(ROOT, "app.js")).read()
            vis = [l for l in code.split("\n") if BRANDS.search(l) and not l.strip().startswith("[/\\b(ielts")]
            assert not vis, vis[:3]
            assert not BRANDS.search(open(os.path.join(ROOT, "index.html")).read())
            print("ok: no exam brand names")
            b.close()
        assert not errs, errs
        print("FULL MARKS FEEDBACK CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
