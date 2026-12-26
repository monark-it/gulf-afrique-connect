import type { NextRequest } from "next/server";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;

const hits = new Map<string, number[]>();

/**
 * Slows down repeated submissions from one address.
 * The count lives in this server instance's memory, so it is a first barrier,
 * not a guarantee: reCAPTCHA is still what stops bots.
 */
export function tooManyRequests(request: NextRequest): boolean {
  // Vercel sets this header itself, so visitors cannot forge it there.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (!ip) return false;

  const now = Date.now();
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  }

  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

/** Checks a reCAPTCHA v3 token with Google. Throws if Google cannot be reached. */
export async function isHuman(token: unknown): Promise<boolean> {
  // Local testing without keys. Production builds never take this path.
  if (process.env.NODE_ENV === "development" && !process.env.RECAPTCHA_SECRET_KEY) return true;

  if (typeof token !== "string" || !token) return false;

  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret: process.env.RECAPTCHA_SECRET_KEY ?? "",
      response: token,
    }),
    signal: AbortSignal.timeout(5_000),
  });
  const data = await res.json();
  return data.success === true && data.score >= 0.5;
}
