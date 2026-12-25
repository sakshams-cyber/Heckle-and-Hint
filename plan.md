# STATUS
- **Tier 1: COMPLETE** — backend pytest green; frontend core flows pass.
- **Tier 1 follow-ups: COMPLETE / VERIFIED**
  - `normCode()` strips **I/O** ✅
  - Seed emoji set is **24** ✅

- **Tier 2 (NARROW SCOPE OVERRIDE): COMPLETE (backend + frontend) + VERIFIED** ✅
  Implemented **ONLY**:
  1) Question Manager (More tab)
  2) Poll / Write‑In Prompts (unscored; trigger any time from Run)
  3) Wrong Answer Hall of Fame
  4) Big‑Screen WebAudio + Host Soundboard

- **You.com (host-only weekly news research + drafts): COMPLETE + VERIFIED (LIVE)** ✅
  - `YDC_API_KEY` present in secrets store ✅ (test+live slots; value not read)
  - Live You.com Search API verified end-to-end ✅
  - Source-linked drafts + explicit host-reviewed publish gate ✅

- **Targeted visual edit (Marquee ticker removal): COMPLETE + VERIFIED** ✅
  - User request: delete `div.track` in `frontend/src/components/hh/kit.jsx` (line ~97)
  - Implemented by making `Marquee` render nothing (`return null`) while keeping the export stable ✅
  - Verified on Landing + BigScreen (desktop + mobile): no ticker, no overflow, no console errors ✅ (iteration 10)

- **Tier 2 add-on (explicitly authorized): Response mode selection per question: IN PROGRESS** 🟨
  - Organizer/host chooses **Single choice** vs **Open ended** for each question
  - Implemented in code paths (Room Question Manager + Deck Library + You.com drafts), but final UI + regression verification pending due to theme revert request

- **LATEST VISUAL OVERRIDE (governing): REVERT TO ORIGINAL NEON + SWINGING SIGN: PENDING** 🟨
  - Keep neon lights theme
  - Restore original font + squared corners + swinging sign animation
  - Do **NOT** proceed with “playful poster typography + rounded corners” redesign

- **Testing status (baseline, pre-visual-revert cleanup)**
  - Backend: **GREEN** ✅
    - Tier 1 + Tier 2 + You.com targeted suites executed and passing ✅
    - Additional Tier 2 coverage added for decoy/caption wrong-vote flow ✅ (iteration 9)
    - Full-suite runtime previously near ~80s after fixture adjustments (avoid DB drops)
  - Frontend: **Build passes** ✅ (`yarn build`) at baseline
  - Frontend E2E verification (targeted, baseline)
    - Poll → approve → vote → HOF claim → TV reveal ✅ (iteration 5)
    - TV WebAudio synthesis + mute/dedupe/unlock + tick-tock + soundboard latency ✅ (iteration 6)
    - You.com Newsroom: live search → draft → save/reload → publish reviewed question ✅ (iteration 7)
    - Decoy/caption wrong-vote + HOF + claim-only scoring ✅ (iteration 9)
    - Marquee removed: Landing + BigScreen tickers absent ✅ (iteration 10)

- **UI direction updates (delivered so far)**
  - **Paper.design: APPROVED AS VISUAL REFERENCE ONLY** ✅
    - No Paper MCP/agent connection in this environment
    - No imported/downloaded UI packs assumed
  - **Curated UI sources (user-provided): USED AS DESIGN REFERENCES** ✅
    - Implemented with a cohesive minimal set: **shadcn/ui + Radix + Sonner + Vaul + NumberFlow**
    - Additional galleries used as inspiration only; no “kitbash” look
  - **Impeccable guidance: REFERENCE-DRIVEN ONLY** ✅
    - `/impeccable` is not installed; use published reference docs as inspiration

- **Safety / governance checkpoints**
  - No DB drops from app code; tests avoid destructive DB operations ✅
  - `.gitignore` updated to exclude `.env` files ✅
  - No secrets printed/logged or embedded in URLs ✅


# plan.md — Heckle & Hint (Tier 1 + Tier 2 + You.com + response-mode addendum)

## 1. Objectives
- Ship a bilingual (EN default, VI toggle), mobile-first live pub quiz using **polling (no websockets)**: Host console → Big Screen → Players.
- Preserve Tier 1 reliability guarantees:
  - room lifecycle + phase state machine
  - **role-filtered state** (no spoilers)
  - timers (server-time-based) + freeze/add-time
  - idempotent writes / safe retries

- **Tier 2 goal (exact scope):** ✅ delivered
  - Host-side **Question Manager** (More tab)
  - **Poll / Write‑In Prompts**: unscored prompt that can be triggered any time from Run; moderated approvals; live voting; laugh points
  - **Wrong Answer Hall of Fame**: post-round gold-frame moment + claim
  - **Big‑Screen sound** (Web Audio API only) + **host soundboard** that plays on the screen within one polling cycle

- Maintain moderation boundaries:
  - Audience-typed team names/facts remain moderated (existing Tier 1 behavior)
  - For write-in answers: keep personal-info protections and keep sexual content blocked
  - **Fix verified:** Vietnamese false positives avoided (e.g., “buổi/các/lớn/cụm” no longer trigger sexual block)

- **You.com objective:** ✅ delivered
  - Host-only **weekly news search** via You.com Search API
  - Source-linked **drafts** that remain off-stage until host review
  - Explicit host-reviewed publish into normal Question Manager questions
  - No automatic publishing; no fact fabrication; no hidden translation generation

- **Current objective update (visual):** ✅ complete
  - Remove the **scrolling ticker** visual (Marquee track) from Landing and BigScreen.

- **NEW Objective (explicitly authorized): response-mode selection** 🟨
  - Add per-question **response mode selection**:
    - **Single choice** → existing MCQ gameplay (`round_type=classic/decoy/caption`)
    - **Open ended** → existing write-in gameplay (`round_type=poll`)

- **LATEST Objective override (governing, visual): revert theme** 🟨
  - Restore original **neon lights** theme, original font choices, squared corners, and the **swinging sign**.
  - Cancel the “playful poster typography + rounded corners” redesign work.

**Explicitly OUT OF SCOPE for Tier 2 (confirmed):** custom comedian packs, host Queue/Bits tabs, comedian joke ratings, next-round ballots, and any other Tier 2+ concepts not listed above.


## 2. Implementation Steps

### Phase 1 — Core POC (state machine + polling + tests) ✅ (complete)
User stories:
1. As a host, I can create a room and control phases with NEXT/LOCK/REVEAL so the show keeps moving.
2. As a player, I can poll for state changes and never see spoilers before reveal.
3. As the screen, I can render the room state reliably from polling with server time and phase timers.
4. As a host, I can safely retry actions without duplicating effects (idempotent writes).
5. As the system, I can auto-lock when time ends or all answers are in.

Implementation (delivered):
- Backend model with TTL via `expire_at` index
- Role-filtered state for player/screen
- Polling protocol with `since_version`
- Idempotent writes with `client_request_id`
- Phase machine and scoring
- Moderation and demo crowd
- Backend test suite

Stop gate: backend tests green + smoke checks ✅


### Phase 2 — V1 App Development (React UI + polling clients) ✅ (complete)
User stories:
1. Join via /join/CODE with minimal friction.
2. Host has sticky controls and giant NEXT button.
3. Big screen is legible across a bar.
4. VI|EN toggle works everywhere.
5. Reconnect is seamless via device_id.

Implementation (delivered):
- i18n, UI kit, polling hooks
- Routes: landing/host/join/play/screen/wrong-code
- Big screen and player flows for classic quiz
- Seed content


### Phase 3 — Comprehensive Testing (Tier 1 acceptance) ✅ (complete)
Testing (delivered):
- Backend pytest green
- Frontend build green
- Acceptance checklist met (room create/join/play, timers, auto-lock, scoring, moderation, wrong-code, host key 403, demo crowd)

---

### Phase 4 — Tier 2 Features (NARROW OVERRIDE) ✅ (complete + verified)

#### Phase 4.0 — UI polish (Paper public examples + curated libraries) ✅
**Requirement:** Improve clarity and reduce “generic AI look” using Paper’s public examples + curated UI references.

Delivered:
- Host Run: two-column workspace on desktop, calmer status strip, sound dock
- Question Manager: compact rows + inspector on desktop; **Vaul Drawer** editor on mobile
- Poll lists: clearer steps, calmer answer cards, denser moderation list
- **NumberFlow** for vote totals (respects reduced motion)
- Verified worst-case layouts:
  - **1920×800** and **390×844** screenshots captured
  - 6 approved TV cards fully visible
  - 77-char unbroken phone answers fixed (no overflow)
  - VI phone and HOF screens verified
  - Overflow checks returned empty

Acceptance tests: met ✅


#### Phase 4.1 — Question Manager (Host → More tab) ✅
**Requirement:** Add/edit/reorder/delete questions (future-only) with fields:
- Text (EN + optional VI)
- Options (A/B/C/D) + correct answer
- Setup line, punchline
- Notes: opener, follow-up, backup transition
- Hint joke, fake explanations
- Emoji scene
- Time limit

Delivered:
- Backend endpoints implemented in `/app/backend/tier2.py` ✅
  - Future-only protections ✅
  - Soft delete ✅
  - Read-time validation adjusted to avoid blocking listing ✅
- Frontend UI implemented (`QuestionManager.jsx`) ✅
- Scheduling: `round_type=poll` questions trigger scheduled poll interrupt/resume ✅

Acceptance tests: met ✅


#### Phase 4.2 — Poll / Write‑In Prompts (unscored; trigger any time from Run) ✅
Delivered:
- Host can choose seeded poll question / preset prompts / custom prompt ✅
- 80-char answers + optional Anonymous ✅
- Lock → host moderation grouped by normalization (case/trim/accents/whitespace) ✅
- Approve up to 6; show on TV and phones; live Top 5 ✅
- Voting rules enforced: one vote per answer per device; no self-vote; multiple answers allowed ✅
- Laugh points:
  - +100 per approved co-author team ✅
  - +300 additional for winning group’s co-author teams ✅
  - no positive votes → no winner/HOF ✅
- Interrupt/resume preserves prior phase/time ✅

Acceptance tests: met ✅


#### Phase 4.3 — Wrong Answer Hall of Fame (HOF) ✅
Delivered:
- After write-in and after decoy/caption wrong-vote: anonymous gold frame on TV ✅
- Winning team phone can claim “That was us!” ✅
- Claim reveals team name publicly and awards +200 laugh points once per team ✅

Acceptance tests: met ✅


#### Phase 4.3b — Funny-wrong voting for existing decoy/caption MCQs ✅
Delivered:
- Post-reveal funny-wrong vote sourced from incorrect selections only ✅
- Self-vote blocked; voting creates HOF only on positive votes ✅
- Claim awards only +200 (no extra +100/+300), brain points unchanged ✅

Acceptance tests: met ✅


#### Phase 4.4 — Sound (Big screen only) + Host Soundboard (polling) ✅
**Requirement:** Web Audio API synthesized sounds (no audio files) on big screen only + 8-button host soundboard.

Delivered + verified:
- Full-screen “Tap to start the show” overlay unlocks audio ✅
- TV-only synthesis: rimshot, sad trombone, motorbike horn, air horn, drumroll, tick-tock, siren, ding, buzz, applause, pop, cash register ✅
- Host soundboard plays within one polling cycle ✅
- `sound_on` respected ✅
- Tick-tock for last 5 seconds ✅
- Dedupe/replay protection on reload/unmute ✅

Acceptance tests: met ✅

---

### Phase 5 — You.com weekly news research + host-reviewed drafts ✅ (complete + verified live)
**Requirement:** Use You.com in a minimal, safe, high-signal way: host-only weekly news research integrated into Question Manager.

Delivered:
- Backend-only You.com integration (httpx) ✅
- Host-only endpoints:
  - Search last 7 days (cached/throttled)
  - Create draft from selected source
  - Save draft edits
  - Publish reviewed question into tonight’s show
  - Soft delete drafts
- Source snapshots persisted with URL/title/description/highlights ✅
- Explicit publish gate requires host review checkbox ✅
- Live You.com verification performed successfully (returned sources) ✅

Acceptance tests: met ✅

---

### Phase 6 — Targeted visual edit: remove Marquee ticker ✅ (complete + verified)
**Requirement:** Delete the Marquee `track` div (kit.jsx line ~97) as per user annotation.

Delivered:
1. Edited `frontend/src/components/hh/kit.jsx`:
   - Removed the ticker rendering by making `Marquee` return `null` ✅
   - Kept the `Marquee` export stable so callers remain unchanged ✅
2. Verified UI:
   - Landing shows no ticker ✅
   - BigScreen shows no ticker ✅
   - No layout regressions at **1920×800** and **390×844** ✅
3. Verified build:
   - `yarn build` passes ✅
4. Verified via test agent:
   - No ticker classes/testids present; no overflow; no console errors ✅ (iteration 10)

Acceptance tests: met ✅

---

### Phase 7 — Response mode selection per question ✅/🟨 (functional done; finalize after theme revert)
**Requirement:** Organizer chooses response mode per question: **Single choice** vs **Open ended**.

#### 7.1 Technical approach (non-breaking)
- **No new `response_type` DB field.**
- Use existing `round_type` as the source of truth:
  - **Open ended** ⟷ `round_type="poll"`
  - **Single choice** ⟷ `round_type in {"classic","decoy","caption"}`

Backend:
- Validation rules:
  - require options/correct only for non-`poll`
  - normalize `poll` questions to `options=[]` and `correct_index=None`
- You.com drafts:
  - Allow publish as **classic** or **poll**
  - Mandatory “reviewed” checkbox remains
  - For open-ended publish: correct answer selection is not required; prompt text is required

Frontend:
- Add a shared `ResponseTypePicker` used in:
  - Room Question Manager editor
  - Deck Library editor
  - You.com draft editor
- Behavior:
  - If switching to **open ended**: options/correct are not required and will be omitted server-side
  - If switching back to **single choice**: require 4 options + correct answer
  - Preserve editing values client-side while toggling

Acceptance tests:
- Host can create/edit/reorder/delete both kinds of questions
- Scheduled open-ended questions run via existing write-in engine and resume correctly
- Single-choice questions remain unchanged
- No spoilers introduced in player/screen state


### Phase 8 — Visual revert to original neon + swinging sign 🟨 (NOW PRIORITY)
**Requirement (latest override):** keep neon lights theme and **revert to the original with the swinging sign**.

Plan (surgical revert):
- Restore baseline files to the pre-Phase-7 theme:
  - `frontend/public/index.html` (original font load)
  - `frontend/src/index.css` (restore squared corners + neon styling + swinging sign)
  - `frontend/src/components/hh/kit.jsx` (restore original Wordmark styling and base button implementation)
  - `frontend/src/App.js` (remove poster-specific import and toast styling changes)
  - `frontend/src/pages/Landing.jsx` (restore original layout/animation)
  - Remove/stop using `frontend/src/poster.css`
- Keep:
  - Marquee ticker removal ✅ (Marquee remains `return null`)
  - Response mode selection feature ✅

Acceptance tests:
- Swinging sign restored on Landing
- Neon theme restored everywhere
- No new overflows at **1920×800** and **390×844**
- `yarn build` passes


## 3. Next Actions (immediate)
1) **Revert visuals to original neon + swinging sign** (Phase 8)
2) Ensure the **ResponseTypePicker** looks correct under the reverted theme (minor CSS only; no layout break)
3) Re-run:
   - backend pytest (full suite)
   - `yarn build`
   - screenshot validations at **390×844** + **1920×800**
   - one targeted E2E check:
     - create single-choice question + create open-ended question
     - play through at least one scheduled open-ended prompt (poll interrupt/resume)


## 4. Success Criteria
- **Tier 1 remains stable**: classic trivia flow, scoring, timers, demo crowd, blackout, freeze, idempotency, late join behavior unchanged ✅
- **No spoilers**: player/screen never receive host-only fields before reveal ✅

- **UI quality (cohesive + venue-friendly)** ✅
  - Paper-inspired workspace discipline ✅
  - Cohesive primitives (shadcn/Radix/Sonner/Vaul + NumberFlow) ✅
  - Restrained neon accents ✅
  - Scrolling ticker removed ✅
  - **Neon theme + swinging sign restored** 🟨

- **Question Manager** ✅
  - host can add/edit/reorder/delete (soft delete) future questions; fields persist ✅
  - current/open and already-played questions protected ✅
  - non-host writes are 403 ✅
  - **NEW:** per-question response mode selection (single choice vs open ended) ✅/🟨 (final UI after theme revert)

- **Write‑in prompts** ✅
  - 80-char limit enforced ✅
  - anonymous option works (host still sees authors) ✅
  - duplicates grouped by normalization; host approves max 6 ✅
  - voting rules enforced (no self-vote, 1 vote/answer/device; multiple votes across answers allowed) ✅
  - laugh points correct (+100 approved; +300 winner; zero votes => none) ✅
  - big screen top 5 updates live ✅
  - interrupt/resume restores prior phase and remaining time ✅
  - **NEW:** open-ended scheduled questions use this flow (`round_type=poll`) ✅/🟨 (final verification after theme revert)

- **Wrong Answer Hall of Fame** ✅
  - shows anonymously on TV after write-in and decoy/caption wrong-vote when positive votes exist ✅
  - only owning team(s) can claim ✅
  - claim awards +200 once per team and reveals team name publicly ✅

- **Sound** ✅
  - big screen uses Web Audio only; overlay unlock required ✅
  - host soundboard plays within one polling cycle ✅
  - tick-tock for last 5 seconds ✅
  - reveal ding/buzz plays appropriately ✅
  - respects sound_on ✅

- **You.com** ✅
  - Host-only weekly news research works with `YDC_API_KEY` ✅
  - Drafts are source-linked, host-reviewed, and explicitly published ✅
  - No key leakage to frontend/logs/URLs/screenshots ✅
  - **NEW:** You.com drafts can publish as open-ended prompts (`round_type=poll`) ✅/🟨 (final UI after theme revert)

- **Bilingual** ✅
  - EN default; VI toggle works everywhere ✅
  - all visible UI strings live in `i18n.js` ✅

- **Build/tests** ✅
  - backend tests green in full suite ✅
  - frontend build succeeds; no console errors ✅
  - **Theme revert does not break Tier 1 or Tier 2 flows** 🟨
