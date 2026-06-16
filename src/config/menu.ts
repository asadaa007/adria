export type MenuTag = "spicy" | "vega" | "popular" | "new";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  priceFrom?: boolean;
  tags?: MenuTag[];
  note?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "gyros",
    name: "Gyros",
    description: "2 550 Ft-tól, választható gyros hússal",
    items: [
      {
        id: "gorog-gyros-pita",
        name: "Görög gyros pita",
        description:
          "Fűszeres burgonya, pita, gyros hús, chilis öntet, joghurtos öntet – választható gyros hússal",
        price: 2650,
        tags: ["popular"],
      },
      {
        id: "gyros-pitaban",
        name: "Gyros pitában",
        description:
          "Pita, gyros hús, paradicsom, kígyóuborka, lilahagyma, fehérkáposzta, chilis öntet, joghurtos öntet",
        price: 2550,
        priceFrom: true,
        tags: ["popular"],
      },
      {
        id: "gyros-tal",
        name: "Gyros tál pita nélkül",
        description:
          "Gyros hús, paradicsom, kígyóuborka, lilahagyma, fehérkáposzta, chilis és joghurtos öntet, 12 dkg hús, választható körettel",
        price: 3550,
      },
      {
        id: "gyros-teljeski",
        name: "Gyros teljeskiörlésű pitában",
        description:
          "Teljes kiőrlésű pita, gyros hús, friss zöldségek, chilis és joghurtos öntet",
        price: 2650,
      },
      {
        id: "mextaco-tal",
        name: "Mextaco tál pitával",
        description:
          "Pita, gyros hús, kukorica, friss zöldségek, chilis, joghurtos és taco öntet, 15 dkg hús",
        price: 3790,
        tags: ["spicy"],
      },
      {
        id: "nagy-gyros-tal",
        name: "Nagy gyros tál pitával",
        description:
          "Pita, gyros hús, friss zöldségek, chilis és joghurtos öntet, 15 dkg hús, választható körettel",
        price: 3750,
        tags: ["popular"],
      },
    ],
  },
  {
    id: "tortilla",
    name: "Tortilla",
    description: "3 390 Ft-tól",
    items: [
      {
        id: "mextaco-tortilla",
        name: "Mextaco tortillában",
        description:
          "Tortilla, gyros hús, kukorica, friss zöldségek, chilis, joghurtos öntet, taco fűszerek",
        price: 3490,
        tags: ["spicy", "popular"],
      },
      {
        id: "mexvega-tortilla",
        name: "Mexvega tortillában",
        description:
          "Tortilla, kukorica, friss zöldségek, chilis, joghurtos öntet, taco fűszerek",
        price: 3390,
        priceFrom: true,
        tags: ["vega"],
      },
    ],
  },
  {
    id: "box",
    name: "Box",
    items: [
      {
        id: "street-box",
        name: "Street box",
        description:
          "Gyros hús, lilahagyma, kígyóuborka, paradicsom, fehérkáposzta, chilis és joghurtos öntet, 10 dkg hús",
        price: 3350,
      },
    ],
  },
  {
    id: "frissensult",
    name: "Frissensült",
    items: [
      {
        id: "becsi-tal",
        name: "Bécsi tál",
        description:
          "2 db bécsi sertésszelet, kígyóuborka, paradicsom, fehérkáposzta, joghurtos öntet, választható körettel",
        price: 3990,
      },
      {
        id: "ciganypecsenye",
        name: "Cigánypecsenye",
        description:
          "3 db cigánypecsenye sertéskarajból, kakastaréjjal, vegyes vágottal, választható körettel",
        price: 3990,
      },
    ],
  },
  {
    id: "vega",
    name: "Vega étel",
    items: [
      {
        id: "falafel-pita",
        name: "Falafel pitában",
        description:
          "5 db csicseriborsó fasírt, lilahagyma, kígyóuborka, paradicsom, fehérkáposzta, chili és joghurtos öntet, pita",
        price: 3650,
        tags: ["vega"],
      },
      {
        id: "falafel-tal",
        name: "Falafel tál pitával",
        description:
          "8 db csicseriborsó fasírt, lilahagyma, kígyóuborka, paradicsom, fehérkáposzta, chili öntet, pita",
        price: 3650,
        tags: ["vega"],
      },
      {
        id: "rantott-sajt",
        name: "Rántott sajt tál",
        description:
          "3 db rántott trappista sajt, kígyóuborka, paradicsom, fehérkáposzta, tartármártás, választható körettel",
        price: 3990,
        tags: ["vega"],
      },
    ],
  },
  {
    id: "koret",
    name: "Köret",
    items: [
      {
        id: "bulgur",
        name: "Bulgur",
        description: "20 dkg",
        price: 890,
      },
      {
        id: "fuszeres-burgonya",
        name: "Fűszeres burgonyagerezdek",
        description: "20 dkg",
        price: 890,
      },
      {
        id: "rizs",
        name: "Rizs",
        description: "20 dkg",
        price: 890,
      },
    ],
  },
  {
    id: "salata",
    name: "Saláta",
    items: [
      {
        id: "friss-salata",
        name: "Friss saláta",
        description:
          "Kígyóuborka, paradicsom, lilahagyma, fehérkáposzta, joghurtos öntet",
        price: 890,
      },
    ],
  },
  {
    id: "desszert",
    name: "Desszert",
    items: [
      {
        id: "baklava",
        name: "Csokis-fahéjas baklava",
        description: "",
        price: 890,
      },
      {
        id: "borma",
        name: "Diós-karamellás borma",
        description: "",
        price: 890,
      },
      {
        id: "tiramisu",
        name: "Tiramisu",
        description: "",
        price: 1290,
      },
    ],
  },
  {
    id: "ontet",
    name: "Öntet",
    items: [
      { id: "chili-ontet", name: "Chili öntet", description: "", price: 300, tags: ["spicy"] },
      { id: "edes-chili", name: "Édes-chili öntet", description: "", price: 300 },
      { id: "joghurtos", name: "Joghurtos öntet", description: "", price: 300 },
      { id: "taco-szosz", name: "Taco szósz", description: "", price: 350, tags: ["spicy"] },
      { id: "tartarmartas", name: "Tartármártás", description: "", price: 300 },
    ],
  },
  {
    id: "uditő",
    name: "Üdítő",
    items: [
      { id: "cappy", name: "Cappy", description: "0,33 l – narancs", price: 690 },
      { id: "cappy-ice", name: "Cappy Ice Fruit", description: "0,5 l", price: 690, priceFrom: true },
      { id: "coca-cola", name: "Coca-Cola", description: "0,5 l", price: 690, priceFrom: true },
      { id: "fanta", name: "Fanta", description: "0,5 l", price: 690, priceFrom: true },
      { id: "fuzetea", name: "Fuzetea", description: "0,5 l", price: 690, priceFrom: true },
      { id: "kinley", name: "Kinley", description: "0,5 l", price: 690, priceFrom: true },
      { id: "naturaqua", name: "NaturAqua", description: "0,5 l", price: 590, priceFrom: true },
      { id: "sprite", name: "Sprite", description: "0,33 l", price: 590 },
    ],
  },
  {
    id: "energiaital",
    name: "Energiaital",
    items: [
      {
        id: "monster",
        name: "Monster",
        description: "0,5 l",
        price: 790,
        priceFrom: true,
        note: "Energiaitalt csak 18 éven felüliek rendelhetnek!",
      },
      {
        id: "red-bull",
        name: "Red Bull",
        description: "0,25 l",
        price: 650,
        priceFrom: true,
        note: "Energiaitalt csak 18 éven felüliek rendelhetnek!",
      },
    ],
  },
];

export const bestSellers = [
  "gyros-pitaban",
  "gorog-gyros-pita",
  "mextaco-tortilla",
  "nagy-gyros-tal",
  "street-box",
  "falafel-pita",
] as const;

export const categoryHighlights = [
  {
    id: "gyros",
    title: "Gyros",
    subtitle: "2 550 Ft-tól",
    imageKey: "gyros" as const,
  },
  {
    id: "tortilla",
    title: "Tortilla",
    subtitle: "3 390 Ft-tól",
    imageKey: "tortilla" as const,
  },
  {
    id: "box",
    title: "Box & Menü",
    subtitle: "Laktató ételek",
    imageKey: "box" as const,
  },
  {
    id: "frissensult",
    title: "Frissensült",
    subtitle: "Ropogós klasszikusok",
    imageKey: "grill" as const,
  },
];

export function getAllMenuItems(): MenuItem[] {
  return menuCategories.flatMap((category) => category.items);
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return getAllMenuItems().find((item) => item.id === id);
}
