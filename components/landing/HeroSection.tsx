"use client";
import { ArrowRight, Shield, Users, Lightbulb, ArrowLeft} from "lucide-react";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import ExpertFormDialog from "./ExpertFormDialog";

const icons = [Users, Lightbulb, Shield];

const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const highlights = [
    { icon: icons[0], text: t("hero.h1") },
    { icon: icons[1], text: t("hero.h2") },
    { icon: icons[2], text: t("hero.h3") },
  ];

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <Image src="/hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-hero opacity-85" />

      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-3xl">
          <p className="text-primary font-body text-sm font-semibold tracking-[0.2em] uppercase mb-6">
            {t("hero.badge")}
          </p>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {t("hero.title")}
            <span className="text-gradient-orange">{t("hero.titleHighlight")}</span>
          </h1>

          <p className="font-body text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <ExpertFormDialog type="client">
               <button className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-primary text-primary-foreground font-body font-semibold text-sm hover:bg-orange-light transition-colors shadow-orange">
                {t("hero.btnClient")}{" "}
                {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </button>
            </ExpertFormDialog>
            <ExpertFormDialog type="talent">
              <button className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-white/30 text-white font-body font-semibold text-sm hover:border-primary hover:text-primary transition-colors">
                {t("hero.btnTalent")}
              </button>
            </ExpertFormDialog>
          </div>

          <div className="flex flex-wrap gap-6">
            {highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2.5 text-white/60 font-body text-sm">
                <h.icon size={18} className="text-primary" />
                <span>{h.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
