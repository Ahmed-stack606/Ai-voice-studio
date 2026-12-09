# VOXORA AI

A German-first AI voice platform starter: text-to-speech studio, voice library, transcription workspace, project history, and provider-ready architecture.

## Status
Initial application foundation. Real audio generation requires a server-side provider API key. Demo mode is clearly labeled and never pretends to generate real audio.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase-ready authentication/database integration
- Server-side OpenAI-compatible speech provider adapter
- Browser audio playback and downloads

## Setup
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add `OPENAI_API_KEY` to enable real speech generation.
5. Optionally add Supabase URL and anon key to enable hosted persistence/auth.
6. Run `npm run dev`.

## Environment
See `.env.example`. Never expose provider keys through NEXT_PUBLIC variables.

## Safety
Voice cloning is not enabled in this initial release. Add it only with explicit speaker consent, identity safeguards, and provider support. Do not use generated voices for impersonation or fraud.

## Roadmap
Authentication and tenant persistence, voice cloning consent flow, speech-to-speech, dubbing, transcription, sound effects, API keys, billing, and admin controls.
