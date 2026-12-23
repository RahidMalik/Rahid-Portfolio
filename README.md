<div align="center">

# Rahid Malik — Developer Portfolio

A modern, dark-themed personal portfolio built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4** to showcase production web & mobile projects, technical skills, experience, and contact details.

[![Next.js](https://img.shields.io/badge/Next.js-16.3.0-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-base--nova-10b981?style=for-the-badge)](https://ui.shadcn.com/)
[![Vercel Analytics](https://img.shields.io/badge/Vercel_Analytics-Enabled-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/analytics)

[GitHub](https://github.com/RahidMalik) · [LinkedIn](https://www.linkedin.com/in/rahid-malik-27a03a362/) · [Email](mailto:malikrahid011@gmail.com)

</div>

---

## Overview

This repository contains the source code for the personal portfolio of **Rahid Malik**, a Full-Stack Engineer based in Rawalpindi / Islamabad, Pakistan. It highlights end-to-end work across React, Next.js, React Native, Flutter, Node.js, Express, NestJS, MongoDB, PostgreSQL, Prisma, and Stripe — including live eSIM platforms serving users across multiple countries.

---

## Features

- **Dark Emerald Theme** — Custom color system (`#0f1419` dark canvas, `#1a1f2e` elevated cards, `#10b981` emerald accent) with smooth CSS transitions and entrance animations.
- **Sticky Responsive Navbar** — Fixed glassmorphic navigation bar with smooth section scrolling and a collapsible mobile drawer menu.
- **Hero Section & CV Download** — Quick CTAs to view projects, jump to contact, connect on social links, and download the PDF resume directly from `/public`.
- **Categorized Skills Grid** — Organized into Frontend, Backend, Database, and Other tools/integrations.
- **Experience & Education Timelines** — Clean accent-bordered timelines covering professional roles and academic background.
- **Featured Projects Showcase** — 8 real-world web, mobile, and chatbot projects with descriptions and technology badges.
- **Contact Section** — Message form with client-side submission feedback alongside direct Email, Phone, GitHub, and LinkedIn cards.
- **Production Analytics** — Automatically loads `@vercel/analytics` when running in production (`NODE_ENV === 'production'`).

---

## Featured Projects

| Project | Category | Tech Stack |
| :--- | :--- | :--- |
| **Flybytes** | Pay-As-You-Go eSIM Platform | React Native, Node.js, Express, MongoDB, Stripe |
| **fiGO** | Package-Based eSIM Platform | React Native, Node.js, Express, MongoDB, Stripe |
| **fiGO WhatsApp eSIM Bot** | WhatsApp Commerce Bot | NestJS, Prisma, WhatsApp API, Docker, React |
| **ThriftySteps** | MERN E-commerce Platform | React, Node.js, Express, MongoDB, Tailwind CSS |
| **Learning Management System** | LMS Platform | Next.js, React, MongoDB, Stripe, Cloudinary |
| **LA Restaurant** | Restaurant Website | Next.js, React, Tailwind CSS, WhatsApp API |
| **OSHI** | Cross-Platform Dropshipping App | Flutter, Dart, REST APIs |
| **Attendance Tracking App** | Mobile Attendance Solution | React Native, Node.js, REST APIs |

---

## Tech Stack

| Layer | Technology | Version / Details |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.3.0` |
| **UI Library** | React / React DOM | `19.2.4` |
| **Language** | TypeScript | `5.7.3` |
| **Styling** | Tailwind CSS + PostCSS | `4.3.3` |
| **Animations** | `tw-animate-css` + custom CSS keyframes | `1.4.0` |
| **Components** | shadcn/ui (`base-nova`), `@base-ui/react`, `@radix-ui/react-slot`, `cva` | `shadcn 4.8.0` |
| **Icons** | `lucide-react` | `1.16.0` |
| **Utilities** | `clsx`, `tailwind-merge` | `2.1.1` / `3.3.1` |
| **Analytics** | `@vercel/analytics` | `1.6.1` (production only) |

---

## Design Tokens

Defined in [`app/globals.css`](app/globals.css):

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--background` | `#0f1419` | Page background |
| `--card` / `--input` | `#1a1f2e` | Cards, form inputs, icon buttons |
| `--primary` / `--accent` | `#10b981` | Highlights, CTAs, active borders, theme color |
| `--foreground` | `#f5f5f5` | Primary text |
| `--muted-foreground` | `#d1d5db` | Secondary text |
| `--muted` | `#374151` | Muted surfaces |
| `--border` | `#27303f` | Borders and dividers |
| `--radius` | `0.5rem` | Base border radius |

---

## Project Structure

```text
Rahid-Portfolio/
├── app/
│   ├── globals.css          # Tailwind v4 imports, dark theme tokens, keyframes
│   ├── layout.tsx           # Root HTML layout, SEO metadata, viewport, Vercel Analytics
│   └── page.tsx             # Main page assembling all portfolio sections
├── components/
│   ├── ui/
│   │   └── button.tsx       # Reusable Button component (shadcn/ui + CVA)
│   ├── navbar.tsx           # Fixed navigation bar with mobile menu drawer
│   ├── hero.tsx             # Intro section, CTAs, CV download, social links
│   ├── about.tsx            # Summary and key engineering highlights
│   ├── skills.tsx           # Categorized technical skills grid
│   ├── experience.tsx       # Work experience timeline
│   ├── projects.tsx         # Featured projects list and tech badges
│   ├── education.tsx        # Education timeline
│   ├── contact.tsx          # Contact form UI and direct contact cards
│   └── footer.tsx           # Footer with dynamic copyright year
├── lib/
│   └── utils.ts             # Class name merge utility (`cn`)
├── public/
│   ├── Rahid_Iqbal_FullStack_Engineer.pdf   # Active CV linked in Hero section
│   └── Rahid_Malik_CV.pdf                   # Alternate CV file
├── components.json          # shadcn/ui configuration (base-nova, lucide)
├── next.config.mjs          # Next.js configuration
├── postcss.config.mjs       # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and npm scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** `18+` (recommended: `20+` LTS)
- **pnpm** (recommended — `pnpm-lock.yaml` is included) or **npm** (`package-lock.json` is also present)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/RahidMalik/Rahid-Portfolio.git
   cd Rahid-Portfolio
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server:**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in your browser:**

   Visit [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` / `npm run dev` | Starts the Next.js development server with hot reload |
| `pnpm build` / `npm run build` | Creates an optimized production build |
| `pnpm start` / `npm run start` | Runs the compiled production server locally |
| `pnpm lint` / `npm run lint` | Runs ESLint across the repository |

---

## Customization Guide

Everything is organized cleanly inside `components/` and `app/`, so updating content takes only a few edits:

| What to Update | File |
| :--- | :--- |
| SEO title, description, theme color | [`app/layout.tsx`](app/layout.tsx) |
| Color palette & typography | [`app/globals.css`](app/globals.css) |
| Name, role, tagline, social links, CV path | [`components/hero.tsx`](components/hero.tsx) |
| Bio and highlight bullets | [`components/about.tsx`](components/about.tsx) |
| Skill categories and tags | [`components/skills.tsx`](components/skills.tsx) |
| Roles, companies, dates, achievements | [`components/experience.tsx`](components/experience.tsx) |
| Project cards, descriptions, tech stacks | [`components/projects.tsx`](components/projects.tsx) |
| Education details | [`components/education.tsx`](components/education.tsx) |
| Contact info & form submit handler | [`components/contact.tsx`](components/contact.tsx) |
| Resume PDF file | [`public/`](public/) |

---

## Deployment

This project is ready for zero-config deployment on **[Vercel](https://vercel.com/)**:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Vercel automatically detects Next.js and runs `next build`.
4. Once deployed in production, `@vercel/analytics` activates automatically.

---

## Notes & Current Limitations

A few implementation details to keep in mind before shipping updates:

- **Contact Form:** `components/contact.tsx` currently handles form submission on the client side and shows a confirmation banner without sending an email or calling a backend API.
- **Project Links:** Each item in `components/projects.tsx` defines placeholder `github: "#"` and `live: "#"` fields that are not yet rendered as buttons/links in the UI.
- **Metadata & CV Naming:** `app/layout.tsx` currently uses `"Rahid Iqbal | Junior MERN Stack Developer"` for the page title/description, while `components/hero.tsx` displays `"Rahid Malik — Full-Stack Engineer"` and links to `public/Rahid_Iqbal_FullStack_Engineer.pdf` (a second file, `public/Rahid_Malik_CV.pdf`, also exists in `public/`).
- **Next.js Config:** `next.config.mjs` sets `typescript.ignoreBuildErrors: true` and `images.unoptimized: true`.

---

## Contact

- **Name:** Rahid Malik
- **Location:** Rawalpindi / Islamabad, Pakistan
- **Email:** [malikrahid011@gmail.com](mailto:malikrahid011@gmail.com)
- **Phone:** [+92-312-0542109](tel:+923120542109)
- **GitHub:** [github.com/RahidMalik](https://github.com/RahidMalik)
- **LinkedIn:** [linkedin.com/in/rahid-malik-27a03a362](https://www.linkedin.com/in/rahid-malik-27a03a362/)

---

<div align="center">
  <sub>Built with Next.js, React, and Tailwind CSS · © Rahid Malik</sub>
</div>
