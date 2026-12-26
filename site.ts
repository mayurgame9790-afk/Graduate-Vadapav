import heroImage from "@/assets/hero.jpg.asset.json";
import aboutImage from "@/assets/about.jpg.asset.json";
import food1 from "@/assets/food-1.jpg.asset.json";
import food2 from "@/assets/food-2.jpg.asset.json";
import food3 from "@/assets/food-3.jpg.asset.json";
import food4 from "@/assets/food-4.jpg.asset.json";
import food5 from "@/assets/food-5.jpg.asset.json";
import food6 from "@/assets/food-6.jpg.asset.json";

/** Everything the restaurant owner supplies lives here, so it can be swapped in one place. */

const PHONE_DISPLAY = "089835 86834";
const PHONE_INTL = "918983586834";
const MAPS_QUERY = encodeURIComponent("Graduate Vadapav, Gangapur Road, Opposite KBT Circle, Nashik");

export const site = {
  name: "Graduate Vadapav",
  area: "Gangapur Road, Nashik",
  addressLines: [
    "Gangapur Road, Opposite KBT Circle,",
    "Next to Thunder Point, Thatte Nagar,",
    "Nashik, Maharashtra 422005",
  ],
  phoneDisplay: PHONE_DISPLAY,
  callHref: `tel:+${PHONE_INTL}`,
  whatsappHref: `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(
    "Hello Graduate Vadapav, I have an enquiry.",
  )}`,
  // Exact link supplied by the owner. Always opened in a new tab, never embedded.
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Graduate+Vadapav,+Gangapur+Road,+Nashik,+Maharashtra+422005",
  reviewsHref: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`,
  rating: { value: 4.4, outOf: 5, count: 226 },
  images: { hero: heroImage.url, about: aboutImage.url },
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
] as const;

export type MenuItem = { name: string; note: string; price: string; image: string };
export type MenuCategory = { id: string; label: string; items: MenuItem[] };

/**
 * PLACEHOLDER MENU. Names, categories and prices are stand-ins until the real menu is supplied.
 * Never replace these with guessed dishes or prices.
 */
const placeholder = (label: string, n: number, image: string): MenuItem => ({
  name: `${label} Item ${String(n).padStart(2, "0")}`,
  note: "Item name and description to be added.",
  price: "₹ —",
  image,
});

export const menuCategories: MenuCategory[] = [
  {
    id: "vada-pav",
    label: "Vada Pav",
    items: [
      placeholder("Vada Pav", 1, food1.url),
      placeholder("Vada Pav", 2, food6.url),
      placeholder("Vada Pav", 3, food5.url),
    ],
  },
  {
    id: "category-2",
    label: "Category Two",
    items: [
      placeholder("Category Two", 1, food2.url),
      placeholder("Category Two", 2, food3.url),
      placeholder("Category Two", 3, aboutImage.url),
    ],
  },
  {
    id: "category-3",
    label: "Category Three",
    items: [
      placeholder("Category Three", 1, food4.url),
      placeholder("Category Three", 2, food1.url),
      placeholder("Category Three", 3, food6.url),
    ],
  },
];

/** PLACEHOLDER GALLERY. Temporary photography until the restaurant's own photos arrive. */
export const galleryImages = [
  { src: food6.url, alt: "A row of freshly made vada pav on a tray", span: "col-span-2 row-span-2" },
  { src: food2.url, alt: "Golden batata vada lifted from hot oil", span: "row-span-2" },
  { src: food5.url, alt: "A paper-wrapped vada pav held up on a night street", span: "row-span-2" },
  { src: food1.url, alt: "A vada pav cut open to show the potato filling", span: "" },
  { src: food4.url, alt: "A glass of hot chai beside a vada pav", span: "" },
  { src: food3.url, alt: "Bowls of green, garlic and tamarind chutney", span: "col-span-2" },
] as const;
