# Mobile Progress Synchronization — Architecture Decision

Status: **proposed; implementation blocked on backend project provisioning**

Date: 2026-12-31

## Goal

Synchronize only the learning data that belongs on both the mobile PWA and PC/Lab Manager:

- lesson completion state;
- theory assessment attempts and results;
- per-question answer history used for error review and spaced repetition.

Do **not** synchronize or expose on mobile:

- lab platform installation state;
- practical lab progress, artifacts, terminal history, or lab drafts;
- desktop-only simulation state.

## Current state

The application currently persists progress in browser `localStorage`. This is device-local storage, not synchronization. A static GitHub Pages deployment has no trusted server-side identity or database by itself.

The existing local keys relevant to the shared learning scope are:

- `ca_completed`
- `ca_assessments`
- `ca_assessment_history`
- `ca_question_history`

The following keys are explicitly outside the shared sync contract:

- `ca_lab_platform`
- `ca_lab_installed`
- `ca_practice_drafts`
- `ca_practice_scores`
- `ca_practice_unknown`
- `ca_mastery_scores`
- terminal and simulation state.

## Recommended backend

Use a Supabase project (hosted free tier or self-hosted) with:

- Supabase Auth using email magic link or password authentication;
- Postgres as the durable store;
- Row Level Security (RLS) on every user-owned table;
- the public anon key only in the client;
- no service-role key, database password, or privileged credential in the PWA.

The GitHub Pages app remains static. Supabase is the separate trusted identity/data service.

## Minimal data model

### `learning_progress`

One row per user and lesson:

- `user_id` UUID, references auth user;
- `lesson_id` text;
- `completed` boolean;
- `updated_at` timestamptz;
- primary key (`user_id`, `lesson_id`).

### `assessment_attempts`

One row per completed theory attempt:

- `id` UUID;
- `user_id` UUID;
- `lesson_id` text (reserved values allowed for cumulative/scheduled assessments);
- `attempt_id` text;
- `score`, `total`, `wrong`, `unknown`, `insufficient` integer;
- `passed` boolean;
- `mode` text;
- `question_ids` jsonb;
- `created_at` timestamptz;
- unique (`user_id`, `attempt_id`).

### `question_history`

One row per answered question:

- `id` UUID;
- `user_id` UUID;
- `lesson_id`, `question_id` text;
- `competency`, `type` text;
- `difficulty` smallint;
- `outcome` text constrained to correct/wrong/unknown/insufficient;
- `interval_days` integer;
- `due_at` timestamptz;
- `selected_index`, `correct_index` smallint;
- `selected_answer` text;
- `attempt_id` text;
- `answered_at` timestamptz;
- unique (`user_id`, `attempt_id`, `question_id`).

Question wording and correct answer text are not required in the cloud history; the app already owns the question bank. Do not upload notes or practice drafts as part of this scope.

## Security requirements

RLS must enforce `auth.uid() = user_id` for SELECT, INSERT, UPDATE, and DELETE on every table. The app must never trust a client-supplied user_id as authorization. The authenticated session determines ownership.

No anonymous shared account, hard-coded credentials, public writable table, or GitHub token in browser storage.

## Merge and conflict policy

- Completion is monotonic: once completed, keep completed unless the user explicitly resets progress.
- Attempts and question history are append-only and idempotent by their unique keys.
- Merge by stable attempt ID, not by last-write-wins replacement of an entire array.
- Rebuild derived review state from the merged question history.
- Keep a local outbox and retry failed uploads; never delete local data until the server confirms the write.
- On first sign-in, offer an explicit merge of existing local progress into the account. Do not silently overwrite either side.
- Sign-out must not erase the local copy.

## Rollout sequence

1. Provision the Supabase project and configure Auth redirect URLs for the GitHub Pages origin and local development.
2. Apply SQL schema, indexes, constraints, and RLS policies.
3. Add a small sync client module with explicit configuration; keep localStorage as an offline cache.
4. Add account state and sync status to the mobile profile/settings screen.
5. Migrate local data with a preview and explicit user confirmation.
6. Test two-device merge, offline retry, duplicate submission, sign-out, expired session, and RLS denial.
7. Only then enable the same shared data contract in PC/Lab Manager. Do not change lab-only storage.

## Acceptance criteria

- The same account sees the same completed theory lessons on phone and PC.
- Theory attempt and question history is identical after sync and retry.
- Duplicate retries do not duplicate attempts or question records.
- Offline use remains possible and pending changes survive reload.
- User A cannot read or modify User B's rows.
- No lab progress or lab artifacts appear in mobile data or sync payloads.
- If the backend is unavailable, the app continues locally and clearly reports that sync is pending/unavailable.

## Required provisioning input

Implementation cannot be safely activated until a Supabase project exists and its project URL and public anon key are available. These are public client configuration values; never provide a service-role key.
