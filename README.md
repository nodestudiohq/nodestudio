# NodeStudio website

Next.js (App Router) + TypeScript + Tailwind CSS v4. Static, typed content. No database.

## Setup
```bash
npm install next@latest react@latest react-dom@latest lucide-react
npm install -D typescript @types/node @types/react @types/react-dom tailwindcss@latest @tailwindcss/postcss@latest tsx
cp .env.example .env.local
npm run dev
```
`npm run build` first runs `validate:content` (see below). Requires a current Node LTS.

## Content workflow
- Projects: `src/data/projects.ts`. All start as `draft` and are hidden publicly.
  A project appears only when `status: "published"` AND it passes every check in
  `src/lib/content.ts` (all fields, approved + redacted screenshots, disclosure, no confidential-term leaks).
- `npm run validate:content` lists outstanding items per draft and **fails the build**
  if a published project is incomplete or an anonymised project leaks a confidential term.
- Testimonials: `src/data/testimonials.ts`. Hidden unless `status: "published"` with permission recorded.
- WhatsApp number / email: `src/lib/constants.ts` only. Links are built by `src/lib/whatsapp.ts`.
- Screenshots: place approved files in `public/projects/<slug>/`.
