import type { Messages } from "../types";

export const en: Messages = {
  meta: {
    siteName: "Adria Food Bar",
    tagline: "Street food in Debrecen",
    description:
      "Juicy burgers, varied gyros, crispy tortillas, filling boxes and menus – fast, affordable, with delivery.",
    locale: "en-US",
  },
  common: {
    skipToContent: "Skip to content",
    callToOrder: "Call to order",
    viewMenu: "Menu",
    from: "from",
    minOrder: "Min. order",
    delivery: "Delivery",
    deliveryNote:
      "Minimum order value varies by area. Confirm your address when ordering.",
    prepTime: "30–90 min",
    openHours: "Open",
    address: "Address",
    phone: "Phone",
    directions: "Get directions",
    details: "Details",
    operator: "Operated by",
    imageCredit: "Images: Unsplash (illustration)",
    discover: "Discover",
    featured: "Featured dish",
    popular: "Popular",
    favorite: "Favorite",
    all: "All",
    search: "Search",
    searchMenu: "Search the menu",
    searchPlaceholder: "Search: gyros, tortilla, falafel...",
    noResults: "No results found. Try another term!",
    acceptAll: "Accept all",
    moreInfo: "More information",
    privacyLink: "privacy policy",
    categories: "Categories",
    allDishes: "All dishes",
    categoryLabel: "Category",
    days: "Monday – Sunday",
    orderTaking: "Order hours",
    location: "Location",
    information: "Information",
    contact: "Contact",
    onlineOrder: "Online ordering",
    language: "Language",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/etlap" },
    { label: "Contact", href: "/kapcsolat" },
  ],
  legalNav: [
    { label: "Privacy", href: "/adatvedelem" },
    { label: "Terms", href: "/aszf" },
  ],
  openingHours: [
    { day: "Monday", hours: "10:00 – 22:55" },
    { day: "Tuesday", hours: "10:00 – 22:55" },
    { day: "Wednesday", hours: "10:00 – 22:55" },
    { day: "Thursday", hours: "10:00 – 22:55" },
    { day: "Friday", hours: "10:00 – 22:55" },
    { day: "Saturday", hours: "10:00 – 22:55" },
    { day: "Sunday", hours: "10:00 – 22:55" },
  ],
  tags: {
    popular: "Popular",
    spicy: "Spicy",
    vega: "Vegan",
    new: "New",
  },
  hero: {
    badge: "Debrecen · Street Food",
    title: "Adria",
    titleAccent: "Food Bar",
    subtitle:
      "Juicy gyros, crispy tortillas, filling boxes – fresh, fast, affordable. Order delivery and taste the flavors!",
    openIn: "Open",
    gyrosFrom: "Gyros from 2,550 Ft",
    deliveryTime: "min delivery",
    scroll: "Discover",
  },
  trust: {
    orderTaking: "Order hours",
    minOrder: "Minimum order",
    delivery: "Delivery",
    location: "Location",
  },
  categories: {
    eyebrow: "Our offer",
    title: "Every flavor in one place",
    description:
      "Choose from our most popular categories – gyros, tortilla, box and grilled dishes.",
    highlights: [
      { id: "gyros", title: "Gyros", subtitle: "From 2,550 Ft" },
      { id: "tortilla", title: "Tortilla", subtitle: "From 3,390 Ft" },
      { id: "box", title: "Box & Menu", subtitle: "Filling meals" },
      { id: "frissensult", title: "Grilled", subtitle: "Crispy classics" },
    ],
  },
  bestSellers: {
    eyebrow: "Favorites",
    title: "Most ordered dishes",
    description: "These are the dishes our guests love the most.",
  },
  why: {
    eyebrow: "Why Adria?",
    title: "Street food you'll love",
    description:
      "At Adria Food Bar in Debrecen, varied and delicious street food awaits – fast, affordable, every day.",
    reasons: [
      {
        title: "Fast service",
        description: "Orders taken every day from 10:00 to 22:55.",
      },
      {
        title: "Fresh ingredients",
        description: "Crispy pitas, fresh vegetables and juicy meats on every plate.",
      },
      {
        title: "Great prices",
        description: "Quality street food at accessible prices – gyros from 2,550 Ft.",
      },
      {
        title: "Home delivery",
        description: "Order to your door and enjoy comfortably at home.",
      },
    ],
    deliveryBadge: "30–90",
    deliveryLabel: "min delivery",
  },
  location: {
    eyebrow: "Location",
    title: "Find us in Debrecen",
    description:
      "Minimum order value varies by area. Confirm your address when ordering.",
  },
  menuPage: {
    eyebrow: "Menu",
    title: "Choose from",
    titleAccent: "your favorite flavors",
    description:
      "Gyros, tortilla, box, grilled and vegan dishes – every item with fresh photos and real prices.",
    metaDescription:
      "Browse the full Adria Food Bar menu: gyros, tortilla, box, grilled dishes, vegan food, sides, desserts and drinks.",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Get in touch anytime",
    description: "All important information about delivery and ordering.",
    metaDescription:
      "Adria Food Bar contact details: address, phone, opening hours and delivery info in Debrecen.",
    contactTitle: "Adria Food Bar",
    addressLabel: "Debrecen, Füredi út",
    minOrderLabel: "Minimum order",
    deliveryInfo: "Delivery: approx.",
  },
  privacyPage: {
    title: "Privacy Policy",
    metaDescription: "Adria Food Bar privacy policy and data processing information.",
    eyebrow: "Legal information",
    footerNote:
      "This page contains a simplified version for the marketing website, without analytics or advertising cookies.",
    sections: [
      {
        title: "Data controller",
        content: `Company: TÓTKA Bt.
Address: Debrecen, Simonffy utca 4-6. Fsz. 41.
Tax ID: 20753896-2-09
Phone: +36 70/386-5860

Data processing complies with EU GDPR 2016/679 and applicable Hungarian law.`,
      },
      {
        title: "Contact",
        content:
          "Contact via phone is available on the website. Processed data: name, email, phone, message, date of inquiry – until the inquiry is closed.",
      },
      {
        title: "Registration and orders",
        content:
          "Registration is required to order. Processed data: name, email, phone, delivery address. Passwords are stored as non-reversible hashes.",
      },
      {
        title: "Cookies",
        content:
          "We use cookies necessary for website operation. This marketing site does not use analytics or advertising cookies.",
      },
      {
        title: "Data processors",
        content:
          "Website operator: DISTON-LINE Kft. Payment providers: Barion Payment Zrt., OTP Mobil Kft.",
      },
      {
        title: "Your rights",
        content:
          "You have the right to access, rectify, delete and port your data. Complaints: NAIH, ugyfelszolgalat@naih.hu",
      },
    ],
  },
  termsPage: {
    title: "Terms & Conditions",
    metaDescription:
      "Adria Food Bar terms – ordering, payment, cancellation and complaints.",
    eyebrow: "Legal information",
    sections: [
      {
        title: "General information",
        content:
          "These Terms apply to electronic commercial services provided in Hungary.",
      },
      {
        title: "Parties",
        content:
          "A three-party electronic contract is formed between the Customer, the Operator and Adria Food Bar.",
      },
      {
        title: "Registration",
        content:
          "Ordering requires registration. Required data: full name, email, password, phone, delivery address.",
      },
      {
        title: "Ordering process",
        content:
          "Minimum order value must be met. Delivery typically takes 30–90 minutes.",
      },
      {
        title: "Payment options",
        content:
          "Pay by cash on delivery, bank card or SZÉP card online. Card data is not stored.",
      },
      {
        title: "Cancellation and complaints",
        content:
          "Orders can be cancelled within 5 minutes of confirmation. Complaints: kapcsolat@falatozz.hu",
      },
      {
        title: "Personal data",
        content:
          "Detailed rules on personal data processing are in the Privacy Policy.",
      },
    ],
  },
  cookie: {
    title: "We value your privacy",
    description:
      "We use cookies necessary for the website to function. This site does not use analytics or advertising cookies.",
    close: "Close cookie notice",
  },
  header: {
    homeAria: "Adria Food Bar – Home",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  featuredDish: {
    name: "Gyros in pita",
  },
  energyDrinkNote: "Energy drinks can only be ordered by persons aged 18+!",
  menuCategories: {
    gyros: { name: "Gyros", description: "From 2,550 Ft, choice of gyros meat" },
    tortilla: { name: "Tortilla", description: "From 3,390 Ft" },
    box: { name: "Box" },
    frissensult: { name: "Grilled" },
    vega: { name: "Vegan food" },
    koret: { name: "Side dish" },
    salata: { name: "Salad" },
    desszert: { name: "Dessert" },
    ontet: { name: "Sauce" },
    uditő: { name: "Soft drinks" },
    energiaital: { name: "Energy drinks" },
  },
  menuItems: {
    "gorog-gyros-pita": {
      name: "Greek gyros pita",
      description:
        "Spiced potatoes, pita, gyros meat, chili and yogurt sauce – choice of gyros meat",
    },
    "gyros-pitaban": {
      name: "Gyros in pita",
      description:
        "Pita, gyros meat, tomato, cucumber, red onion, white cabbage, chili and yogurt sauce",
    },
    "gyros-tal": {
      name: "Gyros plate without pita",
      description:
        "Gyros meat, vegetables, chili and yogurt sauce, 12 dkg meat, choice of side",
    },
    "gyros-teljeski": {
      name: "Gyros in wholegrain pita",
      description:
        "Wholegrain pita, gyros meat, fresh vegetables, chili and yogurt sauce",
    },
    "mextaco-tal": {
      name: "Mextaco plate with pita",
      description:
        "Pita, gyros meat, corn, vegetables, chili, yogurt and taco sauce, 15 dkg meat",
    },
    "nagy-gyros-tal": {
      name: "Large gyros plate with pita",
      description:
        "Pita, gyros meat, fresh vegetables, chili and yogurt sauce, 15 dkg meat",
    },
    "mextaco-tortilla": {
      name: "Mextaco tortilla wrap",
      description:
        "Tortilla, gyros meat, corn, vegetables, chili, yogurt sauce, taco spices",
    },
    "mexvega-tortilla": {
      name: "Mexvega tortilla wrap",
      description:
        "Tortilla, corn, vegetables, chili, yogurt sauce, taco spices",
    },
    "street-box": {
      name: "Street box",
      description:
        "Gyros meat, red onion, cucumber, tomato, cabbage, chili and yogurt sauce, 10 dkg meat",
    },
    "becsi-tal": {
      name: "Viennese plate",
      description:
        "2 pork schnitzels, cucumber, tomato, cabbage, yogurt sauce, choice of side",
    },
    ciganypecsenye: {
      name: "Gypsy roast",
      description:
        "3 pork gypsy roasts with potato, mixed salad, choice of side",
    },
    "falafel-pita": {
      name: "Falafel in pita",
      description:
        "5 chickpea falafel, vegetables, chili and yogurt sauce, pita",
    },
    "falafel-tal": {
      name: "Falafel plate with pita",
      description:
        "8 chickpea falafel, vegetables, chili sauce, pita",
    },
    "rantott-sajt": {
      name: "Fried cheese plate",
      description:
        "3 fried trappista cheese, cucumber, tomato, cabbage, tartar sauce",
    },
    bulgur: { name: "Bulgur", description: "20 dkg" },
    "fuszeres-burgonya": { name: "Spiced potato wedges", description: "20 dkg" },
    rizs: { name: "Rice", description: "20 dkg" },
    "friss-salata": {
      name: "Fresh salad",
      description: "Cucumber, tomato, red onion, white cabbage, yogurt sauce",
    },
    baklava: { name: "Chocolate-cinnamon baklava", description: "" },
    borma: { name: "Walnut-caramel borma", description: "" },
    tiramisu: { name: "Tiramisu", description: "" },
    "chili-ontet": { name: "Chili sauce", description: "" },
    "edes-chili": { name: "Sweet chili sauce", description: "" },
    joghurtos: { name: "Yogurt sauce", description: "" },
    "taco-szosz": { name: "Taco sauce", description: "" },
    tartarmartas: { name: "Tartar sauce", description: "" },
    cappy: { name: "Cappy", description: "0.33 l – orange" },
    "cappy-ice": { name: "Cappy Ice Fruit", description: "0.5 l" },
    "coca-cola": { name: "Coca-Cola", description: "0.5 l" },
    fanta: { name: "Fanta", description: "0.5 l" },
    fuzetea: { name: "Fuzetea", description: "0.5 l" },
    kinley: { name: "Kinley", description: "0.5 l" },
    naturaqua: { name: "NaturAqua", description: "0.5 l" },
    sprite: { name: "Sprite", description: "0.33 l" },
    monster: {
      name: "Monster",
      description: "0.5 l",
      note: "Energy drinks can only be ordered by persons aged 18+!",
    },
    "red-bull": {
      name: "Red Bull",
      description: "0.25 l",
      note: "Energy drinks can only be ordered by persons aged 18+!",
    },
  },
};
