"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Leaf, Star } from "lucide-react";
import { bestSellers, type MenuTag } from "@/config/menu";
import { getProductImage } from "@/config/productImages";
import { formatPrice } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/lib/i18n";
import { getLocalizedMenuItemById } from "@/lib/localized-menu";

const tagIcons = { popular: Star, spicy: Flame, vega: Leaf } as const;

const tagClasses: Partial<Record<MenuTag, string>> = {
  popular: "bg-brand-gold/20 text-brand-gold",
  spicy: "bg-red-500/20 text-red-300",
  vega: "bg-emerald-500/20 text-emerald-300",
  new: "bg-sky-500/20 text-sky-300",
};

export function BestSellers() {
  const { t } = useI18n();
  const items = bestSellers
    .map((id) => getLocalizedMenuItemById(id, t))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="relative overflow-hidden bg-[#0e0c0a] py-16 sm:py-24">
      <div className="section-warm-glow absolute inset-0" aria-hidden />
      <div className="food-shader absolute inset-0 opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.bestSellers.eyebrow}
          title={t.bestSellers.title}
          description={t.bestSellers.description}
          align="center"
          className="mx-auto [&_h2]:text-white [&_p]:text-white/60 [&_p:first-of-type]:text-brand-gold"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const imageSrc = getProductImage(item.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="card-food group overflow-hidden rounded-3xl"
              >
                {imageSrc ? (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={imageSrc}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 rounded-full bg-brand-ember px-3 py-1 text-xs font-bold text-white">
                      {item.priceFrom ? `${t.common.from} ` : ""}
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ) : null}
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white">{item.name}</h3>
                  {item.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-white/60 line-clamp-2">
                      {item.description}
                    </p>
                  ) : null}
                  {item.tags?.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => {
                        const Icon = tagIcons[tag as keyof typeof tagIcons];
                        const tagClass = tagClasses[tag] ?? "bg-white/10 text-white/70";
                        return (
                          <span
                            key={tag}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${tagClass}`}
                          >
                            {Icon ? <Icon className="h-3 w-3" aria-hidden /> : null}
                            {t.tags[tag]}
                          </span>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
