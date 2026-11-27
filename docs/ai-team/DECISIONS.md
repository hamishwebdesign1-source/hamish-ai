# HamishAI — decisions log (index)

One entry per real product/technical decision worth a future reader knowing
the reasoning behind, not just the outcome.

> **Full text lives in the Obsidian vault**, not in this repo (moved
> 2026-11-27 to cut agent token cost — this file used to be read in full by
> every `/mission`). Vault folder: `C:\Users\hamis\OneDrive\Documents\Obsidian Vault\HamishAI Team`.
> Only `Read` or `Grep` the specific vault note you need — never the whole
> folder. Cloud sessions can't reach the vault (local OneDrive folder); for
> them, the pre-move full text is in git history at commit `4a91c7a`.

**Adding a decision**: write the full entry as a new note in
`Decisions/` in the vault (filename `YYYY-MM-DD <short title>.md`, same
frontmatter as the existing notes), then add one line at the top of the
index below. Before making a call, `Grep` the vault's `Decisions/` folder
for the topic to check it isn't already decided or rejected.

## Index (newest first)

- 2026-11-27 — Hard launch the Agency Platform only; Nov reports skipped, Nov maintenance written off → `Decisions/2026-11-27 Hard launch the Agency Platform only; Nov reports skipped, Nov maintenance written off.md`
- 2026-11-27 — Correction: the `/admin` org-isolation fix is already live; sign-off is now retroactive → `Decisions/2026-11-27 Correction the admin org-isolation fix is already live; sign-off is now retroactive.md`
- 2026-09-11 — Website Builder build → launch → guided next steps: UX/UI Director visual re-review — real tooling gap, source-level re-review, three real fixes, one follow-up scoped and not built → `Decisions/2026-09-11 Website Builder build → launch → guided next steps UXUI Director visual re-review — real tooling ga.md`
- 2026-09-11 — Website Builder build → launch → guided next steps: Product Director sanity-check, verdict PASS with two flags for Hamish → `Decisions/2026-09-11 Website Builder build → launch → guided next steps Product Director sanity-check, verdict PASS with.md`
- 2026-09-11 — Website Builder build → launch → guided next steps: full interaction design, UX/UI Director → `Decisions/2026-09-11 Website Builder build → launch → guided next steps full interaction design, UXUI Director.md`
- 2026-09-11 — Website Builder build-phase flow: scoped as "decouple content visibility from progress-gating," not a redesign or a checklist-gating removal → `Decisions/2026-09-11 Website Builder build-phase flow scoped as decouple content visibility from progress-gating, not a.md`
- 2026-09-08 — QA confirmed the `/admin` org-isolation fix live; awaiting Hamish's final sign-off → `Decisions/2026-09-08 QA confirmed the admin org-isolation fix live; awaiting Hamish's final sign-off.md`
- 2026-09-07 — `/admin` org-isolation fix, round 4 (believed final): closed `/admin/activity-log`'s remaining `client_id`-less rows by extending `filterAiActivityToOrg()`'s technique, not its own function → `Decisions/2026-09-07 admin org-isolation fix, round 4 (believed final) closed adminactivity-log's remaining client_id-le.md`
- 2026-09-07 — `/admin` org-isolation fix, round 3: closed the 4 items from Security Auditor's second review; deliberately did not backfill `site_checks`, closed the live leak a different way instead → `Decisions/2026-09-07 admin org-isolation fix, round 3 closed the 4 items from Security Auditor's second review; delibera.md`
- 2026-09-07 — `/admin` org-isolation fix, round 2: closed Security Auditor's remaining gaps; `audit_log.org_id` found to be actively wrong, not just missing, for prospect-scoped entries → `Decisions/2026-09-07 admin org-isolation fix, round 2 closed Security Auditor's remaining gaps; audit_log.org_id found t.md`
- 2026-09-07 — Background lead-discovery `maxSearchUses` raised from 5 to 10, accepting the real recurring Anthropic cost → `Decisions/2026-09-07 Background lead-discovery maxSearchUses raised from 5 to 10, accepting the real recurring Anthropic.md`
- 2026-09-07 — Escalated the "Hamish AI" research-prompt hardcode from P2 to P1 based on live evidence → `Decisions/2026-09-07 Escalated the Hamish AI research-prompt hardcode from P2 to P1 based on live evidence.md`
- 2026-09-07 — Closed the "New York" saturated-market question with real evidence: mostly working as designed, watched not fixed → `Decisions/2026-09-07 Closed the New York saturated-market question with real evidence mostly working as designed, watche.md`
- 2026-09-07 — Fixed the P0 `/admin` cross-tenant isolation gap: scoped every read/write to `HAMISHAI_ORG_ID` → `Decisions/2026-09-07 Fixed the P0 admin cross-tenant isolation gap scoped every readwrite to HAMISHAI_ORG_ID.md`
- 2026-09-07 — First `/admin` isolation fix (08662cc) reviewed as incomplete; stop-the-line, sent back for round 2 → `Decisions/2026-09-07 First admin isolation fix (08662cc) reviewed as incomplete; stop-the-line, sent back for round 2.md`
- 2026-09-07 — Second `/admin` isolation review: round 2 (3024899) also incomplete — one confirmed live leak, root cause still unfixed → `Decisions/2026-09-07 Second admin isolation review round 2 (3024899) also incomplete — one confirmed live leak, root cau.md`
- 2026-09-07 — Round 3 confirmed clean on 3 of 4 items; activity-log gap found more significant than reported, round 4 dispatched → `Decisions/2026-09-07 Round 3 confirmed clean on 3 of 4 items; activity-log gap found more significant than reported, rou.md`
- 2026-09-07 — `/admin` org-isolation P0: final security verdict — clean, proceeding to QA → `Decisions/2026-09-07 admin org-isolation P0 final security verdict — clean, proceeding to QA.md`
- 2026-09-06 — Public documentation launch: one `/help` page, not a docs site; hosting in-app confirmed, no escalation needed → `Decisions/2026-09-06 Public documentation launch one help page, not a docs site; hosting in-app confirmed, no escalation.md`
- 2026-09-03 — Phase C1 Deliverables: a new `/portal/projects/[id]` page, not an inline expansion; per-deliverable "states" are mostly not real yet → `Decisions/2026-09-03 Phase C1 Deliverables a new portalprojectsid page, not an inline expansion; per-deliverable states.md`
- 2026-09-03 — Hamish reframed "Projects Kanban" around a full delivery chain; split the old Phase C into a Ready "Deliverables" increment (C1) plus four differently-gated sub-items (C2–C5), correcting one over-application of the no-outreach constraint along the way → `Decisions/2026-09-03 Hamish reframed Projects Kanban around a full delivery chain; split the old Phase C into a Ready De.md`
- 2026-09-03 — Projects Kanban Command Centre, Phase A built: real board, drag-and-drop, detail workspace; two real gaps found and fixed along the way, one deliberate implementation simplification → `Decisions/2026-09-03 Projects Kanban Command Centre, Phase A built real board, drag-and-drop, detail workspace; two real.md`
- 2026-09-03 — Real bug found live in Phase A: project-only tasks were invisible to every session-scoped read (stale RLS policy) → `Decisions/2026-09-03 Real bug found live in Phase A project-only tasks were invisible to every session-scoped read (stal.md`
- 2026-09-03 — Hamish signed off on the Kanban design's 5-stage pipeline and the `max-w-4xl` exception → `Decisions/2026-09-03 Hamish signed off on the Kanban design's 5-stage pipeline and the max-w-4xl exception.md`
- 2026-09-03 — Projects Kanban Command Centre, Phase 3 (Design): 5-stage pipeline (not Hamish's suggested 7), board breaks out of `max-w-4xl`, detail workspace matches the `website-builder/[id]` precedent → `Decisions/2026-09-03 Projects Kanban Command Centre, Phase 3 (Design) 5-stage pipeline (not Hamish's suggested 7), board.md`
- 2026-09-03 — Prospects mockup → Website Builder prefill built, per the Product/UX-approved spec, no deviations → `Decisions/2026-09-03 Prospects mockup → Website Builder prefill built, per the ProductUX-approved spec, no deviations.md`
- 2026-09-03 — "Projects Kanban Command Centre" mission: phased 27-point spec into A/B/C, corrected two of the brief's own seed assumptions → `Decisions/2026-09-03 Projects Kanban Command Centre mission phased 27-point spec into ABC, corrected two of the brief's.md`
- 2026-09-03 — Prospects mockup → Website Builder prefill: no migration needed, opt-in not silent, one brief assumption corrected → `Decisions/2026-09-03 Prospects mockup → Website Builder prefill no migration needed, opt-in not silent, one brief assump.md`
- 2026-09-03 — Website mockup preview visual upgrade shipped; Website Builder prefill entry point designed, not built → `Decisions/2026-09-03 Website mockup preview visual upgrade shipped; Website Builder prefill entry point designed, not bu.md`
- 2026-09-03 — Studio Design Audit's 20 commits reached production before review; Hamish confirmed leaving them live → `Decisions/2026-09-03 Studio Design Audit's 20 commits reached production before review; Hamish confirmed leaving them li.md`
- 2026-09-03 — Consolidated the three "ask about your business" AI surfaces onto one engine and one usage meter (Studio Design Audit, Tier 2 item #5) → `Decisions/2026-09-03 Consolidated the three ask about your business AI surfaces onto one engine and one usage meter (Stu.md`
- 2026-08-31 — Scoping "AI ROI" as an attribution rule over existing prospect timestamps, not a new metering/analytics system → `Decisions/2026-08-31 Scoping AI ROI as an attribution rule over existing prospect timestamps, not a new meteringanalytic.md`
- 2026-08-31 — Scoping "clear Command Centre like an inbox": two real candidates backlogged, several ruled out, "queue" framing flagged as needing a caveat → `Decisions/2026-08-31 Scoping clear Command Centre like an inbox two real candidates backlogged, several ruled out, queue.md`
- 2026-08-31 — Process fix: commit shared docs between parallel agent dispatches, don't rely on recovery → `Decisions/2026-08-31 Process fix commit shared docs between parallel agent dispatches, don't rely on recovery.md`
- 2026-08-27 — Added an SPF+DKIM authenticity check to `email-inbox.ts`'s inbound triage (Hamish sign-off) → `Decisions/2026-08-27 Added an SPF+DKIM authenticity check to email-inbox.ts's inbound triage (Hamish sign-off).md`
- 2026-08-27 — Closed the `sender.isInternal` fail-open gap in `triage-request.ts` (Hamish sign-off) → `Decisions/2026-08-27 Closed the sender.isInternal fail-open gap in triage-request.ts (Hamish sign-off).md`
- 2026-08-27 — Synthesis of the "best in market" mission: what's genuinely done vs. backlogged, and two security items paused for sign-off → `Decisions/2026-08-27 Synthesis of the best in market mission what's genuinely done vs. backlogged, and two security item.md`
- 2026-08-27 — Fixed `priority`'s fallback fail-open gap in `stripTriage()`; corrected this doc's own comparison to `draft-sales-kit.ts` → `Decisions/2026-08-27 Fixed priority's fallback fail-open gap in stripTriage(); corrected this doc's own comparison to dr.md`
- 2026-08-27 — Brought `triage-request.ts` up to the `stripKit()`/`isWellFormed()` defensive-coercion standard → `Decisions/2026-08-27 Brought triage-request.ts up to the stripKit()isWellFormed() defensive-coercion standard.md`
- 2026-08-27 — Set up the AI product team; corrected `docs/ARCHITECTURE.md` → `Decisions/2026-08-27 Set up the AI product team; corrected docsARCHITECTURE.md.md`
- 2026-08-27 — Closed the `authserv-id` gap in `isAuthenticatedSender()` (Security Auditor) → `Decisions/2026-08-27 Closed the authserv-id gap in isAuthenticatedSender() (Security Auditor).md`
