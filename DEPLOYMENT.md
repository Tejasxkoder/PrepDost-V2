# Deploying PrepDost

```
Browser ──► Next.js (Vercel / Docker) ──► Express API (Render / Railway / Docker) ──► MongoDB Atlas
              │  /api/v1/* proxy (BFF)        │                              Judge0 · OpenRouter · Deepgram
              └─ JWT lives in an httpOnly cookie, never in browser JS
```

The browser only talks to the Next.js origin. The Next.js route handler `src/app/api/v1/[...path]/route.ts`
forwards `/api/v1/*` to `BACKEND_URL`, so there is **no CORS setup and no token in `localStorage`**.

## Free managed deployment (no VPS) — recommended

| Part | Service | Free tier |
|---|---|---|
| Client | Vercel Hobby | Next.js hosting; personal / non-commercial use only |
| API | Render Free web service | Docker, 512 MB; sleeps after 15 idle minutes, ~1 min cold start |
| Database | MongoDB Atlas M0 | free cluster |
| Rate-limit Redis | Render Key Value free | created by `render.yaml` and injected as `REDIS_URL` |
| Email | Brevo / Resend HTTP API | free daily quota (Render Free blocks SMTP ports 25/465/587) |

Render gives one free web service 750 instance hours per month. That is enough for this API if it sleeps when idle; do not run a second always-on free service. Free tiers are fine for a demo/portfolio, not for production traffic.

1. **MongoDB Atlas:** create an M0 cluster, a database user, and allow network access. Render Free has no static outbound IP, so use `0.0.0.0/0` while testing (with a strong password), or a paid static-IP/proxy setup. Copy the `mongodb+srv://…` URI.
2. **API on Render:** *New → Blueprint → connect this repo*. `render.yaml` creates the free API and Redis services. Fill the `sync: false` values:
   - `MONGODB_URI` — Atlas URI
   - `OPENROUTER_API_KEY`, `DEEPGRAM_API_KEY`
   - `FRONTEND_URL` — your Vercel URL (you can set this after step 3)
   `JWT_SECRET` is generated automatically. After the first deploy, add `BREVO_API_KEY` (or `RESEND_API_KEY`) and `MAIL_FROM` in the service's Environment tab to send real emails; until then `EMAIL_TO_CONSOLE=true` prints verification codes in the Render logs. Wait for the health check, then copy the API URL (e.g. `https://prepdost-api.onrender.com`).
3. **Client on Vercel:** import the repo, set **Root Directory** to `client`, and add:
   - `BACKEND_URL` = the Render API URL (no trailing slash)
   - `NEXT_PUBLIC_USE_MOCKS` = `false`
   - `NEXT_PUBLIC_API_BASE_URL` = `/api/v1`
   - `GOOGLE_CLIENT_ID` — optional
   Deploy and copy the Vercel URL.
4. **Connect them:** set Render's `FRONTEND_URL` to the Vercel URL and redeploy the API.
5. **Seed once (only for a fresh database):** from `server/`, run `npm run seed` with `MONGODB_URI` pointing at Atlas. Make an admin with `npm run make-admin -- you@mail.com` using the same Atlas URI.
6. **Google sign-in (optional):** add the Vercel URL under *Authorized JavaScript origins* and set the same `GOOGLE_CLIENT_ID` on Vercel and Render.

Deploys: CI runs on pull requests, `develop`, and `main`. Vercel and Render deploy `main` automatically; the Render blueprint waits for GitHub checks. The first request after 15 idle minutes can take about a minute, so retry once if the free API is waking up.

## 0. Accounts / keys you need
| Service | Used for | Where |
|---|---|---|
| MongoDB Atlas | database | `MONGODB_URI` |
| OpenRouter | AI interviews + code review | `OPENROUTER_API_KEY` |
| Deepgram | voice STT / TTS | `DEEPGRAM_API_KEY` |
| Judge0 (RapidAPI) | running code | `JUDGE0_API_KEY` (+ `JUDGE0_URL`) |
| GitHub token *(optional)* | GitHub heatmap via official API (no scopes needed) | `GITHUB_TOKEN` |
| SMTP mail account | sign-up verification and password-reset codes | `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `MAIL_FROM` |
| Google OAuth client *(optional)* | "Continue with Google" (setup steps in the README) | `GOOGLE_CLIENT_ID` |

For SMTP any provider works (Brevo, Resend, Amazon SES, Mailgun, or a Gmail app password). Use your own domain in `MAIL_FROM` and add the provider's SPF / DKIM records, otherwise the codes land in spam.

## 1. Database (Atlas)
Create a cluster, a database user, and allow your server's IP (or `0.0.0.0/0` while testing).
Use the `mongodb+srv://…` string as `MONGODB_URI`. The app uses the `prepdost` database.

## 2. Backend → Railway (paid alternative)

> Using the free Render path above? Skip this section; `render.yaml` already defines the API.

1. New project → *Deploy from GitHub repo* → set **Root Directory** to `server`. `railway.json` selects the Dockerfile and `/api/v1/health` as the health check.
2. Variables:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Atlas string |
| `JWT_SECRET` | 32+ random characters (`openssl rand -hex 32`) |
| `OPENROUTER_API_KEY`, `DEEPGRAM_API_KEY`, `JUDGE0_API_KEY` | your keys |
| `JUDGE0_URL` | `https://judge0-ce.p.rapidapi.com` (default) |
| `FRONTEND_URL` | your Vercel URL, e.g. `https://prepdost.vercel.app` |
| `GITHUB_TOKEN` | optional |
| `GOOGLE_CLIENT_ID` | optional. Same value on the server (Railway) **and** the client (Vercel); add your Vercel domain under *Authorized JavaScript origins* in Google Cloud Console |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | your mail provider (port 465 = TLS, 587 = STARTTLS). **Required**: the server will not start in production without them |
| `REDIS_URL` | optional, **needed before you run 2+ server instances** so rate limits are shared. In Railway add a Redis service and reference its URL, e.g. `${{Redis.REDIS_URL}}` (use your Redis service's name) |
| `RAILWAY_DEPLOYMENT_DRAINING_SECONDS` | `75`. How long Railway waits between stopping the old deploy and killing it. It must be longer than `SHUTDOWN_TIMEOUT_MS` (default 70 s), otherwise running AI replies are cut at every deploy |
| `APP_TIMEZONE` | optional, default `Asia/Kolkata`. The time zone streak days are counted in |
| `TRUST_PROXY_HOPS` | `1` (default). Behind Vercel and Render/Railway the API may see the proxy IP for every user (one shared rate-limit bucket); the Render blueprint sets it to `2` |

In production the server **refuses to start** if a required variable is missing, and says which one.
3. Seed the 27 starter DSA problems once (safe to re-run, it upserts by slug):
   `railway run --service <server> npm run seed` *(or run `npm run seed` locally with the production `MONGODB_URI`)*.

## 3. Frontend → Vercel
1. Import the repo, set **Root Directory** to `client`. Framework: Next.js (auto).
2. Environment variables:

| Variable | Value |
|---|---|
| `BACKEND_URL` | your Railway URL, e.g. `https://prepdost-api.up.railway.app` (**no trailing slash**) |
| `NEXT_PUBLIC_USE_MOCKS` | `false` |
| `NEXT_PUBLIC_API_BASE_URL` | `/api/v1` |

3. Deploy. `NEXT_PUBLIC_*` values are baked in at build time: change them → redeploy.

## 4. Everything on one machine (Docker)
```bash
cp .env.example .env          # fill JWT_SECRET, OPENROUTER_API_KEY, DEEPGRAM_API_KEY, JUDGE0_API_KEY
docker compose up --build -d
docker compose exec server node dist/scripts/seed.js
# open http://localhost:3000
```
Only the client container is published. Put it behind a TLS-terminating proxy (Caddy, Traefik, Cloudflare)
for a public deployment, and set `FRONTEND_URL` to the public URL.

Locally no mail server is needed: `docker-compose.yml` sets `EMAIL_TO_CONSOLE=true`, so the sign-up code is printed in `docker compose logs -f server`. Fill `SMTP_*` in `.env` to send real emails. Make yourself admin with `docker compose exec server node dist/scripts/make-admin.js you@mail.com` (more commands in `README.md`).

## 5. Smoke test after every deploy
- `GET <api>/api/v1/health` → `200` (it returns `503` until MongoDB is connected)
- Sign up → a 6-digit code arrives by email → enter it → you land on the dashboard
- Log out, then *Forgot password?* → code → new password → log in works, the old password does not
- Dashboard → connect a GitHub username → a heatmap appears
- DSA → open *Two Sum* → Run → Submit → *Accepted*
- Interviews → start one → send an answer → the interviewer replies
- Voice → allow the microphone → answer → you hear the reply (needs HTTPS or localhost)

## Notes
- **Cookies:** the session cookie is `Secure` only when the request is HTTPS (it reads `x-forwarded-proto`), so local `http://localhost` still works.
- **Rate limits:** 300 req / 15 min per client on the API, 20 login / register / verify / reset attempts, 5 code requests (forgot / resend), 60 for AI / code-run / voice calls. The client IP is forwarded by the proxy so users don't share one bucket.
- **Hidden tests** never leave the server: not in problem payloads, not in submission results.
- **Cold starts:** AI and code-judging calls can take several seconds; the proxy waits up to 60 s.
- **Judge0 free tier** is rate-limited. If submissions fail with "Execution failed", check your RapidAPI quota first.
- **LeetCode activity** uses LeetCode's unofficial GraphQL endpoint and can break without notice; the card shows a retry state instead of failing the page.

## 6. Optional: CI/CD on your own VPS

Skip this section for the free Vercel + Render path. The VPS workflow is manual-only.

```
Actions → CD (run manually) ─► CI (typecheck, lint, tests, build) ─► build 2 Docker images ─► GHCR ─► SSH deploy ─► health check
                                                                                                        │
Browser ─ https ─► Caddy (auto SSL) ─► Next.js client ─► API ─► MongoDB                                └─ docker compose pull + up --wait
```

Files: `.github/workflows/ci.yml`, `.github/workflows/cd.yml`, `docker-compose.prod.yml`, `Caddyfile`, `.env.prod.example`, `ops/vps-setup.sh`.
Pull requests, `develop`, and `main` run CI. The optional VPS deploy is started from *Actions → CD → Run workflow*; it does not run on every push.

### One-time setup
1. **Server:** any Ubuntu 22.04/24.04 VPS with a public IP. Run `ops/vps-setup.sh` as root (installs Docker, creates a `deploy` user, opens only 22/80/443).
2. **Domain:** add an **A record** `prepdost.yourdomain.com → <server IP>` and wait until `dig +short prepdost.yourdomain.com` shows the IP.
3. **Server files:** copy `.env.prod.example` to `/opt/prepdost/.env` and fill it (`DOMAIN`, `ACME_EMAIL`, keys, optional `GOOGLE_CLIENT_ID`, and the `SMTP_*` / `MAIL_FROM` mail settings, without which the server will not start). Never commit this file. CD copies `docker-compose.prod.yml` and `Caddyfile` to `/opt/prepdost` on every deploy, so `.env` is the only file you create there by hand.
4. **SSH key for GitHub:** `ssh-keygen -t ed25519 -f deploy_key -N ""`. Put `deploy_key.pub` in `DEPLOY_PUBKEY` when running the setup script. Keep `deploy_key` for the secret below.
5. **GitHub → Settings → Secrets and variables → Actions:**

| Name | Type | Value |
|---|---|---|
| `VPS_HOST` | secret | server IP or hostname |
| `VPS_USER` | secret | `deploy` |
| `VPS_SSH_KEY` | secret | contents of the private `deploy_key` |
| `VPS_KNOWN_HOSTS` | secret | output of `ssh-keyscan -H <server IP>` (pins the server so nobody can impersonate it) |
| `APP_URL` | variable | `https://prepdost.yourdomain.com` (no trailing slash) |

6. **First deploy:** open *Actions → CD → Run workflow* on `main` with `image_tag` empty. Until the secrets and `APP_URL` variable exist, CD still builds and pushes the images but skips the SSH deploy step with a warning. Then seed once:
   `ssh deploy@<ip> "cd /opt/prepdost && GHCR_OWNER=<github-user-lowercase> docker compose -f docker-compose.prod.yml exec server node dist/scripts/seed.js"`

### How SSL works here
Caddy talks to Let's Encrypt for you: it proves you own the domain over **port 80**, stores the certificate in the `caddy-data` volume and renews it before it expires. You never run certbot and never copy certificate files.
It works when (a) the DNS A record already points at the server, (b) ports 80 and 443 are reachable from the internet (also check your cloud provider's firewall / security group, not only `ufw`), and (c) `DOMAIN` and `ACME_EMAIL` are set.
Check it: `curl -I https://prepdost.yourdomain.com` (expect `HTTP/2 200`), and open the site in a browser. Voice mode needs HTTPS for the microphone, so this also unlocks it.

**If the certificate does not appear:** `docker compose -f docker-compose.prod.yml logs caddy`.
- *no such host / NXDOMAIN or connection timeout* → DNS has not propagated, or port 80 is blocked.
- *too many failed authorizations / rate limited* → you retried too often. Uncomment `acme_ca` (staging) in the `Caddyfile` while debugging, then remove it.
- Using Cloudflare? Keep the DNS record **DNS only** (grey cloud) until the first certificate is issued.

**Prefer nginx + certbot?** Use `certbot --nginx -d your.domain` and a systemd timer for renewal. It works, but Caddy does the same with zero manual steps.

### Rollback
Every image is also tagged with its commit SHA. In *Actions → CD → Run workflow*, set `image_tag` to the older SHA (no rebuild), or run on the server:
`cd /opt/prepdost && GHCR_OWNER=<user> IMAGE_TAG=<older-sha> docker compose -f docker-compose.prod.yml up -d`

### Managed alternative (no server to look after)
Render (free) or Railway (paid) hosts the API, Vercel hosts the client, and both redeploy on push to `main` with automatic HTTPS. Render uses the blueprint in `render.yaml` and waits for GitHub checks before deploying; Railway uses `server/railway.json`.

### Notes
- Docker publishes ports itself and bypasses `ufw`: that is why only Caddy publishes ports; MongoDB, the API and Next.js stay on the internal network.
- The bundled MongoDB has no automated backups. For real users use Atlas (set `MONGODB_URI`) or add a `mongodump` cron.
- `GITHUB_TOKEN` in the deploy job only logs the server in to GHCR for this deploy and the server logs out afterwards. Packages are private by default.
