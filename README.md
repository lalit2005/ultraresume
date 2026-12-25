# Ultraresume

Build a resume in a few clicks, then share it as a link, a QR code or a PDF.

Built with Next.js (pages router), Chakra UI, NextAuth, Prisma and SQLite/[Turso](https://turso.tech). It runs entirely on free plans.

## Run locally

Requires Node.js 22.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the auth values
npm run db:push              # creates ./local.db
npm run dev
```

With `TURSO_DATABASE_URL` empty, the app uses the local SQLite file `./local.db`.

You need at least one login provider:

- **GitHub**: create an OAuth app at <https://github.com/settings/developers> with the callback URL `http://localhost:3000/api/auth/callback/github`.
- **Google**: create an OAuth client at <https://console.cloud.google.com/apis/credentials> with the redirect URI `http://localhost:3000/api/auth/callback/google`.

Only providers with both their ID and secret set appear on the login page.

## Deploy for free (Vercel + Turso)

1. **Database.** Create a database at <https://app.turso.tech>, then copy its URL and create an auth token. Put both in `.env.local` and run `npm run db:push` once to create the tables.
2. **App.** Import the repository at <https://vercel.com/new>. The defaults are correct.
3. **Environment variables.** Add these in Vercel:

   | Variable | Value |
   | --- | --- |
   | `TURSO_DATABASE_URL` | `libsql://...` |
   | `TURSO_AUTH_TOKEN` | the token from step 1 |
   | `NEXTAUTH_SECRET` | output of `openssl rand -base64 32` |
   | `NEXTAUTH_URL` | `https://<your-domain>` |
   | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | optional |
   | `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | optional |
   | `NEXT_PUBLIC_BASE_URL` | optional; base URL for share links and QR codes |

4. **Login.** Register the production callback URL with each provider: `https://<your-domain>/api/auth/callback/<github or google>`. A GitHub OAuth app has a single callback URL, so use a separate one for local development.
5. Redeploy after changing environment variables.

Vercel's free Hobby plan is for non-commercial use.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | develop, build and serve |
| `npm run typecheck` / `lint` | static checks |
| `npm run db:push` | create missing tables in Turso or the local file |
| `npm run db:sql` | regenerate `prisma/schema.sql` after editing `prisma/schema.prisma` |

`db:push` only creates tables that are missing. It does not change existing ones.
