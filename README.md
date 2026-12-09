# FINDORA

AI-powered Lost & Found recovery platform.

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local`. Without Supabase credentials, FINDORA runs in clearly-labelled demo mode using local browser storage.

## Supabase setup

1. Create a Supabase project.
2. Run the SQL migration in `supabase/migrations/001_initial.sql` in the SQL editor.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Create private Storage buckets `item-images` and `verification-proofs`.

Private AI, email and embedding API keys belong in Supabase Edge Function secrets or Netlify environment variables—never in `VITE_*` variables.

## Production

```bash
npm run build
npm test
```

Deploy on Netlify. `netlify.toml` provides the SPA redirect.
