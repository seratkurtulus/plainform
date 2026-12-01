export type Category = "cleanse" | "serum" | "moisturise" | "set";

export type PackType = "dropper" | "pump" | "jar" | "tube";

export type Product = {
  slug: string;
  code: string; // formula number printed on the label
  name: string;
  active: string; // headline active, as printed on the label
  strength: string; // e.g. "5%"
  category: Category;
  price: number; // USD
  size: string;
  pack: PackType;
  glass: "frost" | "amber" | "white";
  tagline: string;
  description: string;
  numbers: { label: string; value: string }[];
  batch: { id: string; made: string; tested: string };
  texture: string;
  howToUse: string;
  inci: string;
  wontDo: string;
  pairsWith: string[];
};

export const CATEGORY_LABELS: Record<Category, string> = {
  cleanse: "Cleanse",
  serum: "Serums",
  moisturise: "Moisturise",
  set: "Sets",
};

export const products: Product[] = [
  {
    slug: "gel-cleanser",
    code: "F01",
    name: "Gel Cleanser",
    active: "Glycerin",
    strength: "pH 5.5",
    category: "cleanse",
    price: 18,
    size: "150 ml",
    pack: "pump",
    glass: "white",
    tagline: "A low-foam gel that rinses clean and leaves nothing tight.",
    description:
      "A clear gel cleanser at pH 5.5 that lifts sunscreen, make-up and the day off your face, then rinses away completely. Skin feels clean and comfortable, not squeaky.",
    numbers: [
      { label: "pH", value: "5.5" },
      { label: "Glycerin", value: "4%" },
      { label: "Fragrance", value: "0%" },
    ],
    batch: { id: "2611-A", made: "4 Nov 2026", tested: "11 Nov 2026" },
    texture: "Clear gel, light foam",
    howToUse:
      "Massage one pump onto damp skin for 30 seconds, then rinse with lukewarm water. Morning and evening.",
    inci: "Aqua, Sodium Cocoyl Glycinate, Glycerin, Coco-Betaine, Sodium Lauroyl Methyl Isethionate, Panthenol, Allantoin, Acrylates Copolymer, Citric Acid, Sodium Benzoate, Potassium Sorbate.",
    wontDo: "It won't remove waterproof mascara in one go. Use it twice, or start with F06.",
    pairsWith: ["niacinamide-5", "ceramide-cream"],
  },
  {
    slug: "niacinamide-5",
    code: "F02",
    name: "Niacinamide 5% Serum",
    active: "Niacinamide",
    strength: "5%",
    category: "serum",
    price: 24,
    size: "30 ml",
    pack: "dropper",
    glass: "frost",
    tagline: "For skin that looks more even and pores that look smaller.",
    description:
      "Niacinamide at 5%, the level most of the published work uses, in a light water-gel with zinc PCA. Skin looks more even in tone and less shiny through the day.",
    numbers: [
      { label: "Niacinamide", value: "5.0%" },
      { label: "Zinc PCA", value: "0.5%" },
      { label: "pH", value: "6.0" },
    ],
    batch: { id: "2611-B", made: "6 Nov 2026", tested: "13 Nov 2026" },
    texture: "Water-gel, absorbs in seconds",
    howToUse:
      "Three drops on clean skin, morning and evening, before moisturiser. Works under F04 or after it.",
    inci: "Aqua, Niacinamide, Pentylene Glycol, Glycerin, Zinc PCA, Sodium Hyaluronate, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin, Citric Acid.",
    wontDo: "5% is enough. We tested 10% and saw more stinging, not better results.",
    pairsWith: ["gel-cleanser", "ceramide-cream"],
  },
  {
    slug: "hyaluronic-2-b5",
    code: "F03",
    name: "Hyaluronic 2% + B5",
    active: "Hyaluronic",
    strength: "2%",
    category: "serum",
    price: 22,
    size: "30 ml",
    pack: "dropper",
    glass: "frost",
    tagline: "Three sizes of hyaluronic acid for skin that feels plump all day.",
    description:
      "A 2% blend of low, medium and high weight hyaluronic acid with vitamin B5. Skin feels bouncy and comfortable, and looks smoother as it holds water.",
    numbers: [
      { label: "Hyaluronic blend", value: "2.0%" },
      { label: "Panthenol (B5)", value: "1.0%" },
      { label: "pH", value: "6.5" },
    ],
    batch: { id: "2610-D", made: "28 Oct 2026", tested: "4 Nov 2026" },
    texture: "Slip gel, no stickiness",
    howToUse:
      "Two to three drops on damp skin, then seal it in with moisturiser. Morning and evening.",
    inci: "Aqua, Sodium Hyaluronate, Hydrolyzed Sodium Hyaluronate, Sodium Hyaluronate Crosspolymer, Panthenol, Pentylene Glycol, Propanediol, Phenoxyethanol, Ethylhexylglycerin.",
    wontDo: "On its own it won't stop skin feeling dry in winter. Always follow with F05.",
    pairsWith: ["ceramide-cream", "squalane-oil"],
  },
  {
    slug: "vitamin-c-10",
    code: "F04",
    name: "Vitamin C 10% Serum",
    active: "Ethyl Ascorbic",
    strength: "10%",
    category: "serum",
    price: 32,
    size: "30 ml",
    pack: "dropper",
    glass: "amber",
    tagline: "A stable vitamin C for a brighter, more even-looking glow.",
    description:
      "10% ethyl ascorbic acid, a vitamin C that stays stable in water, in amber glass that keeps light out. Skin looks brighter and more even with daily use.",
    numbers: [
      { label: "Ethyl Ascorbic Acid", value: "10.0%" },
      { label: "Ferulic Acid", value: "0.5%" },
      { label: "pH", value: "4.8" },
    ],
    batch: { id: "2611-C", made: "8 Nov 2026", tested: "15 Nov 2026" },
    texture: "Light serum, faint warmth on application",
    howToUse:
      "Three drops every morning on clean skin, before moisturiser and your usual sunscreen.",
    inci: "Aqua, 3-O-Ethyl Ascorbic Acid, Propanediol, Glycerin, Ferulic Acid, Sodium Hyaluronate, Tocopherol, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.",
    wontDo: "It is not a sunscreen. Wear one over it every morning.",
    pairsWith: ["hyaluronic-2-b5", "ceramide-cream"],
  },
  {
    slug: "ceramide-cream",
    code: "F05",
    name: "Ceramide 3% Barrier Cream",
    active: "Ceramides",
    strength: "3%",
    category: "moisturise",
    price: 28,
    size: "50 ml",
    pack: "jar",
    glass: "white",
    tagline: "A rich, fast-sinking cream for skin that feels tight or rough.",
    description:
      "Three ceramides with cholesterol and fatty acids in the ratio skin is made of. It sinks in quickly and leaves skin soft, smooth and comfortable until the evening.",
    numbers: [
      { label: "Ceramide complex", value: "3.0%" },
      { label: "Squalane", value: "5.0%" },
      { label: "pH", value: "5.5" },
    ],
    batch: { id: "2610-F", made: "30 Oct 2026", tested: "6 Nov 2026" },
    texture: "Rich cream, soft matte finish",
    howToUse:
      "A pea-sized amount over serums, morning and evening. Add a second layer on dry patches.",
    inci: "Aqua, Squalane, Glycerin, Cetearyl Alcohol, Caprylic/Capric Triglyceride, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Sodium Lauroyl Lactylate, Carbomer, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.",
    wontDo: "It's a moisturiser, nothing more. For oily skin in summer, one layer at night is plenty.",
    pairsWith: ["niacinamide-5", "hyaluronic-2-b5"],
  },
  {
    slug: "squalane-oil",
    code: "F06",
    name: "Squalane 100% Oil",
    active: "Squalane",
    strength: "100%",
    category: "moisturise",
    price: 20,
    size: "30 ml",
    pack: "dropper",
    glass: "frost",
    tagline: "One ingredient, plant-derived, weightless on skin and hair.",
    description:
      "Pure squalane from sugarcane. It feels like nothing on the skin, leaves a soft finish, and also works on dry hair ends and cuticles.",
    numbers: [
      { label: "Squalane", value: "100%" },
      { label: "Ingredients", value: "1" },
      { label: "Fragrance", value: "0%" },
    ],
    batch: { id: "2611-E", made: "10 Nov 2026", tested: "17 Nov 2026" },
    texture: "Dry oil, no shine after a minute",
    howToUse:
      "Two drops as the last step at night, or mixed into your moisturiser. A drop on dry hair ends.",
    inci: "Squalane.",
    wontDo: "It won't add moisture on its own. Put it over a water-based serum.",
    pairsWith: ["hyaluronic-2-b5", "gel-cleanser"],
  },
  {
    slug: "daily-three",
    code: "S01",
    name: "The Daily Three",
    active: "Routine set",
    strength: "3 steps",
    category: "set",
    price: 62,
    size: "F01 + F02 + F05",
    pack: "jar",
    glass: "white",
    tagline: "Cleanser, niacinamide and barrier cream. The whole routine, $8 less.",
    description:
      "The three formulas most people start with: F01 Gel Cleanser, F02 Niacinamide 5% Serum and F05 Ceramide 3% Barrier Cream, at full size, in one box.",
    numbers: [
      { label: "Formulas", value: "3" },
      { label: "Full size", value: "Yes" },
      { label: "You save", value: "$8" },
    ],
    batch: { id: "Per item", made: "See each formula", tested: "See each formula" },
    texture: "Gel, water-gel, rich cream",
    howToUse:
      "Cleanse with F01, three drops of F02, then F05. Morning and evening. Sunscreen in the morning.",
    inci: "See each formula's page for its full ingredient list.",
    wontDo: "It doesn't include sunscreen. Keep wearing yours.",
    pairsWith: ["vitamin-c-10", "squalane-oil"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(usd: number): string {
  return `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`;
}

/** Words a cosmetic may not use: they describe treating a condition, which makes it a drug claim. */
export const BANNED_CLAIM_WORDS = [
  "treat",
  "treats",
  "treatment",
  "cure",
  "cures",
  "heal",
  "heals",
  "healing",
  "acne",
  "eczema",
  "rosacea",
  "psoriasis",
  "dermatitis",
  "anti-inflammatory",
  "inflammation",
  "prevent",
  "prevents",
  "repair",
  "repairs",
  "medical",
  "clinically proven",
  "prescription",
  "spf",
];
