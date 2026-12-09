# Amazon India Associates implementation review

Reviewed 8 December 2026 against Amazon India's publicly posted rules. This is a source-backed implementation review, not certification by Amazon or a guarantee of account acceptance, commissions or legal compliance.

**Temporary mode update:** the owner subsequently requested `https://link.amazon/B00smMFmA` for all cards. Its normal GET resolved to Amazon India shopping home with tag `beyonder00-21` (HTTP 200). While `temporaryProductLinks` is enabled, cards use that URL and show “Browse Amazon,” a visible general-destination explanation and commission disclosure. Ordinary product links are retained in data, with individual affiliate fields empty. Accepted individual links take priority. This update supersedes the ordinary-card runtime behavior and earlier common URL described in the review table below. Six link tests and the production build passed; the running Vite browser showed 10 card buttons using the new URL and the temporary-destination notice. No live Special Link was clicked during that browser check.

## Sources

- [Disclosure guidance](https://affiliate-program.amazon.in/help/node/topic/GPXFHVYZMTGPUMPE): Associate identification and clear, conspicuous disclosures near paid links.
- [Operating Agreement](https://affiliate-program.amazon.in/help/operating/agreement/): site registration, accurate material, intellectual property, data/privacy disclosure and Associate identification. The public page is labelled updated November 2021; reviewed as currently served, together with the current help pages.
- [Linking requirements](https://affiliate-program.amazon.in/help/operating/linking): Special Link formatting, identifiable destinations, product claims, and limits on price/availability data.
- [Participation requirements](https://affiliate-program.amazon.in/help/operating/participation/): content use, non-endorsement, no incentives, no artificial clicks, reviews/ratings and source-site identification.
- [Application review guidance](https://affiliate-program.amazon.in/help/node/topic/G8TW5AE9XL2VX9VM): registered/public sites and substantive original content. Ten product cards do not establish that the site meets Amazon's original-content standard.
- [Creators API](https://affiliate-program.amazon.in/creatorsapi/docs/en-us/introduction): authorized programmatic product content requires account/API access. The owner confirmed API access is not available.

## Implemented

| Area | Current behavior |
| --- | --- |
| Associate identification | Exact required sentence appears above the product collection whenever monetized links are active. It is readable at desktop and mobile sizes. |
| Link-level disclosure | Common shopping CTA displays a nearby commission statement and visible `(paid link)` label. Individual cards show a commission statement automatically when an accepted individual affiliate URL is supplied. |
| Product links | Ten ordinary ASIN links remain unmonetized until the owner supplies individual Special Links. No tag was generated from the common link. These ordinary links are not represented as commission-earning links or evidence of application readiness. |
| URL checks | Only HTTPS Amazon India and Amazon-owned short-link hosts; no credentials/custom ports. Direct product affiliate links must match the product ASIN and contain a supplied India tag. URL strings are preserved exactly. Short-link destination and tag ownership still require manual verification when supplied. |
| General shopping link | The supplied `https://link.amazon/B02fpbUWx` was resolved in the prior review to Amazon India shopping home with tag `beyonder00-21`. Used only for the common CTA. Tracking-tag ownership/commission eligibility was not verified. |
| Referring origin | Affiliate anchors use `sponsored noopener` and `strict-origin-when-cross-origin`; the source site's origin is not deliberately suppressed. This is an implementation choice informed by Amazon's source-site identification requirement, not a claim that Amazon mandates these exact HTML attributes. |
| Images | Three independently licensed photos have visible variant captions and source/author/license credits. Seven original AI-generated category illustrations have the visible label “Illustration, not a product photo,” explanatory model-difference text and descriptive alt text. They were approved by the owner and do not claim to represent exact models or official Amazon images. No unauthorized Amazon imagery, copied reviews, ratings, logos or API assets are used. |
| Claims | Original editorial recommendations, manufacturer links, no fake personal experience or Amazon endorsement; no hardcoded prices, discounts, stock, ratings or review counts. |
| Privacy | Linked on-page notice describes in-browser search, lack of page analytics/cookies/forms, external image requests, possible host logs, Amazon cookie/referral handling after navigation, and contact details. |
| User intent | No automatic redirects, prefetching Amazon links, embedded checkout, incentives, self-order prompts, cookie stuffing or artificial-click logic. |

## Owner actions before live monetization

1. Confirm your Associates enrollment/status, ownership of the supplied tag, and that the exact public deployment domain is listed in Associates Central. API access and Associates enrollment are different matters.
2. Supply product-specific links generated through your Amazon account; keep the ordinary links until then. Direct links are structurally checked, but account eligibility and Amazon-owned shortened-link destinations cannot be proven by client-side validation.
3. Obtain authorized images through approved API/tool access or image-owner permission. A public Amazon image URL alone does not establish permission. Add required API content notices and expiry/refresh logic only when that integration is actually present.
4. Review the privacy notice against actual hosting, logs, retention, cookies, plugins and analytics on the live deployment. This code cannot verify provider retention settings or account-level integrations.
5. Review listings and product accuracy periodically. The catalog currently establishes listing identity, not live stock or seller authenticity.
6. Site remains `noindex` pending the owner's publication approval. No deployment, account registration, tax changes, or acceptance of agreements was performed. At application review time the site must be publicly accessible and satisfy Amazon's content requirements. A local preview is not publicly accessible to reviewers; `noindex` by itself does not prevent public access or Amazon review.

## Checks

Completed: `node --test tests/amazon-links.test.mjs` (5 passed), `npm run build` (passed), and `git diff --check` (passed with informational CRLF warnings). Browser measurements confirmed 10 cards, a 360px viewport/document width, a 14px Associate identification sentence before the grid, a visible `(paid link)` label at the common CTA, and sponsored/noopener attributes with origin-preserving referrer policy. The privacy disclosure opened and included Amazon's Privacy Notice. All 10 product CTAs remained ordinary links. Three independent photo captions were present. No live Special Link was clicked to generate a test referral or simulate a purchase.
