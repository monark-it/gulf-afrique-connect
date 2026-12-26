"use client";
import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const links = [
  { href: "#vision", key: "nav.vision" },
  { href: "#services", key: "nav.services" },
  { href: "#advantages", key: "nav.advantages" },
  { href: "#process", key: "nav.process" },
  { href: "#faq", key: "nav.faq" },
  { href: "#about-us", key: "nav.roots" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-white/95 backdrop-blur-lg">
      <div className="container flex h-[80px] items-center justify-between gap-6 px-4">
        <a href="#top" className="flex shrink-0 items-center">
          <Image src="/Logo ResearchGuide.svg" alt="ResearchGuide" width={140} height={73} priority />
        </a>

        <div className="hidden items-center gap-7 font-body text-base text-muted-foreground lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {t(link.key)}
            </a>
          ))}
        </div>

        <a
          href="#cta"
          className="hidden rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-orange-light lg:block"
        >
          {t("nav.findExpert")}
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="p-2 text-foreground lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-border bg-white px-6 py-4 font-body text-base text-foreground lg:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-2.5 hover:text-primary">
              {t(link.key)}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-md bg-primary px-5 py-3 text-center font-medium text-primary-foreground"
          >
            {t("nav.findExpert")}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
