"use client";

import { siteConfig } from "@/config/site";
import { useI18n } from "@/lib/i18n";

export default function PrivacyPageClient() {
  const { t } = useI18n();

  return (
    <>
      <section className="border-b border-brand-charcoal/8 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-ember">
            {t.privacyPage.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-charcoal">
            {t.privacyPage.title}
          </h1>
          <p className="mt-4 text-brand-muted">
            {siteConfig.company.name} – {siteConfig.address.full}
          </p>
        </div>
      </section>

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6 lg:px-8">
          {t.privacyPage.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-bold text-brand-charcoal">
                {section.title}
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-brand-muted">
                {section.content}
              </p>
            </section>
          ))}
          <p className="border-t border-brand-charcoal/10 pt-8 text-xs text-brand-muted">
            {t.privacyPage.footerNote}
          </p>
        </div>
      </article>
    </>
  );
}
