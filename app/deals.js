// FridayFinds deal data — 16 real Black Friday deals, each price read on
// 28 November 2026 from the store's own product page or from a deals
// roundup that names the store (see `source` on every deal).
// Prices are USD. `sale` and `usual` are the numbers the store showed;
// the discount is computed from them, never typed in by hand.

export const CHECKED_AT = "28 Nov 2026, 16:00 WIB";

export const DEALS = [
  {
    id: "hisense-qd5-98",
    name: "Hisense 98-inch QD5 Hi-QLED 4K Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 799.99,
    usual: 2499.99,
    url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580",
    source: "Best Buy product page, read live 28 Nov 2026",
    verdict: "true-low",
    verdictNote: "Doorbuster: $1,700 off, the deepest TV cut we found. Ends tonight, 28 Nov.",
    ends: "Ends tonight"
  },
  {
    id: "lg-c6-65",
    name: "LG 65-inch C6 OLED evo AI 4K Smart TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 1399.99,
    usual: 2699.99,
    url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112",
    source: "Best Buy product page, read live 28 Nov 2026",
    verdict: "strong",
    verdictNote: "$1,300 off a flagship OLED, plus a free $100 e-gift card.",
    ends: "Ends 28 Nov"
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    store: "Best Buy",
    category: "Audio",
    sale: 169.99,
    usual: 398.0,
    url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727",
    source: "Best Buy product page, read live 28 Nov 2026",
    verdict: "true-low",
    verdictNote: "Doorbuster: $228 off the best-selling noise-cancelling headphones. Ends tonight.",
    ends: "Ends tonight"
  },
  {
    id: "iphone-air",
    name: "Apple iPhone Air 256GB (Unlocked) — Space Black",
    store: "Best Buy",
    category: "Phones",
    sale: 799.99,
    usual: 1099.99,
    url: "https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2",
    source: "Best Buy product page, read live 28 Nov 2026",
    verdict: "strong",
    verdictNote: "$300 off unlocked; $699.99 with Verizon or AT&T activation.",
    ends: "Ends 28 Nov"
  },
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3 with Active Noise Cancellation",
    store: "Amazon",
    category: "Audio",
    sale: 149.0,
    usual: 249.0,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    source: "The Shortcut Black Friday deals (checked 27 Nov); 9to5Toys via BeeBulletin, 28 Nov",
    verdict: "true-low",
    verdictNote: "Lowest price ever for AirPods Pro 3, per 9to5Toys. Also $149 at Walmart, $149.99 at Best Buy.",
    ends: "Through 30 Nov"
  },
  {
    id: "galaxy-s26-ultra",
    name: "Samsung Galaxy S26 Ultra 256GB",
    store: "Amazon",
    category: "Phones",
    sale: 949.99,
    usual: 1399.99,
    url: "https://www.amazon.com/dp/B0G4SX6C1G",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "strong",
    verdictNote: "$450 off Samsung's flagship phone.",
    ends: "Through 30 Nov"
  },
  {
    id: "fire-stick-4k",
    name: "Amazon Fire TV Stick 4K",
    store: "Amazon",
    category: "Smart Home",
    sale: 19.99,
    usual: 59.99,
    url: "https://www.amazon.com/dp/B0G4XRP464",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "true-low",
    verdictNote: "Two-thirds off; no Prime membership needed for the deal.",
    ends: "Through 30 Nov"
  },
  {
    id: "dualsense-edge",
    name: "PlayStation DualSense Edge Wireless Controller",
    store: "Amazon",
    category: "Gaming",
    sale: 169.0,
    usual: 199.99,
    url: "https://www.amazon.com/dp/B0BSYFB99D",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "decent",
    verdictNote: "A real cut on the pro controller, but only $31 off.",
    ends: "Through 30 Nov"
  },
  {
    id: "echo-studio",
    name: "Amazon Echo Studio Smart Speaker",
    store: "Amazon",
    category: "Audio",
    sale: 159.99,
    usual: 219.99,
    url: "https://www.amazon.com/dp/B0DMQ1QMVV",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "decent",
    verdictNote: "$60 off Amazon's best-sounding Echo.",
    ends: "Through 30 Nov"
  },
  {
    id: "echo-time",
    name: "Amazon Echo Time",
    store: "Amazon",
    category: "Smart Home",
    sale: 99.99,
    usual: 199.99,
    url: "https://www.amazon.com/dp/B0FRPDXJYC",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "strong",
    verdictNote: "Half price — $100 off.",
    ends: "Through 30 Nov"
  },
  {
    id: "switch2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Walmart",
    category: "Gaming",
    sale: 499.0,
    usual: 549.99,
    url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov); Nintendo.com via BeeBulletin, 28 Nov",
    verdict: "routine",
    verdictNote: "Only $50 off (9%). The bundle's first discount — but a small one, so don't rush.",
    ends: "Through 5 Dec"
  },
  {
    id: "quest-3s",
    name: "Meta Quest 3S 128GB VR Headset",
    store: "Walmart",
    category: "Gaming",
    sale: 297.0,
    usual: 349.99,
    url: "https://www.walmart.com/ip/17134772732",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "decent",
    verdictNote: "$53 off the entry VR headset.",
    ends: "Through 29 Nov"
  },
  {
    id: "dualsense",
    name: "PlayStation DualSense Wireless Controller",
    store: "Walmart",
    category: "Gaming",
    sale: 54.0,
    usual: 74.99,
    url: "https://www.walmart.com/ip/18248000428",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "decent",
    verdictNote: "28% off the standard PS5 controller.",
    ends: "Through 29 Nov"
  },
  {
    id: "onn-tv-43",
    name: "onn 43-inch 1080p Smart TV",
    store: "Walmart",
    category: "TVs",
    sale: 89.0,
    usual: 178.0,
    url: "https://www.walmart.com/ip/20232568012",
    source: "The Shortcut Black Friday deals (prices checked 27 Nov 2026)",
    verdict: "strong",
    verdictNote: "Half price — a solid second-room TV for $89.",
    ends: "Through 29 Nov"
  },
  {
    id: "ipad-a16",
    name: "Apple iPad (A16) 11-inch Wi-Fi (2025)",
    store: "Target",
    category: "Computing",
    sale: 379.99,
    usual: 449.99,
    url: "https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-2025-11th-generation/-/A-94651515",
    source: "Target product page, read live 28 Nov 2026",
    verdict: "decent",
    verdictNote: "$70 off the base iPad; the cheapest current iPad.",
    ends: "Through 29 Nov"
  },
  {
    id: "macbook-neo",
    name: "Apple MacBook Neo (A18 Pro, 2026) 256GB Laptop",
    store: "Target",
    category: "Computing",
    sale: 649.99,
    usual: 699.99,
    url: "https://www.target.com/p/apple-macbook-neo-a18-pro-2026-laptop/-/A-95288385",
    source: "Target product page, read live 28 Nov 2026",
    verdict: "routine",
    verdictNote: "Only $50 off (7%) on a brand-new laptop — a small cut, not a doorbuster.",
    ends: "Through 29 Nov"
  }
];

export const VERDICT_LABELS = {
  "true-low": "True low",
  "strong": "Strong deal",
  "decent": "Decent deal",
  "routine": "Routine sale"
};

export const CATEGORIES = ["TVs", "Audio", "Phones", "Gaming", "Smart Home", "Computing"];
export const STORES = ["Best Buy", "Amazon", "Walmart", "Target"];
