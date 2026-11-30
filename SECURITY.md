# Security

SautiLearn serves young refugee learners, so protecting them comes first.

## Never commit

- **The app signing key** (`*.jks`, `*.keystore`, `key.properties`). Anyone with it could publish fake SautiLearn updates. Keep it offline, with two backups in safe places.
- **API keys and passwords** (for example, the online scoring key). Store them in a local `.env` file, which `.gitignore` already excludes.
- **Any learner data:** names, recordings, scores or photos of real learners, including test data from the pilot.

## If a secret is committed by mistake

1. Treat it as leaked: revoke or replace the key immediately.
2. Remove it from the repository history.
3. Note what happened and what was changed.

## Reporting a problem

If you find a security or privacy problem in SautiLearn, please contact the maintainer privately instead of opening a public issue.
