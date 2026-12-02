"""Listening: one recording per question with 2 plays (A/B), advanced conversation heard once then
questions (C), short per-question timers, new questions from the content pack and the Hub AI."""
import os, subprocess, time, sys, json, tempfile, urllib.request
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..", "prototype")
PORT = 8801
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
MOCK = """
window.__spoken = [];
const fakeSynth = {speak(u){ window.__spoken.push({text:u.text, voice:u.voice ? u.voice.name : '', pitch:u.pitch}); setTimeout(() => u.onend && u.onend(), 20); }, cancel(){}, getVoices(){ return [{name:'Google UK English Female', lang:'en-GB'}, {name:'Google UK English Male', lang:'en-GB'}]; }, addEventListener(){}, speaking:false};
Object.defineProperty(window, 'speechSynthesis', {value: fakeSynth, configurable:true});
window.SpeechSynthesisUtterance = function(t){ this.text = t; };
"""

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME)
            ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html"); p.wait_for_timeout(300)
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:40,read:40,write:40,speak:40}; S.examOnce=false; save(); go('skills')")

            # (the practice screens are covered by listening_lab_test.py; here: the generator)
            for band in ("A", "B"):
                sets = [p.evaluate(f"LX.buildSet('{band}')") for _ in range(3)]
                for st in sets: assert len(st["qs"]) == 6 and len({q["audio"] for q in st["qs"]}) == 6
            c = p.evaluate("LX.buildSet('C')"); assert c["kind"] == "dialogue" and len(c["qs"]) >= 3
            print("generator ok")
            # ---- content pack: new questions without updating the app
            ok = p.evaluate("LX.update(true)"); assert ok is True
            pk = p.evaluate("LX.PACK()"); assert len(pk["A"]) >= 4 and len(pk["C"]) >= 1, pk
            found = False
            for _ in range(25):
                if any(q["audio"] in [c["audio"] for c in pk["A"]] for q in p.evaluate("LX.buildSet('A').qs")): found = True; break
            assert found, "content-pack questions never used"
            assert p.evaluate("LX.update(false)") is False   # not again the same day
            print("content pack ok")

            # ---- level check: listening plays 2 times, every question has its own short timer
            p.evaluate("newTest(); S.screen='test'; render()")
            assert p.evaluate("T.cur.sk") == "listen"
            if p.evaluate("T.cur.t") == "lc" or p.evaluate("T.cur.t") == "dict":
                p.click('[data-a="tplay"]'); p.click('[data-a="tplay"]'); assert p.locator('[data-a="tplay"]').is_disabled()
            sec = p.evaluate("(T.secEnd - Date.now()) / 1000"); exp = p.evaluate("ITEM_SEC[T.cur.t]")
            assert exp - 2 < sec <= exp, (sec, exp)
            n0 = p.evaluate("T.done"); p.evaluate("T.secEnd = Date.now() - 5"); p.wait_for_timeout(1300)
            assert p.evaluate("T.done") == n0 + 1 and p.evaluate("T.resp.listen.slice(-1)[0].s") == 0
            print("level check: 2 plays, own timer per question ok")
            b.close()
        assert not errs, errs

        # ---- the Hub's AI writes a new conversation (checked before use)
        fake = subprocess.Popen([sys.executable, os.path.join(HERE, "fake_ollama.py"), "11502"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        hub = subprocess.Popen([sys.executable, os.path.join(HERE, "..", "sautilearn_hub.py"), "--port", "8802", "--ai-url", "http://127.0.0.1:11502"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            time.sleep(1.8)
            req = urllib.request.Request("http://127.0.0.1:8802/api/listening", data=b'{"level":"C1"}', headers={"Content-Type": "application/json"})
            d = json.loads(urllib.request.urlopen(req, timeout=10).read())
            assert len(d["lines"]) >= 4 and len(d["qs"]) == 4 and all(len(q["opts"]) == 3 for q in d["qs"]), d
            c = urllib.request.urlopen("http://127.0.0.1:8802/content.json", timeout=5).read()
            assert json.loads(c)["listen"]["C"]
            print("Hub AI conversation and content pack served ok:", d["title"])
        finally:
            hub.terminate(); fake.terminate()
        print("LISTENING CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
