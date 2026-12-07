export interface Category {
  slug: string;
  name: string;
  blurb: string;
  /** CSS background used as a placeholder until real photos are added */
  swatch: string;
}

export const categories: Category[] = [
  { slug: "bowls", name: "Bowls", blurb: "Wheel-thrown, food safe, made for everyday rituals.", swatch: "linear-gradient(160deg, #d9b8a0, #b5654a)" },
  { slug: "trinket-trays", name: "Trinket Trays", blurb: "Little homes for rings, keys and the things you love.", swatch: "linear-gradient(160deg, #e7d6c3, #c9a585)" },
  { slug: "vases", name: "Vases", blurb: "Sculptural forms for a single stem or a wild bunch.", swatch: "linear-gradient(160deg, #c2cbb6, #8a9a7b)" },
  { slug: "lamps", name: "Lamps", blurb: "Ceramic bases that cast a soft, warm glow.", swatch: "linear-gradient(160deg, #efe3cf, #d3a86b)" },
];
