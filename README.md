# Dr. Sunil Khilari — Academic & Research Portfolio

Production-ready academic portfolio website for **Dr. Sunil Khilari** (PhD, MCA, MBA) — Associate Professor, SPPU PhD Research Guide, MoE Innovation Ambassador, Researcher, and Author.

## Features Audited & Verified

- **Navigation & Accessibility**: Sticky 3-zone header with active section tracking, smooth anchor scrolling, mobile navigation drawer, keyboard `Escape` handling, skip-to-content link, and WCAG AA contrast.
- **CV & Supporting Portfolios**: Single dedicated CV download (`Curriculum Vitae 2026`, `/cv/Dr-Sunil-Khilari-CV-2026.pdf`) placed exclusively in the closing collaboration section, plus Teaching Contribution and 14-Year Achievements PDFs.
- **Searchable Academic Repository**: Visual period/country/grant charts alongside a filterable, searchable catalog of 61 research publications (with sanitized external paper links + Google Scholar search links), 23 granted/published patents, 13 books, 6 software copyrights, 2 trademarks, and 11 consultancy grants.
- **Image Gallery & Lightbox**: 40+ WebP-optimized portraits, Nobel Laureate interactions, and documentary event photographs (`13 KB–88 KB` each) across 8 categories with lazy loading, fallback handling, and an accessible fullscreen Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Validated Contact Form & Direct Links**: Real-time field validation, honeypot spam protection, copy-to-clipboard buttons, verified `mailto:` and `tel:` links, and optional `VITE_CONTACT_ENDPOINT` support.
- **SEO & Performance**: OpenGraph, Twitter Cards, Schema.org `Person` JSON-LD, `robots.txt`, `sitemap.xml`, SVG favicon, and WebP image optimization.

## Project Folder Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Actions CI build & Pages artifact workflow
├── public/
│   ├── assets/aistudio/                # Original source PDFs and reference assets
│   ├── cv/
│   │   └── Dr-Sunil-Khilari-CV-2026.pdf
│   ├── images/
│   │   ├── gallery/                    # Documentary WebP photos
│   │   ├── portraits/                  # Optimized WebP studio & campus portraits
│   │   └── profile-gallery/            # Optimized WebP photos extracted from Profile PDF
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── GallerySection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ResearchAndPublicationsSection.tsx
│   │   ├── SafeImage.tsx
│   │   └── TeachingAndAchievementsSection.tsx
│   ├── data/
│   │   ├── patentsAndIp.ts             # 23 patents, 6 copyrights, 2 trademarks, 13 books, 11 grants
│   │   ├── profile.ts                  # Bio, impact stats, career timeline, charts, roles, awards
│   │   ├── publications.ts             # 61 audited research papers & URL helpers
│   │   └── teachingAndGallery.ts       # Teaching contributions & categorized gallery items
│   ├── types/
│   │   └── portfolio.ts                # TypeScript domain interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── metadata.json
├── netlify.toml
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Installation Instructions

1. Ensure **Node.js 20+** and **npm** are installed.
2. Install project dependencies:
   ```bash
   npm install
   ```
3. (Optional) Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` if using a hosted form backend (e.g., Formspree):
   ```bash
   cp .env.example .env
   ```
4. Start the local development server on port `3000`:
   ```bash
   npm run dev
   ```

## Build Instructions

Run TypeScript type-checking and create the production bundle in `dist/`:

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment Instructions (GitHub + Hosting Provider)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Production-ready portfolio for Dr. Sunil Khilari"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy via Vercel (Recommended)

1. Sign in to [Vercel](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import `<your-repo>`.
3. Vercel automatically detects `vercel.json` and Vite:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. (Optional) Add `VITE_CONTACT_ENDPOINT` in **Environment Variables**.
5. Click **Deploy**. Every push to `main` automatically deploys a fresh production build.

### 3. Alternative: Deploy via Netlify

1. Connect your GitHub repository in [Netlify](https://app.netlify.com).
2. `netlify.toml` pre-configures `npm run build`, publish directory `dist`, SPA routing, and security headers.

### 4. Alternative: GitHub Pages

1. In GitHub repository **Settings → Pages**, set Source to **GitHub Actions** (or set `VITE_BASE_PATH=/<your-repo>/` in repository Variables if hosted under a subpath).
2. The included `.github/workflows/deploy.yml` runs `npm run lint`, `npm run build`, and uploads `./dist` as a Pages artifact.
