export type Language = "hu" | "en";

export type NavItem = { label: string; href: string };

export type OpeningHour = { day: string; hours: string };

export type LegalSection = { title: string; content: string };

export type CategoryHighlight = {
  id: string;
  title: string;
  subtitle: string;
};

export type MenuTagLabel = {
  popular: string;
  spicy: string;
  vega: string;
  new: string;
};

export type MenuItemTranslation = {
  name: string;
  description: string;
  note?: string;
};

export type MenuCategoryTranslation = {
  name: string;
  description?: string;
};

export type Messages = {
  meta: {
    siteName: string;
    tagline: string;
    description: string;
    locale: string;
  };
  common: {
    skipToContent: string;
    callToOrder: string;
    viewMenu: string;
    from: string;
    minOrder: string;
    delivery: string;
    deliveryNote: string;
    prepTime: string;
    openHours: string;
    address: string;
    phone: string;
    directions: string;
    details: string;
    operator: string;
    imageCredit: string;
    discover: string;
    featured: string;
    popular: string;
    favorite: string;
    all: string;
    search: string;
    searchMenu: string;
    searchPlaceholder: string;
    noResults: string;
    acceptAll: string;
    moreInfo: string;
    privacyLink: string;
    categories: string;
    allDishes: string;
    categoryLabel: string;
    days: string;
    orderTaking: string;
    location: string;
    information: string;
    contact: string;
    onlineOrder: string;
    language: string;
  };
  nav: NavItem[];
  legalNav: NavItem[];
  openingHours: OpeningHour[];
  tags: MenuTagLabel;
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    openIn: string;
    gyrosFrom: string;
    deliveryTime: string;
    scroll: string;
  };
  trust: {
    orderTaking: string;
    minOrder: string;
    delivery: string;
    location: string;
  };
  categories: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: CategoryHighlight[];
  };
  bestSellers: {
    eyebrow: string;
    title: string;
    description: string;
  };
  why: {
    eyebrow: string;
    title: string;
    description: string;
    reasons: { title: string; description: string }[];
    deliveryBadge: string;
    deliveryLabel: string;
  };
  location: {
    eyebrow: string;
    title: string;
    description: string;
  };
  menuPage: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    metaDescription: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
    metaDescription: string;
    contactTitle: string;
    addressLabel: string;
    minOrderLabel: string;
    deliveryInfo: string;
  };
  privacyPage: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    footerNote: string;
    sections: LegalSection[];
  };
  termsPage: {
    title: string;
    metaDescription: string;
    eyebrow: string;
    sections: LegalSection[];
  };
  cookie: {
    title: string;
    description: string;
    close: string;
  };
  header: {
    homeAria: string;
    mainNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
  };
  featuredDish: {
    name: string;
  };
  energyDrinkNote: string;
  menuCategories: Record<string, MenuCategoryTranslation>;
  menuItems: Record<string, MenuItemTranslation>;
};
