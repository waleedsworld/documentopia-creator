# DocGen — AI Document Creator ✍️

<p align="center">
  <img src="public/favicon.svg" alt="DocGen logo" width="72" />
</p>

<p align="center">
  <a href="#-live-demo"><img alt="Status" src="https://img.shields.io/badge/status-production--ready-brightgreen" /></a>
  <a href="#-license"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg" /></a>
  <img alt="React 18" src="https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white" />
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss&logoColor=white" />
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-auth%20%2B%20db-3ecf8e?logo=supabase&logoColor=white" />
  <img alt="Tested with Vitest + Playwright" src="https://img.shields.io/badge/tested-vitest%20%2B%20playwright-6e9f18" />
  <img alt="PWA" src="https://img.shields.io/badge/PWA-installable-5a0fc8" />
</p>

> Give it a topic. Get back a polished, ready-to-download document. That's the whole pitch — and honestly, that's the whole magic.

DocGen turns a single line of intent — _"A project proposal for a solar-powered coffee cart"_ — into a properly written, properly formatted document you can download in seconds. No blank-page paralysis, no wrestling with headings and margins. Describe it, pick how long it should be, and let the AI do the heavy lifting.

<p align="center">
  <img src="docs/media/demo.gif" alt="DocGen walkthrough — landing page, template gallery, document creator, and the A/B hero variant" width="820" />
</p>
<p align="center"><em>From prompt to polished doc — landing, template gallery, creator, and the A/B hero, in one take.</em></p>

---

## ✨ Live demo

**Live demo — deploying soon.** The build is production-ready and fully verified; the public link lands here shortly. In the meantime, `npm install && npm run dev` gets you the real thing in under a minute.

---

## 🆕 What's new in this release

DocGen just got a serious glow-up. Highlights:

- **📚 Template Gallery.** A brand-new [`/templates`](src/pages/Templates.tsx) page with 15 searchable, category-filtered starting points (Business, Academic, Creative, Personal, Technical). Pick one and the prompt drops straight into the creator — no more staring at a blank box.
- **🎯 In-creator starter templates.** The Document Creator now surfaces a one-tap gallery of ready-to-edit prompts right where you write, so you're never starting cold.
- **📱 Touch-first mobile navigation.** A proper slide-in mobile menu — auth, dashboard, and nav links all thumb-reachable on small screens.
- **💎 Premium polish.** A redesigned 404, branded loaders and skeleton states, and refined dashboard empty/loading states. It _feels_ finished now.
- **♿ Accessibility & performance.** Route-level code-splitting (each page ships its own chunk), a skip link, visible focus rings, and full `prefers-reduced-motion` support. Faster first paint, friendlier to everyone.
- **🧪 A real test suite.** Unit, component, and end-to-end tests with [Vitest](https://vitest.dev/), Testing Library, and [Playwright](https://playwright.dev/) — plus CI. 24 tests, all green.
- **🔬 A/B hero experiment.** Two interchangeable landing heroes behind `?variant=b`, ready for real experimentation.
- **🔎 SEO + PWA.** JSON-LD structured data, Open Graph/Twitter cards, a web manifest, sitemap, and `robots.txt`. Installable and shareable.

---

## 🎬 A closer look

| Landing — light | Landing — dark |
| --- | --- |
| ![Landing page, light mode](docs/media/home-desktop-light.png) | ![Landing page, dark mode](docs/media/home-desktop-dark.png) |

| Template Gallery | Document Creator |
| --- | --- |
| ![Searchable template gallery](docs/media/templates-desktop-light.png) | ![AI document creator](docs/media/creator-desktop-light.png) |

<p align="center">
  <img src="docs/media/home-mobile-light.png" alt="Mobile view with touch-first navigation" width="300" />
</p>
<p align="center"><em>Responsive down to phone widths, with a touch-first nav drawer.</em></p>

---

## 🧠 What it does

- **Prompt → document.** Type what you want, choose a page count with a slider, hit generate.
- **Start from a template.** 15 curated starters across five categories, searchable and one-tap to load.
- **AI-generated content.** Context-aware writing that reads like a human wrote it, formatted and ready to go.
- **One free trial, then subscribe.** Anonymous visitors get a taste; signed-in users get tracked per-account usage.
- **Download in a click.** The finished document comes back as a real, downloadable file.
- **Accounts & dashboard.** Sign in with Supabase auth, see your subscription status, manage your session.
- **Light & dark mode.** A proper theme toggle that remembers your choice.
- **Mobile-friendly.** The whole thing collapses gracefully down to phone widths, drawer nav and all.

---

## 🛠️ Tech stack

| Layer | Tools |
| --- | --- |
| Framework | React 18 + Vite 5 + TypeScript |
| UI | Tailwind CSS, shadcn/ui, Radix primitives, lucide-react icons |
| State/data | TanStack Query, React Hook Form + Zod |
| Auth & backend | Supabase (auth, database, edge functions) |
| Theming | next-themes |
| Testing | Vitest, Testing Library, Playwright |

---

## 🚀 Getting started (beginner-friendly)

**In a hurry?** One line, from clone to running dev server:

```sh
git clone https://github.com/waleedsworld/documentopia-creator.git && cd documentopia-creator && npm install && npm run dev
```

Then open **http://localhost:8080**. Prefer the guided version? Read on. If you can copy and paste, you can run this.

### 1. Prerequisites

You'll need two things installed:

- **Node.js 18 or newer** — [download it here](https://nodejs.org/) (the "LTS" version is perfect). This also gives you `npm`.
- **Git** — [download it here](https://git-scm.com/downloads).

Not sure if you have them? Check your versions:

```sh
node -v   # should print v18.x.x or higher
npm -v    # should print a version number
git --version
```

### 2. Grab the code

```sh
git clone https://github.com/waleedsworld/documentopia-creator.git
cd documentopia-creator
```

### 3. Install the dependencies

```sh
npm install
```

(Grab a coffee — the first install pulls a fair few packages.)

### 4. Start the dev server

```sh
npm run dev
```

Vite will print a local URL (usually **http://localhost:8080**). Open it in your browser and you're live. Changes you make to the code hot-reload instantly.

### 5. Build for production

When you're ready to ship:

```sh
npm run build     # outputs an optimized bundle to dist/
npm run preview   # serves the built app locally so you can sanity-check it
```

---

## 🧪 Testing

DocGen ships with a real, runnable test suite:

```sh
npm run test          # watch mode (Vitest)
npm run test:run      # single run — unit + component tests
npm run test:coverage # coverage report
npm run test:e2e      # Playwright end-to-end smoke tests
```

Unit and component specs live next to the code in `__tests__/` folders; end-to-end tests live in `e2e/`.

---

## ⚙️ Configuration

DocGen talks to two backends:

- **Supabase** — the client config lives in `src/integrations/supabase/client.ts`. The included key is a public *anon* key (safe to ship — row-level security guards the data). Point it at your own Supabase project if you want your own database and auth.
- **Document generation API** — the generate endpoint is called from `src/components/DocumentCreator.tsx`. Swap the URL for your own service if you're self-hosting the generator.

---

## 📁 Project structure

```
src/
├─ components/        # Header, Hero, Features, Footer, DocumentCreator, MobileNav, UI kit…
│  ├─ ui/             # shadcn/ui primitives + branded loaders/skeletons
│  └─ __tests__/      # component tests
├─ pages/             # Index, Creator, Templates, Auth, Dashboard, NotFound
├─ data/              # template gallery definitions
├─ hooks/             # use-toast, use-mobile
├─ integrations/
│  └─ supabase/       # client + generated types
└─ lib/               # utilities, document-access rules, template starters
e2e/                  # Playwright end-to-end tests
supabase/
└─ functions/         # edge functions (payment + usage callbacks)
```

---

## 🔬 A/B hero variants

The landing page ships two interchangeable hero sections for experimentation:
visit `/` for the control (**Variant A**) or `/?variant=b` for the alternate
outcome-framed, split-layout hero (**Variant B**).

<p align="center">
  <img src="docs/media/hero-variant-b.png" alt="Alternate outcome-framed hero (Variant B)" width="720" />
</p>

See [`docs/AB_HERO_VARIANTS.md`](docs/AB_HERO_VARIANTS.md) for the full rationale and how to wire it to an analytics split.

---

## 🗺️ Roadmap ideas

- Inline document preview before download
- Even more template starters (invoices, cover letters, study notes)
- Export format picker (PDF / DOCX / Markdown)
- Shareable document links

---

## 📄 License

Released under the MIT License — do cool things with it.

---

Made with care (and a lot of semicolons) by **Waleed Ajmal**.
