# Krishnendu Patra — Portfolio

Personal portfolio of **Krishnendu Patra**, Software Engineer II at American Express.

**Live:** https://krishdu.github.io/portfolio/

## Tech stack

- [React 18](https://react.dev) + TypeScript 5 (strict)
- [Vite](https://vite.dev) for dev server and production build
- [Chakra UI v2](https://v2.chakra-ui.com) + Emotion for styling, with light/dark mode
- [Framer Motion](https://motion.dev) for scroll-reveal animations
- [React Router v7](https://reactrouter.com) (hash routing, so it works on GitHub Pages)
- Self-hosted Red Hat variable fonts (no third-party font CDN)

## Getting started

Requires **Node 22 LTS or newer** (see `.nvmrc`).

```bash
nvm use          # or install Node 22+
npm install
npm run dev      # http://localhost:5173/portfolio/
```

| Script              | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Start the dev server with hot reload            |
| `npm run build`     | Type-check, then build to `build/`              |
| `npm run preview`   | Serve the production build locally              |
| `npm run lint`      | ESLint (TypeScript + React hooks rules)         |
| `npm run typecheck` | TypeScript only                                 |
| `npm run deploy`    | Build and push `build/` to the `gh-pages` branch |

## Updating content

All content lives in plain data files. You don't need to change any components to update it.

| What                                    | Where                     |
| --------------------------------------- | ------------------------- |
| Name, headline, pitch, email, socials, résumé link | `src/config/site.ts` |
| Work experience                         | `src/data/experience.ts`  |
| Education & certifications              | `src/data/education.ts`   |
| Skills                                  | `src/data/skills.ts`      |
| Projects                                | `src/data/projects.ts`    |

Blog posts are fetched from Medium (`@krishnendupatra`) at runtime.

**Project demo media:** use animated WebP instead of GIF. It is usually 40–60 % smaller:

```bash
gif2webp -lossy -q 60 -m 4 -mt demo.gif -o demo.webp
```

## Project structure

```
src/
  main.tsx, App.tsx       entry point, providers, routes
  config/site.ts          personal details & section list
  data/                   experience, education, skills, projects
  theme/                  Chakra theme + tag colours
  pages/                  Home, Projects, ProjectDetail, Blog, 404 (lazy-loaded)
  components/
    common/               Card, Section, TechTag, Motion, ExternalLink
    layout/               Layout, Navbar, Footer, ColorModeToggle
    home/                 Hero, Experience, Skills, Projects, Education, Contact
    projects/             ProjectCard, ProjectDemo
  hooks/                  section navigation, Medium feed, document title
  utils/                  date helpers
```

## Deployment (GitHub Pages)

There are two ways to deploy. Use one or the other.

**A. GitHub Actions (recommended).** `.github/workflows/deploy.yml` lints, builds, audits and deploys on every push to `master`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

**B. Manual.** Run `npm run deploy` to publish `build/` to the `gh-pages` branch. Pages source must then be **Deploy from a branch → gh-pages**.

`vite.config.ts` sets `base: "/portfolio/"`. Change it if the repository is renamed.
