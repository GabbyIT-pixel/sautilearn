"""Partner choice (Talia / Rowan), any-topic conversations, clean welcome screen."""
import os, sys, subprocess, time, json
from playwright.sync_api import sync_playwright
import os as _o, sys as _s; _s.path.insert(0, _o.path.dirname(_o.path.abspath(__file__))); import _appready  # wait for the app to load
HUB = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
fake = subprocess.Popen([sys.executable, HUB + "/tests/fake_ollama.py", "11501"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
hub = subprocess.Popen([sys.executable, HUB + "/sautilearn_hub.py", "--port", "8791", "--ai-url", "http://127.0.0.1:11501"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
plain = subprocess.Popen([sys.executable, "-m", "http.server", "8775", "--directory", os.path.join(HUB, "..", "prototype")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
MOCK = """window.__say=''; window.SpeechRecognition = window.webkitSpeechRecognition = class { start(){ setTimeout(()=>{ const r=[{transcript: window.__say}]; r.isFinal=true; this.onresult && this.onresult({resultIndex:0, results:[r]}); setTimeout(()=>this.onend && this.onend(), 200); }, 30); } stop(){} abort(){} };"""
SH = os.environ.get("SHOTS", "/tmp/"); errs, sent = [], []

def onboard(p, url):
    p.goto(url)
    body = p.inner_text("body")
    assert "Trial version" not in body and "Find your voice" not in body, "cover texts must be gone"
    p.screenshot(path=SH + "p-welcome.png")
    p.click('[data-a="setLang"][data-v="en"]'); p.fill("#name", "Gabriel"); p.click('[data-a="pickAv"]'); p.click('[data-a="saveProfile"]'); p.click('[data-a="skipTest"]')
    p.click('.nav [data-a="openTalk"]'); p.wait_for_timeout(500)

def them(p): return p.locator(".msg.them .bub").last.inner_text().split("\n🔊")[0].strip()
def say(p, text):
    if p.locator("#cin").count() == 0: p.click('[data-a="convType"]')
    p.fill("#cin", text); p.click('[data-a="convSend"]')
    p.wait_for_function("() => !document.querySelector('.thinking')", timeout=10000); p.wait_for_timeout(80)

try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"])
        ctx = b.new_context(viewport={"width": 400, "height": 860}, permissions=["camera", "microphone"]); ctx.add_init_script(MOCK)
        p = ctx.new_page(); p.on("pageerror", lambda e: errs.append(str(e)))
        onboard(p, "http://127.0.0.1:8775/index.html")
        # partner picker
        assert p.locator(".partner").count() == 2 and "Talia" in p.inner_text(".partners") and "Rowan" in p.inner_text(".partners")
        assert "on" in p.get_attribute('.partner[data-v="f"]', "class")
        p.screenshot(path=SH + "p-talk.png", full_page=True)
        # Talia in video
        p.click('[data-a="chooseMode"][data-v="meet"]'); p.click('[data-a="startConvo"][data-v="meet|video"]')
        assert "I'm Talia" in p.inner_text(".subs") and p.evaluate("document.querySelector('#av img.pphoto').src.endsWith(PARTNER_PHOTO.f)")
        p.wait_for_timeout(400); p.screenshot(path=SH + "p-keza.png")
        p.click('[data-a="convEnd"]') if p.locator('[data-a="convEnd"]').count() else None
        p.goto("http://127.0.0.1:8775/index.html"); p.wait_for_timeout(400)
        p.evaluate("S.convo = null; save(); go('talk')")
        # switch to Rowan
        p.click('.partner[data-v="m"]')
        assert "on" in p.get_attribute('.partner[data-v="m"]', "class") and p.evaluate("S.partner") == "m"
        assert p.evaluate("document.querySelector('.convcard .fimg').src.endsWith(PARTNER_PHOTO.m)") and "Rowan wants" in p.inner_text(".convcard >> nth=0")
        p.click('[data-a="chooseMode"][data-v="interview"]'); p.click('[data-a="startConvo"][data-v="interview|video"]')
        assert p.evaluate("document.querySelector('#av img.pphoto').src.endsWith(PARTNER_PHOTO.m)") and "Mr Rowan" in p.inner_text("main")
        p.wait_for_timeout(400); p.screenshot(path=SH + "p-ganza.png")
        p.evaluate("S.convo = null; C = null; save(); go('talk')")
        p.click('.partner[data-v="f"]')
        # any topic, offline
        p.click('[data-a="chooseMode"][data-v="any"]')
        assert p.locator("#topicIn").count() == 1 and p.locator(".chipbtn").count() >= 12
        p.evaluate("document.getElementById('topicIn').value=''")
        p.click('[data-a="startConvo"][data-v="any|audio"]'); assert "topic" in p.inner_text("#toast").lower()
        p.fill("#topicIn", "sexy stuff"); p.click('[data-a="startConvo"][data-v="any|audio"]'); assert "different topic" in p.inner_text("#toast")
        p.click('[data-a="topicPick"][data-v="fashion"]'); assert p.input_value("#topicIn") == "fashion"
        p.screenshot(path=SH + "p-topic.png")
        p.click('[data-a="startConvo"][data-v="any|audio"]')
        assert "talk about fashion" in them(p) and "I'm Talia" in them(p), them(p)
        step = p.evaluate("C.step")
        say(p, "Will you be my girlfriend?")
        assert "AI practice partner" in them(p) and "why did you choose this topic?" in them(p), them(p)
        say(p, "Where are you from?"); assert "Kigali" in them(p)
        say(p, "Sorry, I don't understand"); assert "more slowly" in them(p) and "Why did you choose" in them(p), them(p)
        assert p.evaluate("C.step") == step, "questions from the learner must not skip the conversation forward"
        for line in ["I chose fashion because I love making clothes for my sisters.", "I like the bright colours of kitenge fabric most.",
                     "I became interested when I was twelve years old.", "One day I made a dress for my mother and she wore it to church.",
                     "I felt very proud because everyone liked it.", "My best friend likes fashion too, but she prefers shoes.",
                     "Next I would like to learn how to use a sewing machine.", "My advice is to practise every day because it takes time."]:
            say(p, line)
        assert "enjoyed talking about fashion" in them(p), them(p)
        p.click('[data-a="convEnd"]') if p.locator('[data-a="convEnd"]').count() else p.click('[data-a="seeFb"]') if p.locator('[data-a="seeFb"]').count() else None
        p.wait_for_selector("text=Your scores by criterion", timeout=5000)
        fb = p.inner_text("main"); assert "Talk about anything" in fb and p.evaluate("S.talkReports[0].partner") == "f" and p.evaluate("S.talkReports[0].topic") == "fashion"

        # 18+ social and dating practice: age gate, polite "no" is respected
        p.evaluate("S.convo = null; C = null; save(); go('talk')")
        p.click('[data-a="chooseMode"][data-v="date"]'); assert "18 or older" in p.inner_text(".sheet")
        p.click('[data-a="adultNo"]'); assert p.locator('[data-a="chooseMode"][data-v="date"]').count() == 0
        p.evaluate("S.profile.adult = undefined; save(); go('talk')")
        p.click('[data-a="chooseMode"][data-v="date"]'); p.click('[data-a="adultYes"]')
        p.click('[data-a="startConvo"][data-v="date|audio"]')
        assert "I'm Talia" in them(p)
        for line in ["Hi Talia, I'm fine thanks.", "I really enjoyed the music and dancing.", "I like cooking and playing football.", "I love gospel and afrobeat music.", "I meet my friends at the youth centre."]:
            say(p, line)
        assert "have tea together" in them(p)
        say(p, "Thank you, but maybe another time.")
        assert "No problem at all" in them(p), them(p)
        p.screenshot(path=SH + "p-date.png", full_page=True)
        p.evaluate("S.convo = null; C = null; save(); go('talk')")

        # Hub: open AI chat with any topic and a male partner
        p2 = ctx.new_page(); p2.on("pageerror", lambda e: errs.append(str(e)))
        p2.on("request", lambda r: sent.append(r.post_data) if r.url.endswith("/api/chat") else None)
        onboard(p2, "http://127.0.0.1:8791/"); p2.wait_for_selector(".aicard")
        p2.click('.partner[data-v="m"]')
        p2.click('[data-a="chooseMode"][data-v="ai-free"]'); p2.fill("#topicIn", "cooking with my grandmother")
        p2.click('[data-a="startConvo"][data-v="ai-free|video"]')
        assert "I'm Rowan. I'd love to talk about cooking with my grandmother" in p2.inner_text(".subs")
        p2.click('[data-a="convType"]') if p2.locator('[data-a="convType"]').count() else None
        say(p2, "She makes the best beans with bananas")
        req = json.loads(sent[-1]); assert req["partner"] == "m" and req["topic"] == "cooking with my grandmother", req
        assert req["history"][0]["text"].startswith("Hi! I'm Rowan")
        b.close()
    assert not errs, errs
    print("PARTNER CHECKS PASSED")
finally:
    for x in (fake, hub, plain): x.terminate()
