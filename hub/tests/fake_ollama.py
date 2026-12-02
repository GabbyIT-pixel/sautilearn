"""A stand-in for Ollama's HTTP API, used only in tests (no AI model needed).

It answers like a small chatty model would, including the messy bits real
models produce (markdown, stage directions, names, over-long replies), so the
Hub's cleaning code is exercised. It records requests so tests can check what
the Hub sends.
"""
import json
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

REQUESTS = []


def reply_for(messages, json_mode):
    last = messages[-1]["content"]
    if json_mode and "FULL MARKS" in last:
        txt = last.split("Learner's answer:\n", 1)[-1].strip()
        return json.dumps({"revised": txt.replace("she have", "she has").replace("i ", "I ") + " For example, [a real example from your camp]."})
    if json_mode and "listening test" in last:
        return json.dumps({"title": "Borrowing a bicycle", "lines": [
            ["m", "Talia, could I borrow your bicycle tomorrow morning? Mine has a flat tyre."],
            ["f", "Tomorrow morning I need it for school, but you can take it after two o'clock."],
            ["m", "That's too late, the training starts at one. Maybe I'll ask my cousin."],
            ["f", "Or fix the tyre tonight. The repair shop near the market only charges three hundred francs."],
            ["m", "Good idea, that's cheaper than the bus anyway."]],
            "qs": [{"q": "Why does Rowan need a bicycle?", "opts": ["His has a flat tyre", "He lost his", "He sold his"], "ans": 0, "why": "Mine has a flat tyre."},
                   {"q": "When can he take Talia's bicycle?", "opts": ["In the morning", "After two o'clock", "At one o'clock"], "ans": 1, "why": "After two o'clock."},
                   {"q": "How much does the repair cost?", "opts": ["Three hundred francs", "Three thousand francs", "It is free"], "ans": 0, "why": "Three hundred francs."},
                   {"q": "What will Rowan probably do?", "opts": ["Take the bus", "Fix the tyre", "Miss the training"], "ans": 1, "why": "Good idea, that's cheaper."}],
            "dict": "Mine has a flat tyre."})
    if json_mode:
        lines = [l[2:] for l in last.split("\n") if l.startswith("- ")]
        corr = []
        for l in lines:
            if "i have 19 years" in l.lower():
                corr.append({"orig": l, "fixed": l.replace("i have 19 years", "I am 19 years old").replace("I have 19 years", "I am 19 years old"), "why": "Use 'be' for age."})
            if "informations" in l.lower():
                corr.append({"orig": l, "fixed": l.replace("informations", "information"), "why": "'Information' has no plural -s."})
            if "he go " in l.lower() + " ":
                corr.append({"orig": l, "fixed": l.replace("he go", "he goes"), "why": "After he, add -s to the verb."})
        corr.append({"orig": "Something invented", "fixed": "Something else", "why": "made up"})
        return "Here is the JSON:\n" + json.dumps({"corrections": corr, "words": [["delicious", "very tasty"], ["ripe", "ready to eat"], ["kill", "bad"]],
                                                    "strengths": ["You asked good questions.", "Clear answers."], "tip": "Use 'because' to give reasons."})
    low = last.lower()
    if "long" in low:
        return ("Amani: *smiles* Oh, that is **really** wonderful to hear, and I think that it is very important for every young person "
                "to have dreams and to work hard every single day to reach them. What do you want to become in the future? "
                "Also tell me about your school. And your friends. And your family too please.")
    if "phone" in low:
        return "Sure, call me on +250 788 123 456."
    if "football" in low:
        return "[laugh] Haha, football is great! Who is your favourite team?"
    return "[smile] That sounds nice! Can you tell me more about it?"


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _send(self, obj):
        b = json.dumps(obj).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        if self.path == "/api/tags":
            return self._send({"models": [{"name": "gemma4:e2b"}]})
        self.send_response(404); self.end_headers()

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])).decode())
        REQUESTS.append(body)
        if "slowly" in json.dumps(body["messages"][-1:]).lower():
            time.sleep(1.5)
        content = reply_for(body["messages"], body.get("format") == "json")
        self._send({"model": body["model"], "message": {"role": "assistant", "content": content}, "done": True})


def start(port=0):
    srv = ThreadingHTTPServer(("127.0.0.1", port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


if __name__ == "__main__":
    s = start(int(sys.argv[1]) if len(sys.argv) > 1 else 11434)
    print("fake ollama on", s.server_address, flush=True)
    threading.Event().wait()
