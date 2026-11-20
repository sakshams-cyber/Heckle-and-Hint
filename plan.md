# STATUS (Tier 1): COMPLETE — backend 15/15 pytest green; testing agent iteration_1: backend 32/33 (1 flaky timeout), frontend core flows pass; fixes applied (code normalisation strips I/O, host radar overflow, ended heading). Waiting for user to type "Tier 2".

# plan.md — Heckle & Hint (Tier 1 only)

## 1. Objectives
- Ship Tier 1 MVP of a bilingual (EN default, VI toggle) Kahoot-style pub quiz with **polling (no websockets)**: Host console → Big Screen → Players join/play.
- Prove the **core workflow** works end-to-end: room lifecycle + phase state machine + role-filtered state + timers + idempotent writes + resilient polling.
- Deliver distinctive **neo‑brutalist neon dark** UI (Be Vietnam Pro, square corners, 2px borders, 4px offset shadows, Kahoot-like color blocks/shapes) without feeling like a template.
- Include Tier 1 safety: host-key gate, moderation/flagging, TTL cleanup, demo crowd simulation.

## 2. Implementation Steps

### Phase 1 — Core POC (state machine + polling + tests) ✅ (required)
User stories:
1. As a host, I can create a room and control phases with NEXT/LOCK/REVEAL so the show keeps moving.
2. As a player, I can poll for state changes and never see spoilers (correct answer/punchline/notes) before reveal.
3. As the screen, I can render the room state reliably from polling with server time and phase timers.
4. As a host, I can safely retry actions (network hiccups) without duplicating effects (idempotent writes).
5. As the system, I can auto-lock when time ends or all answers are in.

Implementation:
- **Backend model** (Mongo): `rooms` collection with TTL (48h) via `expires_at` index.
  - Room fields: `code`, `host_key_hash`, `version`, `phase`, `phase_ends_at`, `server_started_at`, `paused`, `question_index`, `questions[]`, `teams[]`, `answers{team_id:{...}}`, `scoreboard[]`, `decision_log[]`, `demo_mode`.
- **Role-filtered state**: implement `GET /api/rooms/{code}/state?role=` returning:
  - Always: `version`, `server_now`, `phase`, `phase_ends_at`, sanitized teams, public scoreboard.
  - Host only: includes `correct_index`, `punchline`, `notes`, moderation queue, internal counts.
  - Player/screen: **never** includes spoiler fields until phase is `reveal` or later.
- **Polling protocol**: `GET state` accepts `since_version`.
  - If unchanged: return `204 No Content` (or `200 {unchanged:true}`) with `server_now` header.
  - Client polls every 1500ms; exponential backoff w/ reconnect badge.
- **Write idempotency**: every mutation endpoint takes `client_request_id`; store processed IDs per room (bounded array) to prevent double-apply.
- **Room control endpoints** (no external APIs):
  - `POST /api/rooms` (create; returns code + host key)
  - `POST /api/rooms/{code}/host/actions` (requires key; actions: next, prev, +10s, freeze, end_round, reset, skip)
  - `POST /api/rooms/{code}/join` (device_id, name, emoji, roast_level)
  - `POST /api/rooms/{code}/answer` (team_id, choice_index)
  - `POST /api/rooms/{code}/moderation/{team_id}` (approve/rename/hide)
- **Phase machine** (Tier 1 classic only):
  - `lobby → cold_open → round_intro → question_open → question_locked → reveal → riff → scoreboard → (loop questions) → ended`.
  - Server timers: store `phase_ends_at`; accept answers until `phase_ends_at + 500ms` grace.
  - Auto-lock: when timer hits or all non-hidden teams answered.
- **Scoring**: time-based points + streak bonus (+100/consecutive max 500), track `fast_wrong_count`, tie-break via total answer time.
- **Moderation**: built-in EN/VI profanity list + regex for phone/email/url.
  - Flagged names show as `Team N` to screen/players until approved.
  - Decision log for each moderation/host action.
- **Demo mode**: seed 8 fake teams; simulate answers 2–6s after open, ~60% correct.
- **Backend test suite** (pytest):
  - Role filtering prevents spoilers.
  - Version polling no-change response.
  - Idempotent action/answer.
  - Timer lock + 500ms grace.
  - Auto-lock on all answered.
  - Scoring + streak + tie-break.

Stop gate (must pass before Phase 2): run backend tests green and manual curl-based smoke test for create→join→open→answer→reveal.

### Phase 2 — V1 App Development (React UI + polling clients)
User stories:
1. As a player, I can join via /join/CODE, pick a fun name/emoji, and land in play with minimal friction.
2. As a host, I have a sticky control bar and a giant NEXT button so I can run the room while performing.
3. As the screen, I can show lobby QR+code and later animated reveal/scoreboard legibly from across a bar.
4. As a user, I can switch VI|EN on any screen and see copy update instantly.
5. As a player, my device remembers me (device_id localStorage) so reconnect is seamless.

Implementation:
- **Frontend foundation**:
  - Add `i18n.js` single-file dictionary + `useI18n()` hook; default EN, persistent toggle (localStorage).
  - Global style: Be Vietnam Pro, neon dark, brutalist components (no rounded corners; 2px borders; 4px offset shadow; bold color blocks; playful shapes).
- **Polling hooks**:
  - `useRoomState(code, role)` handles since_version, 1500ms loop, backoff, reconnect badge.
  - Pause polling when `document.hidden` for host/player; **do not pause** big screen.
- **Routes** (Tier 1):
  - `/` landing (host + join entry, language toggle)
  - `/host` setup (create room, demo toggle)
  - `/host/:code` console (reads `?key=`; 403 → wrong-key page)
  - `/screen/:code` big screen
  - `/join/:code` join form (dice puns, 24 emojis, fun fact, roast level cards, mic-ready check)
  - `/play/:code` player view (lobby, quadrants, locked in, reveal, scoreboard, vibrate)
  - Wrong-code / not-found pages
- **Host console UI**:
  - Sticky top bar: code, status pill, timers, BLACKOUT toggle.
  - Giant NEXT button; secondary controls: prev, skip, +10s, freeze, end round, reset.
  - Tabs: RUN / RIFF RADAR / MORE (QUEUE/BITS placeholders hidden until Tier 2).
  - House rules panel.
- **Big screen UI**:
  - Lobby: QR + 120px code + team tiles + ticker.
  - Question: prompt + 4 color quadrants.
  - Locked: count answered / time.
  - Reveal: correct highlight + bars (distribution) + fastest correct + popular wrong.
  - Scoreboard: top5 with climber/faller indicators.
  - Paused overlay.
  - Fullscreen + wake lock.
- **Player UI**:
  - Answer quadrants, locked-in state, reveal (correct/wrong), scoreboard, vibration on lock/reveal.
  - Device_id in localStorage; rejoin logic.
- **Seed content**:
  - Seed 40 bilingual Qs (include provided 8), 30+ puns, microcopy lines.

Conclude Phase 2: one end-to-end manual pass (host→screen→3 players) + fix critical UX bugs.

### Phase 3 — Comprehensive Testing (Tier 1 acceptance)
User stories:
1. As a host, I can run a full mini-game without the UI freezing or leaking spoilers.
2. As a player, I can drop connection and recover without losing my team identity.
3. As the screen, I never stop updating even if the tab loses focus.
4. As a host, moderation prevents bad names from appearing publicly.
5. As a host, I can end the game and see final scoreboard (ended state).

Testing:
- Backend: run pytest + add regression tests for any found issues.
- Frontend: validate polling/backoff, hidden-tab pause (non-screen), fullscreen/wake lock, language toggle on every route.
- Acceptance checklist (from Section 16 Tier 1): room create/join/play, timers, auto-lock, scoring, moderation, wrong-code, host key 403, demo crowd.

**STOP after Tier 1 passes** (do not implement Tier 2+ features).

## 3. Next Actions (immediate)
1. Create `rooms` collection schema + TTL index + seed questions/puns.
2. Implement phase machine + role-filtered `GET state` + version polling.
3. Add idempotent mutation endpoints + timer/grace handling.
4. Write pytest suite for core invariants (spoilers, idempotency, timers, scoring).
5. When tests pass, build React routes + polling hooks + brutalist neon UI.

## 4. Success Criteria
- Backend tests: all green; spoiler fields never visible to player/screen pre-reveal.
- Polling stable: `since_version` yields no-change responses; clients recover w/ backoff + reconnect badge.
- Timers correct: server_now + phase_ends_at works with 500ms grace; auto-lock on timeout/all answered.
- Host-key enforced: host endpoints return 403 without valid key.
- UX: EN default, VI toggle everywhere; big screen legible; wake lock/fullscreen works; wrong-code handled.
- Demo: 8 fake teams simulate answers; full run ends in `ended` with final scoreboard.
