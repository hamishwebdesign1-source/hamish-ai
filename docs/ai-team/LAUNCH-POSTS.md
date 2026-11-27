# Agency Platform launch posts (drafts for Hamish)

Drafted 2026-11-27. Hamish edits and posts these himself. Every claim is
taken from the live homepage, `platform-plans.ts` or `/help`. No invented
numbers, users or testimonials. Per the house style, no em dashes and no
" - " used to join clauses.

Before posting, read each one once out loud and change anything that
doesn't sound like you.

---

## 1. LinkedIn (main announcement)

I've just opened up the platform I built to run my own AI agency.

It's called the HamishAI Agency Platform, and it's for agency owners and
freelancers who sell services like websites, local marketing or AI
chatbots to small businesses.

The hardest part of that work was never the delivery. It was everything
around it: finding businesses worth contacting, researching each one,
writing outreach that doesn't sound like a template, and keeping track of
who said what.

So I built a system for it, and my own prospecting, research and outreach
drafting run on it. Now anyone can use it.

What it does:
• Searches a niche and a location and scores every prospect out of 5, with a verification flag, so you're not guessing who's worth a message
• Researches each business and drafts an outreach kit: an email, a call script and a LinkedIn message
• Keeps every prospect and client in one pipeline
• Gives your clients a portal under your own brand, signed in with a magic link
• Lets you give each client an AI chatbot for their own website, answering only from the facts you've added

Plans start at £19 a month, and every plan has a 7-day free trial with no
card needed.

If you run a small agency or you're thinking about starting one, I'd
genuinely like your feedback. Try it at hamishai.org, or message me and
I'll walk you through it.

---

## 2. Short version (X / Threads / Bluesky)

I've opened up the platform I built to run my own AI agency.

It finds and scores prospects, researches them, drafts outreach (email,
call script, LinkedIn) and gives your clients a portal under your brand.

From £19/month. 7 days free, no card.

hamishai.org

---

## 3. Community post (agency / freelancer groups)

Check each group's self-promotion rules before posting. Many only allow
it in a weekly thread, or want you to ask the admin first.

**Title:** I built the system I use to find and win clients for my AI
agency, and I'm opening it up. Looking for honest feedback.

Hi all. I'm Hamish, in Edinburgh. I set up an AI agency for small
businesses, and the part that ate my time was never the actual work. It
was prospecting: finding businesses worth contacting, researching them
properly and writing outreach that didn't read like a mail merge.

So I built a platform for it. You give it a niche and a location, and it
finds businesses, scores each one out of 5 and researches them. Then it
drafts a sales kit for each: an email, a call script and a LinkedIn
message. Clients you sign get their own portal under your brand, and you
can switch on an AI chatbot for their website that only answers from
facts you've added.

It's new, so I'm not going to pretend there's a wall of case studies. What
I'd really value is people who do this work trying it and telling me
where it falls short.

There's a 7-day free trial with no card at hamishai.org. Happy to answer
anything here.

---

## 4. Personal message to agency owners you already know

Hi [name], hope you're well. I've just opened up the platform I've been
building to run my own AI agency: it finds and researches prospects and
drafts the outreach for you, and gives clients a portal under your own
brand. You came to mind because [reason]. Would you be up for trying the
free week and telling me honestly what's missing? No card needed:
hamishai.org. Happy to show you round on a quick call if that's easier.

---

## Before you post (go-live checks)

- [ ] Anthropic console: monthly spend limit set
- [ ] Vercel env vars: Stripe secret key starts `sk_live_`; webhook secret
      and all four `STRIPE_PRICE_PLATFORM_*` IDs are live-mode
- [ ] Do one real signup yourself with a spare Google account, to make sure
      the trial and onboarding work end to end (cancel afterwards)
- [ ] PostHog: launch traffic goes to a project you can log in to (see
      `LAUNCH-CHECKLIST.md`), or accept that you won't see launch numbers
- [ ] Have an hour free after posting to answer replies quickly
