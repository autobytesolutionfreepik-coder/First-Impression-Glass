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

- Catalogue (categories → styles → sizes) is in `src/data/visualizer.ts`. Add products there only.
- Clicking a category button **must** change: the sub-copy, the available styles, the available sizes, and the frame type — then reset to the category defaults.
- Block size + width/height inputs drive the grid: `cols = floor(width / blockW)`, `rows = floor(height / blockH)`. Inputs are clamped (12–240 in) and the grid is capped at 40 × 40 blocks for performance.
- The 3D wall is one `InstancedMesh` — never render one mesh per block.
- Glass textures are procedural (`textures.ts`), so no image download is needed. If real Seves texture photos arrive, swap them in `textures.ts` and keep the same API.
- The 3D canvas is loaded with `next/dynamic` (`ssr: false`) and must show a skeleton while loading.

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

## 10. Quality gates before you finish

1. `npm run build` passes with **zero** TypeScript errors.
2. No `console.log` left in components.
3. Every image has meaningful `alt`. Every icon-only button has `aria-label`.
4. Lighthouse: Performance ≥ 85, Accessibility ≥ 95 on desktop.
5. Compare against the screenshot side by side at 1920 and 390.

## 11. Content that still needs the client

- Final hero photo + all product photos at full resolution (current ones are cropped from the design screenshots — replace files in `public/images/` keeping the **same names**).
- Real text for reviews by T. Whitley, Battle Crow, Gary Hawley (or a live Google Reviews feed).
- Footer blurb and visualiser intro (Figma has Lorem Ipsum; placeholder copy is in `src/data/content.ts`).
- Spelling fixes applied from Figma: "Qoute" → "Quote", "Pattrens/siuts", "numberous", "advise", "Engineerand", "creats", "trasmit", "TOUR SPACE" → "YOUR SPACE". Confirm with the client.
