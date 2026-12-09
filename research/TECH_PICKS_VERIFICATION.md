# Current Tech Picks verification — 8 December 2026

This supersedes the earlier 24-product review.

- Existing Vite preview at http://localhost:5173/tech-picks displayed saved changes. No additional development server was started.
- Production build passed: 1,678 modules; JS gzip 93.79 kB, CSS gzip 9.43 kB.
- Exactly 10 active products and 10 unique ASINs in the centralized data file. The browser rendered exactly 10 cards, with no repeated collection grids.
- All individual affiliate URLs remain empty and ordinary Amazon `/dp/ASIN` URLs remain saved. Following the owner's temporary-link request, all ten cards currently open the supplied common shopping link with “Browse Amazon” labels and a general-homepage destination note. An accepted individual affiliate URL takes priority.
- Existing `/images/logo.png` is the same logo asset referenced by the portfolio navbar; its browser image loaded successfully.
- Every product has an official manufacturer information source, available from its Details & sources disclosure.
- Search for C270 returned 1 of 10. Featured only returned 3. Clearing filters restored 10. Alphabetical sorting put the 1TB SSD first. Charging Accessories filtering returned the Samsung adapter and Xiaomi power bank.
- Mobile emulator measured viewport 360px and document width 360px, with 10 cards. Menu toggled to expanded.
- Desktop screenshot reviewed: compact brand/header, restrained hero, single collection toolbar and grid, no orange poster, ticker or duplicate product sections.
- `git diff --check` passed with informational CRLF conversion warnings.

## Image update verification

- Added seven original illustrations using the built-in image generation tool. Final assets and prompts are recorded in `research/product-image-prompts.json`; optimized assets are 900 × 600 JPEGs in `public/images/tech-picks/`.
- The running Vite page loaded all ten images successfully: three licensed photos and seven illustrations. Browser checks confirmed `naturalWidth > 0` and `object-fit: contain` for every image, seven visible illustration captions and three independent-photo captions.
- At a 412px mobile viewport, document width was also 412px. The desktop collection screenshot showed aligned image panels, consistent captions and the preserved black/orange design.
- Six affiliate link tests passed after the image changes. Production build and whitespace checks passed. No live Special Link was clicked during verification.

## Remaining limits

The user confirmed they do not have Amazon Creators API access yet and approved clearly labelled illustrations where licensed photos were unavailable. Seven cards now use original AI-generated category illustrations, and three use attributed Creative Commons photographs. Illustrations are visibly labelled and do not represent exact commercial models. Official Amazon photos remain unavailable. Live Amazon inventory and seller authenticity are not confirmed by the search-index listing matches. Nothing was committed, pushed or deployed.
