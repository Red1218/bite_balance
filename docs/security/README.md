# Bite Balance security baseline

Five documents that say how the app protects people's data, and where it does not yet. They describe the app as it is on `main`, checked against the code and the live Supabase project on 11 Dec 2026 (re-checked and corrected the same day). Every gap is listed as open, never as done.

| # | Document | Answers |
|---|---|---|
| 1 | [Security rules](1-security-rules.md) | How input is handled, where secrets live, what stops bad code reaching the app |
| 2 | [Login rules](2-login-rules.md) | Who can sign in, how long they stay in, what each person can see |
| 3 | [Data rules](3-data-rules.md) | What personal data is kept, where it goes, when it is deleted, which laws apply |
| 4 | [Threat map](4-threat-map.md) | Where someone could break in, and what stops them |
| 5 | [Launch checklist](5-launch-checklist.md) | What must be true, with proof, before anyone else's data goes in |

## Where the app stands

Bite Balance is a personal app: two accounts, sign-ups turned off. For that use the risk is low. **It is not ready for other people's data**: the launch checklist has open items, and there has been no penetration test.

## Keeping these true

Update the matching document in the same commit as any change to sign-in, a new table, a new edge function, a new third party that receives data, or a new kind of personal data. Re-run the checks in the launch checklist before any release that changes one of those.
