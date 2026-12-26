import { Resend } from "resend";

const TIMEOUT_MS = 10_000;

type Lead = {
  /** Tab name in the Google Sheet. */
  site: string;
  /** Landing page code, e.g. "LP-F". */
  source: string;
  /** Raw form values, saved as columns in the Google Sheet. */
  fields: Record<string, string>;
  subject: string;
  /** Email body. Form values in it must already be escaped. */
  html: string;
  replyTo: string;
};

export function escapeHtml(value: unknown) {
  return String(value || "")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/** Keeps only the known form fields, as plain text. */
export function pickFields(body: Record<string, unknown>, keys: string[]) {
  return Object.fromEntries(
    keys.map((key) => {
      const value = body[key];
      return [key, Array.isArray(value) ? value.join(", ") : String(value ?? "").trim()];
    })
  );
}

/**
 * Emails the lead, then saves it to the Google Sheet with the email's outcome.
 * Neither step can stop the other. Returns true when at least one of them worked,
 * so false means the lead was not kept anywhere and the visitor must be told.
 */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const emailSent = await attempt("Resend", () => sendEmail(lead));
  const saved = await attempt("Google Sheet", () => saveToSheet(lead, emailSent));
  return emailSent || saved;
}

async function attempt(name: string, step: () => Promise<void>) {
  try {
    await step();
    return true;
  } catch (error) {
    console.error(`${name} failed:`, error);
    return false;
  }
}

async function sendEmail({ subject, html, replyTo }: Lead) {
  const { RESEND_API_KEY, RECIPIENT_EMAIL, RESEND_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RECIPIENT_EMAIL) {
    throw new Error("RESEND_API_KEY or RECIPIENT_EMAIL is not set");
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("timed out")), TIMEOUT_MS);
  });

  try {
    const { error } = await Promise.race([
      new Resend(RESEND_API_KEY).emails.send({
        // The resend.dev address only delivers to the Resend account owner.
        from: RESEND_FROM_EMAIL || "onboarding@resend.dev",
        to: RECIPIENT_EMAIL,
        replyTo,
        subject,
        html,
      }),
      timeout,
    ]);
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } finally {
    clearTimeout(timer);
  }
}

async function saveToSheet({ site, source, fields }: Lead, emailSent: boolean) {
  const { LEADS_SHEET_URL, LEADS_SHEET_SECRET } = process.env;
  if (!LEADS_SHEET_URL || !LEADS_SHEET_SECRET) {
    throw new Error("LEADS_SHEET_URL or LEADS_SHEET_SECRET is not set");
  }

  const res = await fetch(LEADS_SHEET_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: LEADS_SHEET_SECRET, site, source, emailSent, fields }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  // Apps Script answers HTTP 200 even when the script fails, so check the body.
  const reply = await res.json().catch(() => null);
  if (!reply?.ok) {
    throw new Error(reply?.error || `unexpected reply (HTTP ${res.status})`);
  }
}
