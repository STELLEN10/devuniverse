# DevUniverse
### A visual deep-dive into developer archetypes, coding languages, and platforms
### Built by Stellen Ncube — Next.js 14 · TypeScript · Tailwind CSS

---

## What it is

An interactive, cinematic showcase of 6 developer archetypes — their languages, tools, platforms, and signature power moves. Features advanced CSS animations, interactive UI components, and a dark industrial-brutalist aesthetic.

---

## Tech Stack

| Layer      | Tech                         |
|------------|------------------------------|
| Framework  | Next.js 14 (App Router)      |
| Language   | TypeScript                   |
| Styling    | Tailwind CSS + Custom CSS    |
| Fonts      | Bebas Neue + Cabinet Grotesk + DM Mono |
| Deploy     | Vercel / GitHub Pages        |

---

## Features

- **Hero** — Cinematic full-viewport opening with animated typewriter terminal, shimmer title, scan-line effects
- **Developer Grid** — 6 interactive archetype cards with tab switching (Languages / Tools / Traits), hover effects, glowing accents
- **Languages Section** — 11 programming languages with click-to-expand detail panels, category badges, and "used by" cross-reference
- **Platform Matrix** — Interactive table mapping developer types to platforms (Web, Mobile, Desktop, Cloud, CLI, Embedded) with filterable columns
- **Advanced Effects** — CSS noise texture, scan lines, radial glows, shimmer text, floatY animations, slide reveals

---

## Project Structure

```
devuniverse/
├── app/
│   ├── layout.tsx          # Root layout, metadata
│   └── page.tsx            # Main page — assembles all sections
├── components/
│   ├── Hero.tsx            # Cinematic hero with terminal animation
│   ├── DevGrid.tsx         # Grid of developer archetype cards
│   ├── DevCard.tsx         # Individual card with tabs + hover effects
│   ├── LanguagesSection.tsx # Language showcase with click-expand detail
│   ├── PlatformMatrix.tsx  # Interactive matrix table
│   ├── SectionHeader.tsx   # Reusable section heading component
│   └── Footer.tsx          # Footer with tech badges
├── data/
│   ├── developers.ts       # All 6 developer type definitions
│   └── languages.ts        # All 11 language definitions with SVG icons
├── types/
│   └── index.ts            # TypeScript interfaces
├── styles/
│   └── globals.css         # CSS variables, keyframes, utilities
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Setup

```bash
npm install
npm run dev
```
Open http://localhost:3000

### Build for production
```bash
npm run build
npm run start
```

### Deploy to Vercel
```bash
npx vercel
```

### Deploy to GitHub Pages
Update `next.config.js`:
```js
const nextConfig = {
  output: 'export',
  basePath: '/devuniverse',  // your repo name
  trailingSlash: true,
};
```
Then push — add GitHub Actions workflow or deploy manually:
```bash
npm run build
# push the 'out/' folder to gh-pages branch
```

---

## Developer Types Covered

1. **Frontend Engineer** — JS/TS/CSS · React · Web
2. **Backend Engineer** — Python/Go/SQL · FastAPI · Cloud/CLI
3. **Mobile Developer** — Swift/Kotlin/Dart · Xcode/Flutter · Mobile
4. **Systems Engineer** — Rust/C++ · LLVM · Desktop/Embedded
5. **Full Stack Developer** — TS/Python/SQL · Next.js/Prisma · Web/Cloud
6. **DevOps / Platform Engineer** — Go/Python · K8s/Terraform · Cloud/CLI

---

*100% self-taught. Built from scratch. Shipped from South Africa.*
