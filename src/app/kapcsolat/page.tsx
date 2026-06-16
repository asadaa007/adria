import ContactPageClient from "./ContactPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Kapcsolat",
  description:
    "Adria Ételbár elérhetőségei: cím, telefon, nyitvatartás és kiszállítási információk Debrecenben.",
  path: "/kapcsolat",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
