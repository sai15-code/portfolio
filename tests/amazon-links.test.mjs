import test from "node:test";
import assert from "node:assert/strict";
import { inspectAmazonLink, amazonLinkAttributes } from "../src/data/amazonLinks.js";
import { techPicks, getProductLink } from "../src/data/techPicks.js";
import { getCommonAmazonLink, getTemporaryProductLink } from "../src/data/amazonConfig.js";

const product = techPicks[0];
const special = `https://www.amazon.in/dp/${product.asin}?tag=beyonder00-21&linkCode=sl2&x=%2F`;

test("ordinary catalog links remain product-specific with no invented affiliate tags", () => {
  assert.equal(techPicks.length, 24);
  assert.equal(new Set(techPicks.map(p => p.asin)).size, techPicks.length);
  for (const p of techPicks) {
    assert.equal(p.affiliateUrl, "");
    assert.deepEqual(getProductLink(p, { temporaryLink: null }), { href: `https://www.amazon.in/dp/${p.asin}`, affiliate: false });
  }
});

test("a supplied properly tagged product link is preserved byte for byte", () => {
  assert.deepEqual(getProductLink({ ...product, affiliateUrl: special }), { href: special, affiliate: true });
});

test("wrong products, missing tags and unsafe destinations fall back to the ordinary link", () => {
  for (const bad of [
    `https://www.amazon.in/dp/${product.asin}`,
    `https://www.amazon.in/dp/B000000000?tag=beyonder00-21`,
    `https://www.amazon.in/?tag=beyonder00-21`,
    `https://www.amazon.in/dp/${product.asin}?tag=wrong-20`,
    `https://www.amazon.in.evil.example/dp/${product.asin}?tag=beyonder00-21`,
    `https://user@www.amazon.in/dp/${product.asin}?tag=beyonder00-21`,
    `https://www.amazon.in:8443/dp/${product.asin}?tag=beyonder00-21`,
    `http://www.amazon.in/dp/${product.asin}?tag=beyonder00-21`,
    "javascript:alert(1)", "not a URL", "https://amzn.to/",
  ]) {
    assert.deepEqual(getProductLink({ ...product, affiliateUrl: bad }, { temporaryLink: null }), { href: product.amazonUrl, affiliate: false }, bad);
  }
});

test("Amazon short links are accepted without rewriting their hidden tracking", () => {
  for (const url of ["https://amzn.to/example", "https://amzn.in/example", "https://link.amazon/example"]) {
    assert.equal(inspectAmazonLink(url, { requireTracking: true }).href, url);
  }
  assert.equal(getCommonAmazonLink().href, "https://link.amazon/B0hLh4RuY");
  assert(getCommonAmazonLink().affiliate);
});

test("the ten active cards use the temporary general affiliate link", () => {
  const active = techPicks.filter(p => p.active);
  assert.equal(active.length, 10);
  assert(getTemporaryProductLink().generalDestination);
  assert(active.every(p => getProductLink(p).href === getCommonAmazonLink().href));
});

test("affiliate links identify sponsorship and preserve the referring origin", () => {
  assert.deepEqual(amazonLinkAttributes(true), { target: "_blank", rel: "sponsored noopener", referrerPolicy: "strict-origin-when-cross-origin" });
  assert.equal(amazonLinkAttributes(false).rel, "noopener noreferrer");
});
