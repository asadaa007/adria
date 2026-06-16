"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCategoryHeroImage } from "@/config/productImages";
import { cn } from "@/lib/utils";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { useI18n } from "@/lib/i18n";
import { getLocalizedMenuCategories } from "@/lib/localized-menu";

export function MenuBrowser() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const searchRef = useRef<HTMLInputElement>(null);

  const localizedCategories = useMemo(
    () => getLocalizedMenuCategories(t),
    [t],
  );

  const filteredCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return localizedCategories
      .map((category) => {
        if (activeCategory !== "all" && category.id !== activeCategory) {
          return { ...category, items: [] };
        }

        const items = category.items.filter((item) => {
          if (!normalizedQuery) return true;
          const haystack = `${item.name} ${item.description}`.toLowerCase();
          return haystack.includes(normalizedQuery);
        });

        return { ...category, items };
      })
      .filter((category) => category.items.length > 0);
  }, [localizedCategories, query, activeCategory]);

  function scrollToCategory(categoryId: string) {
    setActiveCategory(categoryId);
    const element = document.getElementById(`menu-${categoryId}`);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="menu-page-bg">
      <div className="sticky top-16 z-30 border-b border-white/8 bg-[#0e0c0a]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
              aria-hidden
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.common.searchPlaceholder}
              aria-label={t.common.searchMenu}
              className="h-12 w-full rounded-full border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none transition-all focus:border-brand-gold/50 focus:bg-white/8 focus:ring-2 focus:ring-brand-ember/20"
            />
          </div>

          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label={t.common.categories}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                activeCategory === "all"
                  ? "bg-gradient-to-r from-brand-gold to-brand-ember text-white shadow-lg"
                  : "border border-white/10 bg-white/5 text-white/80 hover:border-brand-gold/30",
              )}
            >
              {t.common.all}
            </button>
            {localizedCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => scrollToCategory(category.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-brand-gold to-brand-ember text-white shadow-lg"
                    : "border border-white/10 bg-white/5 text-white/80 hover:border-brand-gold/30",
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center gap-4 rounded-2xl border border-brand-ember/25 bg-brand-ember/10 px-5 py-4 text-sm text-white/85">
          <span>
            {t.common.minOrder}:{" "}
            <strong className="text-brand-gold">
              {siteConfig.minOrder.toLocaleString("hu-HU")} Ft
            </strong>
          </span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <span>{t.common.deliveryNote}</span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <span>
            {t.common.delivery}: {t.common.prepTime}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
          <aside className="hidden lg:block">
            <nav className="sticky top-44 space-y-1" aria-label={t.common.categories}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                {t.common.categories}
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={cn(
                  "block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors",
                  activeCategory === "all"
                    ? "bg-brand-ember/20 text-brand-gold"
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                )}
              >
                {t.common.allDishes}
              </button>
              {localizedCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => scrollToCategory(category.id)}
                  className={cn(
                    "block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors",
                    activeCategory === category.id
                      ? "bg-brand-ember/20 text-brand-gold"
                      : "text-white/70 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {category.name}
                  <span className="ml-1 text-xs text-white/40">
                    ({category.items.length})
                  </span>
                </button>
              ))}
            </nav>
          </aside>

          <div>
            {filteredCategories.length === 0 ? (
              <p className="py-20 text-center text-white/50">{t.common.noResults}</p>
            ) : (
              <div className="space-y-16">
                {filteredCategories.map((category, categoryIndex) => {
                  const heroImage = getCategoryHeroImage(
                    category.id,
                    category.items,
                  );

                  return (
                    <section
                      key={category.id}
                      id={`menu-${category.id}`}
                      className="scroll-mt-44"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6 }}
                        className="relative mb-8 overflow-hidden rounded-3xl border border-white/10"
                      >
                        <div className="relative aspect-[21/9] min-h-[140px] sm:aspect-[3/1]">
                          <Image
                            src={heroImage}
                            alt={category.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 70vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#0e0c0a]/95 via-[#0e0c0a]/55 to-[#0e0c0a]/30" />
                          <div className="food-shader absolute inset-0 opacity-60" />

                          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">
                              {String(categoryIndex + 1).padStart(2, "0")} ·{" "}
                              {t.common.categoryLabel}
                            </span>
                            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                              {category.name}
                            </h2>
                            {category.description ? (
                              <p className="mt-2 max-w-lg text-sm text-white/70 sm:text-base">
                                {category.description}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </motion.div>

                      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {category.items.map((item, index) => (
                          <MenuItemCard
                            key={item.id}
                            item={item}
                            categoryId={category.id}
                            index={index}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function focusMenuSearch() {
  const input = document.querySelector<HTMLInputElement>(
    'input[aria-label]',
  );
  const searchInput = document.querySelector<HTMLInputElement>(
    'input[type="search"]',
  );
  (searchInput ?? input)?.focus();
}
