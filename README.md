# fa-portofolio

Personal portfolio of **Fariskha Agustino Farendra** — web & mobile developer and DevOps, based in Tulungagung, East Java.

Static site built with Astro, Tailwind CSS and GSAP. Playful Saweria-inspired look: Comfortaa headings, IBM Plex Mono body, pastel blocks, bold borders and hard shadows.

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-98E8C1?style=flat-square)

## Features

- Bilingual, server-rendered routes: `/en/` and `/id/`
- Light and dark theme, saved in `localStorage`
- Animated hero, marquee, sticky project stack, journey timeline and stat counters
- 3D tilt, magnetic buttons, cursor trail and Rough Notation annotations
- Lazy WebGL background (Vanta + Three.js) and Lottie sparks
- Static project case studies
- CV download
- Responsive layout and `prefers-reduced-motion` support

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Astro 7 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript |
| Motion | GSAP + ScrollTrigger, Lenis |
| Background | Vanta.js, Three.js |
| Animation | Lottie |
| Annotation | Rough Notation |
| Icons | Simple Icons |

## Project structure

```text
.
├── public/
│   ├── Fariskha-1.jpg        # hero photo
│   ├── Fariskha-2.jpg        # about photo
│   ├── cv.pdf                # downloadable CV
│   └── favicon.svg
├── src/
│   ├── assets/lottie/spark.json
│   ├── components/
│   ├── data/site.ts          # all content, bilingual
│   ├── layouts/Layout.astro
│   ├── lib/
│   │   ├── animations.ts     # GSAP, Lenis, theme, reveals
│   │   ├── icons.ts          # tech and social logos
│   │   ├── lottie.ts
│   │   ├── notation.ts
│   │   └── vanta.ts
│   ├── pages/
│   │   ├── index.astro      # redirects to /en/
│   │   └── [lang]/
│   │       ├── index.astro
│   │       └── work/
│   │           ├── index.astro   # all projects
│   │           └── [slug].astro  # case studies
│   ├── styles/global.css    # Tailwind entry, theme tokens
│   └── types/vanta.d.ts
├── astro.config.mjs
├── LICENSE
└── package.json
```

## Getting started

Requirements: Node `>=22.23.4` and Bun (or npm/pnpm).

```sh
bun install
bun dev
```

Open `http://localhost:4321`.

### Scripts

| Command | Action |
| --- | --- |
| `bun dev` | Start the dev server |
| `bun build` | Build the static site to `dist/` |
| `bun preview` | Preview the production build |
| `bun astro ...` | Run Astro CLI commands |

## Content

Everything editable lives in `src/data/site.ts`:

- Name, role, location and contact
- Nav items and CV link
- Hero copy
- Journey entries (work and study)
- Services, skills, stats and testimonials
- Projects and their case-study content
- Footer text

Every string is `{ id, en }`. Pages render the locale from the URL, so both values are required.

### Routes

| Route | Content |
| --- | --- |
| `/` | Redirects to `/en/` |
| `/en/`, `/id/` | Home |
| `/en/work/`, `/id/work/` | All projects |
| `/en/work/<slug>/`, `/id/work/<slug>/` | Project case study |

### Photos and CV

- Replace `public/Fariskha-1.jpg` and `public/Fariskha-2.jpg` with your own photos.
- Replace `public/cv.pdf` with the real CV. The nav button links to it with `download`.

### Theme

Design tokens live in `src/styles/global.css` under `@theme inline`.

- Light theme: `:root`
- Dark theme: `[data-theme='dark']`
- Dark variant: `@custom-variant dark`

Components use Tailwind utilities; only tokens, keyframes and third-party overrides stay in CSS.

## Deployment

The output is fully static:

```sh
bun build
```

Upload `dist/` to any static host: Vercel, Netlify, Cloudflare Pages, GitHub Pages, or a plain server. No adapter or server runtime is needed.

## License

[MIT](./LICENSE) © 2026 Fariskha Agustino Farendra

## Author

- GitHub: [@FarendraAugust](https://github.com/FarendraAugust)
- Portfolio: [fa-portofolio](https://github.com/FarendraAugust/fa-portofolio)
