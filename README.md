# VOXORA AI

A German-first AI voice SaaS foundation: a polished dashboard, text-to-speech studio, voice library, and server-side speech API integration.

## Implemented in this repository
- Responsive dark SaaS dashboard and German UI.
- Text-to-speech workspace with six selectable provider voices, text length validation, settings UI, generated MP3 playback and download.
- Server-side speech endpoint with input validation and honest missing-key/error handling.
- Health endpoint to check whether a speech provider key is configured.
- Supabase client bootstrap (hosted auth and persistence still need to be wired into user flows).
- Architecture and security roadmap.

## Important status
This is a working starter/MVP codebase, **not yet a complete production ElevenLabs replacement**. Voice cloning, transcription, dubbing, speech-to-speech, sound effects, billing, API key management, authentication, and persistent project storage are not implemented yet. Navigation for planned modules is marked as in development. No fake audio is returned.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your provider key as `OPENAI_API_KEY` to enable real TTS.
5. Optionally add Supabase project URL and anon key.
6. Run `npm run dev` and open the local development URL.

## Environment variables
See `.env.example`. Provider credentials must remain server-side and must never be exposed as `NEXT_PUBLIC_*`.

## Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Voice safety
Voice cloning is intentionally not enabled in this initial version. Any future cloning feature must require documented speaker consent, prohibit impersonation and deceptive use, and support revocation/deletion.
