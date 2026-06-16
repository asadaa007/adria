import MenuPageClient from "./MenuPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Étlap",
  description:
    "Böngészd az Adria Ételbár teljes étlapját: gyros, tortilla, box, frissensültek, vega ételek, köretek, desszertek és italok.",
  path: "/etlap",
});

export default function MenuPage() {
  return <MenuPageClient />;
}
