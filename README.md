# Portfolio — Alfredo Guerrero González

Personal portfolio site: **https://alfredo-guerrero-gonzalez.web.app**

Java & Oracle developer working on LLM integration, MCP and REST APIs. This site is a
static one-page portfolio that I use to learn the TypeScript / Astro ecosystem and to
practice a real CI/CD pipeline.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | [Astro](https://astro.build) (TypeScript, strict) | Ships plain HTML with zero JavaScript by default: fast and nothing to maintain on a server |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 | Utility classes, dark/light mode, responsive layout |
| Hosting | Firebase Hosting | Free tier, HTTPS and CDN included |
| CI/CD | GitHub Actions | Builds and deploys on every push to `main`; preview URLs for pull requests |

## Project structure

```
src/
├── data/profile.ts      # All site content (text, projects, skills, links) — edit here
├── components/          # Hero, About, Projects, Skills, Contact, Header, ...
├── layouts/Layout.astro # HTML shell, SEO meta tags, theme handling
├── pages/index.astro    # The single page that composes the sections
└── styles/global.css    # Tailwind entry point
public/                  # Static files served as-is (cv.pdf, favicon)
```

Content and layout are separated: changing a project description or adding a skill only
touches `src/data/profile.ts`, whose TypeScript interfaces document every field.

## Run locally

Requires Node.js 22.23+ (the pipeline uses Node 24).

```bash
npm install
npm run dev       # http://localhost:4321 with live reload
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Deployment pipeline

```
git push (main) ──> GitHub Actions ──> npm ci && npm run build ──> Firebase Hosting (live)
pull request    ──> GitHub Actions ──> npm ci && npm run build ──> temporary preview channel
```

- Workflows live in `.github/workflows/` (`firebase-hosting-merge.yml` and
  `firebase-hosting-pull-request.yml`).
- Deployment uses a Firebase service account stored as a GitHub Actions secret; no keys are
  committed to the repository.
- The target site is set in `firebase.json` (`"site": "alfredo-guerrero-gonzalez"`).
- Long-lived cache headers are applied to hashed build assets under `/_astro/`.

## Roadmap

- [ ] Contact form
- [ ] Open Graph image for link previews (WhatsApp, LinkedIn)
- [ ] Mobile navigation menu
- [ ] Spanish version

## Contact

[LinkedIn](https://www.linkedin.com/in/alfredo-guerrero-gonzalez) ·
[GitHub](https://github.com/alfredoa29)
