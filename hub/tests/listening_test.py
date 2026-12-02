"""Listening: one recording per question with 2 plays (A/B), advanced conversation heard once then
questions (C), short per-question timers, new questions from the content pack and the Hub AI."""
import os, subprocess, time, sys, json, tempfile, urllib.request
from playwright.sync_api import sync_playwright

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

            # ---- A: every question has its own, different recording; 2 plays only
            p.click('[data-a="prxOpen"][data-v="listen"]')
            assert "per question" in p.inner_text("main")
            p.click('[data-a="prxGo"][data-v="A"]')
            qs = p.evaluate("PRX.set.qs"); audios = [q["audio"] for q in qs]
            assert len(qs) == 6 and len(set(audios)) == 6, audios
            assert p.locator("#prxclock").count() == 1
            left = p.evaluate("PRX.end - Date.now()"); assert 35000 < left <= 40000, left
            for i, q in enumerate(qs):
                p.evaluate("window.__spoken = []")
                p.click('[data-a="prxPlay"][data-v="0.9"]'); p.click('[data-a="prxPlay"][data-v="0.7"]')
                assert p.locator('[data-a="prxPlay"][data-v="0.9"]').is_disabled()
                p.evaluate("prxPlay(0.9)")    # a third play is refused
                said = [x["text"] for x in p.evaluate("window.__spoken")]
                assert said == [q["audio"], q["audio"]], (said, q["audio"])
                if i == 1:
                    # time runs out with nothing chosen: checked as wrong, clock stops
                    p.evaluate("PRX.end = Date.now() - 5"); p.wait_for_timeout(1300)
                    assert p.evaluate("PRX.fb") == "no" and p.evaluate("PRX.end") == 0 and p.evaluate("PRX.late") == 1
                else:
                    p.click(f'[data-a="prxSel"][data-v="{q["ans"]}"]'); p.click('[data-a="prxCheck"]')
                p.click('[data-a="prxNext"]')
                if i < 5: assert p.evaluate("PRX.plays") == 0
            assert p.locator("#prxdict").count() == 1
            p.fill("#prxdict", p.evaluate("PRX.set.dict")); p.click('[data-a="prxDictDone"]')
            out = p.inner_text("main")
            assert "ran out of time" in out and "1." in out and "6." in out, out[:600]
            print("A: 6 different recordings, 2 plays each, 40 s per question ok")
            # the next set is new (generated), not the same questions again
            p.click('[data-a="openSkills"]'); p.click('[data-a="prxOpen"][data-v="listen"]'); p.click('[data-a="prxGo"][data-v="A"]')
            again = [q["audio"] for q in p.evaluate("PRX.set.qs")]
            assert len(set(again) & set(audios)) <= 2, (again, audios)
            print("next set is new: overlap", len(set(again) & set(audios)))

            # ---- C: a conversation, heard ONCE, then several questions
            p.click('[data-a="openSkills"]'); p.click('[data-a="prxOpen"][data-v="listen"]'); p.click('[data-a="prxGo"][data-v="C"]')
            st = p.evaluate("PRX.set"); assert st["kind"] == "dialogue" and len(st["qs"]) >= 3
            assert p.locator('[data-a="prxDlgPlay"]').count() == 1 and p.locator(".spk").count() >= 1
            assert p.locator('[data-a="prxSel"]').count() == 0, "questions must be hidden before listening"
            p.screenshot(path="/tmp/dlg_intro.png")
            p.evaluate("window.__spoken = []"); p.click('[data-a="prxDlgPlay"]')
            p.wait_for_function("PRX.stage === 'qs'", timeout=10000)
            said = [x["text"] for x in p.evaluate("window.__spoken")]
            assert said == [l[1] for l in st["lines"]], said
            voices = [x["voice"] for x in p.evaluate("window.__spoken")]
            for (who, _), v in zip(st["lines"], voices):
                assert ("Male" in v) == (who == "m"), (who, v)
            assert p.locator('[data-a="prxPlay"]').count() == 0 and p.locator('[data-a="prxDlgPlay"]').count() == 0
            p.evaluate("window.__spoken = []; prxDlgPlay()"); assert p.evaluate("window.__spoken.length") == 0, "conversation must not play twice"
            assert p.locator("#prxclock").count() == 1
            p.screenshot(path="/tmp/dlg_qs.png")
            for i, q in enumerate(st["qs"]):
                p.click(f'[data-a="prxSel"][data-v="{q["ans"]}"]'); p.click('[data-a="prxCheck"]'); p.click('[data-a="prxNext"]')
            if p.locator("#prxdict").count():
                p.fill("#prxdict", st["dict"]); p.click('[data-a="prxDictDone"]')
            out = p.inner_text("main"); assert all((("Talia:" if w == "f" else "Rowan:") in out) for w in {l[0] for l in st["lines"]}), out[:400]
            print("C: conversation heard once with two voices, then", len(st["qs"]), "questions ok")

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
