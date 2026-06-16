"use client";

import { Clock, MapPin, ShoppingBag, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n";

export function TrustStrip() {
  const { t } = useI18n();

  const items = [
    { icon: Clock, label: t.trust.orderTaking, value: siteConfig.orderHours.time },
    {
      icon: ShoppingBag,
      label: t.trust.minOrder,
      value: `${siteConfig.minOrder.toLocaleString("hu-HU")} Ft`,
    },
    { icon: Truck, label: t.trust.delivery, value: t.common.prepTime },
    { icon: MapPin, label: t.trust.location, value: siteConfig.address.city },
  ];

  return (
    <section
      aria-label={t.common.information}
      className="relative overflow-hidden border-y border-brand-ember/15 bg-[#141210]"
    >
      <div className="food-shader absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center border-white/5 px-4 py-8 text-center sm:border-r sm:px-6 sm:last:border-r-0"
          >
            <item.icon className="h-5 w-5 text-brand-gold" aria-hidden />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/50">
              {item.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
