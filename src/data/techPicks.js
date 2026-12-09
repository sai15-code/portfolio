import { inspectAmazonLink } from "./amazonLinks.js";
import { getTemporaryProductLink } from "./amazonConfig.js";

// Edit these product objects to manage the collection.
// Use only authorized images; keep individual affiliateUrl empty until approved.
export const techPicks = [
  {
    "id": "b0dgjll7v1",
    "asin": "B0DGJLL7V1",
    "brand": "Apple",
    "name": "AirPods 4",
    "category": "Wireless Earbuds",
    "description": "Open-fit earbuds for lectures, calls and commuting with an iPhone.",
    "features": [
      "Open-fit design",
      "USB-C charging case"
    ],
    "researchSource": "https://www.apple.com/in/airpods-4/",
    "amazonUrl": "https://www.amazon.in/dp/B0DGJLL7V1",
    "affiliateUrl": "",
    "active": false,
    "featured": true,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "earbuds"
  },
  {
    "id": "b0fmdl81gs",
    "asin": "B0FMDL81GS",
    "brand": "OnePlus",
    "name": "Nord Buds 3r",
    "category": "Wireless Earbuds",
    "description": "An affordable pair for switching between a phone and laptop.",
    "features": [
      "Dual-device connectivity",
      "Two-mic calling"
    ],
    "researchSource": "https://www.amazon.in/OnePlus-Playback-Translation-Dual-Device-Connectivity/dp/B0FMDL81GS",
    "amazonUrl": "https://www.amazon.in/dp/B0FMDL81GS",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "earbuds"
  },
  {
    "id": "b09jszykyr",
    "asin": "B09JSZYKYR",
    "brand": "Redragon",
    "name": "K617 Fizz",
    "category": "Mechanical Keyboards",
    "description": "A compact wired board that frees up mouse space.",
    "features": [
      "60% layout",
      "USB-C wired connection"
    ],
    "researchSource": "https://www.amazon.in/Redragon-K617-Keyboard-Mechanical-Supported/dp/B09JSZYKYR",
    "amazonUrl": "https://www.amazon.in/dp/B09JSZYKYR",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "keyboard"
  },
  {
    "id": "b0b39g23cw",
    "asin": "B0B39G23CW",
    "brand": "Logitech",
    "name": "MX Mechanical Mini",
    "category": "Mechanical Keyboards",
    "description": "A compact keyboard for typing across a laptop and desktop.",
    "features": [
      "Low-profile mechanical switches",
      "Multi-device switching"
    ],
    "researchSource": "https://www.logitech.com/en-in/shop/p/mx-mechanical",
    "amazonUrl": "https://www.amazon.in/dp/B0B39G23CW",
    "affiliateUrl": "",
    "active": false,
    "featured": true,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "keyboard"
  },
  {
    "id": "logitech-m331",
    "asin": "B01MQ2A86A",
    "brand": "Logitech",
    "name": "M331 Silent Plus",
    "category": "Wireless & Gaming Mice",
    "description": "A quiet mouse for libraries and shared desks.",
    "features": [
      "Quiet clicks",
      "USB receiver"
    ],
    "researchSource": "https://www.logitech.com/en-in/shop/p/m331-silent-plus-mouse",
    "amazonUrl": "https://www.amazon.in/dp/B01MQ2A86A",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Logitech_M331_Silent_Mouse.jpg/960px-Logitech_M331_Silent_Mouse.jpg",
    "imageStatus": "licensed-photo",
    "illustration": "mouse",
    "imageSource": "https://commons.wikimedia.org/wiki/File:Logitech_M331_Silent_Mouse.jpg",
    "imageAuthor": "Basana Saha",
    "imageLicense": "CC BY-SA 4.0",
    "imageLicenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "imageAlt": "Logitech M331 Silent wireless mouse"
  },
  {
    "id": "b07g98h6pm",
    "asin": "B07G98H6PM",
    "brand": "Logitech G",
    "name": "G304 LIGHTSPEED",
    "category": "Wireless & Gaming Mice",
    "description": "A wireless gaming mouse that also works for everyday pointing.",
    "features": [
      "LIGHTSPEED wireless",
      "Programmable buttons"
    ],
    "researchSource": "https://www.logitechg.com/en-in/shop/p/g304-lightspeed-wireless-gaming-mouse.910-005284",
    "amazonUrl": "https://www.amazon.in/dp/B07G98H6PM",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "mouse"
  },
  {
    "id": "sony-wh-ch520",
    "asin": "B0BS1PRC4L",
    "brand": "Sony",
    "name": "WH-CH520",
    "category": "Wireless Headphones",
    "description": "Light on-ear headphones for classes and everyday listening.",
    "features": [
      "Bluetooth multipoint",
      "Built-in microphone"
    ],
    "researchSource": "https://www.sony.co.in/headphones/products/wh-ch520",
    "amazonUrl": "https://www.amazon.in/dp/B0BS1PRC4L",
    "affiliateUrl": "",
    "active": true,
    "featured": true,
    "image": "/images/tech-picks/headphones-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b0f3pqhwtz",
    "asin": "B0F3PQHWTZ",
    "brand": "Sony",
    "name": "WH-1000XM6",
    "category": "Wireless Headphones",
    "description": "Over-ear headphones for concentrating in noisy spaces.",
    "features": [
      "Active noise cancellation",
      "Foldable design"
    ],
    "researchSource": "https://www.sony.co.in/headphones/products/wh-1000xm6",
    "amazonUrl": "https://www.amazon.in/dp/B0F3PQHWTZ",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "/images/tech-picks/headphones-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b0dfcqs6tv",
    "asin": "B0DFCQS6TV",
    "brand": "Portronics",
    "name": "My Buddy K11 Pro",
    "category": "Laptop Stands",
    "description": "Raises a laptop screen when you use a separate keyboard.",
    "features": [
      "Adjustable height",
      "Rotating base"
    ],
    "researchSource": "https://www.amazon.in/Portronics-Rotation-Adjustable-Improves-Ventilation/dp/B0DFCQS6TV",
    "amazonUrl": "https://www.amazon.in/dp/B0DFCQS6TV",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "/images/tech-picks/laptop-stand-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b0h4v23bvf",
    "asin": "B0H4V23BVF",
    "brand": "Amkette",
    "name": "Ergo Hi-Rise 360 V2",
    "category": "Laptop Stands",
    "description": "A desk riser for repositioning a laptop between tasks.",
    "features": [
      "Rotating base",
      "Built-in phone holder"
    ],
    "researchSource": "https://www.amazon.in/Amkette-Hi-Rise-Rotating-Ergonomic-Anti-Slip/dp/B0H4V23BVF",
    "amazonUrl": "https://www.amazon.in/dp/B0H4V23BVF",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "/images/tech-picks/laptop-stand-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b09vdrrxz5",
    "asin": "B09VDRRXZ5",
    "brand": "Portronics",
    "name": "Mport 51",
    "category": "USB-C Hubs",
    "description": "Adds wired networking and a display connection to a compatible laptop.",
    "features": [
      "Ethernet port",
      "HDMI output"
    ],
    "researchSource": "https://support.portronics.com/support/solutions/articles/17000155045-portronics-mport-51-complete-guide",
    "amazonUrl": "https://www.amazon.in/dp/B09VDRRXZ5",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "hub"
  },
  {
    "id": "b087qzvqjx",
    "asin": "B087QZVQJX",
    "brand": "Anker",
    "name": "555 USB-C Hub (8-in-1)",
    "category": "USB-C Hubs",
    "description": "Connects desk peripherals and media cards through one hub.",
    "features": [
      "SD and microSD readers",
      "HDMI and Ethernet"
    ],
    "researchSource": "https://www.anker.com/products/a8383",
    "amazonUrl": "https://www.amazon.in/dp/B087QZVQJX",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "hub"
  },
  {
    "id": "xiaomi-power-bank-4i",
    "asin": "B0DCNZGW36",
    "brand": "Xiaomi",
    "name": "Power Bank 4i 20000mAh",
    "category": "Power Banks",
    "description": "A portable backup for long days away from a socket.",
    "features": [
      "20,000 mAh rated capacity",
      "Up to 33W charging"
    ],
    "researchSource": "https://www.mi.com/in/product/xiaomi-power-bank-4i-20000mah-33w-sonic-charge/specs/",
    "amazonUrl": "https://www.amazon.in/dp/B0DCNZGW36",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "/images/tech-picks/power-bank-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b0fhwg1rzq",
    "asin": "B0FHWG1RZQ",
    "brand": "boAt",
    "name": "Energyshroom PB400 Turbo X",
    "category": "Power Banks",
    "description": "A backup battery with outputs for several devices.",
    "features": [
      "20,000 mAh rated capacity",
      "Three output ports"
    ],
    "researchSource": "https://www.amazon.in/boAt-Energyshroom-Charging-Protection-Supports/dp/B0FHWG1RZQ",
    "amazonUrl": "https://www.amazon.in/dp/B0FHWG1RZQ",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "/images/tech-picks/power-bank-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "samsung-25w",
    "asin": "B0DR9PYPZH",
    "brand": "Samsung",
    "name": "EP-T2510 25W USB-C Adapter",
    "category": "Fast Chargers",
    "description": "A compact charger for a compatible phone or tablet.",
    "features": [
      "25W rated output",
      "USB-C cable included"
    ],
    "researchSource": "https://www.samsung.com/in/mobile-accessories/25w-power-adapter-white-ep-t2510xwngin/",
    "amazonUrl": "https://www.amazon.in/dp/B0DR9PYPZH",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "/images/tech-picks/usb-charger-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b0h6lysp9r",
    "asin": "B0H6LYSP9R",
    "brand": "Portronics",
    "name": "Adapto 65B",
    "category": "Fast Chargers",
    "description": "A multiport charger for a compatible USB-C laptop and accessories.",
    "features": [
      "Up to 65W output",
      "Two USB-C ports and one USB-A"
    ],
    "researchSource": "https://www.portronics.com/products/adapto-65b",
    "amazonUrl": "https://www.amazon.in/dp/B0H6LYSP9R",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "/images/tech-picks/usb-charger-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b0dgxtcrkh",
    "asin": "B0DGXTCRKH",
    "brand": "Noise",
    "name": "ColorFit Pro 6",
    "category": "Smartwatches",
    "description": "A watch for checking activity and notifications at a glance.",
    "features": [
      "AMOLED display",
      "Bluetooth calling"
    ],
    "researchSource": "https://www.gonoise.com/products/noise-colorfit-pro-6-smart-watch",
    "amazonUrl": "https://www.amazon.in/dp/B0DGXTCRKH",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "watch"
  },
  {
    "id": "b0fdqkrgzd",
    "asin": "B0FDQKRGZD",
    "brand": "Samsung",
    "name": "Galaxy Watch8 40mm Bluetooth",
    "category": "Smartwatches",
    "description": "A Wear OS watch for Android users who track outdoor workouts.",
    "features": [
      "Dual-frequency GPS",
      "Sapphire crystal"
    ],
    "researchSource": "https://www.samsung.com/in/watches/galaxy-watch/galaxy-watch8/",
    "amazonUrl": "https://www.amazon.in/dp/B0FDQKRGZD",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "watch"
  },
  {
    "id": "sandisk-portable-ssd",
    "asin": "B0C5JQ68FY",
    "brand": "SanDisk",
    "name": "Portable SSD 1TB (SDSSDE30)",
    "category": "Portable SSDs",
    "description": "External storage for projects that have outgrown a laptop drive.",
    "features": [
      "1TB capacity",
      "USB 3.2 Gen 2"
    ],
    "researchSource": "https://www.sandisk.com/products/ssd/external-ssd/sandisk-usb-3-2-ssd?sku=SDSSDE30-1T00-G26",
    "amazonUrl": "https://www.amazon.in/dp/B0C5JQ68FY",
    "affiliateUrl": "",
    "active": true,
    "featured": true,
    "image": "/images/tech-picks/portable-ssd-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b09yhq3yz5",
    "asin": "B09YHQ3YZ5",
    "brand": "Samsung",
    "name": "T7 Shield Portable SSD 1TB",
    "category": "Portable SSDs",
    "description": "A rugged drive for carrying large project files.",
    "features": [
      "1TB capacity",
      "IP65 dust and water resistance"
    ],
    "researchSource": "https://www.samsung.com/in/memory-storage/portable-ssd/t7-shield-1tb-black-external-storage-nvme-1050-mb-s-mu-pe1t0s-ww/",
    "amazonUrl": "https://www.amazon.in/dp/B09YHQ3YZ5",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "/images/tech-picks/portable-ssd-illustration.jpg",
    "imageStatus": "illustration",
    "illustration": ""
  },
  {
    "id": "b08dkq3jg1",
    "asin": "B08DKQ3JG1",
    "brand": "Quntis",
    "name": "41 cm Monitor Light Bar",
    "category": "Monitor Light Bars",
    "description": "A clip-on task light that keeps the desk surface clear.",
    "features": [
      "USB powered",
      "Adjustable brightness and colour temperature"
    ],
    "researchSource": "https://www.desertcart.in/products/234853855-quntis-41cm-wireless-monitor-light-bar-remote-and-touch-control",
    "amazonUrl": "https://www.amazon.in/dp/B08DKQ3JG1",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "light"
  },
  {
    "id": "b0dk59ykrs",
    "asin": "B0DK59YKRS",
    "brand": "BenQ",
    "name": "ScreenBar Halo 2",
    "category": "Monitor Light Bars",
    "description": "A monitor light with rear illumination for evening work.",
    "features": [
      "Front and rear lighting",
      "Wireless controller"
    ],
    "researchSource": "https://www.benq.com/en-in/lighting/monitor-light/screenbar-halo-2.html",
    "amazonUrl": "https://www.amazon.in/dp/B0DK59YKRS",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "light"
  },
  {
    "id": "b07n8rq6w7",
    "asin": "B07N8RQ6W7",
    "brand": "Portronics",
    "name": "MODESK Phone Stand",
    "category": "Desk Accessories",
    "description": "Keeps a phone propped up beside your screen for calls.",
    "features": [
      "Angled cradle",
      "Desktop placement"
    ],
    "researchSource": "https://www.amazon.in/dp/B07N8RQ6W7",
    "amazonUrl": "https://www.amazon.in/dp/B07N8RQ6W7",
    "affiliateUrl": "",
    "active": true,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "desk"
  },
  {
    "id": "b09k39cd15",
    "asin": "B09K39CD15",
    "brand": "Logitech",
    "name": "Studio Series Desk Mat",
    "category": "Desk Accessories",
    "description": "A single mat for the keyboard and mouse on a shared surface.",
    "features": [
      "Spill-resistant surface",
      "Non-slip base"
    ],
    "researchSource": "https://www.amazon.in/Logitech-Desk-Mat-Multifunctional-Spill-Resistant/dp/B09K39CD15",
    "amazonUrl": "https://www.amazon.in/dp/B09K39CD15",
    "affiliateUrl": "",
    "active": false,
    "featured": false,
    "image": "",
    "imageStatus": "illustration",
    "illustration": "desk"
  }
];

export const techCategories = [...new Set(techPicks.filter(p => p.active).map(p => p.category))];

export function getProductLink(product, { temporaryLink = getTemporaryProductLink() } = {}) {
  const supplied = inspectAmazonLink(product.affiliateUrl, { expectedAsin: product.asin, requireTracking: true });
  if (supplied) return { href: supplied.href, affiliate: true };
  if (temporaryLink) return temporaryLink;
  return { href: product.amazonUrl, affiliate: false };
}
