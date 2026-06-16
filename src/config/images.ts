/** Curated Unsplash imagery – warm street-food editorial style */
export const images = {
  hero: {
    src: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=2400&q=80",
    alt: "Frissen sült gyros pitában friss zöldségekkel",
    credit: "Unsplash",
  },
  gyros: {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    alt: "Gyros tál friss hozzávalókkal",
    credit: "Unsplash",
  },
  tortilla: {
    src: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1200&q=80",
    alt: "Tortilla wrap friss összetevőkkel",
    credit: "Unsplash",
  },
  box: {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    alt: "Street food box változatos ételekkel",
    credit: "Unsplash",
  },
  grill: {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    alt: "Frissen sült hús grillezve",
    credit: "Unsplash",
  },
  burger: {
    src: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1200&q=80",
    alt: "Szaftos hamburger",
    credit: "Unsplash",
  },
  interior: {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    alt: "Meleg hangulatú étterem belső tér",
    credit: "Unsplash",
  },
  delivery: {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    alt: "Frissen tálalt ételek asztalon",
    credit: "Unsplash",
  },
  vega: {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
    alt: "Friss saláta és zöldségek",
    credit: "Unsplash",
  },
  dessert: {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
    alt: "Desszert tálalva",
    credit: "Unsplash",
  },
} as const;

export type ImageKey = keyof typeof images;
