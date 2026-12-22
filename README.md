# fa-portofolio

Personal portfolio built with Astro, Tailwind CSS, GSAP and Lenis. Playful Saweria-inspired theme: Comfortaa headings, IBM Plex Mono body, bold borders, hard shadows and pastel color blocks. Light/dark mode and ID/EN content. Extra motion from Vanta.js, Lottie and Rough Notation.

## Run

```sh
bun install
bun dev        # http://localhost:4321
bun build      # static output in dist/
bun preview
```

In this workspace use the background dev server: `astro dev --background` (manage with `astro dev status|logs|stop`).

## Edit content

All text, links, projects, journey entries, services, testimonials and stats live in `src/data/site.ts`. Every string is `{ id, en }` and is rendered server-side for the current locale.

Language lives in the URL: `/en/` and `/id/`. The nav toggle links to the same page in the other locale. `/` redirects to `/en/`.

Theme is light by default. The nav toggle switches to dark and saves the choice.

The nav CV button downloads `public/cv.pdf`. Replace that file with the real CV.

## Structure

```text
src/
├── data/site.ts             # content, bilingual
├── lib/animations.ts        # Lenis + GSAP/ScrollTrigger, theme, menu, filters
├── lib/icons.ts             # tech and social logos (simple-icons)
├── lib/vanta.ts             # lazy Vanta backgrounds (DOTS on Contact, NET on detail)
├── lib/lottie.ts            # lazy Lottie sparks (Hero, Contact, detail)
├── lib/notation.ts          # Rough Notation annotations
├── assets/lottie/spark.json
├── types/vanta.d.ts
├── styles/global.css        # Tailwind entry, theme tokens, keyframes
├── layouts/Layout.astro
├── components/
│   ├── Nav.astro  Hero.astro  Marquee.astro  About.astro
│   ├── Journey.astro  Services.astro  Skills.astro
│   ├── Projects.astro  Stats.astro  Testimonials.astro
│   ├── Contact.astro  Footer.astro
│   ├── CursorGlow.astro  TechIcon.astro  Avatar.astro  Mock.astro
│   └── ProjectCard.astro
└── pages/
    ├── index.astro          # redirects to /en/
    └── [lang]/
        ├── index.astro
        └── work/
            ├── index.astro      # all projects
            └── [slug].astro     # static project case studies
```

Animations respect `prefers-reduced-motion`.
