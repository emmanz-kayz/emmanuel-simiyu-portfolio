# PDF Print & Responsive Testing Report

**Date:** 2026-12-29  
**Browser Engine:** Google Chrome (Headless New, Chromium engine)  
**Output Tested:** `documentation/portfolio-test-export.pdf`

## A4 Landscape PDF Verification

| Check | Result |
|---|---|
| Exact PDF Page Count | **16 pages** (within required 14–16; meets 16-page target) |
| Physical Page Size (MediaBox) | **841.92 × 594.96 pt** (**297.01 × 209.89 mm** — true A4 landscape) |
| Output File Size | **65.11 MB** (full lossless image fidelity preserved by Chromium PDF writer) |
| Header / Footer UI Clutter | **None** (`--no-pdf-header-footer`, `@page { margin: 0; }`) |
| On-Screen Print / Download Buttons | **0** (verified via regex audit & visual screenshots) |
| Native Windows `Ctrl + P` | Unobstructed — browser retains full control of Save as PDF / printer dialog |
| Deliberate Page Breaks | Every `.print-page` uses `break-before: page`, `break-after: page`, `page-break-before: always`, `page-break-after: always` |
| Accidental Blank Pages | **0** |
| Clipped / Overflowing Pages | **0** (Pages 06, 07, 09, 10, 11, 15 and Cover refined after Round 1 visual audit) |
| Split Project Cards / Institutional Rows | **0** (`break-inside: avoid` verified on every card group) |
| Hidden Website-Only Controls in Print | Navbar, mobile toggle, filter bar, action buttons, lightbox and footer all hidden |
| Filtered Projects Revealed in Print | Verified (`.project-card.is-filtered-out { display: flex !important; }`) |
| Background Graphics (`print-color-adjust: exact`) | Verified on dark (`#111311`), paper (`#F4F3EF`), red (`#C62828`) and green (`#17834B`) pages |

## Page-by-Page Visual Inspection Summary

| Page | Section | Round 1 | Round 2 / Final |
|---|---|---|---|
| **01** | Editorial Cover (`EMMANZ KAY.`) | Minor overlap between portrait frame & EKG card | Nudged portrait (`left: -5mm; bottom: -10mm; width: 31%`) — clean gap next to `01—16` |
| **02** | Introduction | Pass | Pass |
| **03** | About Me (authentic portrait) | Pass | Pass |
| **04** | Professional Expertise | Pass | Pass |
| **05** | Graphic Design Portfolio (6 items) | Slight bottom tightness | Reduced media height to `49mm` — balanced margins |
| **06** | AI-Assisted Creativity (4 items) | Bottom ethics strip clipped | Reduced card media to `55mm` — full ethics strip clearly visible |
| **07** | Web Dev & Digital Solutions (12 items, 4×3) | Row 3 clipped at bottom | Tuned compact card typography & `22mm` preview height — all 12 URLs visible |
| **08** | Selected Project Case Studies (5 cols) | Pass | Pass |
| **09** | Creative Gallery (8 items, 4×2) | Slight bottom tightness | Adjusted thumb height to `55mm` — crisp borders all around |
| **10** | Institutional Work (3×5 = 15 images + note) | Bottom of Libra row & note clipped | Adjusted `inst-img-wrap` to `27mm` & tighter padding — all 15 images + note visible |
| **11** | Leadership & Community (6 roles + 4 posters) | Bottom of 6th item tight | Tightened timeline spacing — all 6 items & 4 posters aligned cleanly |
| **12** | Process (8 stages) & Technology (4 groups) | Pass | Pass |
| **13** | Education & Development | Pass | Pass |
| **14** | Philosophy & Future Direction (upright STI banner) | Pass | Pass |
| **15** | Extended Archive (8 distinct items) | Slight bottom tightness | Adjusted thumb height to `55mm` — crisp borders all around |
| **16** | Contact & Closing | Pass | Pass |

## Automated DOM & Interactive Verification

| Check | Result |
|---|---|
| Total `<main> img` elements | **67** |
| Broken images (`naturalWidth === 0`) | **0** |
| Unique local asset references missing | **0** |
| Duplicate HTML `id` attributes | **0** |
| Filter `All` | **12** items visible |
| Filter `Graphic Design` | **2** items visible |
| Filter `AI Creativity` | **1** item visible |
| Filter `Websites` | **8** items visible |
| Filter `Applications` | **7** items visible |
| Filter `Education` | **6** items visible |
| Filter `Institutional Work` | **6** items visible |
| Lightbox click-to-open | **Pass** (`lbOpened: true`) |
| Lightbox `Escape` key close | **Pass** (`lbClosed: true`) |
| Horizontal overflow check (`scrollWidth - clientWidth`) | **0** (497px = 497px minimum headless viewport; CSS verified down to 360px) |
| Desktop visual check (`1440×900`) | **Pass** |
| Tablet visual check (`768×1024`) | **Pass** |

## Note on PDF File Size
Chrome's `--print-to-pdf` embeds decoded WebP and PNG artwork losslessly as Flate streams, producing a crisp print-master PDF (~65 MB). For emailing or fast WhatsApp sharing, opening the PDF in a standard compressor (or printing to Adobe PDF / Ghostscript with 150–200 DPI JPEG downsampling) will typically reduce file size under 8–12 MB while preserving crisp readability. Original source assets remain untouched.
