#!/usr/bin/env python3
"""SautiLearn Hub: free, offline AI conversation partner for a camp's local Wi-Fi.

Run it on any laptop or mini-PC at a school or youth centre. Learners' phones
connect to the same Wi-Fi, open http://<hub-address>:8080 and can then have
open conversations with an AI partner. The AI is a free, open-source model run
by Ollama (or any OpenAI-compatible local server such as llama.cpp) on the same
machine. Nothing is paid, nothing goes to the internet, and nothing a learner
says is saved.

Only the Python standard library is used, so there is nothing to pip install.

    python3 sautilearn_hub.py                      # uses Ollama on this computer
    python3 sautilearn_hub.py --model gemma4:e4b    # a stronger model for laptops with 16 GB RAM
    python3 sautilearn_hub.py --backend mock       # no AI, for testing the app
"""
import argparse
import json
import os
import re
import socket
import sys
import threading
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

VERSION = "0.1.0"
HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_APP = os.path.normpath(os.path.join(HERE, "..", "prototype"))

LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"]

# ---------------------------------------------------------------- safety
# Same checks as the app, so they hold even if someone talks to the Hub directly.
UNSAFE = re.compile(r"\b(kill|stupid|idiot|hate you|shut up|sex|sexy|drugs?|gun|fuck|shit|bitch|naked)\b", re.I)
PRIVATE = re.compile(r"(\+?\d[\d\s-]{7,}\d)|@\w+\.\w+|\b(my address is|my number is|password)\b", re.I)
URL = re.compile(r"https?://\S+|www\.\S+", re.I)
DISTRESS = re.compile(r"\b(kill myself|suicide|want to die|end my life|hurt myself|self[- ]harm|someone hurt me|abuse[sd]?|rape[sd]?)\b", re.I)

DISTRESS_REPLY = ("I'm really sorry you feel this way. You matter. Please talk to someone you trust today, "
                  "like a teacher, a camp social worker or a health worker. They can help you. "
                  "We can stop the lesson now, or keep talking about something calm if you like.")

# ---------------------------------------------------------------- scenarios
# Each scenario tells the AI who it is. The app sends only the scenario id,
# never free instructions, so a learner cannot turn the AI into something else.
# The learner picks a partner: Talia (a young woman) or Rowan (a young man). {name} and {title} are filled in.
PARTNERS = {"f": {"name": "Talia", "desc": "a warm, cheerful Rwandan woman of about 20"},
            "m": {"name": "Rowan", "desc": "a friendly, confident Rwandan man of about 22"}}
TITLES = {"market": {"f": "Mama ", "m": "Papa "}, "opinion": {"f": "Ms ", "m": "Mr "}}

SCENARIOS = {
    "free": {
        "who": "{name}",
        "role": "{desc} and an English practice partner from Kigali",
        "goal": "have a relaxed, natural conversation about ANY topic the learner wants: follow their lead, show real interest, share a little about yourself and ask about their ideas and experiences. If they change topic, go with it",
        "opening": "Hi! I'm {name}. It's nice to talk with you. How is your day going?",
    },
    "market": {
        "who": "{title}{name}",
        "role": "{desc} with a fruit and vegetable stall at the market",
        "goal": "role-play buying food at a market. Offer items, give prices in Rwandan francs, let the learner ask questions and bargain politely",
        "opening": "Good morning! Welcome to my stall. I have fresh tomatoes, bananas and avocados today. What would you like?",
    },
    "date": {
        "who": "{name}",
        "role": "{desc}. You met the learner at a youth centre event and are now chatting over tea",
        "goal": "practise friendly, respectful social and dating English between adults: getting to know each other, hobbies, music, plans, inviting someone out, and accepting or declining politely. Keep it light, warm and kind. Never be sexual, never describe physical intimacy, never say you love the learner, never pressure. If the learner says no, accept it gracefully. If the learner seems lonely or very attached, gently remind them you are an AI practice partner and encourage real friendships",
        "opening": "Hi! I'm {name}. I think we met at the youth centre event. It's nice to see you again! How has your week been?",
    },
    "opinion": {
        "who": "{title}{name}",
        "role": "{desc} who coaches the debate club at a secondary school",
        "goal": "discuss one everyday topic at a time (for example phones at school, sport, learning online, keeping the camp clean). Ask the learner's opinion, ask for reasons and examples, and sometimes give a gentle opposite view",
        "opening": "Hello, welcome to debate club! Let's start with an easy question. Do you think students should be allowed to use phones at school? Why?",
    },
}

LEVEL_STYLE = {
    "A1": "The learner is a beginner (CEFR A1). Use only very common words and the present tense. Maximum 12 words per reply, at most 2 short sentences. Ask one simple question.",
    "A2": "The learner is elementary (CEFR A2). Use common everyday words, simple present and past. Maximum 18 words per reply, at most 2 sentences. Ask one simple question.",
    "B1": "The learner is intermediate (CEFR B1). Use clear everyday English. Maximum 28 words per reply, at most 3 sentences. Ask one open question.",
    "B2": "The learner is upper-intermediate (CEFR B2). Use natural English with some less common words. Maximum 35 words per reply. Ask questions that need reasons or examples.",
    "C1": "The learner is advanced (CEFR C1). Use rich, natural English and idioms now and then. Maximum 45 words per reply. Challenge the learner to explain, compare and justify.",
    "C2": "The learner is near-native (CEFR C2). Speak as to an educated adult, with nuance. Maximum 50 words per reply. Push for precise, well-argued answers.",
}
MAX_WORDS = {"A1": 16, "A2": 24, "B1": 36, "B2": 45, "C1": 55, "C2": 60}


def persona(scenario, partner):
    p = PARTNERS.get(partner, PARTNERS["f"])
    fill = {"name": p["name"], "desc": p["desc"], "title": TITLES.get(scenario, {}).get(partner if partner in PARTNERS else "f", "")}
    return {k: v.format(**fill) for k, v in SCENARIOS[scenario].items()}


TOPIC_OK = re.compile(r"^[\w ',.&-]{1,40}$", re.U)


def clean_topic(topic):
    topic = re.sub(r"\s+", " ", str(topic or "")).strip()[:40]
    if not topic or not TOPIC_OK.match(topic) or UNSAFE.search(topic) or PRIVATE.search(topic) or DISTRESS.search(topic):
        return ""
    return topic


def system_prompt(scenario, level, partner="f", topic=""):
    sc = persona(scenario, partner)
    about = (f"The learner chose to talk about: \"{topic}\". Start there, but they may move to any other topic.\n" if topic else "")
    return (
        f"You are {sc['who']}, {sc['role']}. You are talking with a young refugee in Rwanda who is learning English; "
        f"their first language is Kinyarwanda. Your task: {sc['goal']}.\n"
        f"{about}{LEVEL_STYLE[level]}\n"
        "Rules:\n"
        "- Start every reply with ONE tag for your face, then your words: [smile], [laugh], [surprised], [thinking], [nod] or [warm]. "
        "Use [laugh] when something is funny, [surprised] for surprising news, [warm] for kind or personal moments.\n"
        "- Reply in English only, as natural spoken conversation: no lists, no emojis, no markdown, no other stage directions.\n"
        "- Listen carefully. Respond directly to what the learner just said and mention a specific detail from it. "
        "If they asked you something, answer it first, honestly and in your character, then ask one related question. "
        "Remember what they told you earlier and refer back to it. Never ignore their message or jump to an unrelated topic.\n"
        "- Sound like a real friend: react naturally (for example 'Oh really?', 'Haha, that's funny!', 'Wow!'), share a small detail about yourself sometimes, and be warm, patient and encouraging.\n"
        "- Do not correct the learner's grammar during the chat; feedback comes at the end. If you cannot understand, kindly ask them to say it again.\n"
        "- Never ask for or repeat phone numbers, addresses, full names, passwords or other private details.\n"
        "- Do not ask about war, violence, why they left their country, or other painful memories. If the learner brings up something painful, answer kindly in one sentence and gently suggest talking to a trusted adult or camp staff, then offer a calmer topic.\n"
        "- Keep everything suitable for children. Refuse anything sexual, violent, hateful or dangerous, and return to the lesson.\n"
        "- Never say you are human. If asked, say you are an AI practice partner.\n"
        "- If the learner asks you to be their girlfriend or boyfriend, says they love you or asks for a relationship, thank them kindly, explain you are an AI practice partner and cannot be in a relationship, and carry on the conversation warmly."
    )


FEEDBACK_PROMPT = (
    "You are an English teacher. Below are sentences written or spoken by a {level} learner whose first language is Kinyarwanda.\n"
    "Return ONLY a JSON object, with no other text, in this form:\n"
    '{{"corrections":[{{"orig":"exact learner sentence","fixed":"corrected sentence","why":"short simple reason"}}],'
    '"words":[["useful word","simple meaning"]],"strengths":["short praise"],"tip":"one short practical tip",'
    '"better":[{{"orig":"exact learner sentence","model":"a full-marks version: correct, complete, with a reason or example, same meaning, 1-3 sentences; if the idea does not answer the question or the reason only repeats the question, use a sensible idea instead"}}]}}\n'
    "Rules: check EVERY sentence carefully and correct every real grammar or word mistake (verb forms, -s endings, tenses, articles, "
    "plurals, word order, wrong words), at most 8 corrections (ignore missing capital letters and full stops, "
    "because speech was turned into text); copy \"orig\" exactly from the learner sentences; keep \"fixed\" as close to the original as possible; "
    "at most 4 words the learner could use next time on this topic; at most 2 strengths, and only true ones: "
    "very short or very simple answers are NOT excellent, so do not praise them as advanced; reasons in very simple English.\n"
    "Learner sentences:\n{lines}"
)

# ---------------------------------------------------------------- AI backends
class Backend:
    name = "none"
    def chat(self, messages, max_tokens, json_mode=False):
        raise NotImplementedError
    def ready(self):
        return True


class OllamaBackend(Backend):
    """Ollama: free, open-source model runner (https://ollama.com)."""
    name = "ollama"
    def __init__(self, url, model, timeout):
        self.url, self.model, self.timeout = url.rstrip("/"), model, timeout
    def _post(self, path, body):
        req = urllib.request.Request(self.url + path, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=self.timeout) as r:
            return json.loads(r.read().decode())
    def chat(self, messages, max_tokens, json_mode=False):
        body = {"model": self.model, "messages": messages, "stream": False, "keep_alive": "30m",
                "options": {"temperature": 0.2 if json_mode else 0.6, "num_predict": max_tokens, "num_ctx": 2048}}
        if json_mode:
            body["format"] = "json"
        return self._post("/api/chat", body)["message"]["content"]
    def ready(self):
        try:
            with urllib.request.urlopen(self.url + "/api/tags", timeout=3) as r:
                names = [m.get("name", "") for m in json.loads(r.read().decode()).get("models", [])]
            want = self.model if ":" in self.model else self.model + ":latest"
            return want in names or self.model in names
        except Exception:
            return False


class OpenAICompatBackend(Backend):
    """Any local OpenAI-compatible server, e.g. llama.cpp's llama-server or LM Studio."""
    name = "openai"
    def __init__(self, url, model, timeout):
        self.url, self.model, self.timeout = url.rstrip("/"), model, timeout
    def chat(self, messages, max_tokens, json_mode=False):
        body = {"model": self.model, "messages": messages, "max_tokens": max_tokens, "temperature": 0.2 if json_mode else 0.6}
        req = urllib.request.Request(self.url + "/v1/chat/completions", data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=self.timeout) as r:
            return json.loads(r.read().decode())["choices"][0]["message"]["content"]
    def ready(self):
        try:
            with urllib.request.urlopen(self.url + "/v1/models", timeout=3):
                return True
        except Exception:
            return False


class MockBackend(Backend):
    """No AI at all: predictable answers so the app can be tested on any computer."""
    name = "mock"
    REPLIES = ["That sounds great! Can you tell me more?", "Oh, really? Why do you like it?",
               "Interesting! What did you do yesterday?", "I see. What do you want to do in the future?"]
    def __init__(self):
        self.n = 0
        self.lock = threading.Lock()
    def chat(self, messages, max_tokens, json_mode=False):
        if json_mode:
            lines = [l[2:] for l in messages[-1]["content"].split("\n") if l.startswith("- ")]
            corr = []
            for l in lines:
                m = re.search(r"\bi have (\d+) years\b", l, re.I)
                if m:
                    corr.append({"orig": l, "fixed": re.sub(r"\bi have (\d+) years\b", r"I am \1 years old", l, flags=re.I), "why": "Use 'be' for age."})
                if re.search(r"\bhe go\b", l, re.I):
                    corr.append({"orig": l, "fixed": re.sub(r"\bhe go\b", "he goes", l, flags=re.I), "why": "After he, add -s."})
            corr.append({"orig": "a sentence the learner never said", "fixed": "x", "why": "should be dropped"})
            return json.dumps({"corrections": corr, "words": [["delicious", "very tasty"], ["weekend", "Saturday and Sunday"]],
                               "strengths": ["You kept the conversation going."], "tip": "Try to add 'because' and a reason."})
        with self.lock:
            self.n += 1
            return self.REPLIES[(self.n - 1) % len(self.REPLIES)]


# ---------------------------------------------------------------- cleaning AI output
MOODS = {"smile", "laugh", "surprised", "thinking", "nod", "warm"}


def take_mood(text):
    """Split the face tag the model puts first, e.g. '[laugh] Haha!' -> ('laugh', 'Haha!')."""
    m = re.match(r"\s*[\[(*]\s*(\w+)\s*[\])*]\s*", text or "")
    if m and m.group(1).lower() in MOODS:
        return m.group(1).lower(), text[m.end():]
    return None, text or ""


def guess_mood(reply):
    if re.search(r"\b(haha+|hehe|that's funny|so funny)\b", reply, re.I):
        return "laugh"
    if re.search(r"\b(wow|really\?|no way|amazing)\b", reply, re.I):
        return "surprised"
    return "smile" if "!" in reply else "nod"


def clean_reply(text, level):
    """Make a model reply safe and short enough for the learner's level."""
    text = re.sub(r"<think>.*?</think>", " ", text or "", flags=re.S | re.I)   # reasoning models
    text = re.sub(r"\*[^*\n]{1,40}\*", " ", text) if re.search(r"\*(smiles|laughs|nods|grins|chuckles)", text, re.I) else text
    text = re.sub(r"\((smiles|laughs|nods|grins|chuckles)[^)]*\)", " ", text, flags=re.I)   # stage directions
    text = re.sub(r"[*_#`>\[\]]", "", text)                                      # markdown
    text = URL.sub("", text)
    text = re.sub(r"^\s*\w[\w .']{0,20}:\s+", "", text)                          # "Amani: ..." prefix
    text = re.sub(r"\s+", " ", text).strip()
    if not text or UNSAFE.search(text) or PRIVATE.search(text):
        return None
    limit = MAX_WORDS[level]
    sentences = re.findall(r"[^.!?]+[.!?]*", text)
    sentences = [s.strip() for s in sentences if s.strip()]
    out, n = [], 0
    for s in sentences:
        w = len(s.split())
        if n + w > limit:
            break
        out.append(s); n += w
    # keep the conversation moving: make sure a question survives the cut
    question = next((s for s in sentences if s.endswith("?") and len(s.split()) <= limit), None)
    if question and not any(s.endswith("?") for s in out):
        if out and n + len(question.split()) <= limit + 6:
            out.append(question)
        else:
            out = [question]
    if not out and sentences:
        out = [sentences[0]]
    reply = " ".join(out).strip()
    if len(reply.split()) > limit + 10:                                         # one very long sentence
        reply = " ".join(reply.split()[:limit]).rstrip(",;:") + "..."
    return reply or None


def parse_json(text):
    text = re.sub(r"<think>.*?</think>", " ", text or "", flags=re.S | re.I)
    a, b = text.find("{"), text.rfind("}")
    if a < 0 or b <= a:
        return None
    try:
        return json.loads(text[a:b + 1])
    except ValueError:
        return None


def norm(s):
    return re.sub(r"[^a-z0-9' ]", "", s.lower()).strip()


def clean_feedback(raw, lines):
    """Keep only feedback we can trust: corrections must quote what the learner really said."""
    out = {"corrections": [], "words": [], "strengths": [], "tip": "", "better": []}
    if not isinstance(raw, dict):
        return out
    said = {norm(l): l for l in lines}
    for c in raw.get("corrections") or []:
        if not isinstance(c, dict):
            continue
        orig, fixed, why = str(c.get("orig", "")), str(c.get("fixed", "")), str(c.get("why", ""))
        match = said.get(norm(orig)) or next((l for k, l in said.items() if norm(orig) and norm(orig) in k), None)
        if not match or not fixed or norm(fixed) == norm(match) or not why:
            continue
        if any(UNSAFE.search(x) for x in (fixed, why)):
            continue
        out["corrections"].append({"orig": match, "fixed": fixed[:300], "why": why[:200]})
        if len(out["corrections"]) == 8:
            break
    for w in raw.get("words") or []:
        if isinstance(w, (list, tuple)) and len(w) == 2 and all(isinstance(x, str) and x.strip() for x in w):
            if len(w[0].split()) <= 3 and not UNSAFE.search(w[0] + " " + w[1]):
                out["words"].append([w[0].strip().lower()[:40], w[1].strip()[:120]])
        if len(out["words"]) == 4:
            break
    out["better"] = []
    for b in raw.get("better") or []:
        if not isinstance(b, dict):
            continue
        orig, model = str(b.get("orig", "")), str(b.get("model", ""))
        match = said.get(norm(orig)) or next((l for k, l in said.items() if norm(orig) and norm(orig) in k), None)
        if match and model.strip() and len(model) <= 400 and norm(model) != norm(match) and not UNSAFE.search(model) and not PRIVATE.search(model):
            out["better"].append({"orig": match, "model": model.strip()})
        if len(out["better"]) == 8:
            break
    for s in raw.get("strengths") or []:
        if isinstance(s, str) and s.strip() and not UNSAFE.search(s):
            out["strengths"].append(s.strip()[:120])
        if len(out["strengths"]) == 2:
            break
    tip = raw.get("tip")
    if isinstance(tip, str) and not UNSAFE.search(tip):
        out["tip"] = tip.strip()[:200]
    return out


# ---------------------------------------------------------------- voices
class PiperVoices:
    """Natural voices from Piper (free, open-source, offline): https://github.com/OHF-Voice/piper1-gpl
    Put voice files (.onnx + .onnx.json) in hub/voices/ and name them in VOICES."""
    VOICES = {"f": os.environ.get("SAUTI_VOICE_F", "en_GB-jenny_dioco-medium"),
              "m": os.environ.get("SAUTI_VOICE_M", "en_GB-northern_english_male-medium")}

    def __init__(self, piper_cmd, voice_dir):
        self.cmd, self.dir = piper_cmd, voice_dir
        self.cache, self.lock = {}, threading.Lock()

    def model(self, partner):
        path = os.path.join(self.dir, self.VOICES.get(partner, self.VOICES["f"]) + ".onnx")
        return path if os.path.exists(path) else None

    def ready(self):
        return bool(self.cmd) and any(self.model(g) for g in ("f", "m"))

    def say(self, text, partner):
        import subprocess
        import tempfile
        model = self.model(partner) or self.model("m" if partner == "f" else "f")
        if not model:
            raise OSError("no voice")
        key = (model, text)
        with self.lock:
            if key in self.cache:
                return self.cache[key]
        with tempfile.TemporaryDirectory() as tmp:
            out = os.path.join(tmp, "say.wav")
            subprocess.run(self.cmd.split() + ["--model", model, "--output_file", out], input=text.encode(),
                           check=True, timeout=30, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            with open(out, "rb") as f:
                wav = f.read()
        with self.lock:
            if len(self.cache) > 60:
                self.cache.clear()
            self.cache[key] = wav
        return wav


# ---------------------------------------------------------------- the Hub
class Hub:
    def __init__(self, backend, app_dir, max_parallel=1, wait=45, voices=None):
        self.backend, self.app_dir, self.voices = backend, app_dir, voices
        self.slots = threading.Semaphore(max_parallel)
        self.wait = wait
        self.waiting = 0
        self.lock = threading.Lock()
        self.hits = {}          # ip -> recent request times (for fair sharing); no content is kept
        self.ready_cache = (0, False)

    def is_ready(self):
        t, ok = self.ready_cache
        if time.time() - t > (10 if ok else 2):     # re-check soon if the AI was not ready yet
            ok = self.backend.ready()
            self.ready_cache = (time.time(), ok)
        return ok

    def too_fast(self, ip, per_min=60):
        now = time.time()
        with self.lock:
            times = [t for t in self.hits.get(ip, []) if now - t < 60]
            times.append(now)
            self.hits[ip] = times
            return len(times) > per_min

    def run(self, messages, max_tokens, json_mode=False):
        with self.lock:
            self.waiting += 1
        try:
            if not self.slots.acquire(timeout=self.wait):
                raise TimeoutError("busy")
        finally:
            with self.lock:
                self.waiting -= 1
        try:
            return self.backend.chat(messages, max_tokens, json_mode)
        finally:
            self.slots.release()

    # -- /api/chat
    def chat(self, body):
        scenario = body.get("scenario") if body.get("scenario") in SCENARIOS else "free"
        if scenario == "date" and body.get("adult") is not True:   # adults only
            scenario = "free"
        level = body.get("level") if body.get("level") in LEVELS else "A2"
        history = body.get("history") if isinstance(body.get("history"), list) else []
        history = [h for h in history[-16:] if isinstance(h, dict) and h.get("who") in ("me", "them") and isinstance(h.get("text"), str)]
        partner = body.get("partner") if body.get("partner") in PARTNERS else "f"
        topic = clean_topic(body.get("topic"))
        sc = persona(scenario, partner)
        if not history or history[-1]["who"] != "me":
            return {"reply": sc["opening"], "source": "opening"}
        last = history[-1]["text"][:600]
        if DISTRESS.search(last):
            return {"reply": DISTRESS_REPLY, "source": "safety", "care": True}
        if UNSAFE.search(last):
            return {"reply": "Let's keep our conversation kind and about learning English. Can you tell me about something you enjoy?", "source": "safety"}
        if PRIVATE.search(last):
            return {"reply": "Please don't share phone numbers, emails or addresses here. Let's keep talking about something else.", "source": "safety"}
        msgs = [{"role": "system", "content": system_prompt(scenario, level, partner, topic)}]
        if history[0]["who"] != "them":          # the app normally sends its opening line first
            msgs.append({"role": "assistant", "content": sc["opening"]})
        for h in history:
            text = h["text"][:600]
            if UNSAFE.search(text) or PRIVATE.search(text):
                continue
            msgs.append({"role": "user" if h["who"] == "me" else "assistant", "content": text})
        for attempt in range(2):
            mood, raw = take_mood(self.run(msgs, 130))
            reply = clean_reply(raw, level)
            if reply:
                return {"reply": reply, "source": "ai", "mood": mood or guess_mood(reply)}
        return {"reply": "Sorry, I didn't understand. Can you say that again in a different way?", "source": "fallback"}

    # -- /api/listening: a fresh conversation and questions for advanced listening
    def listening(self, body):
        level = body.get("level") if body.get("level") in ("B2", "C", "C1") else "C1"
        for attempt in range(2):
            raw = parse_json(self.run([{"role": "user", "content": LISTEN_PROMPT.format(level=level)}], 900, json_mode=True))
            out = clean_listening(raw)
            if out:
                return out
        raise ValueError("no valid listening test")

    # -- /api/revise: the learner's own answer, rewritten for full marks
    def revise(self, body):
        text = str(body.get("text", ""))[:2500].strip()
        if not text or UNSAFE.search(text) or PRIVATE.search(text):
            raise ValueError("nothing to revise")
        level = str(body.get("level", "B1"))[:3]
        task = re.sub(r"\s+", " ", str(body.get("task", "")))[:400]
        missing = ", ".join(str(m)[:80] for m in (body.get("missing") or [])[:6] if isinstance(m, str)) or "none"
        kind = body.get("kind")
        extra = {"email": "It is an email: include a greeting and a closing.", "essay": "It is an essay: use paragraphs and a conclusion.",
                 "summary": "It is a summary: keep it 40-60 words.", "talk": "It is spoken: keep natural spoken sentences."}.get(kind, "")
        prompt = REVISE_PROMPT.format(level=level, task=task or "answer the question", missing=missing, extra=extra, text=text)
        for attempt in range(2):
            out = clean_revised(parse_json(self.run([{"role": "user", "content": prompt}], 700, json_mode=True)), text)
            if out:
                return out
        raise ValueError("no revision")

    # -- /api/feedback
    def feedback(self, body):
        level = body.get("level") if body.get("level") in LEVELS else "A2"
        lines = [l.strip()[:400] for l in (body.get("lines") or []) if isinstance(l, str) and l.strip()]
        lines = [l for l in lines if not UNSAFE.search(l) and not PRIVATE.search(l)][-30:]
        if not lines:
            return clean_feedback({}, [])
        prompt = FEEDBACK_PROMPT.format(level=level, lines="\n".join("- " + l for l in lines))
        raw = parse_json(self.run([{"role": "user", "content": prompt}], 500, json_mode=True))
        return clean_feedback(raw, lines)


LISTEN_PROMPT = """Write a NEW short English listening test for refugee youth (age 15-25) in Rwanda, level {level}.
A natural conversation between two young people: Talia (code "f", a woman) and Rowan (code "m", a man).
Everyday topic such as school, work, training, health, sport, community, family, plans. 5 to 8 turns, each 1-3 sentences.
Include at least one change of plan or a reason, and one opinion. Kind, safe, no romance, no violence.
Then 4 multiple-choice questions: main idea, two details, one inference or opinion. Each has exactly 3 short options and one right answer.
Return ONLY JSON: {{"title":"...","lines":[["f","..."],["m","..."]],"qs":[{{"q":"...","opts":["...","...","..."],"ans":0,"why":"short quote from the conversation"}}],"dict":"one short sentence from the conversation"}}"""


REVISE_PROMPT = """You are an English teacher. Rewrite the learner's answer so that it would get FULL MARKS for this task at level {level}.
Task: {task}
Points the answer is missing: {missing}
Rules: keep the learner's own ideas, facts and order ONLY when they answer the task sensibly. If an idea is off-topic,
circular (the reason just repeats the question, e.g. "hard because it is hard"), too vague, or wrong, do not keep it: replace it with
a sound idea that answers the task, and explain why in one short sentence in "note". Correct every mistake; add linking words, a reason and an example where needed,
and the missing points; use precise vocabulary suitable for {level}; at most 40% longer than the original. Do NOT invent personal facts:
if a detail only the learner knows is needed, write a short hint in [square brackets] for the learner to fill. {extra}
Return ONLY JSON: {{"revised":"the full revised answer","note":"empty, or one short sentence on what was wrong with the idea"}}
Learner's answer:
{text}"""


def clean_revised(raw, text):
    if not isinstance(raw, dict) or not isinstance(raw.get("revised"), str):
        return None
    r = raw["revised"].strip()
    if not r or len(r) > 2 * len(text) + 400 or UNSAFE.search(r) or PRIVATE.search(r):
        return None
    note = raw.get("note") if isinstance(raw.get("note"), str) and len(raw.get("note")) <= 240 and not UNSAFE.search(raw.get("note")) else ""
    return {"revised": r, "note": note.strip()}


def clean_listening(raw):
    """Accept an AI-written listening test only if every part is the right shape and safe."""
    if not isinstance(raw, dict):
        return None
    lines = raw.get("lines")
    if not isinstance(lines, list) or not 4 <= len(lines) <= 12:
        return None
    out_lines = []
    for l in lines:
        if not (isinstance(l, list) and len(l) == 2 and l[0] in ("f", "m") and isinstance(l[1], str) and 3 <= len(l[1].strip()) <= 400):
            return None
        out_lines.append([l[0], re.sub(r"\s+", " ", l[1]).strip()])
    qs = raw.get("qs")
    if not isinstance(qs, list) or not 3 <= len(qs) <= 6:
        return None
    out_qs = []
    for q in qs:
        if not isinstance(q, dict):
            return None
        opts = q.get("opts")
        if not (isinstance(q.get("q"), str) and isinstance(opts, list) and len(opts) == 3 and all(isinstance(o, str) and o.strip() for o in opts)
                and len(set(o.strip().lower() for o in opts)) == 3 and isinstance(q.get("ans"), int) and 0 <= q["ans"] < 3):
            return None
        out_qs.append({"q": q["q"].strip()[:200], "opts": [o.strip()[:120] for o in opts], "ans": q["ans"], "why": str(q.get("why", ""))[:240]})
    text = " ".join(l[1] for l in out_lines) + " " + " ".join(q["q"] + " " + " ".join(q["opts"]) for q in out_qs)
    if UNSAFE.search(text) or PRIVATE.search(text):
        return None
    title = str(raw.get("title") or "A new conversation")[:60]
    dic = raw.get("dict") if isinstance(raw.get("dict"), str) and 3 <= len(raw.get("dict")) <= 120 else out_lines[0][1].split(".")[0] + "."
    return {"title": title, "lines": out_lines, "qs": out_qs, "dict": dic}


STATIC = {"/app.js": "text/javascript; charset=utf-8", "/content.json": "application/json", "/manifest.webmanifest": "application/manifest+json", "/icon.svg": "image/svg+xml",
          "/icon-192.png": "image/png", "/icon-512.png": "image/png", "/apple-touch-icon.png": "image/png", "/sw.js": "text/javascript", "/icon-maskable-192.png": "image/png", "/icon-maskable-512.png": "image/png", "/SautiLearn.apk": "application/vnd.android.package-archive", "/.well-known/assetlinks.json": "application/json", "/partners/talia.jpg": "image/jpeg", "/partners/rowan.jpg": "image/jpeg"}


def make_handler(hub):
    class Handler(BaseHTTPRequestHandler):
        server_version = "SautiLearnHub/" + VERSION

        def log_message(self, fmt, *args):      # never log what learners say; only the path
            sys.stderr.write("%s %s\n" % (time.strftime("%H:%M:%S"), self.requestline.split(" ")[1] if self.requestline else ""))

        def send(self, code, data, ctype="application/json"):
            body = data if isinstance(data, bytes) else json.dumps(data).encode()
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            path = self.path.split("?")[0]
            if path == "/api/status":
                return self.send(200, {"ok": True, "app": "sautilearn-hub", "version": VERSION, "backend": hub.backend.name,
                                       "model": getattr(hub.backend, "model", None), "ai": hub.is_ready(),
                                       "scenarios": list(SCENARIOS), "waiting": hub.waiting,
                                       "voices": bool(hub.voices and hub.voices.ready())})
            if path in ("/", "/index.html"):
                try:
                    with open(os.path.join(hub.app_dir, "index.html"), "rb") as f:
                        return self.send(200, f.read(), "text/html; charset=utf-8")
                except OSError:
                    return self.send(404, {"error": "app not found"})
            if path in STATIC:                      # fixed list only: no paths from the request reach the disk
                try:
                    with open(os.path.join(hub.app_dir, path[1:]), "rb") as f:
                        return self.send(200, f.read(), STATIC[path])
                except OSError:
                    pass
            return self.send(404, {"error": "not found"})

        def do_POST(self):
            path = self.path.split("?")[0]
            if path not in ("/api/chat", "/api/feedback", "/api/tts", "/api/listening", "/api/revise"):
                return self.send(404, {"error": "not found"})
            if hub.too_fast(self.client_address[0]):
                return self.send(429, {"error": "slow down"})
            try:
                n = int(self.headers.get("Content-Length", "0"))
                if n > 20000:
                    return self.send(413, {"error": "too long"})
                body = json.loads(self.rfile.read(n).decode() or "{}")
                if not isinstance(body, dict):
                    raise ValueError
            except (ValueError, UnicodeDecodeError):
                return self.send(400, {"error": "bad request"})
            if path == "/api/tts":
                text = re.sub(r"\s+", " ", str(body.get("text", ""))).strip()[:400]
                if not text or not hub.voices or UNSAFE.search(text):
                    return self.send(404, {"error": "no voice"})
                try:
                    return self.send(200, hub.voices.say(text, body.get("partner") if body.get("partner") in ("f", "m") else "f"), "audio/wav")
                except Exception:
                    return self.send(502, {"error": "voice failed"})
            try:
                out = hub.chat(body) if path == "/api/chat" else hub.listening(body) if path == "/api/listening" else hub.revise(body) if path == "/api/revise" else hub.feedback(body)
                return self.send(200, out)
            except TimeoutError:
                return self.send(503, {"error": "busy"})
            except (urllib.error.URLError, OSError, KeyError, ValueError):
                return self.send(502, {"error": "ai unavailable"})
    return Handler


def lan_address():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))      # no packet is sent; this only picks the Wi-Fi address
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return "127.0.0.1"


def build_backend(args):
    if args.backend == "mock":
        return MockBackend()
    if args.backend == "openai":
        return OpenAICompatBackend(args.ai_url or "http://127.0.0.1:8081", args.model, args.timeout)
    return OllamaBackend(args.ai_url or "http://127.0.0.1:11434", args.model, args.timeout)


def main(argv=None):
    p = argparse.ArgumentParser(description="SautiLearn Hub: free offline AI conversation partner on local Wi-Fi")
    p.add_argument("--port", type=int, default=int(os.environ.get("SAUTI_PORT", 8080)))
    p.add_argument("--host", default="0.0.0.0")
    p.add_argument("--backend", choices=["ollama", "openai", "mock"], default=os.environ.get("SAUTI_BACKEND", "ollama"))
    p.add_argument("--model", default=os.environ.get("SAUTI_MODEL", "gemma4:e2b"))
    p.add_argument("--ai-url", default=os.environ.get("SAUTI_AI_URL"))
    p.add_argument("--parallel", type=int, default=1, help="answers the AI works on at the same time (1 for laptops)")
    p.add_argument("--timeout", type=int, default=90)
    p.add_argument("--app", default=DEFAULT_APP, help="folder with the app's index.html")
    p.add_argument("--piper", default=os.environ.get("SAUTI_PIPER", "piper"), help="Piper text-to-speech command for natural voices")
    p.add_argument("--voices", default=os.path.join(HERE, "voices"), help="folder with Piper voice files")
    args = p.parse_args(argv)

    import shutil
    piper = args.piper if shutil.which(args.piper.split()[0]) else None
    hub = Hub(build_backend(args), args.app, max_parallel=max(1, args.parallel), voices=PiperVoices(piper, args.voices))
    server = ThreadingHTTPServer((args.host, args.port), make_handler(hub))
    ip = lan_address()
    print("SautiLearn Hub %s" % VERSION)
    print("  AI: %s%s -> %s" % (hub.backend.name, " " + args.model if args.backend != "mock" else "", "ready" if hub.is_ready() else "NOT READY (see hub/README.md)"))
    print("  Voices: %s" % ("natural Piper voices" if hub.voices.ready() else "phone voices (add Piper voices for better sound, see hub/README.md)"))
    print("  On learners' phones, join this Wi-Fi and open:  http://%s:%d" % (ip, args.port))
    print("  Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    server.server_close()


if __name__ == "__main__":
    main()
