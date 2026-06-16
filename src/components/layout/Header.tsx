"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t, lang } = useI18n();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-charcoal/5 bg-brand-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label={t.header.homeAria}
        >
          <span className="font-display text-xl font-bold tracking-tight text-brand-charcoal transition-colors group-hover:text-brand-ember sm:text-2xl">
            Adria
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted sm:text-xs">
            {lang === "hu" ? "Ételbár" : "Food Bar"}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label={t.header.mainNav}>
          {t.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-ember",
                pathname === item.href
                  ? "text-brand-ember"
                  : "text-brand-charcoal/80",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Button href={`tel:${siteConfig.phone}`} size="sm">
            <Phone className="h-4 w-4" aria-hidden />
            {t.common.callToOrder}
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-charcoal/10 bg-white text-brand-charcoal"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 top-16 z-40 bg-brand-cream transition-opacity md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-2 px-4 py-6" aria-label={t.header.mobileNav}>
          {t.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-2xl px-4 py-4 text-lg font-medium transition-colors",
                pathname === item.href
                  ? "bg-brand-ember/10 text-brand-ember"
                  : "text-brand-charcoal hover:bg-white",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button href={`tel:${siteConfig.phone}`} className="mt-4 w-full">
            <Phone className="h-4 w-4" aria-hidden />
            {t.common.callToOrder}
          </Button>
        </nav>
      </div>
    </header>
  );
}
