# Nexora Landing Page

A full dark, cinematic landing page for a SaaS/AI business — built with React, Vite, TypeScript, Tailwind CSS, and shadcn/ui conventions. Features a video hero with a raw Three.js particle field, scroll parallax, GSAP-ready text animation components, and vanilla-tilt 3D card interactions.

## Requirements
- Node.js 18+
- npm or yarn

## Setup & Run

Follow these steps:

1. Extract the downloaded ZIP file.

2. Open Terminal (Mac/Linux) or Command Prompt (Windows), and navigate to the extracted folder:
```bash
cd nexora
```

3. Install dependencies (only required once):
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to:
```
http://localhost:5173
```

## Build for production
```bash
npm run build
npm run preview
```

## Project structure
```
nexora/
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── postcss.config.js
├── README.md
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css          ← CSS variables, keyframes, utility classes
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Stats.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── FinalCTA.tsx
│   │   ├── Footer.tsx
│   │   ├── ParticleField.tsx   ← Three.js canvas
│   │   ├── ScanLine.tsx        ← fixed scan-line + noise overlay
│   │   ├── GlitchText.tsx
│   │   ├── ScrambleText.tsx
│   │   ├── SplitReveal.tsx
│   │   ├── TypewriterText.tsx
│   │   └── GradientFlowText.tsx
│   └── hooks/
│       ├── useParallax.ts      ← scroll parallax hook
│       ├── useInView.ts        ← IntersectionObserver hook
│       ├── useCountUp.ts       ← number counter animation hook
│       └── useTilt.ts          ← vanilla-tilt hook
```

## Notes
- All decorative animation respects `prefers-reduced-motion`.
- Parallax and 3D tilt are disabled on viewports under 768px; the particle count also drops from 800 to 300 on mobile.
- The hero video, testimonial avatars, and step icons are loaded from external URLs (CloudFront/Unsplash) — swap these for your own assets in production.
