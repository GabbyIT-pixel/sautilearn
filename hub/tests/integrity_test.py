"""Fair testing: writing helpers are told to stay out, pasting and auto-replacement are blocked,
copying task texts is blocked, a helper in the browser is noticed, leaving the app is counted."""
import os, subprocess, time, sys
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "prototype")
PORT = 8799
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--directory", ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    errs = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=CHROME)
            ctx = b.new_context(viewport={"width": 400, "height": 860}, permissions=["clipboard-read", "clipboard-write"])
            p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
            p.goto(f"http://127.0.0.1:{PORT}/index.html"); p.wait_for_timeout(300)
            p.evaluate("S.profile={name:'G',av:'🦁'}; S.results={listen:50,read:50,write:50,speak:50}; prxStart('write','B')"); p.wait_for_timeout(200)
            box = p.locator("#prxtext")
            for k, v in {"data-gramm": "false", "data-gramm_editor": "false", "data-enable-grammarly": "false", "data-lt-active": "false",
                         "spellcheck": "false", "autocorrect": "off", "writingsuggestions": "false", "autocomplete": "off"}.items():
                assert box.get_attribute(k) == v, (k, box.get_attribute(k))
            # real typing works
            box.click(); p.keyboard.type("I like learning English")
            assert box.input_value() == "I like learning English"
            # paste is blocked (keyboard paste and a paste event)
            p.evaluate("navigator.clipboard.writeText(' because it is a perfect, well-written sentence from somewhere else.')")
            p.keyboard.press("Control+V"); p.wait_for_timeout(200)
            assert box.input_value() == "I like learning English", box.input_value()
            ok = p.evaluate("""() => { const el = document.getElementById('prxtext');
              const e = new InputEvent('beforeinput', {inputType:'insertReplacementText', data:'Corrected', bubbles:true, cancelable:true});
              return el.dispatchEvent(e); }""")
            assert ok is False, "auto-replacement not blocked"
            dropped = p.evaluate("""() => { const e = new DragEvent('drop', {bubbles:true, cancelable:true}); return document.getElementById('prxtext').dispatchEvent(e); }""")
            assert dropped is False
            # copying the task text is blocked
            copied = p.evaluate("""() => { const e = new ClipboardEvent('copy', {bubbles:true, cancelable:true}); return document.querySelector('.cue').dispatchEvent(e); }""")
            assert copied is False
            # a writing helper injected by an extension is noticed and a warning shows
            p.evaluate("document.body.appendChild(document.createElement('grammarly-desktop-integration'))"); p.wait_for_timeout(300)
            assert "Grammarly is turned on" in p.inner_text("main"), p.inner_text("main")[:300]
            # leaving the app during the task is counted
            p.evaluate("Object.defineProperty(document, 'hidden', {value:true, configurable:true}); document.dispatchEvent(new Event('visibilitychange')); Object.defineProperty(document, 'hidden', {value:false, configurable:true})")
            box.fill("I like learning English because it helps me talk to many people in the camp and find work")
            p.click('[data-a="prxSubmit"]'); p.wait_for_timeout(300)
            txt = p.inner_text("main")
            assert "left the app 1 time" in txt and "blocked" in txt and "Grammarly" in txt, txt[:500]
            p.screenshot(path="/tmp/integrity.png")
            # name box on the profile is not locked down (not an answer)
            p.evaluate("S.screen='profile'; render()")
            if p.locator("#name").count(): assert p.locator("#name").get_attribute("data-gramm") is None
            b.close()
        assert not errs, errs
        print("INTEGRITY CHECKS PASSED")
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
