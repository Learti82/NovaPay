# NovaPay

A high-end fintech SaaS landing page — **luxury dark** design direction
(Linear.app meets Stripe). Deep navy/black backgrounds, electric-blue accents,
sharp typography, and a subtle grain texture overlay.

Built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

## Sections

1. **Navbar** — glassmorphism blur that intensifies on scroll, logo / nav / CTA.
2. **Hero** — word-by-word headline reveal (0.05s stagger), delayed subheadline,
   primary + secondary CTAs, and a floating 3D-ish credit card that rotates on hover.
3. **Logos** — marquee strip of six text-based SVG company logos.
4. **Features** — bento grid (2×2 + one wide card) with gradient borders and
   scroll-triggered Framer Motion reveals.
5. **Stats** — three counters that count up when scrolled into view.
6. **Pricing** — Starter / Pro / Enterprise with a glowing Pro card and an
   animated monthly/yearly toggle.
7. **Footer** — minimal, dark.

## Design tokens

- Background `#0a0a12`, hero radial fades to `#0d1a2e`
- Electric blue accent `#3B82F6`
- Fonts: **Syne** (headings), **Inter** (body) via Google Fonts

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
```

All data is dummy/static — there is no backend. The page is fully responsive
and uses smooth scrolling.
