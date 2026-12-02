"""Listening lab: exam-style tasks (IELTS forms/talks/discussions, TOEFL responses/announcements,
Duolingo listen-and-type and interactive listening). Every task type runs, plays the right number
of times, and marks right and wrong answers correctly."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..", "prototype"); PORT = 8809
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
MOCK = """window.__spoken = [];
const fakeSynth = {speak(u){ window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); }, cancel(){}, getVoices(){ return [{name:'Google UK English Female', lang:'en-GB'}, {name:'Google UK English Male', lang:'en-GB'}]; }, addEventListener(){}, speaking:false};
Object.defineProperty(window, 'speechSynthesis', {value: fakeSynth, configurable:true}); window.SpeechSynthesisUtterance = function(t){ this.text = t; };"""

def run_task(p, right, shots, seen_kinds):
    k = p.evaluate("llTask()"); kind = k["kind"]; seen_kinds.add(kind)
    if kind in ("type", "clip"):
        p.click('[data-a="llPlay"]'); p.wait_for_timeout(80); p.click('[data-a="llPlay"]'); p.wait_for_timeout(80)
        assert p.locator('[data-a="llPlay"]').is_disabled(), "2 plays only"
        if kind == "type": p.fill("#lltype", k["text"] if right else "something else")
        else: p.click(f'[data-a="llSel"][data-v="{k["ans"] if right else (k["ans"] + 1) % len(k["opts"])}"]')
        p.click('[data-a="llCheck"]')
    elif kind == "respond":
        p.wait_for_timeout(500)
        assert p.evaluate("LL.st.plays") == 1 and p.locator('[data-a="llPlay"]').is_disabled(), "heard once"
        p.click(f'[data-a="llSel"][data-v="{k["ans"] if right else (k["ans"] + 1) % 3}"]'); p.click('[data-a="llCheck"]')
    elif kind == "interact":
        p.click('[data-a="llInterGo"]')
        for i, tn in enumerate(k["turns"]):
            p.wait_for_function("!LL.st.playing && LL.st.plays === 1", timeout=5000)
            p.click(f'[data-a="llTurnSel"][data-v="{tn["ans"] if right else (tn["ans"] + 1) % 3}"]'); p.click('[data-a="llTurnCheck"]')
            if i == 1: shots.append(("interact", p.screenshot()))
            p.click('[data-a="llNext"]')
        assert p.evaluate("LL.st.stage") == "summary"
        summ = {"Asking a lecturer about a deadline": "I went to see my lecturer because my laptop broke and I lost part of my work. She gave me an extra week, but I must fill in an extension form at the office today. Next time I will save a copy online.",
                "Joining a volunteer group": "I talked to Rowan because I want to volunteer for the reading project. I have experience at a Sunday school. I can only come on Thursdays because I have a class on Tuesdays. The training is on Saturday at ten in the library."}
        p.fill("#llsum", summ.get(k["title"], "") if right else "ok"); p.click('[data-a="llCheck"]')
    else:
        assert p.locator(".cue").count() and "ONCE" in p.inner_text("main") or kind == "form"
        shots.append((kind + "-preview", p.screenshot()))
        p.click('.foot [data-a="llPlay"]')
        p.wait_for_function("LL.st.stage === 'after'", timeout=8000)
        assert p.evaluate("LL.st.plays") == 1 and (k["plays"] == 2 or p.locator('[data-a="llPlay"]').count() == 0 or p.locator('[data-a="llPlay"]').is_disabled())
        for i, f in enumerate(k.get("fields") or []):
            p.fill(f'[data-llf="{i}"]', f["ans"][-1] if right else "wrong")
        for i, q in enumerate(k.get("qs") or []):
            p.click(f'[data-a="llMc"][data-v="{i}|{q["ans"] if right else (q["ans"] + 1) % len(q["opts"])}"]')
        for i, m in enumerate(k.get("match") or []):
            w = m["ans"] if right else ("f" if m["ans"] == "m" else "m")
            p.click(f'[data-a="llMatch"][data-v="{i}|{w}"]')
        if k.get("two"):
            for j in (k["two"]["ans"] if right else [x for x in range(len(k["two"]["opts"])) if x not in k["two"]["ans"]][:2]):
                p.click(f'[data-a="llTwo"][data-v="{j}"]')
        p.click('[data-a="llCheck"]')
        shots.append((kind + "-checked", p.screenshot(full_page=True)))
    st = p.evaluate("({got:LL.st.got, max:LL.st.max})")
    if right: assert abs(st["got"] - st["max"]) < 0.01 or kind == "interact" and st["got"] >= st["max"] - 0.5, (kind, st, k.get("title"))
    else: assert st["got"] <= st["max"] * 0.35, (kind, st)
    p.click('[data-a="llNext"]'); p.wait_for_timeout(120)

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    errs, shots, kinds = [], [], set()
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME)
            ctx = b.new_context(viewport={"width": 400, "height": 860}); ctx.add_init_script(MOCK)
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html"); p.wait_for_timeout(300)
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:40,read:40,write:40,speak:40}; S.examOnce=false; save(); go('skills')")
            runs = ["A", "B"] + ["C"] * 10
            for ri, band in enumerate(runs):
                if band == "C" and ri >= 5 and {"interact", "discuss"} <= kinds: break   # both kinds of advanced task seen
                for right in (True, False):
                    p.evaluate("go('skills')"); p.click('[data-a="prxOpen"][data-v="listen"]'); p.click(f'[data-a="prxGo"][data-v="{band}"]')
                    assert p.evaluate("S.screen") == "ll"
                    n = p.evaluate("LL.tasks.length"); kinds_here = p.evaluate("LL.tasks.map(t => t.kind)")
                    for _ in range(n): run_task(p, right, shots, kinds)
                    assert p.evaluate("S.screen") == "llDone"
                    pct = p.evaluate("LL.pct"); print(f"band {band} {'right' if right else 'wrong'}: {kinds_here} -> {pct}% ({p.evaluate('levelOf(LL.pct)')})")
                    if right: assert pct >= {"A": 30, "B": 63, "C": 97}[band] - 1, pct
                    else: assert pct <= {"A": 10, "B": 20, "C": 30}[band], pct
                    if right and band == "C": shots.append(("done", p.screenshot(full_page=True)))
            # timers: a form's reading time runs out -> the recording starts by itself
            p.evaluate("go('skills')"); p.click('[data-a="prxOpen"][data-v="listen"]'); p.click('[data-a="prxGo"][data-v="B"]')
            assert p.evaluate("LL.st.stage") == "preview" and p.locator("#llclock").count() == 1
            p.evaluate("LL.end = Date.now() - 5"); p.wait_for_function("LL.st.stage === 'after'", timeout=8000)
            p.evaluate("LL.end = Date.now() - 5"); p.wait_for_timeout(1300)
            assert p.evaluate("LL.st.checked") is True and p.evaluate("LL.st.got") == 0
            # marking details
            gap = p.evaluate("""[llMarkGap('16th March', {ans:['16 March']}), llMarkGap('compst', {ans:['compost']}), llMarkGap('Mukamna', {ans:['Mukamana'], spell:true}),
                                 llMarkGap('0781234567', {ans:['0781234567'], num:true}), llMarkGap('0781 234 567', {ans:['0781234567'], num:true}), llMarkGap('thirty percent', {ans:['30%']}), llMarkGap('a lot of reading words', {ans:['reading']})]""")
            assert gap == [1, 0.5, 0, 1, 1, 1, 0], gap
            b.close()
        for name, png in shots[:9]:
            open(f"/tmp/ll_{name}.png", "wb").write(png)
        assert {"type", "clip", "form", "respond", "announce", "lecture", "interact"} <= kinds, kinds
        assert not errs, errs
        print("task kinds seen:", sorted(kinds))
        print("LISTENING LAB CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
