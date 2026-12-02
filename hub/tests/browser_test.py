"""Browser test: the app served by the Hub, with a stand-in Ollama (no real model needed).

Needs:  pip install playwright && playwright install chromium
Run:    python3 hub/tests/browser_test.py
"""
import os, sys, subprocess, time, json
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
HUB_DIR = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
fake = subprocess.Popen([sys.executable, HUB_DIR + "/tests/fake_ollama.py", "11500"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
import tempfile, os as _os
VDIR = tempfile.mkdtemp(); open(_os.path.join(VDIR, "en_GB-jenny_dioco-medium.onnx"), "w").close(); open(_os.path.join(VDIR, "en_GB-northern_english_male-medium.onnx"), "w").close()
hub = subprocess.Popen([sys.executable, HUB_DIR + "/sautilearn_hub.py", "--port", "8790", "--ai-url", "http://127.0.0.1:11500", "--piper", sys.executable + " " + HUB_DIR + "/tests/fake_piper.py", "--voices", VDIR], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
plain = subprocess.Popen([sys.executable, "-m", "http.server", "8771", "--directory", os.path.join(HUB_DIR, "..", "prototype")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
MOCK = """window.__say=''; window.SpeechRecognition = window.webkitSpeechRecognition = class { start(){ setTimeout(()=>{ const r=[{transcript: window.__say}]; r.isFinal=true; this.onresult && this.onresult({resultIndex:0, results:[r]}); setTimeout(()=>this.onend && this.onend(), 300); }, 30); } stop(){} abort(){} };"""
errs, sent = [], []
SH = os.environ.get("SHOTS", "/tmp/")

def onboard(p, url):
    p.goto(url)
    p.click('[data-a="setLang"][data-v="en"]'); p.fill("#name", "Gabriel"); p.click('[data-a="pickAv"]'); p.click('[data-a="saveProfile"]'); p.click('[data-a="skipTest"]')
    p.click('.nav [data-a="openTalk"]'); p.wait_for_timeout(600)
    if "8790" in url: p.wait_for_selector(".aicard", timeout=5000)

def last_them(p):
    return p.locator(".msg.them .bub").last.inner_text().split("\n🔊")[0].strip()

def type_msg(p, text, wait=True):
    if p.locator("#cin").count() == 0:
        p.click('[data-a="convType"]')
    p.fill("#cin", text); p.click('[data-a="convSend"]')
    if wait:
        p.wait_for_function("() => !document.querySelector('.thinking')", timeout=10000); p.wait_for_timeout(100)

try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"])
        ctx = b.new_context(viewport={"width": 400, "height": 860}, permissions=["camera", "microphone"]); ctx.add_init_script(MOCK)
        p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
        p.on("request", lambda r: sent.append((r.url, r.post_data)) if "/api/" in r.url and r.method == "POST" and "/api/tts" not in r.url else None)
        tts = []; p.on("response", lambda r: tts.append(r.headers.get("content-type")) if r.url.endswith("/api/tts") else None)

        # 1. Talk list on the Hub shows open conversations matched to level
        onboard(p, "http://127.0.0.1:8790/")
        body = p.inner_text("main")
        assert "Open conversations" in body and "Chat about anything" in body and "At the market" in body, body
        assert "Debate club" not in body, "B1 debate should be hidden for a beginner"
        p.screenshot(path=SH + "h-talk.png", full_page=True)

        # 2. Audio (chat) conversation with real AI replies
        p.click('[data-a="chooseMode"][data-v="ai-free"]'); p.click('[data-a="startConvo"][data-v="ai-free|audio"]')
        assert "How is your day going?" in last_them(p)
        type_msg(p, "My day is good, I go to school slowly today", wait=False)
        p.wait_for_selector(".thinking", timeout=2000)
        assert p.locator("#cin").count() == 0 and p.locator('[data-a="convMic"]').count() == 0, "input must be locked while the AI thinks"
        p.screenshot(path=SH + "h-thinking.png")
        p.wait_for_function("() => !document.querySelector('.thinking')", timeout=10000)
        assert last_them(p) == "That sounds nice! Can you tell me more about it?", last_them(p)
        req = json.loads(sent[-1][1]); assert req["scenario"] == "free" and req["level"] == "A1" and req["history"][-1]["who"] == "me", req
        type_msg(p, "I love football with my friends")
        assert last_them(p).startswith("Haha, football is great"), last_them(p)
        # 3. unsafe and private text never leave the phone
        n = len(sent); type_msg(p, "you are stupid"); assert len(sent) == n and "kind" in last_them(p)
        type_msg(p, "my number is 0788 123 456"); assert len(sent) == n and "phone numbers" in last_them(p)
        assert "0788" not in p.evaluate("localStorage.getItem('sautilearn-prototype-v2')")
        # 4. Hub busy / down: conversation keeps going
        p.route("**/api/chat", lambda r: r.fulfill(status=503, body='{"error":"busy"}', content_type="application/json"))
        type_msg(p, "i have 19 years and I need informations about school")
        assert "Many learners" in p.inner_text("#toast"), p.inner_text("#toast")
        assert "?" in last_them(p)
        p.unroute("**/api/chat")
        p.route("**/api/chat", lambda r: r.abort())
        type_msg(p, "My brother he go to the market every day")
        assert "not answering" in p.inner_text("#toast")
        p.unroute("**/api/chat")
        type_msg(p, "Tell me a long story about dreams")
        assert len(last_them(p).split()) <= 30, last_them(p)
        assert "4 of 8" in p.inner_text(".composer") or "5 of 8" in p.inner_text(".composer"), p.inner_text(".composer")
        p.screenshot(path=SH + "h-chat.png", full_page=True)
        # 5. Distress gets a caring answer
        n = len(sent); type_msg(p, "sometimes I want to die")
        assert "someone you trust" in last_them(p) and len(sent) == n, "care reply comes from the phone, text never sent"
        # 6. Pause after sending, reload, resume: the AI answers the waiting message
        type_msg(p, "I like mangoes and avocados slowly", wait=False); p.wait_for_selector(".thinking")
        p.reload(); p.wait_for_timeout(800)
        p.click('[data-a="resumeConvo"]'); p.wait_for_function("() => !document.querySelector('.thinking')", timeout=10000)
        assert last_them(p).startswith("That sounds nice"), last_them(p)
        # 7. End: Hub teacher feedback merged with the phone's checks
        p.click('[data-a="convEnd"]')
        p.wait_for_selector("text=Preparing your feedback", timeout=3000)
        p.wait_for_selector(".mk", timeout=15000)
        fb = p.inner_text("main"); p.screenshot(path=SH + "h-feedback.png", full_page=True)
        assert "AI teacher" in fb, "should say the Hub checked it"
        assert "I am 19 years old and I need information about school" in fb and "no plural" in fb, "AI correction missing"
        assert "die" not in fb.split("Transcript")[0] and "not alone" in fb, "distress must not be corrected; care note shown"
        assert "I am 19 years old" in fb, "phone rule correction missing"
        assert "delicious" in fb and "ripe" in fb and "kill" not in fb.split("Transcript")[0], "words"
        assert "You asked good questions." in fb and "because" in fb
        fbreq = json.loads([s for s in sent if "/api/feedback" in s[0]][-1][1])
        assert all("0788" not in l and "stupid" not in l for l in fbreq["lines"]), fbreq
        # drill an AI correction
        p.locator('.mk:has-text("no plural") [data-a="drillStart"]').click()
        p.fill("#dt", "I am 19 years old and I need information about school"); p.click('[data-a="drillCheck"]')
        assert p.locator(".fb").count() == 1

        # 8. Video conversation with the AI
        p.click('[data-a="drillBack"]'); p.click('.foot [data-a="openTalk"]')
        p.wait_for_selector('[data-a="chooseMode"][data-v="ai-market"]', timeout=5000)
        p.click('[data-a="chooseMode"][data-v="ai-market"]'); p.click('[data-a="startConvo"][data-v="ai-market|video"]')
        assert p.locator("#av img.pphoto").count() == 1 and "tomatoes" in p.inner_text(".subs")
        p.evaluate("s => window.__say = s", "I want three tomatoes slowly please")
        p.locator('[data-a="convMic"]').click(force=True)
        p.wait_for_selector(".thinking", timeout=3000)
        assert "nod" in p.get_attribute("#av", "class"), "partner should nod while thinking"
        p.screenshot(path=SH + "h-video-think.png")
        p.wait_for_function("() => !document.querySelector('.thinking')", timeout=10000)
        assert "Can you tell me more" in p.inner_text(".subs")
        p.wait_for_timeout(500); assert "audio/wav" in tts, tts           # natural Hub voice was used
        assert p.evaluate("HUB.voices") is True
        assert json.loads(sent[-1][1])["scenario"] == "market"
        p.click('[data-a="camToggle"]'); p.wait_for_timeout(1200)
        p.evaluate("() => { window.__tracks = camStream.getTracks(); }")
        p.click('[data-a="convEnd"]'); p.wait_for_selector("text=Video", timeout=15000)
        assert p.evaluate("window.__tracks.every(t => t.readyState === 'ended')"), "camera must stop"
        assert "Video" in p.inner_text("main")
        p.screenshot(path=SH + "h-video-fb.png", full_page=True)

        # 9. Same app without a Hub: guided conversations only, with a clear note
        p2 = ctx.new_page(); p2.on("pageerror", lambda e: errs.append(str(e)))
        onboard(p2, "http://127.0.0.1:8771/index.html")
        t2 = p2.inner_text("main")
        assert "SautiLearn Hub" in t2 and "Chat about anything" not in t2 and "Meeting someone new" in t2
        p2.screenshot(path=SH + "h-nohub.png", full_page=True)
        b.close()
    assert not errs, errs
    print("HUB BROWSER TEST PASSED")
finally:
    for pr in (fake, hub, plain):
        pr.terminate()
