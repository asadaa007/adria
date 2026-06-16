import TermsPageClient from "./TermsPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "ÁSZF",
  description:
    "Adria Ételbár általános szerződési feltételei – rendelés, fizetés, elállás és panaszkezelés.",
  path: "/aszf",
});

export default function TermsPage() {
  return <TermsPageClient />;
}
