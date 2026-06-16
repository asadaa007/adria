import { images, type ImageKey } from "@/config/images";

/** Official product photos from adriaetelbar.hu (Falatozz CDN) */
export const productImages: Record<string, string> = {
  "gorog-gyros-pita":
    "https://storage.api.falatozz.hu/images/ff/22/10/00/gorog-gyros-pita_600x600.png",
  "gyros-pitaban":
    "https://storage.api.falatozz.hu/images/5a/22/10/00/gyros-pitaban_600x600.jpg",
  "gyros-tal":
    "https://storage.api.falatozz.hu/images/8a/22/10/00/gyros-tal-pita-nelkul_600x600.jpg",
  "gyros-teljeski":
    "https://storage.api.falatozz.hu/images/ba/22/10/00/gyros-teljeskiorlesu-pitaban_600x600.jpg",
  "mextaco-tal":
    "https://storage.api.falatozz.hu/images/ea/22/10/00/mextaco-tal-pitaval_600x600.jpg",
  "nagy-gyros-tal":
    "https://storage.api.falatozz.hu/images/1b/22/10/00/nagy-gyros-tal-pitaval_600x600.jpg",
  "mextaco-tortilla":
    "https://storage.api.falatozz.hu/images/4b/22/10/00/mextaco-tortillaban_600x600.jpg",
  "mexvega-tortilla":
    "https://storage.api.falatozz.hu/images/7b/22/10/00/mexvega-tortillaban_600x600.jpg",
  "street-box":
    "https://storage.api.falatozz.hu/images/ab/22/10/00/street-box_600x600.jpg",
  "becsi-tal":
    "https://storage.api.falatozz.hu/images/cc/22/10/00/becsi-tal_600x600.jpg",
  "ciganypecsenye":
    "https://storage.api.falatozz.hu/images/fc/22/10/00/ciganypecsenye_600x600.jpg",
  "falafel-pita":
    "https://storage.api.falatozz.hu/images/cf/22/10/00/falafel-pitaban_600x600.jpg",
  "falafel-tal":
    "https://storage.api.falatozz.hu/images/8d/22/10/00/falafel-tal-pitaval_600x600.jpg",
  "rantott-sajt":
    "https://storage.api.falatozz.hu/images/bd/22/10/00/rantott-sajt-tal_600x600.jpg",
  bulgur:
    "https://storage.api.falatozz.hu/images/ed/22/10/00/bulgur_600x600.jpg",
  "fuszeres-burgonya":
    "https://storage.api.falatozz.hu/images/1e/22/10/00/fuszeres-burgonyagerezdek_600x600.jpg",
  rizs: "https://storage.api.falatozz.hu/images/4e/22/10/00/rizs_600x600.jpg",
  "friss-salata":
    "https://storage.api.falatozz.hu/images/7e/22/10/00/friss-salata_600x600.jpg",
  baklava:
    "https://storage.api.falatozz.hu/images/ae/22/10/00/csokis-fahejas-baklava_600x600.jpg",
  borma:
    "https://storage.api.falatozz.hu/images/f9/22/10/00/dios-karamellas-borma_600x600.jpg",
  tiramisu:
    "https://storage.api.falatozz.hu/images/de/22/10/00/tiramisu_600x600.jpg",
  "chili-ontet":
    "https://storage.api.falatozz.hu/images/0f/22/10/00/chili-ontet_600x600.jpg",
  "edes-chili":
    "https://storage.api.falatozz.hu/images/3f/22/10/00/edes-chili-ontet_600x600.jpg",
  joghurtos:
    "https://storage.api.falatozz.hu/images/6f/22/10/00/joghurtos-ontet_600x600.jpg",
  "taco-szosz":
    "https://storage.api.falatozz.hu/images/0f/22/10/00/chili-ontet_600x600.jpg",
  tartarmartas:
    "https://storage.api.falatozz.hu/images/9f/22/10/00/tartarmartas_600x600.jpg",
};

const categoryFallbacks: Record<string, ImageKey> = {
  uditő: "delivery",
  energiaital: "delivery",
};

export function getProductImage(
  itemId: string,
  categoryId?: string,
): string | undefined {
  if (productImages[itemId]) {
    return productImages[itemId];
  }

  if (categoryId && categoryFallbacks[categoryId]) {
    return images[categoryFallbacks[categoryId]].src;
  }

  return undefined;
}

const categoryHeroImages: Record<string, string> = {
  gyros: productImages["gyros-pitaban"],
  tortilla: productImages["mextaco-tortilla"],
  box: productImages["street-box"],
  frissensult: productImages["becsi-tal"],
  vega: productImages["falafel-pita"],
  koret: productImages["fuszeres-burgonya"],
  salata: productImages["friss-salata"],
  desszert: productImages["tiramisu"],
  ontet: productImages["chili-ontet"],
  uditő: images.delivery.src,
  energiaital: images.delivery.src,
};

export function getCategoryHeroImage(
  categoryId: string,
  items: { id: string }[],
): string {
  if (categoryHeroImages[categoryId]) {
    return categoryHeroImages[categoryId];
  }

  for (const item of items) {
    const image = getProductImage(item.id, categoryId);
    if (image) return image;
  }

  return images.gyros.src;
}

export const heroFoodThumbs = [
  productImages["gorog-gyros-pita"],
  productImages["mextaco-tortilla"],
  productImages["street-box"],
  productImages["falafel-pita"],
] as const;

export const featuredDish = {
  id: "gyros-pitaban",
  name: "Gyros pitában",
  price: 2550,
  image: productImages["gyros-pitaban"],
};
