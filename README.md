# Piyush Divase — Portfolio

A hand-built, multi-page portfolio in the spirit of an editorial dark-room aesthetic:
warm charcoal, cream paper, amber accents, Fraunces display type + Space Grotesk.

**Live preview (this workspace):** http://localhost:8080/

## Pages
| Page | File | Contents |
|------|------|----------|
| Home | `index.html` | Full-screen hero (hero.jpg, Fraunces hero type), marquee, scroll-morph identity section (**AI & ML Engineer → Artist → Athlete → Digital Creator** with per-identity photo + caption + 01/04 HUD), 3D drag-to-spin ring carousel, shipped-projects preview, gallery masonry preview, paper CTA with signature, footer |
| Gallery | `gallery.html` | Filter chips (All / Artist / Digital Creator / Athlete / AI & ML) across 4 identity sections + fullscreen lightbox with keyboard navigation |
| About | `about.html` | Bio, B.Tech CSE (AIML) — DY Patil College of Engineering & Technology, Kolhapur, identity pillars, **"I play" section (01 Volleyball · 02 Football)** with the two key-art images from `Portfolio → for abot me` in Drive, behind-the-scenes grid |
| Projects | `projects.html` | The four live builds with screenshots, stack tags and direct links (Hotel Tandoor Corner, Vilas Stays & Tables, Web Animations Trail, AgroSense AI — ISRO Hackathon) |
| Press | `press.html` | "Press & Accolades" — hand-drawn SVG wordmarks (Hotel Tandoor Corner, Vilas Stays & Tables, Web Animations Trail, AgroSense AI, DY Patil CSE·AIML, Vercel, GitHub @Kkatar) + the running list of milestones |
| Contact | `contact.html` | Layout cloned from the reference contact page: left pitch + direct rows (email/phone/GitHub/Instagram/LinkedIn/location), right paper form card — topic select, consent checkbox, success state. Sends via FormSubmit AJAX to piyushdivase0@gmail.com with a human reply-expectation note |

## Run locally
```bash
cd portfolio
python3 -m http.server 8080
# open http://localhost:8080/
```
No build step. Pure HTML/CSS/vanilla JS. Google Fonts load from the network (with Georgia/Trebuchet fallbacks offline).

## Image sources
All photography pulled at build time from the user's Google Drive `Portfolio/Portfolio/` folder (inner nested folder) and optimized to ≤1600px @ ~80% JPEG quality. The one `.heic` (carousel-03) was converted to JPEG with ImageMagick.

| Use | File(s) |
|-----|---------|
| Hero | `assets/hero/hero.jpg` |
| Scroll-morph frames | `assets/identity/{artist.jpg,nature.jpg,athlete.jpg,aiml.png}` |
| Ring carousel | `assets/carousel/carousel-01.jpeg`, `carousel-02.jpeg`, `carousel-03.jpg`, `SIH2025.jpg`, `SIH2026.jpg`, `Team001.jpg` — 6 frames (Campus crew → Blazer buddies → Golden hour → SIH 2025 → SIH 2026 → The squad), 12 cards at 30°. Cards use full-image `object-fit: contain` over a blurred backdrop so nobody is cropped out of wide group shots. Frame 2 re-added at user request; `Team001` (portrait team lineup) added as Frame 06 — all seven members fully visible |
| Gallery — Artist | `assets/gallery/artist/artist-{01,02,03}.jpeg` |
| Gallery — Digital Creator | `assets/gallery/nature/{nature-02.jpeg,IMG20241012173019.jpg,IMG20250222165237_(1).jpg,IMG_20240408_193031.jpg,IMG_20240520_203246.jpg}` |
| Gallery — Athlete (B&W→color pair) | `assets/gallery/athlete/athlete-01-bw.jpg`, `athlete-01.jpg` |
| About — "I play" volleyball & football | `assets/about/volleyball.jpg`, `assets/about/football.jpg` |
| Gallery — AI & ML | `assets/projects/project-{01,02,03}.png` |
| CTA signature | `assets/cta/signature.jpg` (blended with `mix-blend-mode: multiply`) |

## Notes & honest substitutions
- **Press page**: no `accolades.txt` existed in the Drive inventory, so instead of inventing press coverage, the Press page uses real, verifiable milestones (the two client builds live on Vercel, the Web Animations Trail on GitHub Pages, B.Tech @ DY Patil, Vercel/GitHub as platforms). If Piyush has real press mentions/awards, drop them in and I'll swap the list.
- **Rotating archive arrows fixed**: the ← / → buttons were earlier bound to `[data-ring-prev]`/`[data-ring-next]` *inside* the ring scene element only, but the buttons live outside it — so manual rotation never worked (auto-rotate silently covered for it). Now bound at document level; one click = exactly one frame.
- **Contact form**: powered by FormSubmit (same technique as the reference site). On the very first submission, FormSubmit emails a one-time activation link to piyushdivase0@gmail.com — click it once and the form delivers instantly thereafter. Until then, submissions are queued.
- **Athlete gallery** contains exactly what was provided: the B&W pair (`athlete-01.jpg` + `athlete-01-bw.jpg`) — nothing invented.
- Hero typeface: **Fraunces** (variable serif, soft wonky feel — pairs an artist's hand with an engineer's confidence).
