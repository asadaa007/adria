"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowRight, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { images } from "@/config/images";
import { featuredDish, heroFoodThumbs } from "@/config/productImages";
import { siteConfig } from "@/config/site";
import { FoodShader } from "@/components/effects/FoodShader";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";
import { formatPrice } from "@/lib/utils";

export function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-brand-charcoal"
    >
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 z-0">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <FoodShader variant="hero" className="z-[1]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-24 pt-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div style={{ y: contentY, opacity }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gold" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/90">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.6)] sm:text-6xl lg:text-7xl"
          >
            {t.hero.title}{" "}
            <span className="gold-text block sm:inline">{t.hero.titleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-5 max-w-lg text-lg leading-relaxed text-white/80 sm:text-xl"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 flex items-center gap-2 text-sm text-white/70"
          >
            <MapPin className="h-4 w-4 text-brand-gold" aria-hidden />
            {siteConfig.address.city} · {t.hero.openIn} {siteConfig.orderHours.time}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={`tel:${siteConfig.phone}`}
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gold via-brand-ember to-brand-ember-dark px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-ember/30"
            >
              <Phone className="relative z-10 h-5 w-5" />
              <span className="relative z-10">{t.common.callToOrder}</span>
            </a>
            <Button
              href="/etlap"
              variant="outline"
              size="lg"
              className="border-white/30 bg-white/5 text-white backdrop-blur hover:border-brand-gold hover:text-brand-gold"
            >
              <UtensilsCrossed className="h-4 w-4" aria-hidden />
              {t.common.viewMenu}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {heroFoodThumbs.map((src) => (
                <motion.span
                  key={src}
                  whileHover={{ y: -6, scale: 1.08, zIndex: 10 }}
                  className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-brand-gold/50 shadow-lg"
                >
                  <Image src={src} alt="" fill sizes="56px" className="object-cover" />
                </motion.span>
              ))}
            </div>
            <p className="text-xs leading-tight text-white/70">
              <span className="font-semibold text-white">{t.hero.gyrosFrom}</span>
              <br />
              {t.common.minOrder} {siteConfig.minOrder.toLocaleString("hu-HU")} Ft
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: cardY, opacity }}
          className="relative hidden h-[520px] items-center justify-center lg:flex"
        >
          <div className="absolute inset-10 rounded-[3rem] bg-gradient-to-tr from-brand-ember/30 via-brand-gold/10 to-transparent blur-3xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative h-[440px] w-[360px]"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full overflow-hidden rounded-[2.5rem] border border-brand-gold/30 shadow-[0_40px_90px_-25px_rgba(0,0,0,0.85)]"
            >
              <Image
                src={featuredDish.image}
                alt={t.featuredDish.name}
                fill
                priority
                sizes="40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-transparent to-transparent" />
              <div className="glass-strong absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                    {t.common.featured}
                  </p>
                  <p className="font-display text-base font-semibold text-white">
                    {t.featuredDish.name}
                  </p>
                </div>
                <span className="whitespace-nowrap rounded-full bg-gradient-to-r from-brand-gold to-brand-ember px-3 py-1.5 text-sm font-bold text-white">
                  {formatPrice(featuredDish.price)}
                </span>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-strong absolute -left-8 top-10 rounded-2xl px-4 py-3 shadow-lg"
            >
              <p className="font-display text-2xl font-bold gold-text">30–90</p>
              <p className="text-[10px] text-white/70">{t.hero.deliveryTime}</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 right-2 rounded-full bg-gradient-to-r from-brand-gold to-brand-ember px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg"
            >
              ★ {t.common.popular}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#kinalat"
        aria-label={t.hero.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">
          {t.hero.scroll}
        </span>
        <ArrowDown className="h-4 w-4 text-brand-gold/80" />
      </motion.a>
    </section>
  );
}
