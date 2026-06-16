"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { menuCategories } from "@/config/menu";
import { getCategoryHeroImage } from "@/config/productImages";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/lib/i18n";

export function CategoryHighlights() {
  const { t } = useI18n();

  return (
    <section id="kinalat" className="section-warm-glow bg-brand-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.categories.eyebrow}
          title={t.categories.title}
          description={t.categories.description}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.categories.highlights.map((category, index) => {
            const menuCategory = menuCategories.find((c) => c.id === category.id);
            const imageSrc = menuCategory
              ? getCategoryHeroImage(category.id, menuCategory.items)
              : "";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <Link
                  href={`/etlap#menu-${category.id}`}
                  className="group relative block overflow-hidden rounded-3xl bg-brand-charcoal shadow-xl transition-transform duration-300 hover:-translate-y-2"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={imageSrc}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/30 to-transparent" />
                    <div className="food-shader absolute inset-0 opacity-50" aria-hidden />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <h3 className="font-display text-2xl font-bold text-white">
                            {category.title}
                          </h3>
                          <p className="mt-1 text-sm text-white/70">{category.subtitle}</p>
                        </div>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-ember text-white transition-colors group-hover:bg-brand-gold">
                          <ArrowUpRight className="h-5 w-5" aria-hidden />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
