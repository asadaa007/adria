"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Search } from "lucide-react";
import { heroFoodThumbs } from "@/config/productImages";
import { siteConfig } from "@/config/site";
import { FoodShader } from "@/components/effects/FoodShader";
import { useI18n } from "@/lib/i18n";

type MenuHeroProps = {
  onSearchFocus?: () => void;
};

export function MenuHero({ onSearchFocus }: MenuHeroProps) {
  const { t } = useI18n();

  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#0e0c0a] py-20 sm:min-h-[480px] sm:py-28">
      <div className="absolute inset-0">
        <Image
          src={heroFoodThumbs[0]}
          alt=""
          fill
          className="object-cover opacity-25"
          sizes="100vw"
          priority
        />
      </div>
      <FoodShader variant="menu" className="z-[1]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-gold">
              {t.menuPage.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {t.menuPage.title}
              <span className="gold-text block">{t.menuPage.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {t.menuPage.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-gold to-brand-ember px-6 py-3.5 text-sm font-semibold text-white shadow-lg"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {t.common.callToOrder}
              </a>
              <button
                type="button"
                onClick={onSearchFocus}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur transition-colors hover:border-brand-gold/50"
              >
                <Search className="h-4 w-4" aria-hidden />
                {t.common.searchMenu}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:grid grid-cols-2 gap-3"
          >
            {heroFoodThumbs.map((src, index) => (
              <motion.div
                key={src}
                whileHover={{ scale: 1.03, y: -4 }}
                className={`relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl ${
                  index === 0 ? "col-span-2 aspect-[2/1]" : "aspect-square"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
