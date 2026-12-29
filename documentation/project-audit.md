# Portfolio Project Audit Report

## Scope & Backup
- Original workspace contained `index.html` (52,095 bytes), `home.html` (49,368 bytes) and 78 flat files inside `assets/images/`.
- Full recoverable backups of both original HTML files were saved to `backup-original/` prior to editing.
- All 78 original image files remain preserved inside `assets/images/`.

## Defects Found in Original Project & Resolutions

| # | Defect Identified | Resolution Applied |
|---|---|---|
| 1 | **Misdescribed Project (`LIS Gadgets`)**: Original `index.html` and `home.html` described `LIS Gadgets` as an e-commerce/shopping platform. Inspecting `gadgets-home.jpg` revealed it is actually a **School Device Custody & Inventory System** tracking student laptops, phones and tablets (`Term 1 - 2026`). | Updated project description, tags, status and screenshot mapping to reflect actual verified functionality. |
| 2 | **Broken Image Path (`ekg-flyers.jpg`)**: Multiple `<img>` tags referenced `.jpg` while the actual file on disk is `ekg-flyers.jpeg`. | Corrected path to `assets/images/branding/ekg-new-week-flyer.jpeg`. |
| 3 | **Missing Image (`gadgets-products.jpg`)**: Referenced in both original HTML files, absent from `assets/images/`. | Replaced with the verified `lis-gadgets-inventory.jpg` screenshot. |
| 4 | **Misnamed WebP Files**: 25 files ended in `.png` while containing WebP binary headers (`RIFF....WEBP`). | Curated copies inside organized subfolders carry accurate `.webp` extensions for reliable server MIME handling. |
| 5 | **Floating Print / Save PDF Button**: `home.html` included a visible `.pdf-button` (`Print / Save PDF`). | Removed all print/download/export buttons from the UI; native `Ctrl + P` invokes browser printing cleanly. |
| 6 | **Invalid Nested `<p>` Tag**: `index.html` Education section had nested `<p>` elements inside the Busitema University row. | Rebuilt with valid semantic HTML5. |
| 7 | **Duplicate `@media print` Overrides**: `index.html` had two conflicting `@media print` blocks causing unstable pagination (`portfolio` overflowed with `height: auto !important`). | Replaced with a single unified, deterministic A4 landscape (`297mm × 210mm`) `@media print` system using `.print-page` wrappers. |
| 8 | **Image Aspect Distortion / Cropping**: Original gallery tiles and project cards used fixed-height `object-fit: cover` on tall portrait flyers and screenshots, slicing off headlines/logos. | Switched artwork cards and gallery frames to `object-fit: contain` on balanced matte frames so portrait, square and landscape pieces remain uncropped and undistorted. |
| 9 | **Outdated / Unverified Institutional Asset**: `images (7).jpeg` is a 2020/2021 Graduate Programmes advert (deadline 30th May 2020), predating Emmanuel's Busitema attendance (2023–2026) and DIA role (2024–Present). | Excluded from portfolio display and logged in `image-inventory.md`. |
| 10 | **Upside-Down Banner Photos**: `IMG20241010124520.jpg` (and 2 alternates) rendered upside down. | Generated an upright 180°-rotated, resized copy (`bu-sti-symposium-banner-2024.jpg`) without modifying originals. |
| 11 | **Hero Typo Graphic**: `hero.jpg` contained a "BRONCHURES" typo. | Excluded from hero cover; used clean `ekg-branding-identity.jpg` and `profile.png`. |
| 12 | **URL Discrepancy Noted**: `ivote-home.jpg` address bar shows `https://lis.rf.gd/ivote/login.php`, while original `index.html` documents `https://libra.rf.gd/ivote-1`. | Preserved the documented URL (`https://libra.rf.gd/ivote-1`) without inventing unverified links; owner should confirm preferred canonical URL if needed. |
| 13 | **Incomplete Filter Set**: Original filters only covered 5 tabs (`All`, `Websites`, `Applications`, `Design`, `Education`). | Implemented all 7 required filters: `All`, `Graphic Design`, `AI Creativity`, `Websites`, `Applications`, `Education`, `Institutional Work`. |
| 14 | **Code Modularity & SEO**: Everything was inline inside one HTML file without Open Graph tags or favicon. | Extracted CSS (`assets/css/style.css`) and JS (`assets/js/main.js`), added SVG favicon (`assets/icons/favicon.svg`), theme colour and Open Graph metadata. |

## Items Requiring Owner Confirmation (Non-Blocking)
- **Triumphant Aces School & Needy Elders Sironko URLs**: Neither original HTML file documented a confirmed live URL for these two sites. No URLs were invented.
- **Exact AI Generators**: Archived AI-assisted visuals do not contain tool metadata; captions honestly describe AI-assisted exploration without fabricating tool attributions.
- **Minor Watermarks on Archived Social Exports**: A few authentic social exports (`bu-tv-talk-show.webp`, `ek-smart-school-flyer.jpg`, `bucosa-discover-python.jpg`, `angella-birthday-poster.jpg`, `oliwamukisa-single-cover.jpg`, `blessed-lillian-poster.webp`, `lis-teachers-scheme-book.webp`, `lis-substance-abuse-banner.webp`, `lis-ivote-display.jpg`) retain small `@emmanzkaygraphics` / `@librainternationalschool` TikTok attribution bars at the corner. Replacing them with raw source exports in future editions will further elevate print polish.
- **Minor AI Text Artefact**: `social-frame-breakout-concept.jpg` contains a slight typo on the held card ("EMMAONZ KAY") and synthetic sample comment names; noted honestly on Page 06.
