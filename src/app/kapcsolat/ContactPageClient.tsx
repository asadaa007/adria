"use client";

import { Clock, MapPin, Navigation, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/lib/i18n";

const mapsQuery = encodeURIComponent(siteConfig.address.full);
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export default function ContactPageClient() {
  const { t } = useI18n();

  return (
    <>
      <section className="border-b border-brand-charcoal/8 bg-brand-charcoal py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/75">
            {t.contactPage.description}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-brand-charcoal/8 bg-white p-8 shadow-sm lg:col-span-1">
              <SectionHeading
                eyebrow={t.common.contact}
                title={t.contactPage.contactTitle}
                description={t.contactPage.addressLabel}
              />
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-ember" aria-hidden />
                  <p className="font-medium">{siteConfig.address.full}</p>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-brand-ember" aria-hidden />
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-lg font-semibold hover:text-brand-ember"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Truck className="mt-0.5 h-5 w-5 shrink-0 text-brand-ember" aria-hidden />
                  <div>
                    <p className="font-medium">{t.contactPage.minOrderLabel}</p>
                    <p className="text-brand-muted">
                      {siteConfig.minOrder.toLocaleString("hu-HU")} Ft
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <Button href={`tel:${siteConfig.phone}`} className="w-full">
                  <Phone className="h-4 w-4" aria-hidden />
                  {t.common.callToOrder}
                </Button>
                <Button href={directionsUrl} variant="outline" external className="w-full">
                  <Navigation className="h-4 w-4" aria-hidden />
                  {t.common.directions}
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-brand-charcoal/8 bg-white p-8 shadow-sm lg:col-span-1">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-brand-ember" aria-hidden />
                <h2 className="font-display text-xl font-bold">{t.common.onlineOrder}</h2>
              </div>
              <ul className="mt-6 space-y-3">
                {t.openingHours.map((row) => (
                  <li
                    key={row.day}
                    className="flex items-center justify-between border-b border-brand-charcoal/5 py-2 text-sm last:border-0"
                  >
                    <span className="font-medium">{row.day}</span>
                    <span className="text-brand-muted">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-brand-cream px-4 py-3 text-sm text-brand-muted">
                {t.contactPage.deliveryInfo} {t.common.prepTime}. {t.common.deliveryNote}
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-brand-charcoal/8 bg-white shadow-sm lg:col-span-1">
              <iframe
                title={t.meta.siteName}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=21.620%2C47.528%2C21.634%2C47.534&layer=mapnik&marker=47.5312%2C21.6273`}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
