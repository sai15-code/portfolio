// Validate link structure without generating tags, rewriting URLs, following
// redirects or claiming that Amazon has approved the account/site.
export function inspectAmazonLink(value, { expectedAsin, requireTracking = false } = {}) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    const direct = host === "www.amazon.in" || host === "amazon.in";
    const short = ["amzn.in", "amzn.to", "link.amazon"].includes(host);
    if (!direct && !short) return null;
    if (short && (!url.pathname || url.pathname === "/")) return null;
    const asin = url.pathname.match(/\/(?:dp|gp\/product)\/([a-z0-9]{10})(?:\/|$)/i)?.[1];
    if (expectedAsin && direct && asin?.toUpperCase() !== expectedAsin.toUpperCase()) return null;
    // Direct Special Links need a supplied India Associates tag. Amazon's own
    // short URLs carry tracking server-side; verify their destinations when added.
    if (requireTracking && direct && !/^[a-z0-9-]+-21$/i.test(url.searchParams.get("tag") || "")) return null;
    return { href: value, short, asin: asin || null };
  } catch {
    return null;
  }
}

export function amazonLinkAttributes(affiliate) {
  // Preserve the referring site's origin for Amazon, without exposing page paths.
  return affiliate
    ? { target: "_blank", rel: "sponsored noopener", referrerPolicy: "strict-origin-when-cross-origin" }
    : { target: "_blank", rel: "noopener noreferrer" };
}
