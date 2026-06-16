"use client";

import { useI18n } from "@/lib/i18n";
import type { Language } from "@/i18n/types";
import { cn } from "@/lib/utils";

const options: { code: Language; label: string }[] = [
  { code: "hu", label: "HU" },
  { code: "en", label: "EN" },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      className={cn(
        "inline-flex rounded-full border border-brand-charcoal/10 bg-white p-1",
        className,
      )}
      role="group"
      aria-label={t.common.language}
    >
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          onClick={() => setLang(option.code)}
          aria-pressed={lang === option.code}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-bold tracking-wide transition-colors",
            lang === option.code
              ? "bg-brand-ember text-white shadow-sm"
              : "text-brand-muted hover:text-brand-charcoal",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
