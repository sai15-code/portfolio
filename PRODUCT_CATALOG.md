# Tech Picks — ten-product review catalog

**Temporary link mode (8 December 2026):** at the owner's request all ten card buttons currently use `https://link.amazon/B00smMFmA`. A normal GET resolved it to the Amazon India homepage with `tag=beyonder00-21` (HTTP 200). Buttons say “Browse Amazon” and explicitly identify the general homepage destination and paid-link status. The individual affiliate fields below remain empty; ordinary product URLs are retained. Set `temporaryProductLinks: false` in `src/data/amazonConfig.js` to restore ordinary product buttons. An accepted individual affiliate URL takes priority over this temporary fallback.

Updated 8 December 2026. Exactly 10 products are in the active source file. Earlier products are saved in `research/tech-picks-previous-catalog.json` for reference and are not imported by the page.

## Research and image status

Product identities and Amazon ASINs were matched against Amazon India search-index listing results. Manufacturer sources below support the model information. Descriptions and recommendations are original editorial summaries, not manufacturer endorsements or hands-on reviews. Live stock and seller authenticity have not been verified.

**All ten cards now have images:** three licensed Wikimedia photographs and seven original AI-generated category illustrations approved by the owner. Each illustration visibly says “Illustration, not a product photo” and its details explain that design, ports, proportions and included items may differ. They are not exact depictions of the named models. Official Amazon imagery remains unavailable: no authorized Creators API access or Amazon-provided image URLs are configured. No unauthorized Amazon images were fetched or cached.

| Product | Brand | ASIN | Ordinary Amazon URL | Affiliate URL | Official information source | Photo status/source |
| --- | --- | --- | --- | --- | --- | --- |
| M331 Silent Plus Wireless Mouse | Logitech | B01MQ2A86A | https://www.amazon.in/dp/B01MQ2A86A |  | https://www.logitech.com/en-in/shop/p/m331-silent-plus-mouse | https://commons.wikimedia.org/wiki/File:Logitech_M331_Silent_Mouse.jpg (CC BY-SA 4.0) |
| K120 Wired Keyboard | Logitech | B006FEPRO4 | https://www.amazon.in/dp/B006FEPRO4 |  | https://www.logitech.com/en-us/shop/p/k120-usb-standard-computer | https://commons.wikimedia.org/wiki/File:Logitech_K120_Keyboard.jpg (CC BY-SA 4.0) |
| C270 HD Webcam | Logitech | B003PAOAWG | https://www.amazon.in/dp/B003PAOAWG |  | https://www.logitech.com/en-us/shop/p/c270-hd-webcam | https://commons.wikimedia.org/wiki/File:Webcam_on_computer_screen.jpg (CC BY 4.0) |
| WH-CH520 Wireless On-Ear Headphones | Sony | B0BS1PRC4L | https://www.amazon.in/dp/B0BS1PRC4L |  | https://www.sony.co.in/headphones/products/wh-ch520 | Original category illustration: `public/images/tech-picks/headphones-illustration.jpg` |
| My Buddy K Portable Laptop Stand | Portronics | B00EU6TXC6 | https://www.amazon.in/dp/B00EU6TXC6 |  | https://www.portronics.com/products/my-buddy-k | Original category illustration: `public/images/tech-picks/laptop-stand-illustration.jpg` |
| 1TB Portable SSD SDSSDE30-1T00-G26 | SanDisk | B0C5JQ68FY | https://www.amazon.in/dp/B0C5JQ68FY |  | https://www.sandisk.com/products/ssd/external-ssd/sandisk-usb-3-2-ssd?sku=SDSSDE30-1T00-G26 | Original category illustration: `public/images/tech-picks/portable-ssd-illustration.jpg` |
| Tapo P110 16A Wi-Fi Smart Plug | TP-Link | B0CH3N4D3X | https://www.amazon.in/dp/B0CH3N4D3X |  | https://www.tp-link.com/in/home-networking/smart-plug/tapo-p110/ | Original category illustration: `public/images/tech-picks/smart-plug-illustration.jpg` |
| Power Bank 4i 20000mAh 33W | Xiaomi | B0DCNZGW36 | https://www.amazon.in/dp/B0DCNZGW36 |  | https://www.mi.com/in/product/xiaomi-power-bank-4i-20000mah-33w-sonic-charge/specs/ | Original category illustration: `public/images/tech-picks/power-bank-illustration.jpg` |
| EP-T2510 25W USB-C Power Adapter with Cable | Samsung | B0DR9PYPZH | https://www.amazon.in/dp/B0DR9PYPZH |  | https://www.samsung.com/in/mobile-accessories/25w-power-adapter-white-ep-t2510xwngin/ | Original category illustration: `public/images/tech-picks/usb-charger-illustration.jpg` |
| FX-991ES Plus 2nd Edition Scientific Calculator | Casio | B0846D5CBP | https://www.amazon.in/dp/B0846D5CBP |  | https://www.casio.com/intl/scientific-calculators/product.FX-991ESPLUS-2/ | Original category illustration: `public/images/tech-picks/calculator-illustration.jpg` |

## Managing the collection

Edit the named objects in `src/data/techPicks.js`. Set `active: false` to hide a product or add an object to expand the collection later. Paste each individual approved URL into `affiliateUrl`; it is used exactly as supplied with sponsored attributes and disclosures. The common Amazon shopping link stays in `src/data/amazonConfig.js` and currently also supplies the explicitly labelled temporary card fallback described above.

For each authorized image set `image`, `imageSource`, `imageAlt`, `imageStatus`, and applicable attribution/license fields. Do not place Amazon API credentials in client-side Vite code.

The seven illustrations are 900 × 600 JPEGs, served locally, about 298 KiB combined. Final prompts, asset paths and built-in image generation mode are recorded in `research/product-image-prompts.json`. Their `imageStatus: "illustration"` controls the visible label and explanatory credit. When replacing one with an authorized real photo, update that status and its source/permission metadata together. No Amazon image license or manufacturer permission is claimed for these illustrations.

## Affiliate-rule implementation

See `AFFILIATE_COMPLIANCE.md` for the current Amazon India rule sources, implemented disclosures, privacy notice and account-level checks that remain with the owner. Direct individual affiliate URLs must match the product ASIN and include your supplied India Associates tag. Amazon-owned short links must be destination-verified when supplied. The page does not manufacture tags or represent ordinary product links as commission-earning links. A correct-looking tracking URL does not establish account acceptance, tag ownership or commission eligibility.

## Independent photo credits

- M331 Silent Plus Wireless Mouse: Basana Saha, [source](https://commons.wikimedia.org/wiki/File:Logitech_M331_Silent_Mouse.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Unmodified. Colour and regional layout may differ from the Amazon variant.
- K120 Wired Keyboard: TaurusEmerald, [source](https://commons.wikimedia.org/wiki/File:Logitech_K120_Keyboard.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Unmodified. Colour and regional layout may differ from the Amazon variant.
- C270 HD Webcam: Peterhcharlton, [source](https://commons.wikimedia.org/wiki/File:Webcam_on_computer_screen.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Unmodified. Colour and regional layout may differ from the Amazon variant.
