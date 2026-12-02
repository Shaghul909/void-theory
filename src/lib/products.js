/**
 * VOID THEORY — Single source of truth for all product data.
 *
 * All pages (homepage, collection pages, product detail, search)
 * import from here. When a product changes, only this file changes.
 */

export const PRODUCTS = {
  khuwaaish: {
    id: "khuwaaish",
    slug: "khuwaaish",
    name: "Khuwaaish Box-Fit T-Shirt",
    price: 2399,
    category: "THE URDU SERIES",
    collection: "t-shirts",
    color: "Black",
    cardImage: "/images/khuwaaish-back.png",
    images: [
      "/images/khuwaaish-back.png",
      "/images/khuwaaish-front.png",
    ],
    description:
      "A statement piece inspired by Urdu expression, culture and identity. Featuring distinctive artwork on the back, designed to carry meaning beyond the ordinary.",
    keywords: [
      "t-shirt",
      "t-shirts",
      "shirt",
      "tee",
      "urdu series",
      "khuwaaish",
      "graphic",
      "box fit",
    ],
  },

  sabr: {
    id: "sabr",
    slug: "sabr",
    name: "Sabr Box-Fit T-Shirt",
    price: 2399,
    category: "THE URDU SERIES",
    collection: "t-shirts",
    color: "Black",
    cardImage: "/images/sabr-back.png",
    images: [
      "/images/sabr-back.png",
      "/images/sabr-front.png",
    ],
    description:
      "A graphic box-fit T-shirt inspired by patience, expression and the beauty of Urdu culture. Featuring a monochrome artistic design on the back.",
    keywords: [
      "t-shirt",
      "t-shirts",
      "shirt",
      "tee",
      "urdu series",
      "sabr",
      "graphic",
      "box fit",
    ],
  },

  memories: {
    id: "memories",
    slug: "memories",
    name: "Currency of Memories Hoodie",
    price: 2899,
    category: "HOODIE COLLECTION",
    collection: "hoodies",
    color: "Bottle Green",
    cardImage: "/images/memories-front.png",
    images: [
      "/images/memories-front.png",
      "/images/memories-back.png",
    ],
    description:
      "The Currency of Memories Hoodie from VOID THEORY, featuring the brand logo on the front and Bad Ideas Good Stories artwork on the back.",
    keywords: [
      "hoodie",
      "hoodies",
      "sweatshirt",
      "currency",
      "memories",
      "bottle green",
      "green",
    ],
  },

  "grey-fleece": {
    id: "grey-fleece",
    slug: "grey-fleece",
    name: "Grey Fleece Hoodie",
    price: 2499,
    category: "HOODIE COLLECTION",
    collection: "hoodies",
    color: "Grey / Black",
    cardImage: "/images/grey-fleece-front.png",
    images: [
      "/images/grey-fleece-front.png",
      "/images/grey-fleece-back.png",
    ],
    description:
      "The Grey Fleece Hoodie from VOID THEORY, featuring a clean colour-block design and signature branding.",
    keywords: [
      "hoodie",
      "hoodies",
      "sweatshirt",
      "fleece",
      "grey",
      "gray",
      "colour block",
    ],
  },
};

/** All products as an array, in display order. */
export const ALL_PRODUCTS = Object.values(PRODUCTS);

/** Only t-shirts. */
export const TSHIRTS = ALL_PRODUCTS.filter(
  (p) => p.collection === "t-shirts"
);

/** Only hoodies. */
export const HOODIES = ALL_PRODUCTS.filter(
  (p) => p.collection === "hoodies"
);
