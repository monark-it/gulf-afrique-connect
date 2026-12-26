import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent";

/** Privacy links for the bottom of the footer. Colours come from the footer. */
export default function LegalLinks() {
  const link = "underline-offset-2 hover:underline";
  return (
    <div className="mt-3 flex justify-center gap-5 text-xs opacity-70">
      <Link href="/privacy" className={link}>
        Privacy policy
      </Link>
      <CookieSettingsButton className={link} />
    </div>
  );
}
