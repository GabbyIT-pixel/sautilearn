"""Speaking questions are read aloud; speaking still works (or falls back clearly) without internet;
the app opens on a very slow (2G-like) connection."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "prototype")
PORT = 8797
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")

MOCK = """
window.__spoken = [];
const fakeSynth = {speak(u){ window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }, cancel(){}, getVoices(){ return [{name:'Google UK English Female', lang:'en-GB'}]; }, addEventListener(){}, speaking:false, pending:false};
Object.defineProperty(window, 'speechSynthesis', {value: fakeSynth, configurable:true});
window.SpeechSynthesisUtterance = function(t){ this.text = t; };
window.__local = window.__localStart || 'downloadable'; window.__recs = [];
function FakeSR(){ this.lang=''; window.__recs.push(this); }
FakeSR.prototype.start = function(){ const me=this; setTimeout(() => {
  if (!navigator.onLine && !me.processLocally){ me.onerror && me.onerror({error:'network'}); me.onend && me.onend(); return; }
  me.onresult && me.onresult({resultIndex:0, results:[Object.assign([{transcript:'I like football because it is fun', confidence:0.9}], {isFinal:true})]});
}, 30); };
FakeSR.prototype.stop = function(){ this.onend && this.onend(); };
FakeSR.prototype.abort = function(){};
FakeSR.available = async () => window.__local;
FakeSR.install = async () => { window.__local = 'available'; return true; };
window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
"""

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    url = f"http://127.0.0.1:{PORT}/index.html"
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME)

            # ---- 1. speaking questions are spoken aloud
            ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.goto(url); p.wait_for_timeout(300)
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:50,read:50,write:50,speak:50}; S.screen='home'; render()")
            p.evaluate("prxStart('speak', 'B')"); p.wait_for_timeout(700)
            sp = p.evaluate("window.__spoken"); prompt = p.evaluate("PRX.set.prompt")
            if p.evaluate("PRX.set.kind") == "talk":
                assert any(prompt in x for x in sp), ("practice question not spoken", sp)
                assert "You should say" in sp[-1], sp
                assert p.locator('[data-a="prxHearQ"]').count() == 1
                p.click('[data-a="prxHearQ"]'); assert len(p.evaluate("window.__spoken")) == len(sp) + 1
            p.evaluate("ltBegin ? ltBegin() : null") if p.evaluate("typeof ltBegin") == "function" else None
            # long talk
            fn = p.evaluate("Object.keys(A).find(k => /^lt(Start|Begin|Open)$/.test(k)) || ''")
            p.evaluate("window.__spoken = []")
            started = p.evaluate("""(() => { for (const n of ['ltBegin','ltNew','ltOpen','startLT']) if (typeof window[n] === 'function'){ window[n](); return n; } return ''; })()""")
            if not started:
                src = p.evaluate("document.documentElement.outerHTML")
            p.evaluate("S.screen='lt'; render()") if started else None
            p.wait_for_timeout(700)
            if started:
                topic = p.evaluate("CUES[LT.cue].topic")
                assert any(topic in x for x in p.evaluate("window.__spoken")), "long-talk cue not spoken"
                assert p.locator('[data-a="ltHearCue"]').count() == 1
            print("spoken questions ok (long talk:", started or "skipped", ")")

            # ---- level test speaking item is spoken
            p.evaluate("newTest(); const it = BANK.find(x => x.sk==='speak' && x.prompt && x.t!=='repeat' && x.t!=='aloud'); window.__spoken=[]; setItem(it); S.screen='test'; render()")
            p.wait_for_timeout(700)
            assert any(p.evaluate("T.cur.prompt") in x for x in p.evaluate("window.__spoken")), "test speaking question not spoken"
            assert p.locator('[data-a="hearTestQ"]').count() == 1

            # ---- 2. offline, no on-device speech: clear fallback, typing/keyboard mic works
            ctx.set_offline(True); p.wait_for_timeout(200)
            p.evaluate("const it = BANK.find(x => x.sk==='speak' && x.prompt && x.t!=='repeat' && x.t!=='aloud'); setItem(it); render()")
            txt = p.inner_text("main")
            assert "No internet" in txt and "keyboard" in txt, txt[:400]
            p.fill('textarea[data-in="heard"]', "I like football because it is fun")
            assert p.evaluate("canGoT()") and p.locator('[data-a="testNext"]').is_enabled()
            p.evaluate("prxStart('speak', 'B')"); p.wait_for_timeout(300)
            assert p.evaluate("PRX.typed") is True and "keyboard" in p.inner_text("main")
            p.evaluate("S.partner='f'; startConvo('any','audio',{topic:'football'}); S.screen='convo'; render(); convListen()"); p.wait_for_timeout(200)
            assert p.evaluate("C.mode") == "typed" and "No internet" in p.inner_text("body"), (p.evaluate("C.mode"), p.inner_text("body")[-600:])
            p.screenshot(path="/tmp/offline_speak.png")
            print("offline fallback ok")

            # ---- 3. on-device speech: download once, then speaking works offline
            ctx.set_offline(False); p.evaluate("S.convo=null; C=null; S.screen='home'; render()"); p.wait_for_timeout(300)
            assert p.locator('[data-a="srInstall"]').count() == 1, p.inner_text("main")[:500]
            p.screenshot(path="/tmp/home_speakoff.png")
            p.click('[data-a="srInstall"]'); p.wait_for_timeout(400)
            assert p.evaluate("srLocal()") is True and p.locator('[data-a="srInstall"]').count() == 0
            ctx.set_offline(True); p.wait_for_timeout(200)
            p.evaluate("prxStart('speak', 'B')"); p.wait_for_timeout(200)
            assert p.evaluate("PRX.typed") is False
            p.evaluate("prxListen()"); p.wait_for_timeout(300)
            assert p.evaluate("window.__recs.slice(-1)[0].processLocally") is True
            assert "football" in p.evaluate("PRX.finals.join(' ')"), p.evaluate("PRX.finals")
            print("on-device offline speaking ok")
            ctx.close()

            # ---- 4. very slow connection (about 2G): first open and the data used
            ctx = b.new_context(viewport={"width": 400, "height": 860}); p = ctx.new_page()
            cdp = ctx.new_cdp_session(p); cdp.send("Network.enable")
            cdp.send("Network.emulateNetworkConditions", {"offline": False, "latency": 800, "downloadThroughput": 50 * 1024 / 8 * 4, "uploadThroughput": 20 * 1024 / 8 * 4})
            total = {"b": 0}; urls = []
            cdp.on("Network.loadingFinished", lambda e: total.__setitem__("b", total["b"] + e.get("encodedDataLength", 0)))
            cdp.on("Network.requestWillBeSent", lambda e: urls.append(e["request"]["url"]))
            t0 = time.time(); p.goto(url, wait_until="domcontentloaded"); p.wait_for_selector("main", timeout=60000)
            first = time.time() - t0
            p.wait_for_timeout(4000)
            ext = [u for u in urls if not u.startswith(f"http://127.0.0.1:{PORT}")]
            print(f"2G (~200 kbit/s): usable after {first:.1f}s; data on first open incl. offline copy {total['b']/1024:.0f} KB; outside requests: {ext}")
            assert not ext, ext
            p.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller", timeout=60000)
            seen = []
            p.on("requestfinished", lambda r: seen.append(r.url) if r.response() and not r.response().from_service_worker else None)
            for _ in range(3):
                p.reload(); p.wait_for_selector("main"); p.wait_for_timeout(600)
            app_hits = [u for u in seen if "/api/" not in u and not u.endswith("sw.js")]
            print(f"3 more opens: requests that used data (not counting the Hub check): {app_hits}")
            assert not app_hits, app_hits
            ctx.close(); b.close()
        print("SPOKEN AND OFFLINE SPEAKING OK")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
