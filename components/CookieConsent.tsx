"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const STORAGE_KEY = "rg-cookie-consent";
const REOPEN_EVENT = "rg-open-cookie-settings";
const GTM_ID = "GTM-WFF9HZHZ";

type Choice = "granted" | "denied";

/** Loads Google Tag Manager only after the visitor accepts. */
export default function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage is blocked: ask on every visit.
    }
    if (saved === "granted" || saved === "denied") setChoice(saved);
    else setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);

  const choose = (next: Choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies to this visit.
    }
    setOpen(false);
    // Tag Manager cannot be unloaded, so withdrawing consent needs a fresh page.
    if (choice === "granted" && next === "denied") window.location.reload();
    else setChoice(next);
  };

  return (
    <>
      {choice === "granted" && (
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}

      {open && (
        <section
          aria-label="Cookie choices"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card text-card-foreground shadow-lg"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed">
              We would like to use analytics cookies to see how this site is used. They stay off unless you
              accept.{" "}
              <Link href="/privacy" className="underline underline-offset-2">
                Privacy policy
              </Link>
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="rounded-lg border border-foreground/30 px-5 py-2.5 text-sm font-semibold hover:bg-muted"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="rounded-lg border border-foreground/30 px-5 py-2.5 text-sm font-semibold hover:bg-muted"
              >
                Accept
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
