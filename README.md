# DocGen — AI Document Creator ✍️

> Give it a topic. Get back a polished, ready-to-download document. That's the whole pitch — and honestly, that's the whole magic.

DocGen is a clean, fast web app that turns a single line of intent ("A project proposal for a solar-powered coffee cart") into a properly written, properly formatted document you can download in seconds. No blank-page paralysis, no wrestling with headings and margins — just describe it, pick how long it should be, and let the AI do the heavy lifting.

Built with React + Vite + TypeScript, styled with Tailwind and shadcn/ui, and wired to Supabase for auth and per-user trial tracking.

---

## ✨ Live demo

**Live demo — deploying soon.** (The build is production-ready; the public link lands here shortly.)

---

## 🎬 A quick look

| Landing | Features |
| --- | --- |
| ![Landing page](docs/media/landing.png) | ![Features section](docs/media/features.png) |

| Dark mode | Sign in / Sign up |
| --- | --- |
| ![Dark mode landing](docs/media/dark.png) | ![Auth screen](docs/media/create.png) |

<p align="center">
  <img src="docs/media/mobile.png" alt="Mobile view" width="300" />
</p>
<p align="center"><em>Responsive down to phone widths.</em></p>

---

## 🧠 What it does

- **Prompt → document.** Type what you want, choose a page count with a slider, hit generate.
- **AI-generated content.** Context-aware writing that reads like a human wrote it, formatted and ready to go.
- **One free trial, then subscribe.** Anonymous visitors get a taste; signed-in users get tracked per-account usage.
- **Download in a click.** The finished document comes back as a real, downloadable file.
- **Accounts & dashboard.** Sign in with Supabase auth, see your subscription status, manage your session.
- **Light & dark mode.** A proper theme toggle that remembers your choice.
- **Mobile-friendly.** The whole thing collapses gracefully down to phone widths.

---

## 🛠️ Tech stack

| Layer | Tools |
| --- | --- |
| Framework | React 18 + Vite 5 + TypeScript |
| UI | Tailwind CSS, shadcn/ui, Radix primitives, lucide-react icons |
| State/data | TanStack Query, React Hook Form + Zod |
| Auth & backend | Supabase (auth, database, edge functions) |
| Theming | next-themes |

---

## 🚀 Getting started (beginner-friendly)

You don't need to be a wizard. If you can copy and paste, you can run this.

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

## ⚙️ Configuration

DocGen talks to two backends:

- **Supabase** — the client config lives in `src/integrations/supabase/client.ts`. The included key is a public *anon* key (safe to ship — row-level security guards the data). Point it at your own Supabase project if you want your own database and auth.
- **Document generation API** — the generate endpoint is called from `src/components/DocumentCreator.tsx`. Swap the URL for your own service if you're self-hosting the generator.

---

## 📁 Project structure

```
src/
├─ components/        # Header, Hero, Features, Footer, DocumentCreator, UI kit…
│  └─ ui/             # shadcn/ui primitives
├─ pages/             # Index, Creator, Auth, Dashboard, NotFound
├─ hooks/             # use-toast, use-mobile
├─ integrations/
│  └─ supabase/       # client + generated types
└─ lib/               # small utilities
supabase/
└─ functions/         # edge functions (payment + usage callbacks)
```

---

## 🗺️ Roadmap ideas

- Inline document preview before download
- More template starters (invoices, cover letters, study notes)
- Export format picker (PDF / DOCX / Markdown)
- Shareable document links

---

## 📄 License

Released under the MIT License — do cool things with it.

---

Made with care (and a lot of semicolons) by **Waleed Ajmal**.
