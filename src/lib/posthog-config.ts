// The PostHog project this app reports to. Hardcoded rather than read from
// NEXT_PUBLIC_POSTHOG_KEY (2026-11-27): the key set in Vercel pointed at a
// PostHog project that no account Hamish can log in to owns, so every
// event since August landed somewhere invisible. This is the "Default
// project" in the HamishAI organisation on EU Cloud (project 259573).
// A project token is write-only and PostHog documents it as safe to ship
// in public client code, so it doesn't need to be a secret.
export const POSTHOG_PROJECT_TOKEN = "phc_y75irrh6wBiHGhpRzn5fEM9dzudRQRxHu3trsmKCYyKf";
export const POSTHOG_HOST = "https://eu.i.posthog.com";

// Production builds only (Vercel production and preview deploys), so local
// `npm run dev` and the test suite stay inert, exactly as they were when
// the env var was unset locally.
export function getPosthogKey(): string | null {
  return process.env.NODE_ENV === "production" ? POSTHOG_PROJECT_TOKEN : null;
}
