# Complete Image Asset Inventory

Audited recursively from `assets/images/` before restructuring. **Total original files: 78 (38.85 MB)**.
All original files remain preserved inside `assets/images/` untouched. Curated copies were placed into categorized subfolders with accurate file extensions (`.webp`, `.jpg`, `.png`) and descriptive filenames.

## Critical Audit Finding: Misnamed WebP Files
25 files in `assets/images/` carried a `.png` extension despite having `RIFF....WEBP` magic bytes. These broke `System.Drawing` parsing and could trigger MIME mismatches on strict servers. Every curated WebP copy inside the organized subfolders has been given the correct `.webp` extension.

## Critical Audit Finding: Upside-Down Print Photos
Three raw camera captures (`IMG20241010124520.jpg`, `IMG20241014132332.jpg`, `IMG20241014172354.jpg`, EXIF orientation `1`) depict the 2nd Busitema University Science, Technology & Innovation Symposium pull-up banner upside down. A separate upright (180° rotated) and optimized copy (`bu-sti-symposium-banner-2024.jpg`, 1100px wide) was created inside `assets/images/busitema-dia/` without altering the original file.

## Full 78-Asset Table

| # | Original Filename | True Format | Dimensions (W×H) | Orientation | Size (KB) | Likely Subject / Project / Institution | Portfolio Status |
|---|---|---|---|---|---:|---|---|
| 1 | `134d9f94bd505fbe5d0a6dd624c49ef2.png` | WebP (misnamed) | 1440×1612 | Portrait | 360.1 | Busitema Univ. DIA — Happy Labor Day (1st May 2025) | **Selected** (`busitema-dia/bu-labor-day-2025.webp`) |
| 2 | `1797636552917.jpg` | JPEG | 715×953 | Portrait | 486.8 | Emmanz Kay 3D Facebook breakout portrait concept (AI-assisted) | **Selected** (`ai-creativity/social-frame-breakout-concept.jpg`) |
| 3 | `1797636578403.jpg` | JPEG | 600×825 | Portrait | 373.9 | Big FM / Mbale SS Mock Debate event poster | **Selected** (`graphic-design/mbale-ss-mock-debate.jpg`) |
| 4 | `1797636592352.jpg` | JPEG | 715×715 | Square | 365.6 | Likana Safaris — Explore The Big 5 (Murchison Falls NP) | **Selected** (`likana-safaris/likana-big5-murchison.jpg`) |
| 5 | `1797636598222.jpg` | JPEG | 715×715 | Square | 381.3 | Likana Safaris — Nile River white-water rafting graphic | **Selected** (`likana-safaris/likana-nile-rafting.jpg`) |
| 6 | `1797636873732.jpg` | JPEG | 600×600 | Square | 165.4 | Likana Safaris — Labour Day (1st May 2024) | **Selected** (`likana-safaris/likana-labour-day-2024.jpg`) |
| 7 | `1797636880547.jpg` | JPEG | 600×1050 | Portrait | 481.6 | Likana Safaris — Gorilla Trekking Experience banner | **Selected** (`likana-safaris/likana-gorilla-trekking.jpg`) |
| 8 | `1797636906731.jpg` | JPEG | 715×715 | Square | 337.8 | Likana Safaris — Explore The Pearl of Africa collage | **Selected** (`likana-safaris/likana-pearl-of-africa.jpg`) |
| 9 | `1797636919112.jpg` | JPEG | 715×415 | Landscape | 170.5 | Likana Safaris — Palm Sunday greeting | **Selected** (`likana-safaris/likana-palm-sunday.jpg`) |
| 10 | `1797636932938.jpg` | JPEG | 715×715 | Square | 355.4 | Likana Safaris — World Wildlife Day conservation graphic | **Selected** (`likana-safaris/likana-world-wildlife-day.jpg`) |
| 11 | `17c8fa26c5fa5b44a773243e121e0241.png` | WebP (misnamed) | 1080×813 | Landscape | 245.8 | Libra Int'l School — Substance Abuse Awareness Week (alternate monitor photo) | Preserved duplicate |
| 12 | `1bfcb880dfe2c56523209052371c8736.png` | WebP (misnamed) | 1440×1440 | Square | 394.0 | BU tv Talk Show — "The Untold Scenes About Life at Campus" (credited EKG) | **Selected** (`busitema-dia/bu-tv-talk-show.webp`) |
| 13 | `25cb0676c419e94334a3cece1093b89a.png` | WebP (misnamed) | 1080×1349 | Portrait | 335.6 | Emmanz Kay Graphics — Services Overview poster | **Selected** (`branding/ekg-graphic-design-services.webp`) |
| 14 | `35411a50f9a2c8463142126329ce9e4e.png` | WebP (misnamed) | 1080×540 | Landscape | 160.9 | Libra Int'l School — Substance Abuse Awareness Week flat banner | Preserved (watermark overlaps text slightly) |
| 15 | `3580a4e1bd01fffeda8eeaf18f492dd8.png` | WebP (misnamed) | 1080×813 | Landscape | 196.5 | Libra Int'l School — Substance Abuse Awareness Week (7874×3937 print proof) | **Selected** (`libra-international-school/lis-substance-abuse-banner.webp`) |
| 16 | `59de0124be30e1fac40e32bf3c76e116.png` | WebP (misnamed) | 1440×1624 | Portrait | 295.9 | Busitema Univ. DIA — Palm Sunday (29th March 2026) | **Selected** (`busitema-dia/bu-palm-sunday-2026.webp`) |
| 17 | `5d4369d8807a7cfa045ac87a4369af01.png` | WebP (misnamed) | 2908×2180 | Landscape | 557.7 | BUCoSA Official Launch & Handover Party (21 April 2026) | **Selected** (`leadership/bucosa-launch-handover.webp`) |
| 18 | `61a32965f75288bd059d7c96c758b0ee.png` | WebP (misnamed) | 1440×1920 | Portrait | 565.8 | Emmanz Kay Graphics — "Weekend Vibez" typographic post | **Selected** (`graphic-design/weekend-vibez-poster.webp`) |
| 19 | `62e276ba53383989e8067cb870d8a484.png` | WebP (misnamed) | 1440×1640 | Portrait | 512.8 | Busitema Univ. Nature Uganda Assoc. — Queen Elizabeth 3-Day Trip | **Selected** (`leadership/nature-uganda-queen-elizabeth-trip.webp`) |
| 20 | `6c9b4691-0c5c-4686-bb74-af72a314895b_2_watermark.jpeg` | JPEG | 719×899 | Portrait | 421.9 | Angella Simi Birthday celebration poster (EKG) | **Selected** (`graphic-design/angella-birthday-poster.jpg`) |
| 21 | `6c9b4691-0c5c-4686-bb74-af72a314895b_6_watermark.jpeg` | JPEG | 720×720 | Square | 385.3 | Oliwamukisa (Justar Rapper) single release artwork (EKG) | **Selected** (`graphic-design/oliwamukisa-single-cover.jpg`) |
| 22 | `6c9b4691-0c5c-4686-bb74-af72a314895b_7_watermark.jpeg` | JPEG | 720×720 | Square | 344.3 | EK Smart School (EKSS) promotional flyer | **Selected** (`graphic-design/ek-smart-school-flyer.jpg`) |
| 23 | `6c9b4691-0c5c-4686-bb74-af72a314895b_8_watermark.jpeg` | JPEG | 720×720 | Square | 328.0 | BUCoSA — Discover Python workshop (lists Emmanuel Simiyu, President) | **Selected** (`leadership/bucosa-discover-python.jpg`) |
| 24 | `7446f3661c21fe41bd0964e8e02eeb61.png` | WebP (misnamed) | 1440×1660 | Portrait | 588.0 | Pawa Painters — commercial painting services flyer | **Selected** (`graphic-design/pawa-painters-services.webp`) |
| 25 | `7a74f7eec6909d9438833edc6456ada4.png` | WebP (misnamed) | 720×1080 | Portrait | 199.6 | EKG "Do you need professional Graphic Design Services?" flyer | Preserved alternate |
| 26 | `8416a61685e5b3268666194cf46baf2b.png` | WebP (misnamed) | 763×1080 | Portrait | 140.6 | Kutosi Cyprian — Secretary Finance campaign poster | **Selected** (`graphic-design/kutosi-cyprian-campaign.webp`) |
| 27 | `854c535bcf63e63a42c129361d8c0043.png` | WebP (misnamed) | 1440×1612 | Portrait | 286.3 | Busitema Univ. DIA — Chancellor Campus Tour Day 1 (Feb 2026) | **Selected** (`busitema-dia/bu-chancellor-campus-tour.webp`) |
| 28 | `8f74a77a40c28ca47ba864c156c59369.png` | WebP (misnamed) | 1440×1688 | Portrait | 454.1 | Busitema Univ. DIA — Call for Applications (FHS Bachelors) | **Selected** (`busitema-dia/bu-fhs-call-for-applications.webp`) |
| 29 | `92e65f62ef19a870411f25315aeb126e.png` | WebP (misnamed) | 1080×810 | Landscape | 179.1 | MASSH Jargons monitor display photo | Preserved (cleaner screenshot #66 used) |
| 30 | `97cb1be3c4d5f77457b2f6ec001cdf72.png` | WebP (misnamed) | 1440×1980 | Portrait | 393.4 | Busitema Univ. DIA / DGSRI — Online Engagement (REC Approval) | **Selected** (`busitema-dia/bu-dgsri-online-engagement.webp`) |
| 31 | `9b7b6130a7e89e2088b3c97a00ba4547.png` | WebP (misnamed) | 960×1280 | Portrait | 136.1 | Libra Int'l School — Teacher's Scheme Book cover (Photoshop PSD) | **Selected** (`libra-international-school/lis-teachers-scheme-book.webp`) |
| 32 | `a9671f1da0f44cb316dcdf7331e37d81.png` | WebP (misnamed) | 900×900 | Square | 115.0 | Emmanz Kay Graphics — Happy Eid Mubarak greeting | **Selected** (`branding/ekg-eid-mubarak.webp`) |
| 33 | `academy-cover.jpg` | JPEG | 720×1430 | Portrait | 406.5 | Emmanz Kay Tech Academy homepage screenshot | **Selected** (`web-projects/emmanz-tech-academy-home.jpg`) |
| 34 | `academy-programmes.jpg` | JPEG | 720×1207 | Portrait | 463.1 | Emmanz Kay Tech Academy programmes page screenshot | **Selected** (`web-projects/emmanz-tech-academy-programmes.jpg`) |
| 35 | `admissions-dashboard.jpg` | JPEG | 720×998 | Portrait | 232.9 | Libra Int'l School Admissions (`apply.lis.ac.ug` dark view) | **Selected** (`libra-international-school/lis-admissions-dark.jpg`) |
| 36 | `admissions-home.jpg` | JPEG | 720×1226 | Portrait | 233.0 | Libra Int'l School Admissions (`apply.lis.ac.ug` home view) | **Selected** (`libra-international-school/lis-admissions-home.jpg`) |
| 37 | `agrolink-home.jpg` | JPEG | 720×1527 | Portrait | 402.4 | AgroLink Uganda mobile homepage screenshot | **Selected** (`web-projects/agrolink-uganda-home.jpg`) |
| 38 | `bc03fe948f603e90779ec7edc4393a99.png` | WebP (misnamed) | 1080×1349 | Portrait | 321.0 | Emmanz Kay Graphics — "Design That Speaks For Your Brand" | **Selected** (`branding/ekg-design-that-speaks.webp`) |
| 39 | `bdcf11727451bfe82f586263aac4320a.png` | WebP (misnamed) | 1440×1920 | Portrait | 471.8 | Blessed Lillian celebration flyer (EKG) | **Selected** (`graphic-design/blessed-lillian-poster.webp`) |
| 40 | `beb8e60e2978c98e5546521c81a9f18e.png` | WebP (misnamed) | 1088×2192 | Portrait | 456.1 | Papyrus EcoWipe (Paludiculture) roll-up poster (Busitema / GIZ) | **Selected** (`busitema-dia/bu-papyrus-ecowipe-poster.webp`) |
| 41 | `c4f05c707ed5ad5119d9cdae829b43e5.png` | WebP (misnamed) | 1440×1688 | Portrait | 557.1 | BUBASA Cultural Party event poster (11 April 2026) | **Selected** (`leadership/bubasa-cultural-party.webp`) |
| 42 | `d5ec191e4f35f79740abf8513b53dda4.png` | WebP (misnamed) | 1440×1980 | Portrait | 512.4 | Busitema Univ. DIA — PhD & MSc Scholarship Opportunities (NaPRIC) | **Selected** (`busitema-dia/bu-napric-phd-msc-scholarships.webp`) |
| 43 | `ekg-branding.jpg` | JPEG | 715×715 | Square | 290.2 | Emmanz Kay Graphics brand service card | **Selected** (`branding/ekg-branding-identity.jpg`) |
| 44 | `ekg-flyers.jpeg` | JPEG | 720×858 | Portrait | 365.7 | Emmanz Kay Graphics "It's a New Week" poster (previously misreferenced as `.jpg`) | **Selected** (`branding/ekg-new-week-flyer.jpeg`) |
| 45 | `ekss-dashboard.jpg` | JPEG | 720×533 | Landscape | 91.9 | EKSS / EMMAVIQ Digital Academy portal dashboard | **Selected** (`web-projects/ekss-smart-school-dashboard.jpg`) |
| 46 | `f5154f529a2c7515192ebb7768cfa865.png` | WebP (misnamed) | 1080×1440 | Portrait | 388.3 | Libra Int'l School banner meme screenshot ("When we finally to deliver") | Excluded (social meme crop) |
| 47 | `file_00000000043081f48e7ada6d8ae3fe48.png` | PNG | 1024×1536 | Portrait | 1544.5 | Busitema Univ. ODeL — BigBlueButton (BBB) workshop poster (Aug 2026) | **Selected** (`busitema-dia/bu-odel-bigbluebutton-workshop.png`) |
| 48 | `file_000000004f008246a76ceb660cdec656.png` | PNG | 1024×1536 | Portrait | 2125.1 | Busitema Univ. — Welcome Freshers! poster concept | **Selected** (`ai-creativity/busitema-welcome-freshers-concept.png`) |
| 49 | `file_0000000063ac81f7b3a8c1f8add27ade.png` | PNG | 1024×1536 | Portrait | 1702.2 | LoveLink promotional product sheet concept (placeholder contact details noted) | **Selected** (`ai-creativity/lovelink-showcase-concept.png`) |
| 50 | `file_000000007d4081f48904bb5b344cf507.png` | PNG | 1536×1024 | Landscape | 1494.1 | Libra Int'l School Dormitory Management System UI concept mockup | **Selected** (`ai-creativity/lis-dormitory-ui-concept.png`) |
| 51 | `gadgets-home.jpg` | JPEG | 720×957 | Portrait | 143.5 | **LIS Gadgets** — School device custody & inventory system (NOT e-commerce!) | **Selected** (`libra-international-school/lis-gadgets-inventory.jpg`) |
| 52 | `hero.jpg` | JPEG | 720×715 | Landscape | 242.3 | Early EKG collage graphic (contains spelling typo "BRONCHURES") | Excluded from hero (preserved) |
| 53 | `images (2).jpeg` | JPEG | 446×687 | Portrait | 66.6 | Cyber School / Mastercard Foundation e-Learning scholarship call | **Selected** (`leadership/cyber-school-mastercard-scholarship.jpg`) |
| 54 | `images (5).jpeg` | JPEG | 511×600 | Portrait | 75.4 | Busitema Univ. DIA — External Job Advert No. 2/2026 (FHS) | **Selected** (`busitema-dia/bu-external-job-advert-2026.jpg`) |
| 55 | `images (6).jpeg` | JPEG | 495×619 | Portrait | 95.7 | Busitema Univ. DIA — Compassionate Scholarship Scheme (July 2025) | **Selected** (`busitema-dia/bu-compassionate-scholarship.jpg`) |
| 56 | `images (7).jpeg` | JPEG | 481×638 | Portrait | 96.3 | Busitema Univ. — 2020/2021 Graduate Programmes advert (deadline May 2020) | **Excluded** (predates 2023–2026 enrollment / 2024 DIA role) |
| 57 | `IMG20241010124520.jpg` | JPEG | 3072×4080 | Portrait | 2822.4 | 2nd Busitema Univ. STI Symposium pull-up banner (Oct 2024, upside down) | **Rotated copy selected** (`busitema-dia/bu-sti-symposium-banner-2024.jpg`) |
| 58 | `IMG20241014132332.jpg` | JPEG | 3072×4080 | Portrait | 4331.5 | 2nd Busitema Univ. STI Symposium backdrop banner (upside down) | Preserved alternate |
| 59 | `IMG20241014172354.jpg` | JPEG | 3072×4080 | Portrait | 2341.2 | 2nd Busitema Univ. STI Symposium pull-up banner angle 2 (upside down) | Preserved alternate |
| 60 | `IMG-20261219-WA0002.jpg` | JPEG | 2560×1927 | Landscape | 358.2 | Libra Int'l School Student ID template open in Adobe Photoshop | **Selected** (`libra-international-school/lis-student-id-photoshop.jpg`) |
| 61 | `IMG-20261219-WA0009.jpg` | JPEG | 2044×2560 | Portrait | 137.6 | Laptop screen glare photo (low legibility) | Excluded (preserved) |
| 62 | `IMG-20261219-WA0011.jpg` | JPEG | 2044×2560 | Portrait | 150.7 | Blurry dark angled screen photo | Excluded (preserved) |
| 63 | `ivote-dashboard.jpg` | JPEG | 720×1423 | Portrait | 240.3 | LIS iVote Super Administrator Control Center dashboard | **Selected** (`libra-international-school/lis-ivote-admin.jpg`) |
| 64 | `ivote-home.jpg` | JPEG | 2560×1706 | Landscape | 215.3 | LIS iVote (Libra Voting System) live display photo | **Selected** (`libra-international-school/lis-ivote-display.jpg`) |
| 65 | `lovelink.jpg` | JPEG | 720×1105 | Portrait | 216.1 | LoveLink web interface homepage | **Selected** (`web-projects/lovelink-website.jpg`) |
| 66 | `massh-jargons.jpg` | JPEG | 720×568 | Landscape | 228.3 | MASSH Jargons website homepage screenshot | **Selected** (`web-projects/massh-jargons-website.jpg`) |
| 67 | `needy-elders.jpg` | JPEG | 720×1156 | Portrait | 531.3 | Needy Elders Sironko Association website screenshot | **Selected** (`web-projects/needy-elders-website.jpg`) |
| 68 | `profile.png` | PNG | 1024×1536 | Portrait | 1881.3 | Authentic portrait of Emmanuel Simiyu in EKG t-shirt | **Selected** (`profile/emmanuel-simiyu-profile.png`) |
| 69 | `Screenshot_2024-11-04-18-11-57-30_99c04817c0de5652397fc8b56c3b3817-768x634.jpg` | JPEG | 768×634 | Landscape | 133.3 | Needy Elders Sironko Association informational flyer | **Selected** (`graphic-design/needy-elders-info-flyer.jpg`) |
| 70 | `Screenshot_20260805-202218.png` | PNG | 403×590 | Portrait | 292.0 | LoveLink mobile promo screenshot (low res) | Preserved alternate |
| 71 | `Screenshot_20261219-104502.jpg` | JPEG | 720×1612 | Portrait | 499.6 | MASSH Jargons mobile screenshot | Preserved alternate |
| 72 | `Screenshot_20261219-104639.jpg` | JPEG | 720×1013 | Portrait | 247.0 | Emmanz Kay Graphics live website homepage (`emmanz-kay-graphics.vercel.app`) | **Selected** (`branding/ekg-website-preview.jpg`) |
| 73 | `Screenshot_20261219-105404.jpg` | JPEG | 720×1407 | Portrait | 272.6 | LIS iVote mobile login screen | Preserved alternate |
| 74 | `Screenshot_20261219-110155.jpg` | JPEG | 720×1046 | Portrait | 411.0 | Triumphant International School news/events mobile view | Preserved alternate |
| 75 | `Screenshot_20261219-110226.jpg` | JPEG | 720×1030 | Portrait | 141.8 | EKSS School Portal login screen | **Selected** (`web-projects/ekss-portal-login.jpg`) |
| 76 | `Screenshot_20261219-110322.jpg` | JPEG | 720×1422 | Portrait | 201.1 | EMMAVIQ / EKSS mobile sidebar screenshot | Preserved alternate |
| 77 | `Screenshot_20261219-120015.jpg` | JPEG | 720×1000 | Portrait | 409.8 | AgroLink mobile screenshot alternate crop | Preserved alternate |
| 78 | `triumphant-aces.jpg` | JPEG | 720×547 | Landscape | 231.1 | Triumphant Aces / International School homepage | **Selected** (`web-projects/triumphant-aces-home.jpg`) |

## Missing / Referenced Assets Check
- **`assets/images/gadgets-products.jpg`** was referenced in both original `index.html` and `home.html` but does **not** exist in the workspace. Reference removed and replaced accurately with `lis-gadgets-inventory.jpg`.
- **`assets/images/ekg-flyers.jpg`** was referenced in both original HTML files, while the actual file on disk is `ekg-flyers.jpeg`. Fixed cleanly.
