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
   - **Audio or video:** before each conversation the learner chooses. In **video**, the partner is a human-like animated character (Ana, Nurse Claire or Mr Kamau, always labelled "AI partner") who moves her or his lips while speaking, blinks, smiles, laughs at funny answers and nods while the learner speaks, with subtitles. The learner can turn on their own camera (off by default) to see themselves beside the partner, like a video call. If the browser supports face detection, the partner notices when the learner is not visible and asks them to look at the camera.
   - **Camera privacy:** the camera picture is shown only on the screen. It is never recorded, saved or sent, and the camera stops as soon as the conversation is paused or ended.
   - **Safety:** unkind messages get a kind redirection; phone numbers, emails and addresses are refused and removed from the saved conversation. Every partner reply has a ⚑ report button.
   - **Feedback report:** after a video conversation, a Video section shows camera time (and facing the camera, where face detection is available) with a body-language tip; plus conversation score, what the learner did well, mistakes with corrected sentences and a short explanation (13 common learner mistakes are detected), new words with audio, fluency (speaking speed, long pauses, average answer length), one or two goals, and the full conversation. Each mistake has a **Practise** button. The conversation also adds to the speaking and writing levels.

## How to try it

- **On a computer:** open `index.html` in Chrome.
- **On a phone:** copy `index.html` to the phone and open it in Chrome, or open the shared link. After it has opened once, it works without internet.
- Progress is saved on the device, so closing and reopening returns to the same place.

## Limits of this prototype

- **Speaking uses the browser's speech recognition** where available (Chrome, which may need internet). If it is blocked, the learner self-checks instead and the result is marked as an estimate. The real app will use an offline model on the phone.
- **Audio uses the phone's built-in English voice.** The real app will use recordings by real speakers, and Kinyarwanda instructions recorded by native speakers.
- **Scoring is not yet calibrated.** Question difficulties are set by CEFR level, and the writing scorer uses simple rules. Both must be checked against qualified teachers' ratings and an established test during the pilot (NFR 10, NFR 21).
- **One lesson only** (A1, Unit 1).
- **The video partner is an animated character, not a photorealistic human.** A realistic AI face generated live needs powerful hardware or paid servers, which would break the offline and zero-cost rules. Face detection for eye contact works only in browsers that support it; the real app will use an on-device face model.
- **Open AI conversations need the Hub.** Opened from the SautiLearn Hub (`hub/`), the Talk screen adds open conversations with a free AI model running on the Hub laptop: chat about anything, at the market, and debate club, in audio or video, with AI teacher feedback at the end. Opened anywhere else, the guided conversations (branching scripts) work fully offline. See `hub/README.md`.
- **Kinyarwanda text needs review** by a native speaker before testing with learners.

## What to observe with learners

- Can they start a lesson within 2 minutes without help?
- Do they understand the score (for example, "A2 · 26%") and the plan?
- Do they feel comfortable speaking and recording?
- Which words or buttons confuse them?

## Exam skills (new)

Home → **Exam skills** prepares learners for the tests universities and scholarships ask for:

- **Build a sentence**: adaptive word-order tasks, A1 to C1.
- **Speak for 2 minutes**: a topic card, 1 minute to plan, up to 2 minutes of speech, then scores on four criteria (flow and ideas, range of words, grammar, clear speech), points covered, speed and mistakes.
- **Write a message**: emails and discussion posts with points to cover, checked for every point, greeting, closing and register, with a model answer.
- **Exam readiness**: each skill's CEFR level with an approximate IELTS band and TOEFL iBT 1–6 score, labelled as an estimate.

Conversation feedback now shows the same four criteria.

## Practise a skill (new)

The **Learn** tab now opens four big buttons: **Reading, Listening, Writing, Speaking** (also on Home). Each skill has tasks at three levels (A1–A2, B1–B2, C1–C2); the app picks the learner's level and they can change it.

- **Reading:** real-life texts (notices, messages, a scholarship email, articles) with questions; every answer explains why.
- **Listening:** recordings with normal and slow play, questions, and a short dictation. "Exam style" plays only once, like IELTS and TOEFL.
- **Writing:** emails, opinions and essays with points to cover, four criterion scores, corrections and a model answer.
- **Speaking:** read-aloud with word accuracy, and spoken answers scored on four criteria, with a model answer to listen to.

After each task: a level estimate, a review, next steps for that level (in English and Kinyarwanda), and a suggestion to move up or down a level. The result gently updates the learner's level for that skill.

