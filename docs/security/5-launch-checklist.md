# 5. Launch checklist

Tick an item only when the proof column holds something someone else could check. A launch means: anyone besides the owner puts their data in.

## Done (checked 11 Dec 2026)

| Item | Proof |
|---|---|
| [x] Row-level security on every table | SQL check: 0 public tables without RLS; policies listed in [login rules](2-login-rules.md) |
| [x] Custom foods private to their owner | Tested as signed-out, owner and second user (26 Nov 2026); migration `20261126000000_indian_foods_own_read.sql` |
| [x] Database functions locked down | Migration `20261127000000_lock_down_functions.sql`; advisor warnings down from 5 to 2 (both accepted) |
| [x] No secrets in git | `.gitignore` line 25; `git log -- .env` empty |
| [x] Edge functions need a signed-in user | A request without a token returns 401 (tested 24 Nov 2026) |
| [x] Sign-ups off | Supabase › Authentication setting (owner, 25 Nov 2026) |
| [x] Deleting an account deletes all its data | SQL: all 15 personal tables use `on delete cascade` |
| [x] CI checks every change | `.github/workflows/ci.yml`: typecheck, lint, self-checks |

## Before the first client

| Item | Proof needed |
|---|---|
| [ ] `chat-meal` caps messages and checks roles | Code change, plus a test that a 50 KB message is cut |
| [ ] Android backup of app data off or limited | `AndroidManifest.xml` change |
| [ ] Two-factor login on Supabase, GitHub and OpenAI | Screenshot or note per account |
| [ ] Token lifetimes recorded | Values written into login rules |
| [ ] Leaked-password check on, minimum password length set, email confirmation on | Supabase setting |
| [ ] Privacy notice written and shown before sign-up | Notice text plus a screen in the app |
| [ ] Consent for health data asked and recorded | Consent screen and where it is stored |
| [ ] In-app account deletion | Tested: the account and every row are gone |
| [ ] Export includes workouts | Export file from a test account |
| [ ] Chat retention period enforced | Scheduled job, and a test that old rows go |
| [ ] Laws checked for each country with users | Short note per country, ideally reviewed by a lawyer |
| [ ] Data processing agreements (EU or UK users) | Signed agreements with Supabase and OpenAI |
| [ ] Breach plan: who to tell and by when | Written plan with contacts |
| [ ] Dependency check in CI (`npm audit` or Dependabot) | CI step or GitHub setting |
| [ ] Independent penetration test, findings fixed and re-tested | Test report, with each finding's fix commit |

## Every release after launch

- [ ] CI green.
- [ ] Any new table has RLS, tested as a second user.
- [ ] Any new third party receiving data is added to [data rules](3-data-rules.md) and the privacy notice.
- [ ] Supabase security advisor shows no new warnings.
