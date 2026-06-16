"use client";

import Image from "next/image";
import { Flame, Leaf, Star } from "lucide-react";
import { getProductImage } from "@/config/productImages";
import type { MenuItem, MenuTag } from "@/config/menu";
import { cn, formatPrice } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

type MenuItemCardProps = {
  item: MenuItem;
  categoryId: string;
  index?: number;
};

const tagIcons = { popular: Star, spicy: Flame, vega: Leaf } as const;

export function MenuItemCard({ item, categoryId, index = 0 }: MenuItemCardProps) {
  const { t } = useI18n();
  const imageSrc = getProductImage(item.id, categoryId);

  return (
    <article
      className="card-food group overflow-hidden rounded-3xl"
      style={{ animationDelay: `${(index % 4) * 60}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-[#1a1614]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-ember/20 to-brand-charcoal">
            <span className="font-display text-4xl text-white/20">Adria</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a] via-[#0e0c0a]/20 to-transparent opacity-90" />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <div className="flex items-end justify-between gap-3">
            <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-xl">
              {item.name}
            </h3>
            <span className="shrink-0 rounded-full bg-gradient-to-r from-brand-gold to-brand-ember px-3 py-1.5 text-sm font-bold text-white shadow-lg">
              {item.priceFrom ? `${t.common.from} ` : ""}
              {formatPrice(item.price)}
            </span>
          </div>
        </div>

        {item.tags?.includes("popular") ? (
          <span className="absolute left-4 top-4 rounded-full bg-brand-ember px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            ★ {t.common.favorite}
          </span>
        ) : null}
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        {item.description ? (
          <p className="text-sm leading-relaxed text-white/60 line-clamp-3">
            {item.description}
          </p>
        ) : null}

        {item.note ? (
          <p className="text-xs font-medium text-amber-400/90">{item.note}</p>
        ) : null}

        {item.tags?.length ? (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag: MenuTag) => {
              const Icon = tagIcons[tag as keyof typeof tagIcons];
              return (
                <span
                  key={tag}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
                    tag === "popular" && "bg-brand-gold/20 text-brand-gold",
                    tag === "spicy" && "bg-red-500/20 text-red-300",
                    tag === "vega" && "bg-emerald-500/20 text-emerald-300",
                    tag === "new" && "bg-sky-500/20 text-sky-300",
                  )}
                >
                  {Icon ? <Icon className="h-3 w-3" aria-hidden /> : null}
                  {t.tags[tag]}
                </span>
              );
            })}
          </div>
        ) : null}
      </div>
    </article>
  );
}
