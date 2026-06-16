"use client";

import { MenuBrowser, focusMenuSearch } from "@/components/menu/MenuBrowser";
import { MenuHero } from "@/components/menu/MenuHero";

export default function MenuPageClient() {
  return (
    <>
      <MenuHero onSearchFocus={focusMenuSearch} />
      <MenuBrowser />
    </>
  );
}
