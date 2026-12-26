"use client";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const skipped = { executeRecaptcha: async (_action?: string) => "development" };

/**
 * reCAPTCHA for the forms. Under `npm run dev` without a site key it is skipped,
 * so forms can be tested locally. Production builds always use the real one.
 */
export function useRecaptcha() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  if (process.env.NODE_ENV === "development" && !process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY) return skipped;
  return { executeRecaptcha };
}
