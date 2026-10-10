# First Impression Glass — Home Page

Next.js 15 (App Router) · TypeScript · Material UI · GSAP · Three.js (React Three Fiber)

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Read first
**`AGENTS.md`** — the project rules (stack, tokens, structure, responsiveness, animation, visualiser, quality gates). Follow it for every change.

## Where things are
- Copy & lists: `src/data/content.ts`
- Visualiser catalogue (categories → styles → sizes): `src/data/visualizer.ts`
- Design tokens: `src/theme/tokens.ts`
- Figma CSS export + section screenshots: `design/`
- Images: `public/images/` — cropped from the design screenshots; replace with full-res Figma exports using the same file names.
- Contact/quote endpoint: `src/app/api/contact/route.ts` (validates; email delivery is a TODO).
