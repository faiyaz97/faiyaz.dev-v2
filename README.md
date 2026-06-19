# Faiyaz.dev

A minimal personal portfolio for Farhan Uddin Faiyaz, rebuilt as a monochrome software engineering site with hand-drawn typography, sketched wireframe panels, and irregular line-art details.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- ESLint
- Prettier

## Getting Started

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run linting and type checks:

```bash
npm run lint
npm run typecheck
```

## Content Structure

Editable content lives in `src/data`.

- `src/data/site.ts` controls name, role, location, email, navigation, and social links.
- `src/data/profile.ts` controls hero metadata, about copy, and contact copy.
- `src/data/projects.ts` controls project entries, screenshots, stacks, and links.
- `src/data/experience.ts` controls timeline entries.
- `src/data/skills.ts` controls grouped technical skills.
- `src/data/principles.ts` controls the engineering principles section.

Shared TypeScript content types live in `src/types/content.ts`.

Reusable sketched wireframe components live in `src/components/ui/wireframe.tsx`.

The hand-drawn display font is loaded in `src/app/layout.tsx` and exposed as the `font-sketch` Tailwind token.

## Theme

The visual theme is controlled in `src/app/globals.css`.

Change only these two variables to test a new monochrome palette:

```css
--color-bg: #f5f5f0;
--color-fg: #050505;
```

All surfaces, borders, muted text, tags, form fields, focus states, and decorative line-art colors are derived from those two variables.

## Updating Projects

Add or edit entries in `src/data/projects.ts`.

Each project supports:

- Title and type
- Short description
- Tech stack
- GitHub, demo, or video links
- Image source and alt text

Project screenshots live in `public/assets/projects`.

## Updating Experience

Edit `src/data/experience.ts`.

Experience content is sourced from the current CV. Edit `src/data/experience.ts` when role details or dates change.

## Updating Social Links

Edit `socialLinks` in `src/data/site.ts`.

The current links are:

- GitHub: `https://github.com/faiyaz97`
- LinkedIn: `https://linkedin.com/in/faiyaz-fu/`
- Email: `faiyaz.f.uddin@gmail.com`

## Assets

Reused legacy assets are stored under `public/assets`.

- `public/assets/projects/globesnap.png`
- `public/assets/projects/footy-plan.png`
- `public/assets/projects/jobd.png`
- `public/assets/projects/fashion-mnist.png`

The FFU logo is rendered inline in `src/components/portfolio/minimal-portfolio.tsx` so it inherits the current foreground color.

## Deployment

The project is ready for Vercel.

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Use the default Next.js build settings.
4. Set the production domain to `faiyaz.dev`.
