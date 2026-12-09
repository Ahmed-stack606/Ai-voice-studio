# VOXORA AI architecture

## Current foundation
- Next.js App Router renders the German-first workspace.
- `POST /api/speech` validates input and calls the speech provider server-side.
- Provider credentials are read only from server environment variables.
- UI explicitly reports missing provider credentials instead of returning fake audio.
- Supabase client is optional and is not yet wired to user-scoped data flows.

## Next implementation milestones
1. Add Supabase Auth middleware and row-level-security-backed workspace tables.
2. Persist projects and generation metadata; use private storage for user media.
3. Add queued jobs for long-running transcription, dubbing, and sound effects.
4. Add consent-recorded voice cloning only with explicit speaker authorization and anti-impersonation controls.
5. Add billing only after Stripe products, webhook verification, and usage ledger are configured.

## Security baseline
Never put provider secrets in browser bundles. Validate every upload and request server-side. Add rate limiting, ownership checks, retention controls, audit logs, and RLS before production launch.
