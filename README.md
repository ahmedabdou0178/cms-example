# Company CMS (Next.js + Supabase Postgres)

Example CMS for a company website.

- **Main page** `/` – company name, tagline, home content and list of published pages
- **Public pages** `/pages/<slug>` – published content only
- **Login** `/login` – username + password (bcrypt-hashed in Postgres)
- **Admin** `/admin` – create/edit/publish/delete pages, edit site settings

Stack: Next.js 15 (App Router, Server Actions), React 19, `pg` → Supabase Postgres, `jose` (signed session cookie), `bcryptjs`, Docker.

## 1. Configure

```bash
cp .env.example .env
```

Edit `.env`:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Supabase connection string (Connect → Session pooler or Direct) |
| `DATABASE_SSL` | `true` for Supabase |
| `SESSION_SECRET` | 32+ random chars: `openssl rand -base64 48` |
| `COOKIE_SECURE` | `true` on HTTPS, `false` only for plain-http non-localhost |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | First admin, created by the migration (password ≥ 12 chars) |

Never commit `.env`.

## 2. Create tables and admin user

```bash
npm install
npm run db:migrate
```

Idempotent: re-running only creates what is missing. The admin is created only if no admin exists.

## 3. Run locally

```bash
npm run dev          # http://localhost:3000
```

## 4. Run in Docker

```bash
docker compose up --build                       # app on http://localhost:3000
docker compose run --rm app npm run db:migrate  # run once (or after schema changes)
```

Or without compose:

```bash
docker build -t company-cms .
docker run --rm --env-file .env company-cms npm run db:migrate
docker run -p 3000:3000 --env-file .env company-cms
```

Health check: `GET /api/health` → `{"status":"ok"}` (503 if DB unreachable).

## 5. Deploy to a PaaS

1. Push the repo (without `.env`).
2. Create a service from the `Dockerfile` (Render, Railway, Fly.io, Cloud Run, etc.).
3. Set the environment variables from `.env.example` in the platform dashboard.
4. Run the migration once as a job/one-off command: `npm run db:migrate`.
5. Health check path: `/api/health`. Port: `3000` (or the platform's `PORT`).

## Security notes (example project)

- Passwords are hashed with bcrypt (cost 12); session is an HttpOnly, SameSite=Lax, HMAC-signed JWT valid 8 h.
- `/admin/*` is guarded by middleware and every mutating action re-checks the session.
- Editor content is plain text; it is rendered by React (escaped), no raw HTML.
- Supabase SSL is used with `rejectUnauthorized: false` for simplicity. For production, pin Supabase's CA certificate.
- No login rate limiting here. Add it (e.g. at the proxy or with a rate-limit table) before real use.
