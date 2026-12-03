// Product data. `image` entries under /images/catalogue and /images/categories
// are real company photographs (catalogue scans and category hero shots).
// Entries marked `representative: true` are professional stock references
// used only where no company photograph exists yet — never presented as
// the company's own installation or project.

export const categories = [
  {
    slug: "tents-canopies",
    code: "01",
    name: "Tents & Canopies",
    description:
      "German hanger structures, pagoda canopies and pandal shamiyanas built to shelter weddings, receptions and large gatherings in every season.",
    heroImage: "/images/categories/tents-canopies-v2.webp",
    products: [
      { name: "German Hanger Tent", image: "/images/catalogue/page_31.webp" },
      { name: "Pagoda Tent Structure", image: "/images/catalogue/page_32.webp" },
      { name: "Pop-up Canopy", image: "/images/catalogue/page_33.webp", representative: true },
      { name: "Pipe Shamiyana", image: "/images/catalogue/page_32.webp" },
      { name: "Chinese Canopy", image: "/images/catalogue/page_33.webp", representative: true },
      { name: "Outdoor Tent Structures", image: "/images/rental/tent-rooftop-pagoda.webp" },
      { name: "Tent Framework Installation", image: "/images/rental/tent-framework-install.webp" },
    ],
  },
  {
    slug: "furniture-rentals",
    code: "02",
    name: "Furniture Rentals",
    description:
      "Carved puja chairs, banquet seating, Tiffany and Chiavari chairs, sofas, lounge furniture and brass pooja thali sets, finished to a premium standard for every kind of event.",
    heroImage: "/images/categories/furniture-rentals-v2.webp",
    products: [
      { name: "Puja Chair — Gold Carved", image: "/images/catalogue/page_01.webp" },
      { name: "Puja Chair — White Carved", image: "/images/catalogue/page_02.webp" },
      { name: "Carved Wooden Armchair", image: "/images/catalogue/page_12.webp" },
      { name: "White Tufted Armchair", image: "/images/catalogue/page_13.webp" },
      { name: "White Tufted Loveseat", image: "/images/catalogue/page_14.webp" },
      { name: "Gold Carved Chaise Lounge", image: "/images/catalogue/page_15.webp" },
      { name: "Gold & Silver Wedding Sofa", image: "/images/catalogue/page_16.webp" },
      { name: "Banquet Chair — Red & Gold", image: "/images/rental/banquet-chair-red-gold.webp" },
      { name: "Banquet Chair — Royal Blue & Gold", image: "/images/rental/banquet-chair-blue-gold.webp" },
      { name: "Chiavari Chair — Wood Finish", image: "/images/catalogue/page_22.webp" },
      { name: "Tiffany Chair — Resin", image: "/images/catalogue/page_23.webp" },
      { name: "Wedding Chair — Resin Folding", image: "/images/catalogue/page_24.webp" },
      { name: "Regular Plastic Chairs", image: "/images/rental/red-plastic-chair.webp" },
      { name: "Gold Chiavari Chairs — Event Seating", image: "/images/rental/gold-chiavari-event-seating.webp" },
      { name: "Chair Covers — Auditorium Seating", image: "/images/rental/auditorium-seating-chair-covers.webp" },
      { name: "White Chair Covers — Garden Setup", image: "/images/rental/white-cover-garden-setup.webp" },
      { name: "Lounge Sofas — Tent Setup", image: "/images/rental/lounge-sofa-tent-setup.webp" },
      { name: "Chair Cover with Sash", image: "/images/catalogue/page_28.webp" },
      { name: "Brass Pooja Thali & Chowki Set", image: "/images/catalogue/page_26.webp" },
    ],
  },
  {
    slug: "tables-dining-furniture",
    code: "03",
    name: "Tables & Dining Furniture",
    description:
      "Round and glass-top tables dressed with premium linen in a palette to match any décor, plus cake and buffet display furniture.",
    heroImage: "/images/categories/tables-dining-furniture-v2.webp",
    products: [
      { name: "Round Table — Black Skirting", image: "/images/catalogue/page_05.webp" },
      { name: "Round Tables — Red & White Setup", image: "/images/rental/round-table-red-white.webp" },
      { name: "Round Dining Tables — Tent Setup", image: "/images/rental/round-dining-tent.webp" },
      { name: "Long Banquet Dining Table", image: "/images/rental/long-banquet-dining-tent.webp" },
      { name: "Banquet Dining — Purple Runner Setup", image: "/images/rental/banquet-dining-purple.webp" },
      { name: "Round Table — Sky Blue & Black", image: "/images/catalogue/page_06.webp" },
      { name: "Round Table — Peach & Black", image: "/images/catalogue/page_07.webp" },
      { name: "Round Table — Sky Blue & White", image: "/images/catalogue/page_08.webp" },
      { name: "Glass-Top Rectangular Table", image: "/images/catalogue/page_09.webp" },
      { name: "Glass-Top Round Table", image: "/images/catalogue/page_10.webp" },
      { name: "Accent & Side Tables", image: "/images/catalogue/page_20.webp" },
      { name: "Table Skirting — Premium Linen", image: "/images/catalogue/page_29.webp" },
      { name: "Cake & Dessert Display Plinths", image: "/images/catalogue/page_35.webp" },
    ],
  },
  {
    slug: "stage-event-structures",
    code: "04",
    name: "Stage & Event Structures",
    description:
      "Stages, podiums, lecterns, ceremonial fixtures and queue management stanchions for inaugurations, receptions and premium venue events.",
    heroImage: "/images/categories/stage-event-structures-v2.webp",
    products: [
      { name: "Podium — Wood & Chrome", image: "/images/catalogue/page_03.webp" },
      { name: "Podium — Glass & Chrome", image: "/images/catalogue/page_19.webp" },
      { name: "Traditional Brass Inauguration Lamp", image: "/images/catalogue/page_04.webp" },
      { name: "Wedding & Dance Stages", image: "/images/rental/stage-tent-gold-backdrop.webp" },
      { name: "Queue Management Stanchion & Rope", image: "/images/catalogue/page_17.webp" },
    ],
  },
  {
    slug: "sound-lighting-cooling",
    code: "05",
    name: "Sound, Lighting & Cooling",
    description:
      "Outdoor mist-cooling fans for large shamiyanas and open-air venues, alongside sound and lighting equipment for every event scale.",
    heroImage: "/images/categories/sound-lighting-cooling-v3.webp",
    products: [
      { name: "Outdoor Mist Cooling Fan", image: "/images/catalogue/page_18.webp" },
      { name: "Heavy-Duty Mist Cooler", image: "/images/catalogue/page_25.webp" },
      {
        name: "Sound Systems",
        image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=1200&q=80",
        representative: true,
        external: true,
      },
      {
        name: "Event Lighting",
        image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80",
        representative: true,
        external: true,
      },
    ],
  },
  {
    slug: "catering-service-equipment",
    code: "06",
    name: "Catering & Service Equipment",
    description:
      "Serving and cooking essentials — from buffet chafing dishes and crockery to large cooking vessels — for weddings and large functions.",
    heroImage: "/images/categories/catering-service-equipment-v2.webp",
    products: [
      { name: "Gold Buffet Chafing Dishes", image: "/images/rental/gold-chafing-dishes.webp" },
      { name: "Stainless Steel Chafing Dishes", image: "/images/rental/steel-chafing-dishes.webp" },
      { name: "Plates & Cutlery Setup", image: "/images/rental/plates-cutlery-setup.webp" },
      { name: "Serving Bowls & Spoons", image: "/images/rental/serving-bowls-spoons.webp" },
      { name: "Serving Ladles", image: "/images/rental/serving-ladles.webp" },
      { name: "Large Cooking Vessels", image: "/images/rental/large-cooking-vessels.webp" },
      { name: "Bulk Cooking Pot", image: "/images/rental/bulk-cooking-pot.webp" },
    ],
  },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
