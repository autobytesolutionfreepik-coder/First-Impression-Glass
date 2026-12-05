# AGENTS.md — First Impression Glass (Next.js)

Rules for every human or AI agent working on this repo. **Follow them strictly.**
If a rule blocks you, update this file in the same change and say why.

---

## 1. Stack (do not swap)

| Concern | Tool |
|---|---|
| Framework | **Next.js 15 App Router**, TypeScript `strict` |
| UI / styling | **Material UI v9** (`sx`, `styled`, theme) + Emotion. No Tailwind, no CSS modules, no inline `style={{}}` except for values computed at runtime |
| Animation | **GSAP 3** + `@gsap/react` (`useGSAP`) + `ScrollTrigger`. No framer-motion, no CSS keyframe libraries |
| 3D | `three` + `@react-three/fiber` + `@react-three/drei` — only inside `src/components/visualizer/` |
| Fonts | Jost (headings), Montserrat (body/buttons), Inter (UI/cards), Plus Jakarta Sans (footer bar) |

## 2. Source of truth

1. **Figma** (frame `Frame 31`, 1920 × 14504). The CSS export lives in `design/figma-export.css`.
2. Screenshots of each section in `design/screens/`.
3. When Figma and the CSS export disagree, the **screenshot wins** for layout, the **CSS export wins** for colours, fonts, sizes and spacing.

## 3. Design tokens — never hard-code

- Colours, fonts, shadows, gutter → `src/theme/tokens.ts`. Import them; never type a hex in a component.
- Every px value in Figma is measured at **1920px**. Convert font sizes with `fluid(minPx, figmaPx)` so the desktop size is exact at 1920 and scales down smoothly.
- Page gutter = `gutter` (96px at 1920 → 16px on phones). Max content width = `maxContent` (1728).
- Corners are **square** (`borderRadius: 0`) everywhere except review cards, chat buttons and avatars — exactly as Figma.

## 4. Folder structure

```
src/
  app/              layout.tsx, page.tsx, globals.css, api/contact/route.ts
  components/
    layout/         Header, Footer, FloatingActions
    sections/       one file per Figma section, in page order
    ui/             reusable primitives (SectionHeading, ProductCard, SplitFeature, Reveal …)
    visualizer/     Design-Your-Layout section + 3D wall + procedural textures
  data/             ALL copy, lists, products, reviews, FAQ, visualiser catalogue
  lib/              gsap registration, helpers
  theme/            tokens.ts, theme.ts, ThemeRegistry.tsx
public/images/      section imagery (kebab-case .jpg)
```

- **Copy lives in `src/data/*.ts`, never inside JSX.** Inner pages will reuse it.
- One section = one component. Sections receive no layout props; they own their spacing.
- Reuse `ui/` primitives before writing new markup (e.g. all three product grids use `ProductLineSection`).

## 5. Responsiveness (mandatory for every change)

Test at **360, 390, 768, 1024, 1280, 1440, 1920, 2560** widths. Rules:
- No horizontal scroll at any width (`overflow-x: clip` on body is a safety net, not a fix).
- Grids: 4 cols ≥ 1200, 2 cols ≥ 600, 1 col below. Split sections stack image-first below `md`.
- Tap targets ≥ 44px. Inputs use `font-size ≥ 16px` on mobile (prevents iOS zoom).
- Images use `next/image` with `sizes` set.

## 6. Animation rules (GSAP)

- Register plugins once in `src/lib/gsap.ts`; import `gsap`/`ScrollTrigger` from there only.
- Always animate inside `useGSAP(() => …, { scope: ref })` so contexts are cleaned up.
- Use the declarative attributes handled by `<Reveal>`: `data-reveal="up|left|right|fade|scale"` and `data-stagger` on a parent.
- Durations 0.6–1.2s, ease `power3.out` / `expo.out`. Never animate layout properties (width/height/top) — only `transform` and `opacity`.
- Wrap everything in `gsap.matchMedia()` and honour `prefers-reduced-motion: reduce` (show final state instantly).

## 7. Visualiser ("Design Your Perfect Glass Block Layout")

- Component: `src/components/visualizer/Visualizer.tsx`. Home page shows all 12 categories; the Imperial Line page uses `<Visualizer only={['thinline', 'premiere']} id="imperial-visualizer" />`; every product page uses `<Visualizer only={[p.category]} initialSlug={p.slug} id="visualizer" />`.
- **It is driven by the real product catalog** (`src/data/products`), not by hand-made styles: category button → that category's blocks (real photos, collection chips) → that block's sizes → width/height → 3D wall.
- Every product has a `viz` block (generated): `sizes` in inches, a procedural fallback `style`, `frame` (vinyl/mortar) and `face` — the block's front-face photo used as the texture on every block of the 3D wall.
- Product cards always open the block's own page (`productHref(p)` → `/product/<slug>`): photo, PDF description, all sizes, specs, and its 3D visualizer. "View in 3D" buttons use `visualizerHref(p)` → `/product/<slug>#visualizer` — never send a product click to the home page. The home page still accepts `/?product=<slug>#visualizer` and old `?category=&style=` links.
- Grid maths: `computeGrid()` in `src/data/visualizer.ts` — `cols = floor(width / blockW)`, inputs clamped 12–240 in, max 40 × 40 blocks.
- The 3D wall is one `InstancedMesh` — never one mesh per block. Canvas loads with `next/dynamic` (`ssr: false`) and shows a skeleton.

## 8. Splash screen & intro sequencing

- `SplashScreen` (`src/components/layout/SplashScreen.tsx`) is rendered **first** in `app/page.tsx` so it is in the server HTML and covers the page before hydration — no flash of content.
- It uses `AnimatedLogo` (`src/components/ui/AnimatedLogo.tsx`). The static `Logo` stays for header/footer; never duplicate the mark's SVG paths elsewhere.
- Progress = real milestones (DOM ready, fonts, hero image, window load), smoothed with GSAP. Minimum 2.6 s on first visit, 0.9 s on a return visit in the same session (`sessionStorage`), hard cap 7 s.
- Scroll is locked while the splash is up and restored on exit.
- **Page intro animations must wait for the splash:** create them `paused: true` and start them with `onSplashDone(() => tl.play())` from `src/lib/splash.ts`. Never use a fixed `delay` to wait for the splash.
- `prefers-reduced-motion`: logo appears instantly, splash fades out in ≤ 0.4 s.

## 9. Forms

- MUI `TextField`s, client-side validation (required, email format, phone digits), then `POST /api/contact`.
- The API route validates again server-side. Email delivery is **TODO** (hook Resend / SMTP via env vars — never commit keys).
- Always show success / error feedback with a `Snackbar`.

## 10. Product catalog (Seves glass block)

Source: the client's PDF **Seves North American Glass Block Design Guide (SGB-041)**. Every block in it is its own
product — **268 products in 12 categories**. Never use page screenshots or cropped PDF pages as product images.

- **Data** `src/data/products/` — `catalog.ts` (generated, one entry per block, `sourcePage` = PDF page),
  `categories.ts` (12 categories + the page/anchor each lives on), `index.ts` (helpers: `productsByCategory`, `groupsOf`,
  `findProduct`, `relatedProducts`, `productHref`, `visualizerHref`).
- **Images** `public/images/products/<category>/<slug>.webp` (720×720, block on white) + `<slug>-face.webp` (3D texture) +
  `<slug>-diagram.webp` for special shapes. Made from the PDF's original embedded pixels with 4× Real-ESRGAN
  super-resolution — never upscale with plain resizing, never crop a page render. Re-run `scripts/extract-products/` if the PDF changes.
- **Components** `src/components/products/` — `<ProductCatalog category="…" />` is the product section on every category
  page (collection chips, search, `ProductCard` grid, quick view). `ProductDetail` / `ProductMedia` / `ProductSpecs` power `/product/[slug]`.
- **Routes** `/products` (all categories), `/products/[category]` (generic page; a hand-built page at the same path wins),
  `/product/[slug]` (268 static pages — kept outside `/products/*` so hand-built category folders never swallow them).
  Old `/products/imperial-line/<slug>` URLs redirect in `next.config.mjs`.
- **Product grid columns** (exception to §5 for small swatch tiles): 2 < 600px, 3 ≥ 600, 4 ≥ 900, 5 ≥ 1536.

| # | Category id | Page |
|---|---|---|
| 1 | `thinline` | `/products/imperial-line#thinline` |
| 2 | `premiere` | `/products/imperial-line#premiere` |
| 3 | `high-performance` | `/products/high-performance` |
| 4 | `solid-glass-brick` | `/products/high-performance#solid-glass-brick` |
| 5 | `basic-line` | `/products/basic-line` |
| 6 | `design-line` | `/products/design-line` |
| 7 | `doric` | `/products/doric` |
| 8 | `myminiglass` | `/products/myminiglass` |
| 9 | `pavers-orbis` | `/products/pavers-orbis` |
| 10 | `lightwise-systems` | `/products/lightwise-systems` |
| 11 | `pre-assembled` | `/products/pre-assembled` |
| 12 | `decobloc` | `/products/decobloc` |

## 11. Quality gates before you finish

1. `npm run build` passes with **zero** TypeScript errors.
2. No `console.log` left in components.
3. Every image has meaningful `alt`. Every icon-only button has `aria-label`.
4. Lighthouse: Performance ≥ 85, Accessibility ≥ 95 on desktop.
5. Compare against the screenshot side by side at 1920 and 390.

## 12. Content that still needs the client

- Final hero photo at full resolution. Product photos come from the client's PDF (enhanced); if Seves supplies original studio photos, replace files in `public/images/products/` keeping the **same names**.
- Real text for reviews by T. Whitley, Battle Crow, Gary Hawley (or a live Google Reviews feed).
- Footer blurb and visualiser intro (Figma has Lorem Ipsum; placeholder copy is in `src/data/content.ts`).
- Spelling fixes applied from Figma: "Qoute" → "Quote", "Pattrens/siuts", "numberous", "advise", "Engineerand", "creats", "trasmit", "TOUR SPACE" → "YOUR SPACE". Confirm with the client.
