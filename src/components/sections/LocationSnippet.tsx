"use client";

import { MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/lib/i18n";

const mapsQuery = encodeURIComponent(siteConfig.address.full);
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export function LocationSnippet() {
  const { t } = useI18n();

  return (
    <section className="bg-brand-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-brand-charcoal/8 bg-white shadow-sm">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow={t.location.eyebrow}
                title={t.location.title}
                description={t.location.description}
              />
              <ul className="mt-8 space-y-4 text-brand-charcoal">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-ember" aria-hidden />
                  <span>{siteConfig.address.full}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-brand-ember" aria-hidden />
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="font-semibold hover:text-brand-ember"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`tel:${siteConfig.phone}`}>
                  <Phone className="h-4 w-4" aria-hidden />
                  {t.common.callToOrder}
                </Button>
                <Button href={directionsUrl} variant="outline" external>
                  <Navigation className="h-4 w-4" aria-hidden />
                  {t.common.directions}
                </Button>
                <Button href="/kapcsolat" variant="ghost">
                  {t.common.details}
                </Button>
              </div>
            </div>
            <div className="min-h-[280px] bg-brand-charcoal/5 lg:min-h-full">
              <iframe
                title={t.meta.siteName}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=21.620%2C47.528%2C21.634%2C47.534&layer=mapnik&marker=47.5312%2C21.6273`}
                className="h-full min-h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
