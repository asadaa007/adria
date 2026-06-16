"use client";

import { useSyncExternalStore, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n";

const STORAGE_KEY = "adria-cookie-consent";

function subscribe() {
  return () => {};
}

function getConsentSnapshot() {
  return Boolean(localStorage.getItem(STORAGE_KEY));
}

function getServerConsentSnapshot() {
  return true;
}

export function CookieBanner() {
  const { t } = useI18n();
  const hasConsent = useSyncExternalStore(
    subscribe,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const [dismissed, setDismissed] = useState(false);

  function accept() {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setDismissed(true);
  }

  if (hasConsent || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-brand-charcoal/10 bg-white p-5 shadow-2xl sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="cookie-title" className="text-base font-semibold text-brand-charcoal">
            {t.cookie.title}
          </h2>
          <p id="cookie-desc" className="mt-2 text-sm leading-relaxed text-brand-muted">
            {t.cookie.description}{" "}
            <Link href="/adatvedelem" className="font-medium text-brand-ember underline">
              {t.common.privacyLink}
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={accept}
          className="shrink-0 rounded-full p-1 text-brand-muted hover:bg-brand-cream"
          aria-label={t.cookie.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button onClick={accept} size="sm">
          {t.common.acceptAll}
        </Button>
        <Button href="/adatvedelem" variant="outline" size="sm">
          {t.common.moreInfo}
        </Button>
      </div>
    </div>
  );
}
