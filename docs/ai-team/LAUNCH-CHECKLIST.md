# HamishAI — hard launch checklist (2026-11-27)

Output of the "hard launch" mission run on 2026-11-27, the day HamishAI was
restarted after the 2026-10-08 → 2026-11-27 pause (crons restored in
`dce52f1`). Four specialists reported: Lead Engineer (technical / cron
behaviour), QA (live smoke test of hamishai.org), Security Auditor, Product
Director (launch strategy). A fifth (read-only production data audit) was
blocked by the session's permission classifier and did not run — the
production-data questions below are still open.

**[H]** = needs Hamish (a decision, a dashboard action, or approval).
**[E]** = engineering work, ready to build once approved.

## Status update (2026-11-27, later the same day)

**Decided by Hamish:** launch the **Agency Platform only** (not the
Product Director's consultancy-led shape below, which is kept for the
record). November maintenance is written off; November monthly reports
are skipped. Consultancy items (founding offer, About page, `/book`,
outreach compliance for cold email) are deprioritised.

**Done:** Supabase restored (Hamish) · crons restored with age caps on
inbox triage and auto follow-ups (`fb5b447`, live) · Next 16.4.6 +
Sentry bump · concept-chat rate limits · chatbot knows Platform plans ·
"Recommended" badge, softened "built on this" claim, portfolio headline ·
header nav overlap · November report skip. (Items 1–4, 5, 12, 14, 21.)

**Live re-test after Supabase restore:** Platform signup → "Continue with
Google" now reaches Google's sign-in screen (not completed). **New
should-fix [H, possible cost]:** Google's screen says "continue to
slzqgjqqgunziyacacoq.supabase.co", not HamishAI. A new user's first trust
moment shows a random hostname. Fix: Supabase custom auth domain (paid
add-on) and/or publish a branded, verified Google OAuth consent screen.

## Recommended launch shape (Product Director — superseded, see above)

Launch the **consultancy** properly now; keep the **Agency Platform** an
open door (self-serve stays live, 5–10 hand-invited design partners) rather
than a broad launch. Reason: the Platform's pitch is "HamishAI runs on
this", and HamishAI has no real outreach, clients or results yet — the
consultancy is what produces that proof and the first real usage data.

Day-28 gate before any wider Platform launch (communities, Product Hunt,
paid ads): ≥1 real consultancy client delivered through Studio, ≥3
activated external tenants, PostHog funnels live.

Week 1: blockers below cleared, outreach live at 10–15/week, one
announcement post. Week 2: design-partner invites, first reply review.
Weeks 3–4: calls, prototypes, first founding client, day-28 go/no-go.

## 0. Stop-the-line (before anything else)

1. **[H] Production Supabase project is unreachable.**
   `slzqgjqqgunziyacacoq.supabase.co` returns NXDOMAIN on Google DNS
   (verified twice). Sign-up, sign-in, lead storage and every DB-backed cron
   are failing. Probably paused for inactivity during the pause — restore
   it in the Supabase dashboard, or repoint env vars if it was deleted.
2. **[H/E] Two crons will act on a 50-day backlog the moment the DB is
   back** (both first run Sat 28 Nov — trial-reminders 11:00 UTC,
   email-inbox 12:00 UTC):
   - `email-inbox`: Gmail search has no date filter
     (`src/lib/email-inbox.ts:147`) — every unlabelled client email since
     8 Oct gets AI-triaged, and for HamishAI's own clients can trigger
     automatic replies (`triage-request.ts:500`, `:545`), possibly to
     emails already answered by hand.
   - Autonomous follow-ups: `getLeadCadenceAction` has no maximum age
     (`src/lib/lead-status.ts:31`), so prospects last called in October get
     a follow-up now (5/org/day) for any org that opted in.
   Fix options: add age caps [E], or temporarily drop those two entries
   from `vercel.json` [E], or clean the inbox first [H].
3. **[E] Upgrade Next.js** 16.2.10 → 16.4.6 (critical/high advisories,
   incl. RCE in `ImageResponse` which ~10 OG-image routes use, and a
   middleware bypass — /admin's only auth layer is middleware).
4. **[E] Rate-limit the 19 `/api/concepts/*/chat` routes** — unauthenticated,
   uncapped Anthropic spend on the same key Studio uses.
   **[H]** Set a monthly spend limit in the Anthropic console today.

## 1. Before announcing

5. **[H] 1 December billing decisions** (recurring-invoices 09:00 UTC and
   monthly-reports 09:30 UTC, Tue 1 Dec): November maintenance was never
   invoiced (1 Nov run skipped) — invoice by hand or write off? November
   monthly reports will be near-empty (no site checks/triage ran) — send,
   or hold that run for a month?
6. **[H] Verify in Vercel**: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
   all four `STRIPE_PRICE_PLATFORM_*` (incl. `_CREDIT_PACK`, missing from
   `.env.example`) are live-mode; `CRON_SECRET` set; `GOOGLE_REFRESH_TOKEN`
   still valid; dce52f1 deployed and the Cron Jobs tab shows 13.
7. **[H] Vercel Hobby is non-commercial-use only** — not a technical
   blocker. Recommendation (2026-11-27): launch on Hobby, upgrade to Pro
   ($20/mo per member; remove extra seats first) on the first paying
   customer or if traffic picks up. Accepted risk: Vercel may ask to
   upgrade or pause the project.
8. **[H] Set `CALENDLY_URL`** — `/book` (the main consultancy CTA, linked
   from 18 pages) currently says "Calendar coming very soon".
9. **[H] Retroactive sign-off on the /admin cross-tenant fix** — it is
   already live (pushed by 2026-09-11). Security Auditor re-verified all 41
   admin actions are org-scoped; four low-priority leftovers remain (see
   `BACKLOG.md` /admin entry). `DECISIONS.md` still says "nothing pushed".
10. **[H] About page / NatWest**: past tense? keep internal NatWest figures
    (10,600+ engineers etc.)? Check post-employment terms before outreach.
11. **[H] Founding offer**: are "first 5 Edinburgh businesses" spots and
    prices still right?
12. **[E] Honest-copy fixes**: "Most agencies start here" badge
    (`(site)/page.tsx:371`) → "Recommended"; portfolio headline "Case
    studies, not just concepts" contradicts its own "not real clients"
    subhead; "HamishAI's own leads, outreach and client reporting run on
    this" (`page.tsx:105`, `:337`) — soften unless production shows real
    HamishAI clients.
13. **[E] Route small businesses off "/"**: Platform-first homepage has no
    link to `/agency`; add "Running a business, not an agency? →".
14. **[E] Chatbot knows nothing about the Platform** — asked about Platform
    pricing it sent the visitor to consultancy `/services`. Add Platform
    plans to `src/lib/chat-system-prompt.ts`.
15. **[H] Outreach compliance** (not legal advice): UK PECR — cold email to
    incorporated businesses only, sender identified, opt-out in every
    message; add a lawful-basis line + ICO complaint right + Google/Vercel
    as processors to `/privacy`.
16. **[H, possible cost] Domain email** instead of the public Gmail
    address; outbound sender is still `onboarding@resend.dev` in
    `save-lead.ts:30` and `api/contact/route.ts:54`.

## 2. First two weeks

17. [E] Admin hardening: `assertAdmin()` in every admin action + authed
    layout; rate-limited admin login; random session token instead of
    sha256(password). [H] confirm `ADMIN_PASSWORD` is long and random.
18. [E] Stripe webhook: ignore `event.account` events except
    `account.updated`.
19. [E] Gate tenant automation (follow-ups, auto sales kits, competitor
    intel) on an active subscription or live trial — today lapsed orgs keep
    spending HamishAI's Anthropic/Resend budget.
20. [E] Age caps on "trial ended" email and weekly-digest.
21. [E] Header nav overlaps at ~800–1024px (`site-header.tsx:77`).
22. [H] Create the two specified PostHog funnel views.
23. [H] Outreach live at 10–15/week; design-partner invites; start a
    user-research log of every reply/call/trial conversation.
24. [E] Housekeeping: delete untracked `query_leads_tmp.js`,
    `scratch_query_leads.js`, `scripts/_query_lead_tmp.mjs` (they dump
    cross-tenant prospect data), and stale `.vercelignore`; gitignore
    `reval-2026-analysis/`; ignore `.claude/worktrees` in ESLint; fix ~22
    real lint errors; bump `@sentry/nextjs`; move `shadcn` to devDeps;
    update `.env.example` and `RUNBOOK.md`.

## 3. Later (after day 28)

25. First real case study (with the client's written permission).
26. Wider Platform launch / paid acquisition — only if the gate is met.
27. Revisit Platform pricing after 10+ tenants.

## Open questions (production data — audit did not run)

Once Supabase is back: how many tenant orgs, who is paying, trials expired
during the pause, orgs with `autonomousOutreachEnabled`, overdue contacted
prospects, clients due a 1 Dec invoice, leads that arrived during the
pause, whether the `check_rate_limit` RPC exists (the chat rate limiter
fails open without it).

## What checked out fine

`tsc`, 504/504 tests, and `npm run build` all pass. All public pages 200
with no console errors; 339 links/assets checked; pricing matches
`platform-plans.ts`/`site-config.ts`; redirects, sitemap, robots, OG
images correct; illustrative content is honestly labelled. Studio Server
Actions all ownership-checked; all 13 cron routes check `CRON_SECRET`; no
secrets in git history; Stripe webhook verifies signatures.
