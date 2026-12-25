# Md. Rifat Hossen — Systems Engineer, AI Researcher & Founding Architect

[![Next.js 16](https://img.shields.io/badge/Next.js-16.0.10-090B10?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.1-2563EB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0F766E?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Hosting_%26_Firestore-D97706?style=flat-square&logo=firebase&logoColor=white)](https://firebase.google.com/)
[![Springer Nature Q2](https://img.shields.io/badge/Springer_Nature-Q2_Journal-B45309?style=flat-square)](https://link.springer.com/)
[![IEEE Author](https://img.shields.io/badge/IEEE-4x_Conference_Author-00629B?style=flat-square&logo=ieee)](https://ieeexplore.ieee.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669.svg?style=flat-square)](LICENSE)

> Lifetime personal portfolio, peer-reviewed research archive, technical journal, creative studio, and Firestore-backed author CMS engineered with **Next.js 16 Static Export**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Firebase Hosting & Cloud Firestore**.

**Live Production Site:** [rifathossen47.web.app](https://rifathossen47.web.app)  
**Journal & Engineering Notes:** [rifathossen47.web.app/blog](https://rifathossen47.web.app/blog)  
**Author Lab CMS:** [rifathossen47.web.app/lab/login](https://rifathossen47.web.app/lab/login)

---

## Design System (v4.0 — Obsidian & Cobalt Editorial)

Built to stay unmistakably crisp and monochrome at its core while giving recruiters, academic reviewers, and visitors instant 15-second comprehension:

- **85% Monochrome Foundation:** Pure White (`#FFFFFF`), Cool Alabaster (`#F8FAFC`), and Deep Obsidian (`#090B10`) surfaces with WCAG AA+ Slate ink contrast.
- **15% Purposeful Semantic Accents:**
  - **Royal Cobalt (`#2563EB` / `#60A5FA`):** Primary CTAs, active navigation state, links, and interactive focus rings — harmonized directly with the hero portrait.
  - **Live Emerald (`#059669`):** Active production systems (`● Live`), verified GitHub PDF credentials, and success confirmations.
  - **Prestige Amber (`#B45309`):** Scopus Q2 Journal, First Author badges, CGPA `3.60/4.00` Distinction, and Golden A+ milestones.
  - **Subtle Domain Tints:** Soft Cobalt (`Full-Stack`), Violet (`AI & ML / NLP`), Teal (`Mobile & IoT`), and Sky (`IEEE`) chips for zero-effort visual scanning.

---

## Architecture & Routes

```text
rifathossain47/
├── app/
│   ├── page.tsx                  # Recruiter-first executive overview (Hero -> Core Pillars -> Live Systems -> Research -> Ventures -> Journey -> Journal)
│   ├── projects/page.tsx         # 4 Flagship live platforms + 6 filterable engineering/ML systems
│   ├── research/page.tsx         # 6 peer-reviewed Springer Nature & IEEE papers + DOI + BibTeX + Poster
│   ├── experience/page.tsx       # Ventures (REVEKEN, KREMS, W3 Eden), Education, Tech Stack, 500+ DSA & 15 Verified PDFs
│   ├── blog/                     # Dynamic Firestore-synced journal + article reader + comments
│   ├── studio/page.tsx           # Travel films (YouTube inline player), vector lightbox gallery & chess
│   ├── contact/page.tsx          # Accessible EmailJS dispatch form + verified directory links
│   ├── lab/                      # Firebase Auth protected Author CMS (/lab/login & /lab/dashboard)
│   ├── globals.css               # Obsidian & Cobalt design tokens, prose typography, accessible focus & reduced-motion rules
│   └── layout.tsx                # Inter, Noto Sans Bengali, JetBrains Mono fonts, SEO metadata & Person JSON-LD
├── components/                   # Reusable navigation, explorers, lightbox dialog, 3D wireframe canvas, tilt cards
├── lib/
│   ├── portfolio-data.ts         # Canonical TypeScript single source of truth
│   ├── ui-tones.ts               # Shared semantic badge & publisher color helpers
│   ├── blog-service.ts           # Firestore blog CRUD & reader comments service
│   └── firebase.ts               # Client Firebase SDK initialization
├── public/                       # Verified portrait, project screenshots, brand SVGs, CV PDF
├── firebase.json                 # Static export hosting headers & dynamic /blog/* rewrite
└── firestore.rules               # Hardened Firestore security rules
```

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Verify TypeScript, ESLint, and production static export build
npm run typecheck
npm run lint
npm run build

# Deploy to Firebase Hosting (requires authenticated firebase CLI)
npm run deploy:hosting
```

---

## License

MIT License — see [LICENSE](LICENSE).
