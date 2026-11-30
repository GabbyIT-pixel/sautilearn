# SautiLearn

**Find your voice in English.** SautiLearn is a free, offline app that helps refugee learners in Rwanda master English from CEFR level A1 (beginner) to C2 (mastery) in reading, writing, listening and speaking.

*Sauti* means "voice" in Swahili.

## Why SautiLearn

Young refugees in Rwanda's camps (Mahama, Kigeme, Kiziba, Mugombwa and Nyabiheke) want to learn English, but:

- they cannot afford paid courses or internet data,
- they have no English environment to practise in,
- nothing tells them their real level or how to improve,
- many lose confidence when speaking beside fluent peers.

SautiLearn works fully offline on low-cost phones, checks each learner's level automatically, explains results in Kinyarwanda, and gives a private daily path to improve.

## Key features

- **Test before learning:** an adaptive placement test, available on the first day, finds the learner's level in each skill and starts them in the right place.
- **SautiLearn Score:** one score from 0% to 100% per skill, with a band for each CEFR level (for example, 34% to 50% is B1).
- **Personal improvement plan** in Kinyarwanda text and audio.
- **Private speaking practice** scored on the phone, with no internet.
- **Easy to use:** one "Continue" button, icons with audio, every lesson within 3 taps.
- **Works on shared phones:** several private profiles on one device.
- **Free forever:** no ads, no subscriptions, no account needed.

## Repository structure

```
sautilearn/
├── app/        Flutter app (Android first, then iPhone web app and desktop)
├── content/    Lessons, audio and level packs (A1, A2, ...)
├── hub/        SautiLearn Hub: free, offline AI conversation partner over the camp's Wi-Fi (works now)
└── docs/       Project proposal, SRS and guides
```

## Project status

Phase 0 (Discover): learner research in Nyabiheke, Kinyarwanda review and a clickable prototype.

| Phase | Months (part-time) | Goal |
|---|---|---|
| 0. Discover | 1 to 4 | Research, prototype |
| 1. MVP | 5 to 12 | A1 to A2, level checker, free release |
| 2. v1.0 | 13 to 20 | B1, certificates, iPhone, PC and web |
| 3. v2.0 | 21 to 36 | B2 to C2, Hub, optional online scoring |

## Documentation

- [Project proposal and SRS](docs/README.md)

## Kinyarwanda

<!-- To be written by a native Kinyarwanda speaker. -->

## Security and privacy

- Never commit signing keys, API keys or any learner data. See [SECURITY.md](SECURITY.md).
- SautiLearn collects no personal data. Learner progress and recordings stay on the learner's device.

## License

SautiLearn is free software, released under the [GNU General Public License v3.0](LICENSE). Anyone may use, study, share and improve it, but every copy and changed version must stay free and open under the same license.

## Author

Gabriel Mugisha
