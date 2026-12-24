# 3. Data rules

## What the app keeps

Stored in Supabase (Postgres, region ap-northeast-1, **Tokyo, Japan**: outside India), one row per user per item:

| Data | Tables | Sensitive? |
|---|---|---|
| Account | `auth.users`: email, hashed password | Personal |
| Body | `profiles`: name, age, height, weight. `weight_logs` | **Health** |
| Food | `daily_meals`, `saved_meals`, custom `indian_foods` | **Health** (diet) |
| Activity | `health_daily`: steps and calories burned, from Health Connect. `water_logs`. Workouts: `workouts`, `workout_sets`, `routines`, `exercises`, `exercise_names` | **Health** |
| Habits | `checklist_items`, `checklist_checks` | Personal (habits can reveal health, e.g. medication) |
| AI chat | `chat_messages`: everything typed in Chat, and the replies | **Health** (what was eaten) |

No storage buckets are used. Voice recordings are never stored: they are sent for transcription and dropped.

**On the phone:** the login session, an offline copy of recent data and any changes not yet sent (`bb:cache:*`, `bb:outbox`), and a workout in progress (`bb:workout-draft`). Signing out clears all of these. Display settings (theme, reminder time) also stay on the phone.

## Where data goes

| Receiver | What | Why |
|---|---|---|
| Supabase | Everything above | The app's database and login |
| OpenAI (API) | Chat messages and the day's calorie numbers (`chat-meal`); a meal description (`parse-meal`); voice clips (`transcribe`) | Reading meals and speech |
| Google Health Connect, on the phone | Read only: steps and calories burned | Activity data, with the user's Android permission |

OpenAI's API terms say API data is not used for training and is kept up to 30 days for abuse checks. **Check this against OpenAI's current terms before launch, and name OpenAI in the privacy notice.**

## When data is deleted

- **A single item:** the user deletes it in the app, and it is removed straight away. **Except chat messages:** there is no way to delete them, neither a button nor a database rule that allows it.
- **A whole account:** deleting the user in Supabase › Authentication deletes all their rows in all 15 personal tables (every one is linked to the account with `on delete cascade`, checked 11 Dec 2026).
- **Otherwise there is no time limit:** data is kept until the user or the owner deletes it.

## The user's rights

- **Copy of their data:** You › Export builds a JSON file. **Gap:** it leaves out the workout tables (`workouts`, `workout_sets`, `routines`, `exercises`, `exercise_names`).
- **Correction:** every item can be edited in the app.
- **Deletion of the account:** only the owner can do it, from the dashboard. There is no in-app button.

## Laws that apply

The rules differ by country. Check each country where users will live before opening the app to them.

- **India: Digital Personal Data Protection Act, 2023**, and its Rules when in force. Needs: a clear notice and consent before collecting data, use only for the stated purpose, deletion when the purpose ends or consent is withdrawn, a way to ask for access, correction and deletion, breach reporting to the Data Protection Board and to the affected people, and reasonable security safeguards. Sending data abroad (the database is in Japan, OpenAI in the US) is allowed unless the government restricts a country; recheck the list before launch.
- **EU or UK users: GDPR / UK GDPR.** Health data is a special category: it needs explicit consent, and a data processing agreement with Supabase and OpenAI. It also limits sending data outside the EU.
- **US users:** HIPAA does not usually apply to a consumer app, but state laws do: for example Washington's My Health My Data Act and California's CCPA/CPRA.

This is a summary, not legal advice. Have a lawyer check it before taking clients.

## Open items

- [ ] Write a privacy notice: what is kept, why, who receives it (Supabase, OpenAI), how to delete it. Show it before sign-up and in the app.
- [ ] Ask for consent to process health data, and record it.
- [ ] Add workout tables to the export.
- [ ] Let users delete chat messages (a delete rule on `chat_messages` and a "Clear chat" button).
- [ ] Add an in-app "Delete my account" that deletes the user and all their data.
- [ ] Decide a retention period for `chat_messages` (e.g. 12 months) and enforce it with a scheduled job.
- [ ] Sign Supabase's and OpenAI's data processing agreements before taking EU or UK users.
- [ ] Write down who to tell, and how fast, if data leaks (DPDP and GDPR both have breach duties).
