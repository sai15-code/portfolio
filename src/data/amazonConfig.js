import { inspectAmazonLink } from "./amazonLinks.js";

// The supplied URL is preserved exactly. Disable temporaryProductLinks to restore
// ordinary product CTAs. A supplied individual affiliate link always takes priority.
export const amazonConfig = {
  commonLink: "https://link.amazon/B0hLh4RuY",
  temporaryProductLinks: true,
  enabled: true,
  destinationType: "shopping-home",
  affiliate: true,
  trackingTag: "beyonder00-21",
  verifiedAt: "2026-12-08",
  verificationMethod: "Redirect resolved to Amazon India homepage with tracking tag; destination returned HTTP 503",
  resolvedDestination: "https://www.amazon.in/?linkCode=sl2&tag=beyonder00-21&linkId=646b52c10648aba14d7872f616faf690&ref_=as_li_ss_tl&ascsubtag=srctok-476523a1748b928b&btn_type=ss&btn_ref=srctok-476523a1748b928b",
};

export function getCommonAmazonLink() {
  const valid = inspectAmazonLink(amazonConfig.commonLink, { requireTracking: amazonConfig.affiliate });
  return valid && amazonConfig.enabled && amazonConfig.destinationType === "shopping-home"
    ? { href: amazonConfig.commonLink, affiliate: amazonConfig.affiliate }
    : null;
}

export function getTemporaryProductLink() {
  const common = getCommonAmazonLink();
  return amazonConfig.temporaryProductLinks && common?.affiliate
    ? { ...common, generalDestination: true, temporary: true }
    : null;
}
