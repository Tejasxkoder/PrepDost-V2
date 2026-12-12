# PrepDost

<p align="center">
  <img alt="Open source — contributions welcome" src="https://img.shields.io/badge/Open%20Source-Contributions%20welcome-2ea44f?style=for-the-badge">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge"></a>
</p>

PrepDost is an interview-preparation platform featuring text and **voice** mock interviews with a scored report, a browser DSA workspace (Monaco editor, hidden-test judge, AI code review), company-wise prep, and a dashboard with GitHub / LeetCode activity.

```
client/   Next.js 16 · React 19 · TypeScript · Tailwind v4 · TanStack Query   (BFF proxy, httpOnly cookie session)
server/   Express 5 · Mongoose · JWT · OpenRouter (AI) · Judge0 · Deepgram (voice)
```

## Run it

**Whole stack in Docker**

```bash
cp .env.example .env              # fill JWT_SECRET, OPENROUTER_API_KEY, DEEPGRAM_API_KEY, JUDGE0_API_KEY
docker compose up --build         # client http://localhost:3000, API stays internal
docker compose exec server node dist/scripts/seed.js   # once: loads the 12 DSA problems
docker compose logs -f server     # sign-up / reset codes are printed here until you set SMTP_* (see below)
```

**Without Docker**

```bash
# server/
cp .env.example .env && npm ci && npm run seed && npm run dev     # http://localhost:5000
# client/
cp .env.example .env.local && npm ci && npm run dev               # http://localhost:3000
```

**No backend / no keys (demo)** — in `client/.env.local` set `NEXT_PUBLIC_USE_MOCKS=true`, then sign in with `demo@prepdost.dev` / `Demo@1234`. Interviewer replies, grading and the voice transcript are scripted in this mode (email codes are always `123456`).

Signed-in users can suggest interview questions from **Company Prep**. To receive suggestions, configure `CONTRIBUTION_INBOX` and SMTP settings in the backend environment; suggestions are emailed and are not stored in PrepDost. The form cannot deliver in demo/mock mode or without SMTP.

## Accounts and security

| Feature | How it works |
| --- | --- |
| Email verification | Sign-up sends a 6-digit code by email; the account has no session until it is entered. Login on an unverified account re-sends a code. |
| Forgot / reset password | `POST /auth/forgot-password` → code by email → `POST /auth/reset-password`. The answer is identical for known and unknown emails (no account enumeration). |
| Codes | Random 6 digits, stored only as an HMAC hash, valid 10 minutes, 5 wrong tries lock the code, one new code per 60 s, single use. |
| Logout = real logout | Every JWT carries an id (`jti`). Logout and delete-account put that id on a **blocklist** (`revokedtokens`, Mongo TTL index removes rows once the token would have expired anyway). |
| Sign out everywhere | Each user has a `tokenVersion`. Password change and reset bump it, so every older token is rejected immediately. Changing the password returns a fresh token for the current device only. |
| Delete account | Hard delete: the user, interviews, submissions, activity, notifications and pending codes are removed and the current token is blocklisted. The email can sign up again. |
| Continue with Google | Google's sign-in button returns a signed ID token; `POST /auth/google` checks its signature, expiry and that it was issued for **your** client ID, then starts the same cookie session as a password login. Google has already verified the address, so no emailed code. A first-time Google user gets a new account (no password); an existing account with the same verified email is linked to that Google id. If someone had signed up with that address but never verified it, their password is removed when the real owner signs in with Google. |
| Rate limits | API 300 / 15 min, login + register + verify + reset 20 / 15 min, code requests 5 / 15 min, AI / code-run / voice 60 / 15 min. With `REDIS_URL` set the counters are shared by every server instance (Docker compose already runs Redis); without it each instance counts on its own. If Redis is down requests are let through. |
| Safe deploys | On a stop signal the API stops taking new connections, lets running requests (an AI reply can take 60 s) finish for up to `SHUTDOWN_TIMEOUT_MS` (70 s), then closes Mongo / Redis. `/health` answers 503 meanwhile. |
| Streak days | A day is counted in `APP_TIMEZONE` (default `Asia/Kolkata`), so practising at 1 am IST counts for that day. |

**Email setup.** Development: leave `SMTP_*` empty, codes are printed in the server terminal. Production: set `SMTP_HOST`, `SMTP_PORT` (465 = TLS, 587 = STARTTLS), `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` (Brevo, Resend, SES, Mailgun or a Gmail app password all work). In `NODE_ENV=production` the server refuses to boot without them, unless `EMAIL_TO_CONSOLE=true` (this is what the local `docker-compose.yml` sets so it runs without a mail server). GitHub sign-in (OAuth) is not built.

**Google sign-in setup (5 minutes, free).** Optional: without a client ID the button simply does not show.
1. [console.cloud.google.com](https://console.cloud.google.com) → create/select a project → *APIs & Services* → *OAuth consent screen* (External, app name PrepDost, your email) → publish it so anyone can sign in.
2. *Credentials* → *Create credentials* → *OAuth client ID* → type **Web application**.
3. *Authorized JavaScript origins*: `http://localhost:3000` and your real domain (`https://prepdost.example.com`). No redirect URI and no client secret are needed.
4. Copy the client ID (`…apps.googleusercontent.com`) into `GOOGLE_CLIENT_ID` for **both** the server and the client (the root `.env` does this for Docker; on Vercel / Railway add it to each project). Restart; no rebuild is needed.
Accounts that only use Google have no password: *Forgot password* on the log-in page lets them add one, and *Settings → Change password* tells them so.

## Admin commands

There is no admin UI on purpose: admin rights are changed only by someone who already has access to the database or the server, never through the website. Run these from `server/` (or inside the container as shown). Changes apply on the next request, no restart.

| What | Local | Docker (local stack) | Production VPS |
| --- | --- | --- | --- |
| Load / refresh the 12 DSA problems (safe to repeat) | `npm run seed` | `docker compose exec server node dist/scripts/seed.js` | `cd /opt/prepdost && GHCR_OWNER=<user> docker compose -f docker-compose.prod.yml exec server node dist/scripts/seed.js` |
| Make someone admin (they must have signed up) | `npm run make-admin -- them@mail.com` | `docker compose exec server node dist/scripts/make-admin.js them@mail.com` | same prefix as seed, `make-admin.js them@mail.com` |
| Remove admin | `npm run make-admin -- them@mail.com --remove` | `… make-admin.js them@mail.com --remove` | same |
| Notify every active user | `npm run notify -- --title "Voice interviews are live" --body "Try the avatar interviewer." --href /voice --kind feature` | `docker compose exec server node dist/scripts/notify.js --title … --body …` | same prefix |
| Notify one user | add `--email them@mail.com` | same | same |
| Send once only (safe to re-run) | add `--key voice-launch` (users who already have that key are skipped) | same | same |

`notify` options: `--title` (max 120 chars), `--body` (max 300), `--kind feature|dsa|company|streak|review` (default `feature`), `--href /in-app/path` (must start with `/`, external links are refused). Admins can also create problems through `POST /api/v1/problems` (admin role required); notifications for interviews, solved problems and streaks are created automatically.

Plain MongoDB works too: `docker compose exec mongo mongosh prepdost --eval 'db.users.updateOne({email:"them@mail.com"},{$set:{role:"admin"}})'`.

## Quality gates

| Where           | Command                                                                        |
| --------------- | ------------------------------------------------------------------------------ |
| repository root | `npm run typecheck` (client and server)                                        |
| `client/`       | `npm run validate` (typecheck, eslint, vitest, build) · `npm run format:check` |
| `server/`       | `npm run typecheck` · `npm test` · `npm run build`                             |

CI (`.github/workflows/ci.yml`) runs on PRs, `develop`, and `main`. Free production uses Vercel (client) + Render (API, `render.yaml`); `cd.yml` is an optional manual VPS path.

## Docs

- `ARCHITECTURE.md` — stack, request flow (BFF + cookie auth), folder map, backend contract, phases
- `DEPLOYMENT.md` — Vercel + Railway + Atlas, or Docker + Caddy + GitHub Actions on a VPS (SSL included)
- `BACKEND_CHANGES.md` — what was added to the original API and why

## Contributing

PrepDost welcomes contributions from the open-source community. Contributors can report bugs, suggest improvements, or submit focused pull requests. Changes should preserve existing behavior unless a change is intentional and clearly described.

Before submitting a pull request, contributors are encouraged to explain the motivation, include relevant tests, and run the quality gates above. The setup commands above cover both the client and server.

## Layout notes

- `docker-compose.yml` is the local full stack; `render.yaml` is the free API blueprint for Render. `docker-compose.prod.yml` + `Caddyfile` + `.env.prod.example` are the optional VPS stack used by the manual `cd.yml` workflow (`ops/vps-setup.sh` prepares a fresh server).
- `NEXT_PUBLIC_*` values are inlined at build time. Production images must be built with `NEXT_PUBLIC_USE_MOCKS=false` (the Dockerfile and workflows already do).

## License

MIT, see `LICENSE`.
