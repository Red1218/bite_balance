# 4. Threat map

Where someone could get in, what stops them today, and what is still open. Ranked by how much harm a success would do.

## The pieces

```
Phone app (Android WebView)
  ├─ local storage: session, offline cache, outbox
  ├─ HTTPS → Supabase REST (Postgres + row-level security)
  ├─ HTTPS → Supabase Auth
  └─ HTTPS → Edge functions ── HTTPS → OpenAI
Supabase dashboard (owner only)   GitHub repo (code, migrations)
```

## Threats

| # | Where | What an attacker tries | What stops it now | Status |
|---|---|---|---|---|
| T1 | Database API | Read or change another user's rows with the public key | Row-level security on all 16 tables. Advisor clean of RLS warnings. The custom-food leak was found and fixed on 26 Nov 2026. | Covered. Re-test after every new table. |
| T2 | Sign-up | Make accounts to use the AI on the owner's bill, or probe the data | Sign-ups turned off | Covered while sign-ups stay off |
| T3 | `chat-meal` | Huge or many messages to run up OpenAI cost. Messages posing as the app's own instructions to change the AI's behaviour. | Needs a signed-in user. Replies forced into a fixed schema. | **Open:** no size cap or role check (security rules) |
| T4 | Owner accounts | Take over the Supabase dashboard, GitHub or the OpenAI account | Each provider's own login | **Open:** confirm two-factor login on all three |
| T5 | Secrets | Steal the OpenAI key or the signing key | Key only in Supabase secrets; signing key git-ignored | Covered. Keep a safe backup of the signing key. |
| T6 | Lost, shared or rooted phone | Read the cached health data and session | Android app sandbox; sign-out clears the cache, outbox and workout in progress | **Open:** `allowBackup` is on; local data isn't encrypted |
| T7 | Login | Guess passwords | Supabase rate-limits sign-in | Partly open: no leaked-password check (paid plan) |
| T8 | Supply chain | A bad or outdated npm package | Lockfile; CI on every push; Capacitor upgraded past its critical advisory (11 Dec 2026) | Partly open: React Router advisories fixed only in v7 (accepted, see security rules); no `npm audit` or dependency alerts in CI |
| T11 | Database writes | Fill the database with huge text to slow or break it | Length caps on every free-text column (11 Dec 2026) | Covered |
| T12 | Service key | Use the full-access key from `.env` | Not built into the app (checked); git-ignored | Partly open: move it to its own file |
| T9 | Edge function bugs | Crash or misuse a function | Auth check first; input checks in `transcribe` and `parse-meal` | See T3 |
| T10 | Network | Read data in transit | HTTPS everywhere; Android blocks plain HTTP by default and the app sets no exception | Covered |

## Penetration test

**None has been done.** Before any real client uses the app:

1. Fix the open items above.
2. Have someone independent test it: an external tester or a paid service. At least:
   - try every table as a second user and as someone signed out
   - attack the three edge functions
   - check the Android app's stored data
3. File each finding, fix it, re-test it, and record the result in the [launch checklist](5-launch-checklist.md).
