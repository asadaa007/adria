export const siteConfig = {
  name: "Adria Ételbár",
  tagline: "Street food Debrecenben",
  description:
    "Szaftos hamburgerek, változatos gyrosok, ropogós tortillák, laktató boxok és menük – gyorsan, kedvező áron, házhozszállítással.",
  url: "https://adriaetelbar.hu",
  locale: "hu-HU",
  phone: "+36703865860",
  phoneDisplay: "+36 70/386-5860",
  address: {
    street: "Füredi út 27.",
    city: "Debrecen",
    postalCode: "4027",
    country: "Hungary",
    full: "4027 Debrecen, Füredi út 27.",
  },
  minOrder: 3500,
  orderHours: {
    label: "Rendelésfelvétel",
    time: "10:00 – 22:55",
    days: "Hétfő – Vasárnap",
  },
  deliveryNote:
    "A minimum rendelés értéke körzetenként eltérő. Pontosítsd a címed rendeléskor.",
  prepTime: "30–90 perc",
  coordinates: {
    lat: 47.5312,
    lng: 21.6273,
  },
  nav: [
    { label: "Nyitólap", href: "/" },
    { label: "Étlap", href: "/etlap" },
    { label: "Kapcsolat", href: "/kapcsolat" },
  ],
  legal: [
    { label: "Adatvédelem", href: "/adatvedelem" },
    { label: "ÁSZF", href: "/aszf" },
  ],
  operator: "Falatozz.hu",
  company: {
    name: "TÓTKA Bt.",
    address: "Debrecen, Simonffy utca 4-6. Fsz. 41. ajtó",
    taxId: "20753896-2-09",
  },
} as const;

export const openingHours = [
  { day: "Hétfő", hours: "10:00 – 22:55" },
  { day: "Kedd", hours: "10:00 – 22:55" },
  { day: "Szerda", hours: "10:00 – 22:55" },
  { day: "Csütörtök", hours: "10:00 – 22:55" },
  { day: "Péntek", hours: "10:00 – 22:55" },
  { day: "Szombat", hours: "10:00 – 22:55" },
  { day: "Vasárnap", hours: "10:00 – 22:55" },
] as const;
