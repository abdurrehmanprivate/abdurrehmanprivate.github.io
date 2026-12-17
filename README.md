# abdur-rehman.me

Personal portfolio of **Abdur Rehman**, SOC Analyst & Security Engineer.
Live at [abdur-rehman.me](https://abdur-rehman.me).

## Stack

- **Next.js 16** (App Router, static export via `output: "export"`)
- **Tailwind CSS v4** with a custom "SOC console" design system in `src/app/globals.css`
- **React Three Fiber** for the interactive threat-map globe (`src/components/ThreatGlobe.tsx`)
- **Framer Motion** for scroll reveals and UI transitions
- Geist + Geist Mono via `next/font`

## Features

- Animated 3D globe with simulated attack arcs converging on Islamabad, paused when off-screen
- Typed terminal intro and a simulated SOC event stream in the hero
- Command palette (`Ctrl/⌘ + K`) for navigation and quick contact actions
- Live GitHub repositories pulled client-side from the GitHub API, with an offline fallback
- Scroll-spy navbar, cursor spotlight cards, `prefers-reduced-motion` support
- `/semester-projects` archive with category filters

## Editing content

All facts (experience, projects, skills, certifications, honors, coursework) live in
[`src/data/site.ts`](src/data/site.ts). Components only handle presentation.

## Development

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static export and
publishes `./out` to GitHub Pages with the `abdur-rehman.me` custom domain.
