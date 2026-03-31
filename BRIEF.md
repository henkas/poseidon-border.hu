# Poseidon Elfmagic Kennel — Website Rebuild Brief

## What to build
A modern, static website for a Hungarian Border Collie sport kennel. Must deploy to GitHub Pages.

## Framework
Use **Astro** with the Cloudflare adapter. Cloudflare Pages gives us edge functions for proper geo-based language detection via the `cf-ipcountry` header.

## Content
All content is in `scraped/main-site.md` and `scraped/sitemap.md`. Read them carefully.
Images are in `scraped/images/`.

## Key Requirements

### 1. Multilingual (Hungarian + English)
- Hungarian is the DEFAULT language
- English as secondary
- Geo-detection: if visitor is from Hungary → HU, otherwise → EN
- Language switcher in the header (HU/EN toggle)
- URL structure: `/` for HU (default), `/en/` for English
- All content must be translated to English

### 2. Site Structure (single domain, all merged)
- **Home / About** (`#rolunk`) — kennel intro, 30+ years history, agility
- **Dogs** (`#kutyaim`) — profiles for: Nyra, Wicca, Thorin, Ginny, Liana (each with their details from the content)
- **In Memoriam** — 7 remembered dogs
- **Contact** — Fejes Zsuzsanna, phone, email, social links
- NO puppies/litters section for now (will be added later)

### 3. Design
- Modern, clean, responsive
- Dog-friendly warm aesthetic (not corporate)
- Hero section with a nice photo
- Dog cards/profiles with photos
- Social links: Facebook, Instagram, TikTok (URLs in the content)
- Mobile-first responsive

### 4. Cloudflare Pages Deployment
- Use `@astrojs/cloudflare` adapter for SSR on the edge
- Geo-detection middleware: read `cf-ipcountry` header → if `HU` serve Hungarian, otherwise English
- The repo will be connected to Cloudflare Pages via Git integration (auto-deploy on push)

### 5. Images
- Copy images from `scraped/images/` into the site's public assets
- Use them appropriately in the design

## Content Details
Read `scraped/main-site.md` for all text content.
Read `scraped/sitemap.md` for the structured overview.

## What NOT to do
- No puppies/litters section
- No mydogs subdomain links (that subdomain is dead)
- Don't use any CDN-hosted assets from carrd.co
