# Remove the spoken recording announcement

## What changes
Calls will no longer play "This call may be recorded and transcribed for note taking" — not to you, not to the person on the other end, and not at the start of AI receptionist calls. Recording and transcripts keep working exactly as they do now on lines where recording is turned on.

## Important legal note
Several US states (for example California, Florida, Illinois, Pennsylvania, Washington) require every party to agree before a call is recorded. The announcement is how SixVox gets that agreement today. Without it, recording calls with people in those states may be illegal. Options to stay covered: only record lines used in one-party states, turn recording off where needed, or tell callers some other way. This is your decision; the plan follows your request.

## Steps
1. Stop the announcement on recorded live calls (inbound, outbound, app-answered) — recording still starts silently.
2. Make the "other party" whisper silent instead of speaking the notice.
3. Remove the recording sentence from the AI assistant's opening line (it still says it is an automated assistant), then run the concierge/assistant sync so the live AI agents pick it up.
4. Voicemail: drop the spoken notice before the beep (the beep and "leave a message" flow stay).
5. Update the Privacy page "Call recording" section so it no longer promises an announcement.
6. Update the existing tests to assert the notice is never spoken; run all tests.
7. Do not publish — you publish after review (or tell me to).

## Technical details
- `src/lib/voice-answer.server.ts`: `recordingNoticeTwiml()` returns ""; `liveRecordingPrefix()` keeps `<Start><Recording>` only; voicemail prefix keeps `<Record>`.
- `src/routes/api/public/twilio/recording-notice.ts`: returns empty `<Response/>` (kept so already-configured whisper URLs don't error).
- `src/lib/compliance/recording-copy.ts`: `composeAiFirstMessage` never appends `RECORDING_CONSENT` (still strips it from old stored messages).
- `src/routes/legal/privacy.tsx`, `src/lib/voice-answer.test.ts` updated.
- No routing, number, A2P, E911 or pricing changes.
