# Clickable prototype (Phase 0)

A trial version of SautiLearn to test with learners in Nyabiheke **before** building the real app. It is one offline web page (`index.html`) that opens in any phone browser.

## What it shows

1. **Language choice:** Kinyarwanda or English (switch any time with the RW/EN button).
2. **Learner profile:** name and picture, no account.
3. **Test first or start at A1:** the learner can check their level before learning, or skip (FR 2.10 to FR 2.12).
4. **Level check (adaptive, A1 to C2):** 22 questions from a bank of 62, about 20 minutes. Each skill starts gently at A2 or B1, then every answer picks the next question, harder or easier. Ten task types:
   - Listening: listen and choose, listen and type (dictation, max 3 plays)
   - Reading: read and choose, complete the words (missing letters), find the real English words
   - Writing: build the sentence, correct the mistake, write a short text (scored on length, vocabulary, linking words, punctuation and relevance)
   - Speaking: repeat a hidden sentence, read aloud, speak about a topic (scored from the speech transcript)
5. **Results report:** a 0% to 100% score per skill and overall, with its CEFR band and likely range; a plan (or "your skills are balanced"); "You did well in" and "Practise next" topics for each skill; and **Review your answers**, which shows every question with the learner's answer and the correct or example answer.
6. **Home:** one big "Continue" button, today's lesson and the four skills.
7. **Lesson A1, Unit 1 (Greetings):** listen and choose, a Kinyarwanda-to-English meaning question, word order, missing word, and speaking with the learner's own name. Feedback is gentle: "Almost! Try again", then the answer after two tries.
8. **Progress:** each skill with its band, a "Take a level check" button, and "New learner on this phone".
9. **Talk (conversation partner):** three guided conversations, from the **Talk** tab or the home screen:
   - 👋 *Meeting someone new* (A1+), 🏥 *Visiting the clinic* (A2+), 🎓 *Scholarship interview* (B1+)
   - The learner speaks (tap the microphone) or types. The partner speaks every line aloud, uses the learner's name, asks follow-up questions when an answer is short, reacts to what the learner says, and offers a 💡 hint in Kinyarwanda or English.
   - The conversation can be paused and continued later, even after closing the app.
   - **Safety:** unkind messages get a kind redirection; phone numbers, emails and addresses are refused and removed from the saved conversation. Every partner reply has a ⚑ report button.
   - **Feedback report:** conversation score, what the learner did well, mistakes with corrected sentences and a short explanation (13 common learner mistakes are detected), new words with audio, fluency (speaking speed, long pauses, average answer length), one or two goals, and the full conversation. Each mistake has a **Practise** button. The conversation also adds to the speaking and writing levels.

## How to try it

- **On a computer:** open `index.html` in Chrome.
- **On a phone:** copy `index.html` to the phone and open it in Chrome, or open the shared link. After it has opened once, it works without internet.
- Progress is saved on the device, so closing and reopening returns to the same place.

## Limits of this prototype

- **Speaking uses the browser's speech recognition** where available (Chrome, which may need internet). If it is blocked, the learner self-checks instead and the result is marked as an estimate. The real app will use an offline model on the phone.
- **Audio uses the phone's built-in English voice.** The real app will use recordings by real speakers, and Kinyarwanda instructions recorded by native speakers.
- **Scoring is not yet calibrated.** Question difficulties are set by CEFR level, and the writing scorer uses simple rules. Both must be checked against qualified teachers' ratings and an established test during the pilot (NFR 10, NFR 21).
- **One lesson only** (A1, Unit 1).
- **Conversations are guided, not open AI.** They follow branching scripts, which is the version every phone will have offline. The real app adds an optional on-device AI model and Hub/online models for fully open conversation (FR 12.10, FR 12.11).
- **Kinyarwanda text needs review** by a native speaker before testing with learners.

## What to observe with learners

- Can they start a lesson within 2 minutes without help?
- Do they understand the score (for example, "A2 · 26%") and the plan?
- Do they feel comfortable speaking and recording?
- Which words or buttons confuse them?
