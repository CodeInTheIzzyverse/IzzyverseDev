# Izzyverse.dev — Personal Portfolio

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

Personal engineering portfolio of **Isabela Bedoya Gaviria (`Izzyverse.dev`)**, Full-Stack Engineer from Medellín, Colombia.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Three.js**, **next-intl**, and **Resend**.

---

## Highlights

- **Interactive 3D Voxel Mascot**: Custom Three.js voxel penguin with scouter, cursor tracking, drag-to-rotate, and automatic software-WebGL fallback.
- **Bilingual Architecture (`es` / `en`)**: Powered by `next-intl` with locale-prefixed routes (`/es`, `/en`) and modular domain-scoped JSON dictionaries.
- **Filterable Projects & Stack**: JSON-driven project catalog (`src/data/projects.json`) with quick-proof and technology filters, detail modals, deployment notices, and real project covers.
- **Interactive Mini-Games**:
  - **Scouter Run** on `/[locale]/game` and `404` (`not-found.tsx`).
  - **Bug Squasher** on error boundary pages (`error.tsx`).
- **Contact API with Resend**: Server-validated (`zod`) `/api/contact` route handler with honeypot anti-spam, custom dark-themed HTML email template, and graceful `mailto:` fallback.
- **Credentials & PDF Viewer**: Built-in PDF modal supporting multi-certificate courses (e.g., Ubicua XR Levels 1 & 2) alongside official issuer PDFs.
- **Links Hub**: Dedicated `/[locale]/links` page designed for social media bios with one-click copyable protected email (`useCopyToClipboard`).

---

## Tech Stack

- **Framework**: Next.js 15 (App Router + Turbopack)
- **UI**: React 19, Tailwind CSS 4, Radix UI, Lucide Icons, React Icons, Motion
- **3D & Canvas**: Three.js, HTML5 Canvas mini-games
- **Forms & Validation**: React Hook Form, Zod
- **Internationalization**: `next-intl`
- **Email Delivery**: Resend + custom HTML template
- **Analytics & Hosting**: Vercel Analytics, Vercel

---

## Project Structure

```text
public/
├── assets/            # Brand assets (isotype)
├── certificates/      # Official PDF certificates
└── projects/          # Project cover images

src/
├── app/
│   ├── [locale]/      # Localized App Router pages (home, projects, about, contact, links, game, error, not-found)
│   ├── api/contact/   # Resend contact endpoint
│   └── global-error.tsx
├── components/
│   ├── layout/        # Header, Footer, MobileDock, PageTransition
│   ├── shared/        # BrandMark, CopyEmailButton, CustomCursor, LanguageSwitcher, LoadingState, etc.
│   └── ui/            # Reusable Radix + Tailwind primitives
├── data/
│   └── projects.json  # JSON data source for portfolio projects
├── features/
│   ├── about/         # components/, hooks/, types/
│   ├── contact/       # components/, hooks/, types/
│   ├── home/          # components/, hooks/, types/
│   ├── links/         # components/
│   ├── minigames/     # ScouterRunGame, BugSquasherGame
│   ├── projects/      # components/, hooks/, types/
│   └── voxel-avatar/  # Three.js voxel penguin builder & canvas
├── hooks/             # Shared hooks (useCopyToClipboard, useMediaQuery, useMobile, useReducedMotion)
├── i18n/              # next-intl routing, navigation, and parallel namespace loader
├── lib/
│   ├── constants/     # *.constants.ts (brand, routes, social, stack, credentials)
│   ├── data/          # Typed JSON loaders
│   ├── email/         # Custom HTML & plain-text email templates
│   └── utils/         # cn, obfuscated email resolver, PDF generator
├── messages/
│   ├── es/            # Modular ES dictionaries (common, home, projects, about, contact, game, links)
│   └── en/            # Modular EN dictionaries (common, home, projects, about, contact, game, links)
└── types/             # Shared cross-cutting TypeScript types
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/)

### Installation

```bash
git clone https://github.com/CodeInTheIzzyverse/IzzyverseDev.git
cd IzzyverseDev
pnpm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| :--- | :---: | :--- |
| `NEXT_PUBLIC_APP_URL` | No | Public site URL used for SEO metadata, sitemap, and OpenGraph (defaults to `https://izzyverse.dev`) |
| `RESEND_API_KEY` | For live email | Resend API key for `/api/contact` (falls back cleanly to `mailto:` if omitted in local dev) |
| `CONTACT_FROM_EMAIL` | No | Sender address configured in Resend |
| `CONTACT_TO_EMAIL` | No | Destination inbox for contact submissions |

### Scripts

```bash
pnpm dev         # Run Next.js dev server with Turbopack
pnpm build       # Build for production
pnpm start       # Start production server
pnpm lint        # Run ESLint
pnpm typecheck   # Run TypeScript compiler check
```

---

## License

This project is licensed under the **MIT License**. See [LICENSE](./LICENSE) for details.
