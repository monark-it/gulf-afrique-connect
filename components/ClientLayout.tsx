"use client";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { I18nextProvider } from "react-i18next";
import { Toaster } from "sonner";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ExpertFormModal } from "@/components/landing/ExpertFormDialog";
import i18n from "@/i18n";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}>
      <style>{`
          .grecaptcha-badge {
            bottom: 16px !important;
            right: auto !important;
            left: 16px !important;
            width: 70px !important;
            overflow: hidden !important;
            transition: width 0.3s ease !important;
          }
          .grecaptcha-badge:hover {
            width: 256px !important;
          }
      `}</style>
      <I18nextProvider i18n={i18n}>
        {children}
        <WhatsAppButton />
        <ExpertFormModal />
        <Toaster position="top-center" richColors />
      </I18nextProvider>
    </GoogleReCaptchaProvider>
  );
}
