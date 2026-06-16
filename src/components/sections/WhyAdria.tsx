"use client";

import Image from "next/image";
import { Clock, Sparkles, Wallet, Zap } from "lucide-react";
import { images } from "@/config/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/lib/i18n";

const reasonIcons = [Zap, Sparkles, Wallet, Clock];

export function WhyAdria() {
  const { t } = useI18n();

  return (
    <section className="overflow-hidden bg-brand-charcoal py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={t.why.eyebrow}
              title={t.why.title}
              description={t.why.description}
              className="[&_h2]:text-white [&_p]:text-white/70 [&_p:first-of-type]:text-brand-gold"
            />

            <ul className="mt-10 space-y-6">
              {t.why.reasons.map((reason, index) => {
                const Icon = reasonIcons[index] ?? Zap;
                return (
                  <li key={reason.title} className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-ember/20 text-brand-gold">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{reason.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">
                        {reason.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={images.delivery.src}
                alt={images.delivery.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-white/10 bg-brand-ember p-5 shadow-xl sm:block">
              <p className="font-display text-3xl font-bold">{t.why.deliveryBadge}</p>
              <p className="text-sm text-white/80">{t.why.deliveryLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
