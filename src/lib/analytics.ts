import { PostHog } from "posthog-node";
import { getPosthogKey, POSTHOG_HOST } from "@/lib/posthog-config";

// Platform readiness audit P1 — the last item on the list: zero product
// analytics existed anywhere (confirmed via search, not assumed), meaning
// no visibility into whether a real tenant ever actually activates,
// converts, or churns. PostHog over Vercel Analytics/GA: the audit's own
// framing (acquisition/activation/conversion/revenue/retention/churn) is
// about per-organisation lifecycle events, not aggregate page traffic —
// PostHog's identify+capture model fits that directly, autocapture alone
// wouldn't.
//
// Same hasXConfig()-and-fail-open pattern as every other optional
// integration in this app (tenant-graph-auth.ts, stripe-connect.ts):
// inert outside production builds. The project token lives in
// posthog-config.ts (no longer the NEXT_PUBLIC_POSTHOG_KEY env var, which
// pointed at a project Hamish couldn't access).
//
// A fresh client per call, shut down immediately after — Server Actions
// and route handlers run in a serverless function that can freeze the
// moment a response is sent, so an event captured without an explicit
// flush can simply never arrive. Not the highest-throughput pattern, but
// these are milestone events (a handful per organisation, not a
// per-request firehose), so correctness matters more than the overhead
// of one extra client per call.
export function hasAnalyticsConfig(): boolean {
  return Boolean(getPosthogKey());
}

// distinctId is always the organisation id, never a personal email —
// every event this app actually fires is about an org's lifecycle
// (signed up, first discovery run, first conversion), not an individual
// user's browsing behaviour, so that's the right unit to track by.
export async function trackServerEvent(distinctId: string, event: string, properties?: Record<string, unknown>) {
  const apiKey = getPosthogKey();
  if (!apiKey) return;

  const client = new PostHog(apiKey, {
    host: POSTHOG_HOST,
  });

  try {
    client.capture({ distinctId, event, properties });
    await client.shutdown();
  } catch (error) {
    // Analytics failing should never break the actual feature it's
    // instrumenting — same fail-open rule as chat-rate-limit.ts's own DB
    // hiccup handling.
    console.error(`Failed to track analytics event "${event}":`, error);
  }
}
