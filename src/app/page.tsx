import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { CategoryHighlights } from "@/components/sections/CategoryHighlights";
import { BestSellers } from "@/components/sections/BestSellers";
import { WhyAdria } from "@/components/sections/WhyAdria";
import { LocationSnippet } from "@/components/sections/LocationSnippet";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryHighlights />
      <BestSellers />
      <WhyAdria />
      <LocationSnippet />
    </>
  );
}
