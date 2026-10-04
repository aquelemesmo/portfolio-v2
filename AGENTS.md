# AGENTS.md

## Stack
- React 19 + Vite 8 + TypeScript + Tailwind CSS v4 (theme tokens in `src/index.css` `@theme`) + framer-motion.
- Package manager: **bun** (node/npm are not installed on this machine).

## Commands
- Dev server: `bun run dev`
- Typecheck: `bunx tsc -b`
- Lint: `bun run lint` (one known warning in `src/interface/ColorBends.tsx`: init effect intentionally runs once)
- Build: `bun run build` — note `dist/` is tracked in git; to verify a build without touching it use `bunx vite build --outDir <temp dir> --emptyOutDir`.
- Git needs `git -c safe.directory=G:/portfolio2 <cmd>` (repo ownership differs from the current user).

## Structure
- Project list: `src/data/projects.ts` (categories without projects are hidden from the filter).
- Projects section (`src/components/Projects.tsx`) is a category showcase: sticky list of categories ("All" + categories with projects, each with its count and the matching service description from `t.about.services`) + grid of every project in the selected category (`ProjectCard.tsx`). Categories switch on click (not hover) because grid height varies; when the count is odd, the first card spans 2 columns.
- Texts (EN/PT): `src/i18n/translations.ts`; use `useLanguage()` from `src/i18n/LanguageContext.ts`.
- Optional bilingual project descriptions: `description: {en, pt}` on a project in `src/data/projects.ts`.
