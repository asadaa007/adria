import { menuCategories, type MenuCategory, type MenuItem } from "@/config/menu";
import type { Messages } from "@/i18n/types";

export function getLocalizedMenuCategories(t: Messages): MenuCategory[] {
  return menuCategories.map((category) => ({
    ...category,
    name: t.menuCategories[category.id]?.name ?? category.name,
    description: t.menuCategories[category.id]?.description ?? category.description,
    items: category.items.map((item) => localizeMenuItem(item, t)),
  }));
}

export function localizeMenuItem(item: MenuItem, t: Messages): MenuItem {
  const translation = t.menuItems[item.id];
  if (!translation) return item;

  return {
    ...item,
    name: translation.name,
    description: translation.description,
    note: translation.note ?? item.note,
  };
}

export function getLocalizedMenuItemById(
  id: string,
  t: Messages,
): MenuItem | undefined {
  for (const category of menuCategories) {
    const item = category.items.find((entry) => entry.id === id);
    if (item) return localizeMenuItem(item, t);
  }
  return undefined;
}
