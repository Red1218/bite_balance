# 2. Login rules

## Who can sign in

- Email and password through Supabase Auth. No social sign-in.
- **New sign-ups are turned off** (Supabase › Authentication). Accounts are created only by the owner, in the dashboard. Today there are 2.
- There are no roles: every account is an ordinary user. No admin screen exists in the app. Admin work happens only in the Supabase dashboard, protected by the owner's Supabase login.

## How long people stay signed in

- A sign-in gives an access token (default life: 1 hour) and a refresh token. The app renews the access token on its own, so a person stays signed in until they sign out.
- The session is kept in the app's local storage on the phone.
- **Offline:** the app treats the saved session as still valid, so the phone can be used without a connection. Data can't be fetched offline anyway; writes wait in an outbox and are sent with a fresh token once the phone is back online.
- **Signing out** (You › Sign out) ends the session and clears the phone's offline cache, outbox and any workout in progress. Display settings (theme, reminder time, folded habit groups) stay on the phone; they hold no personal data.

**Not yet checked:** the project's exact token lifetimes and whether refresh tokens rotate. Read them in Supabase › Authentication › Sessions and record them here.

## What each person can see

Row-level security is on for all 16 tables. The rule everywhere is *your own rows only* (`auth.uid() = user_id`), except:

| Table | Who can read | Who can write |
|---|---|---|
| `indian_foods` | Everyone: verified foods. The owner: their own custom foods. | Owner, own custom foods only |
| `food_aliases` | Aliases of foods the reader can see | Owner of the food |
| `exercises` | Everyone: built-in library. The owner: their own exercises. | Owner, own exercises only |
| `workout_sets` | Owner | Owner, and only into their own workouts, with exercises they can see |
| `checklist_checks` | Owner | Owner, and only on their own habits |

No table is readable or writable by someone who is not signed in, apart from the verified food and exercise libraries.

## Edge functions

All three (`chat-meal`, `parse-meal`, `transcribe`) require a valid user token. Supabase checks the token first, then each function checks it belongs to a real signed-in user. The public key alone gets nothing.

## Open items

- [ ] Record token lifetimes and refresh-token rotation from the dashboard.
- [ ] Leaked-password checks need the Pro plan. Turn them on before opening sign-ups.
- [ ] Set a minimum password length and require email confirmation before sign-ups are ever re-opened.
- [ ] Turn on two-factor login for the owner's Supabase dashboard account.
