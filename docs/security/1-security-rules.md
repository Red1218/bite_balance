# 1. Security rules

## Secrets stay out of the code

| Secret | Where it lives | Rule |
|---|---|---|
| OpenAI API key | Supabase › Edge Functions › Secrets (`OPENAI_API_KEY`) | Only the edge functions read it. It never ships in the app. |
| Supabase publishable key and URL | `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) | Public by design: it is built into the app. It grants nothing on its own; the database's row rules decide what anyone can read or write. |
| Android signing key | `android/bite-balance-release.jks`, `android/keystore.properties` | Never committed. Keep a backup outside the computer: losing it means the app can't be updated. |
| Supabase service key | Not used by the app or the functions | Must never be added to the app or to `.env`. |

`.gitignore` excludes `.env` (line 25) and the signing files. `git log -- .env` is empty: no secret has been committed.

**Rule:** a new secret goes in Supabase secrets or a git-ignored file, never in source. Rotate a secret at once if it is ever pasted into a chat, an issue, a log or a commit.

## What people type in

- **Database writes** go through Supabase with the user's own login. Row-level security on all 16 tables decides what a write may touch (see [login rules](2-login-rules.md)). Table check constraints cap lengths (names 1–60 characters, notes up to 1,000).
- **Display:** React escapes all text before showing it. No `dangerouslySetInnerHTML` with user content.
- **Edge functions** check the caller is a signed-in user before doing any work:
  - `transcribe`: audio only, at most 2 MB.
  - `parse-meal`: text of 3 characters or more.
  - `chat-meal`: **open gap.** No limit on the number or length of messages, and each message's role is passed through unchecked. Fix: keep the last 20 messages, cut each to 2,000 characters, and allow only `user` and `assistant` roles.
- **Text sent to OpenAI** is treated as untrusted. Replies are parsed against a fixed JSON schema, and every number is re-checked and rounded before use.

## Database functions

- `search_foods` runs with a fixed `search_path`, so it can't be pointed at other tables.
- The trigger functions `handle_new_user` and `handle_updated_at` can't be called through the API.
- Supabase's security advisor shows two warnings, both accepted: leaked-password checks (paid plan only) and `pg_trgm` in the public schema (moving it risks breaking the food search).

## Before code reaches the app

- CI (`.github/workflows/ci.yml`) runs typecheck, lint and the self-checks on every push and pull request.
- Changes reach `main` only on the owner's word. Every database change is a migration file committed with matching types.
- The Android release build is shrunk and obfuscated (`minifyEnabled true`).

## Open items

- [ ] Add the `chat-meal` input limits.
- [ ] Turn off `android:allowBackup`, or limit what Android backs up. Right now the offline cache (food, weight and workout data) and the login can be copied into a Google backup.
