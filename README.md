# Portfolio

Personal portfolio of Parimal Savaj, AI Product Engineer. Built with [Astro](https://astro.build) as a static site.

- Layout follows [devportfolio by Ryan Fitzgerald](https://github.com/RyanFitzgerald/devportfolio) (MIT):
  Hero, About, Projects, Experience.
- Colour palette and footer are inspired by [LatentFolio](https://github.com/Dharani-Eswaramurthi/latentfolio) (MIT).
- Headings use [Doto](https://fonts.google.com/specimen/Doto), a free dot-matrix font (OFL) in the
  style of the Nothing phone UI. Body text uses Instrument Sans, labels use JetBrains Mono.
- The code is original.

The earlier LatentFolio-style design is saved on the `design/latentfolio` branch.

## Run it

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve the built site
```

## Where things live

| What | File |
| --- | --- |
| All text content (profile, projects, notes, skills, journey) | `src/data/site.ts` |
| Colours, fonts, layout | `src/styles/global.css` |
| Home page | `src/pages/index.astro` |
| Case-study pages (`/work/metricsense`, `/work/efficia`, `/work/ekam`) | `src/pages/work/[slug].astro` |
| Project illustrations | `src/components/ProjectVisual.astro` |
| MetricSense architecture diagram | `src/components/ArchitectureDiagram.astro` |
| Header, footer | `src/components/Header.astro`, `src/components/Footer.astro` |

## Before publishing

These are placeholders in `src/data/site.ts`. Empty values hide the related buttons and links.

- [ ] `profile.name`: confirm the spelling (taken from the GitHub handle).
- [ ] `profile.email`: adds the email button, copy button and footer link.
- [ ] `profile.resume`: put `resume.pdf` in `public/` and set this to `/resume.pdf`.
- [ ] `profile.location`: optional, shown next to the status pill.
- [ ] `socialLinks`: add your LinkedIn URL.
- [ ] `journey.roles[].note`: optional one-line note per role.
- [ ] Set the `SITE_URL` environment variable on your host (for example `https://yourname.dev`), so canonical URLs, Open Graph tags and the sitemap use your domain.
- [ ] Check with Avesta Technology that the MetricSense and Efficia case studies are fine to publish.

## Content rules

From the "Me" notes: no user counts, speed-up percentages or "large-scale" claims; real job titles only;
Ekam lists only what is built and marks the rest as planned.

## Deploy

The output in `dist/` is static, so it can be hosted on Vercel, Netlify, Cloudflare Pages or GitHub Pages.
