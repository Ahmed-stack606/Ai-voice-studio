# VOXORA AI

A German-first AI voice SaaS foundation: a polished dashboard, text-to-speech studio, voice library, and server-side speech API integration.

## Implemented in this repository
- Responsive dark SaaS dashboard and German UI.
- Text-to-speech workspace with six selectable provider voices, text length validation, generated MP3 playback and download.
- Server-side speech endpoint with input validation and honest missing-key/error handling.
- Supabase SSR authentication foundation: email/password registration, login, email-confirmation callback, protected dashboard routes, account page and logout.
- User-owned projects and generations database schema with Row Level Security policies.
- Architecture and security roadmap.

## Important status
This is an MVP codebase, **not yet a complete production ElevenLabs replacement**. The Supabase project must be active and configured before authentication can work. The SQL migration has not been applied to the hosted database. Project history is not yet connected to the dashboard. Voice cloning, transcription, dubbing, speech-to-speech, sound effects, billing, and API key management are not implemented. No fake audio is returned.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add `OPENAI_API_KEY` for real text-to-speech.
5. Activate a Supabase project and set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL`.
6. Apply `supabase/migrations/202612100001_create_voxora_core.sql` in the Supabase SQL Editor.
7. In Supabase Auth URL Configuration, allow your local and production callback URLs, including `/auth/callback`.
8. Run `npm run dev` and open the local development URL.

If Supabase is not configured, the existing TTS demo flow remains available without account protection. Once Supabase is configured, the dashboard and TTS endpoint require a signed-in user.

## Environment variables
See `.env.example`. Provider credentials must remain server-side and must never be exposed as `NEXT_PUBLIC_*`.

## Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Voice safety
Voice cloning is intentionally not enabled in this initial version. Any future cloning feature must require documented speaker consent, prohibit impersonation and deceptive use, and support revocation/deletion.
