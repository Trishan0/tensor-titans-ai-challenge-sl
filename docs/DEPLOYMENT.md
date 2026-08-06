# ExportReady deployment runbook

Deploy this as one Next.js project on Vercel. UI, authenticated server routes and PDF generation run together. Supabase provides Postgres, Auth and private Storage. Ollama is local-only; production uses Gemini when configured and otherwise a conservative text fallback.

## 1. Configure Supabase

1. Create a Supabase project and copy the Project URL and publishable/anon key from **Project Settings → API**. This app does not need a service-role key.
2. In **SQL Editor**, paste and run `supabase/migrations/202608050001_initial_schema.sql` once. It creates tables, indexes, RLS policies, a profile trigger, and private buckets.
3. In **Authentication → Providers → Email**, enable email/password and keep confirmation enabled for production.
4. In **Authentication → URL Configuration**, use the production Vercel origin as Site URL. Allow `http://localhost:3000/auth/callback`, `https://YOUR-VERCEL-DOMAIN/auth/callback`, and the custom-domain callback when added.
5. Confirm `product-images` and `generated-documents` are private. Confirm RLS is enabled on `profiles`, `products`, `analyses`, and `documents`.

The browser uploads directly to private Storage, avoiding Vercel request-body limits. Paths start with the authenticated user ID and Storage policies enforce ownership.

## 2. Deploy on Vercel

1. Import the GitHub repository, choose the repository root and Next.js preset. Default install/build settings are correct.
2. Add these Production and Preview variables:

   | Variable | Required | Value |
   |---|---:|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | Supabase publishable/anon key |
   | `NEXT_PUBLIC_APP_URL` | yes | deployed origin, no trailing slash |
   | `GEMINI_API_KEY` | recommended | server-only Google AI key |
   | `GEMINI_MODEL` | optional | defaults to `gemini-2.0-flash` |

   Do not set `USE_OLLAMA=true` on Vercel. Never prefix `GEMINI_API_KEY` with `NEXT_PUBLIC_`.
3. Deploy. If Vercel assigns a different origin, update Supabase Site URL/redirect URLs. Redeploy after environment changes.
4. Before switching to a custom domain, add its `/auth/callback` URL in Supabase.

## 3. Release verification

Run `npm ci`, `npm audit --audit-level=high`, and `npm run check` before merging. Then test production in an incognito browser:

1. `/api/health` returns an OK response.
2. Register, confirm email, sign in, reset password, and sign out.
3. Upload a JPG/PNG/WebP under 10 MB; confirm the result URL is a real UUID and survives refresh.
4. Confirm another account cannot open that UUID or its stored files.
5. Download all PDFs; their signed links should expire shortly afterward.
6. Confirm dashboard/archive data belongs only to the signed-in account.
7. Review Vercel function logs and Supabase Auth/Database logs.

## 4. Ruleset release gate

The current rules are an engineering draft, not an authoritative SLSI/EDB database. Every rule is marked `needs_domain_review`. Before public production use, a named domain owner must record the issuing body, official source, standard/guide title, edition/effective date, exact section/page, applicability and destination market, severity, reviewer, approval date and next review date.

Until that gate is complete, output must remain labelled preliminary guidance and never be presented as certification, customs clearance, legal advice or SLSI/EDB endorsement.

## 5. Operations

- Keep the CI security audit required on pull requests and enable dependency-update automation.
- Enable Vercel spend notifications and Supabase usage/budget alerts.
- Back up Postgres before schema changes and apply future versioned migrations through a controlled release.
- Monitor `/api/health`, Vercel errors, Supabase Auth/storage/database usage and Gemini quota failures.
