# SautiLearn Hub

The Hub lets learners have **open, live conversations with an AI partner** (audio or video) for free, without internet.

It runs on one ordinary laptop or mini-PC at a school, youth centre or learning space in the camp. Learners' phones join the same Wi-Fi, open the app from the Hub, and talk. The AI is a free, open-source model running **on the Hub itself**.

- **Cost:** nothing. Ollama is free, the models are free to download, and the Hub needs no internet, no cloud account and no API key.
- **Privacy:** what learners say is used to answer them and then forgotten. The Hub stores no conversations and logs only page names, never text. Camera video never leaves the phone.
- **Safety:** unsafe words, phone numbers, emails and addresses are blocked on the phone and again on the Hub. Painful topics get a kind answer that points to a trusted adult. AI answers are checked and cut to the learner's level before the phone sees them.
- **Always works:** if the Hub is off or busy, the app keeps going with its guided conversations, and an open conversation continues in a simple offline mode.

## What you need

| Item | Minimum | Better |
|---|---|---|
| Computer | Any laptop with 8 GB RAM (Windows, macOS or Linux) | 16 GB RAM |
| Wi-Fi | A cheap Wi-Fi router, or the laptop's own hotspot | A router placed in the middle of the room |
| Internet | **Only once**, to download Ollama and the model (about 2–4 GB) | |

A donated or school laptop is enough. Nothing has to be bought if one already exists.

## Set it up (about 30 minutes, once)

1. **Install Ollama** from <https://ollama.com/download> (free, open source).
2. **Download a model** (only time internet is needed). Open a terminal and run:
   ```
   ollama pull gemma4:e2b
   ```
   On a laptop with 16 GB RAM you can use the stronger `gemma4:e4b` instead. Check <https://ollama.com/library/gemma4> for the current names.
3. **Get SautiLearn**: download this repository (green "Code" button, "Download ZIP") and unzip it.
4. **Install Python 3** if the laptop doesn't have it (<https://www.python.org/downloads/>). Nothing else to install.
5. **Start the Hub**:
   ```
   python3 hub/sautilearn_hub.py
   ```
   or, with the stronger model: `python3 hub/sautilearn_hub.py --model gemma4:e4b`
6. The Hub prints an address such as `http://192.168.1.20:8080`. Write it on a poster in the room.

To copy the setup to another camp without internet, copy Ollama's installer, the `.ollama/models` folder and this repository onto a USB stick.

## Natural voices (optional, free)

Phones' built-in voices can sound robotic. The Hub can give Talia and Rowan warm, natural voices with **Piper**, a free, open-source voice program that works offline:

```
pip install piper-tts
python3 -m piper.download_voices en_GB-jenny_dioco-medium en_GB-northern_english_male-medium --download-dir hub/voices
```

Restart the Hub; it prints "Voices: natural Piper voices". To try other voices, listen to the samples at <https://rhasspy.github.io/piper-samples/>, download one, and start the Hub with `SAUTI_VOICE_F=<name>` or `SAUTI_VOICE_M=<name>`. Without Piper, the app uses the most natural voice the phone has.

## Learners' side

1. Join the room's Wi-Fi.
2. Open the address on the poster in the phone's browser (Chrome works best). Phones can "Add to home screen".
3. In **Talk**, the new **Open conversations** appear:
   - ☀️ **Chat about anything**: the learner types or picks any topic and can change topic at any time (all levels)
   - 🥑 **At the market** (all levels)
   - 🗣️ **Debate club** (B1 and above)

   Learners choose their partner on the Talk screen: **Talia** (a woman) or **Rowan** (a man).
4. Choose 🎥 video or 🎧 audio, then speak or type. The partner answers what the learner really said, at the learner's level from the level check.
5. Tap **End and get feedback** at any time. The Hub's AI teacher reads the learner's sentences and adds corrections, new words, praise and a tip to the phone's own feedback. Every AI correction must quote a sentence the learner really said, or it is thrown away.

## How many learners at once?

On a normal laptop without a graphics card, one answer takes about 3–10 seconds. The Hub answers one learner at a time (others see "thinking…" and wait their turn), which comfortably serves a room of 10–20 learners who are speaking, listening and thinking between turns. If many are waiting, learners see "Many learners are talking now" and can try again. A second laptop running its own Hub doubles the capacity.

Options:

| Option | What it does |
|---|---|
| `--model NAME` | Ollama model to use (default `gemma4:e2b`) |
| `--parallel N` | Answers worked on at the same time (keep 1 on laptops) |
| `--port N` | Port for phones (default 8080) |
| `--backend openai --ai-url http://127.0.0.1:8081` | Use llama.cpp's `llama-server`, LM Studio or another local OpenAI-compatible server instead of Ollama |
| `--backend mock` | No AI at all; predictable answers for testing the app |
| `--piper CMD --voices DIR` | Piper command and voice folder for natural voices (defaults: `piper`, `hub/voices`) |

## For developers

- `sautilearn_hub.py`: the whole Hub, Python standard library only.
  - `GET /`: the app
  - `GET /api/status`: is the AI ready
  - `POST /api/chat`: `{scenario, level, history}` → `{reply}`
  - `POST /api/feedback`: `{level, lines}` → `{corrections, words, strengths, tip}`
- The app sends only a scenario id, never instructions, so learners cannot change the AI's role. The persona, level rules and safety rules live in `SCENARIOS`, `LEVEL_STYLE` and `system_prompt()`. To add a conversation, add it to `SCENARIOS` here and to `AI_CONVOS` in the app with the same opening line.
- Tests (no model needed; `tests/fake_ollama.py` stands in for Ollama):
  ```
  python3 -m unittest discover -s hub/tests
  CHROME=/path/to/chrome python3 hub/tests/browser_test.py   # needs: pip install playwright
  ```
