export type ProductCategory =
  | "cakes"
  | "savory"
  | "cookies"
  | "keto-bars"
  | "fruits";

export type ProductTag = "ללא סוכר" | "ללא גלוטן" | "קיטו";

export interface Product {
  id: string;
  name: string;
  producer: string | null;
  price: number;
  priceSuffix?: string;
  category: ProductCategory;
  tags: ProductTag[];
  imageFilename: string | null;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  emoji: string;
}

export interface CategoryMeta {
  label: string;
  emoji: string;
}

export const CATEGORIES: Record<ProductCategory, CategoryMeta> = {
  cakes: { label: "העוגות", emoji: "🍰" },
  savory: { label: "מאפים מלוחים", emoji: "🥐" },
  cookies: { label: "פינוקים ועוגיות", emoji: "🍪" },
  "keto-bars": { label: "פסי עוגה קטוגניים", emoji: "🍫" },
  fruits: { label: "פירות קפואים", emoji: "🫐" },
};

export const CATEGORY_ORDER: ProductCategory[] = [
  "cakes",
  "savory",
  "cookies",
  "keto-bars",
  "fruits",
];

export const PRODUCTS: Product[] = [
  // ─── Cakes ─────────────────────────────────────
  {
    id: "red-velvet-lulu",
    name: "עוגת רד ולווט",
    producer: "לולו בייקרי",
    price: 109,
    category: "cakes",
    tags: ["ללא סוכר", "ללא גלוטן"],
    imageFilename: "red-velvet-lulu.webp",
    emoji: "🍰",
  },
  {
    id: "krembo-galit",
    name: "עוגת קרמבו",
    producer: "גלית & גלבוע",
    price: 95,
    category: "cakes",
    tags: ["ללא סוכר"],
    imageFilename: "krembo-galit.webp",
    imageFit: "contain",
    emoji: "🧁",
  },
  {
    id: "oreo-cheesecake-tufina",
    name: "עוגת גבינה אוראו",
    producer: "תופינה",
    price: 94,
    category: "cakes",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: "oreo-cheesecake-tufina.webp",
    emoji: "🎂",
  },
  // ─── Savory ────────────────────────────────────
  {
    id: "pizza-base-galit",
    name: "תחתיות פיצה אפויות",
    producer: "גלית & גלבוע",
    price: 65,
    category: "savory",
    tags: ["ללא סוכר"],
    imageFilename: "baked-pizza-crust1.png",
    imageFit: "contain",
    emoji: "🍕",
  },
  {
    id: "burekas-cheese-galit",
    name: "מארז בורקס גבינה קטוגני",
    producer: "לולו",
    price: 60,
    category: "savory",
    tags: ["ללא סוכר"],
    imageFilename: "burekas-cheese-galit.webp",
    emoji: "🥟",
  },
  {
    id: "burger-bun-galit",
    name: "לחמניית המבורגר",
    producer: "גלית & גלבוע",
    price: 38,
    category: "savory",
    tags: ["ללא סוכר"],
    imageFilename: "burger-bun-galit.webp",
    emoji: "🍔",
  },
  // ─── Cookies ───────────────────────────────────
  {
    id: "rugelach-chocolate-tufina",
    name: "רוגלך שוקולד",
    producer: "תופינה",
    price: 63,
    category: "cookies",
    tags: ["ללא סוכר"],
    imageFilename: "rugelach-chocolate-tufina.webp",
    emoji: "🥐",
  },
  {
    id: "bounty-bars-tufina",
    name: "חטיפי באונטי",
    producer: "תופינה",
    price: 54,
    category: "cookies",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: "bounty-bars-tufina.webp",
    emoji: "🍫",
  },
  {
    id: "butter-cookies-galit",
    name: "עוגיות חמאה",
    producer: "גלית & גלבוע",
    price: 55,
    category: "cookies",
    tags: ["ללא סוכר"],
    imageFilename: "butter-cookies-galit.webp",
    emoji: "🍪",
  },
  // ─── Keto bar cakes ────────────────────────────
  {
    id: "vanilla-mascarpone-bar-lulu",
    name: "פס וניל מסקרפונה",
    producer: "לולו בייקרי",
    price: 119,
    category: "keto-bars",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: "vanilla-mascarpone-bar-lulu.webp",
    emoji: "🍰",
  },
  {
    id: "red-chocolate-raspberry-bar-lulu",
    name: "פס שוקולטה אדומה פטל",
    producer: "לולו בייקרי",
    price: 109,
    category: "keto-bars",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: "red-chocolate-raspberry-bar-lulu.webp",
    emoji: "🍫",
  },
  {
    id: "tiramisu-pistachio-bar-lulu",
    name: "פס טירמיסו פיסטוק",
    producer: "לולו בייקרי",
    price: 109,
    category: "keto-bars",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: "tiramisu-pistachio-bar-lulu.webp",
    emoji: "🎂",
  },
  // ─── Frozen fruits ─────────────────────────────
  {
    id: "red-raspberry",
    name: "פטל אדום קפוא",
    producer: null,
    price: 52,
    priceSuffix: "/ק״ג",
    category: "fruits",
    tags: [],
    imageFilename: "fetel_red_kafu.jpg",
    emoji: "🍓",
  },
  {
    id: "blueberries",
    name: "אוכמניות כחולות קפואות",
    producer: null,
    price: 40,
    priceSuffix: "/ק״ג",
    category: "fruits",
    tags: [],
    imageFilename: "ochmaniot_blue_kafu.jpg",
    emoji: "🫐",
  },
  {
    id: "black-raspberry",
    name: "פטל שחור קפוא",
    producer: null,
    price: 38,
    priceSuffix: "/ק״ג",
    category: "fruits",
    tags: [],
    imageFilename: "fetel_black_kafu.jpg",
    emoji: "🖤",
  },
];

export function productsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function productById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
