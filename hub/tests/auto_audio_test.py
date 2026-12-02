"""Audio stops when leaving a screen or the app; recording opens by itself and is sent when the time ends;
conversations are hands-free after the first tap."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import _appready  # wait for the app to load
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8812
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
MOCK = """window.__cancels = 0; window.__spoken = []; window.__say = 'I really admire my aunt because she helps everyone in the camp';
const synth = {speaking:false, pending:false, cur:null, speak(u){ this.speaking = true; this.cur = u; window.__spoken.push(u.text); const me = this; u.__t = setTimeout(() => { if (me.cur === u){ me.speaking = false; me.cur = null; u.onend && u.onend(); } }, window.__speechMs || 60); },
  cancel(){ window.__cancels++; if (this.cur){ clearTimeout(this.cur.__t); const u = this.cur; this.cur = null; this.speaking = false; u.onerror && u.onerror(); } }, getVoices(){ return [{name:'Google UK English Female', lang:'en-GB'}]; }, addEventListener(){}};
Object.defineProperty(window, 'speechSynthesis', {value: synth, configurable:true}); window.SpeechSynthesisUtterance = function(t){ this.text = t; };
window.__recs = 0;
function FakeSR(){} FakeSR.prototype.start = function(){ window.__recs++; const me = this; me.live = true; setTimeout(() => { if (me.live) me.onresult && me.onresult({resultIndex:0, results:[Object.assign([{transcript:window.__say, confidence:0.9}], {isFinal:true})]}); }, 60); };
FakeSR.prototype.stop = function(){ const me = this; if (!me.live) return; me.live = false; setTimeout(() => me.onend && me.onend(), 50); };
FakeSR.prototype.abort = function(){ this.live = false; };
window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;"""

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1); errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME); ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html")
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:50,read:50,write:50,speak:50}; save(); go('skills')")
            # ---- 1. audio stops when you go back
            p.evaluate("window.__speechMs = 5000; llStart('C')")
            p.click('.foot [data-a="llPlay"]'); p.wait_for_timeout(300)
            assert p.evaluate("speechSynthesis.speaking") is True
            p.click('[data-a="llQuit"]'); p.wait_for_timeout(200)
            assert p.evaluate("speechSynthesis.speaking") is False and p.evaluate("DLG_PLAYING") is None and p.evaluate("S.screen") == "skills"
            p.evaluate("S.convo = null; startConvo('ai-free','audio',{}); go('convo')"); p.wait_for_timeout(200)
            assert p.evaluate("speechSynthesis.speaking") is True
            p.evaluate("A.openTalk ? A.openTalk() : go('talk')"); p.wait_for_timeout(200)
            assert p.evaluate("speechSynthesis.speaking") is False, "partner voice must stop when you leave"
            p.evaluate("prxStart('speak','B')"); p.wait_for_timeout(700)
            assert p.evaluate("speechSynthesis.speaking") is True
            p.evaluate("Object.defineProperty(document, 'hidden', {value:true, configurable:true}); document.dispatchEvent(new Event('visibilitychange')); Object.defineProperty(document, 'hidden', {value:false, configurable:true})")
            assert p.evaluate("speechSynthesis.speaking") is False, "audio stops when the app goes to the background"
            print("audio stops on back, on leaving a conversation and in the background: ok")
            p.evaluate("window.__speechMs = 60")
            # ---- 2. speaking practice: get ready -> recording opens -> sent when time ends
            p.evaluate("go('skills'); prxStart('speak','B'); if (PRX.set.kind !== 'talk'){ PRX.set = PRACTICE.speak.B.find(x => x.kind === 'talk'); PRX.sstage = 'prep'; } PRX.typed = false; render()")
            assert p.evaluate("PRX.sstage") == "prep" and "Get ready" in p.inner_text("main") and p.locator("#prxclock").count() == 1
            p.evaluate("PRX.end = Date.now() - 5"); p.wait_for_function("PRX.sstage === 'rec' && PRX.rec === true", timeout=4000)
            assert "sent automatically" in p.inner_text("main")
            p.wait_for_timeout(300); p.evaluate("PRX.end = Date.now() - 5")
            p.wait_for_function("S.screen === 'prxDone'", timeout=5000)
            assert "admire my aunt" in p.inner_text("main"), "the recorded answer is marked"
            print("speaking practice: recording opened and was sent by itself: ok")
            # ---- 3. level check: microphone opens after the question; last words kept when time is up
            p.evaluate("newTest(); const it = BANK.find(x => x.sk === 'speak' && x.t === 'describe') || BANK.find(x => x.sk === 'speak' && x.t === 'free'); T.si = 3; setItem(it); S.screen = 'test'; render()")
            p.wait_for_function("T.listening === true", timeout=5000)
            p.wait_for_timeout(200); n0 = p.evaluate("T.resp.speak.length")
            p.evaluate("T.secEnd = Date.now() - 5"); p.wait_for_function(f"T && (T.resp.speak.length > {n0} || S.screen !== 'test')", timeout=5000)
            last = p.evaluate("T ? T.resp.speak.slice(-1)[0] : (S.review || []).slice(-1)[0]")
            assert last and "admire" in (last.get("ans") or "") and last["s"] > 0, last
            print("level check: microphone opened by itself, answer kept at time-up: ok")
            # ---- 4. conversation: hands-free after the first tap, sends when you stop talking
            p.evaluate("stopRecog(); T = null; S.convo = null; startConvo('ai-free','audio',{}); C.mode = 'voice'; go('convo')"); p.wait_for_timeout(300)
            p.evaluate("window.__say = 'I like football because it keeps me fit'")
            p.click('[data-a="convMic"]'); p.wait_for_timeout(200)
            assert p.evaluate("C.listening") is True
            p.wait_for_function("C.log.filter(x => x.who === 'me').length === 1", timeout=8000)   # sent after ~3 s of silence, no tap
            p.wait_for_function("C.log.filter(x => x.who === 'them').length >= 2", timeout=8000)
            p.evaluate("window.__say = 'My favourite team is Rayon Sports'")
            p.wait_for_function("C.listening === true", timeout=8000)   # opened by itself after the partner spoke
            p.wait_for_function("C.log.filter(x => x.who === 'me').length === 2", timeout=8000)
            print("conversation: hands-free, answers sent when you stop talking: ok", p.evaluate("C.log.filter(x => x.who === 'me').map(x => x.text)"))
            p.evaluate("go('home')"); p.wait_for_timeout(200); assert p.evaluate("C.listening") is False
            b.close()
        assert not errs, errs
        print("AUTO AUDIO CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
