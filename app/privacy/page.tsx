import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Privacy policy | ResearchGuide" },
  description: "What this site collects, why, and who receives it.",
  alternates: { canonical: "/privacy" },
};

const heading = "mt-10 text-xl font-semibold text-foreground";
const link = "text-foreground underline underline-offset-2";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed text-muted-foreground">
      <Link href="/" className={link}>
        Back to the home page
      </Link>
      <h1 className="mt-8 text-3xl font-bold text-foreground">Privacy policy</h1>
      <p className="mt-4">
        This site is run by MONARK IT LLC, Unit 210-88, 2nd Floor, Tech 2 Building, QSTP, Doha, Qatar. For anything
        about your data, write to{" "}
        <a href="mailto:contact@researchguide.net" className={link}>
          contact@researchguide.net
        </a>
        .
      </p>

      <h2 className={heading}>What we collect</h2>
      <p className="mt-3">When you send the form, we receive what you type in it: {site.formData}.</p>
      <p className="mt-3">
        Our hosting provider and the services below also receive technical data that browsers send with every request,
        such as your IP address.
      </p>

      <h2 className={heading}>Why we use it</h2>
      <p className="mt-3">
        We use your form details to answer you and to follow up on your request. We use the technical data to run the
        site and to stop automated spam.
      </p>

      <h2 className={heading}>Who receives it</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Resend sends your request to our team by email.</li>
        <li>Google Sheets stores a copy of your request.</li>
        <li>
          Google reCAPTCHA checks that the form is sent by a person. Google&apos;s{" "}
          <a href="https://policies.google.com/privacy" className={link}>
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="https://policies.google.com/terms" className={link}>
            Terms of Service
          </a>{" "}
          apply.
        </li>
        <li>Vercel hosts this site.</li>
        <li>Google Tag Manager loads our analytics, only if you accept analytics cookies.</li>
      </ul>
      <p className="mt-3">These companies may process data outside your country.</p>

      <h2 className={heading}>Cookies</h2>
      <p className="mt-3">
        Analytics cookies stay off until you accept them. We save your choice in your browser. reCAPTCHA may set its own
        cookies to detect spam. You can change your analytics choice at any time:{" "}
        <CookieSettingsButton className={link} />
      </p>

      <h2 className={heading}>Your choices</h2>
      <p className="mt-3">
        You can ask to see, correct or delete the details you sent us by writing to the address above.
      </p>
    </main>
  );
}
