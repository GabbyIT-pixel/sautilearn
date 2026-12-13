"""Feedback judges the IDEA, not only the grammar: circular, vague or off-topic answers are flagged and
replaced with real reasons; good answers are kept as they are."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import _appready  # wait for the app to load
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8814
MOCK = """const fakeSynth = {speak(u){ setTimeout(() => u.onend && u.onend(), 5); }, cancel(){}, getVoices(){ return []; }, addEventListener(){}, speaking:false};
Object.defineProperty(window, 'speechSynthesis', {value: fakeSynth, configurable:true}); window.SpeechSynthesisUtterance = function(t){ this.text = t; };"""
def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1); errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome")); ctx = b.new_context(viewport={"width": 420, "height": 900}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html")
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:60,read:60,write:60,speak:60}; save()")
            p.evaluate("prxStart('speak','C'); PRX.set = PRACTICE.speak.C.find(x => x.kind === 'inter'); PRX.typed = true; render()")
            p.click('[data-a="prxInterGo"]')
            answers = ["Young feel hard to continue education because it is hard to study",
                       "Yeah, the governor should pay tuition fees for underserved community kid",
                       "I like football very much and I play every day",
                       "I think good schools matter more, because educated people get better jobs and also understand their health better."]
            for a in answers:
                p.wait_for_function("PRX.stage === 'answer'"); p.fill("#prxtext", a); p.click('[data-a="prxInterNext"]')
            p.wait_for_function("S.screen === 'prxDone'")
            txt = p.inner_text("main"); p.screenshot(path="/tmp/idea_check.png", full_page=True)
            assert "only repeats the question" in txt, "circular reason flagged"
            assert "Young people find it hard to continue education because many families need their children to work" in txt, txt[:1500]
            assert "Yes, the government should pay tuition fees for underserved community kids because" in txt
            assert "does not answer the question" in txt, "off-topic answer flagged"
            assert "Ideas you could use" in txt
            iss = p.evaluate("PRX.iissue.map(x => x.issue)"); print("issues found:", iss)
            assert iss == ["circular", "noreason", "offtopic", None], iss
            cov = p.evaluate("PRX.extra.cov"); assert cov[0] is False and cov[2] is False and cov[3] is True, cov
            # conversations too
            p.evaluate("S.convo=null; startConvo('ai-free','audio',{}); C.lv='B1'; C.log.push({who:'me', text:'I like it because it is fun', how:'typed', step:0, q:'What do you like about football?'}); C.log.push({who:'them', text:'Nice!'}); finishConvo()")
            p.wait_for_timeout(400); t2 = p.inner_text("main")
            assert "too general" in t2 and "a real reason" in t2, t2[:800]
            b.close()
        assert not errs, errs
        print("IDEA CHECKS PASSED")
    finally:
        srv.terminate()
if __name__ == "__main__":
    main()
