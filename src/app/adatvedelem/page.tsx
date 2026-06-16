import PrivacyPageClient from "./PrivacyPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Adatvédelem",
  description: "Adria Ételbár adatvédelmi tájékoztatója és adatkezelési információk.",
  path: "/adatvedelem",
});

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
