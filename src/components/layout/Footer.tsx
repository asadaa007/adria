"use client";

import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-brand-charcoal/10 bg-brand-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl font-bold">{t.meta.siteName}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
            {t.meta.description}
          </p>
          <p className="mt-4 text-xs text-white/50">{t.common.imageCredit}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
            {t.common.contact}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden />
              <a
                href={`tel:${siteConfig.phone}`}
                className="transition-colors hover:text-brand-gold"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden />
              <span>
                {t.common.days}
                <br />
                {siteConfig.orderHours.time}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
            {t.common.information}
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {t.legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-brand-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/50">
            {t.common.minOrder}: {siteConfig.minOrder.toLocaleString("hu-HU")} Ft
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {t.meta.siteName}
          </p>
          <p>
            {t.common.operator}: {siteConfig.operator}
          </p>
        </div>
      </div>
    </footer>
  );
}
