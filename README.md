# Rizki Kosasih - Personal Portfolio

Personal portfolio web application designed to showcase backend engineering projects, system architecture track records, and professional software engineering experience. Built with a focus on strict TypeScript typing, minimal bundle size, and high-performance client rendering.

Live Demo: [https://portfolio-rizki-kosasih.vercel.app](https://portfolio-rizki-kosasih.vercel.app)

---

## Tech Stack

- **Core Runtime**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React
- **Animations**: Framer Motion
- **Theme Management**: next-themes
- **Data Architecture**: Content-as-Code (`src/data/*.ts`)

---

## Technical Highlights

- **Content-as-Code Architecture**: All profile data, projects, work experience, and skillset entries are managed as statically typed TypeScript modules in `src/data/`, eliminating third-party CMS runtime dependencies and latency.
- **Tree-Shakeable Asset Delivery**: Static icon mapping ensures only actively referenced icons are compiled into production output, keeping the client bundle lightweight (~398 kB JS, 126 kB gzip).
- **GPU-Accelerated Micro-Interactions**: Transitions and layout motions leverage GPU compositing (`transform`, `opacity`, and CSS Grid row expansions) to avoid browser layout reflow.
- **Single-Page Navigation**: Smooth in-page anchor navigation without client-side routing overhead.
- **Strict Type Safety**: Comprehensive TypeScript interfaces across all components, props, and data models without any `any` casting.

---

## Project Structure

```text
portfolio-app/
├── public/
│   ├── documents/
│   │   └── resume.pdf
│   └── images/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── features/
│   │   │   ├── contact/
│   │   │   ├── education/
│   │   │   ├── experience/
│   │   │   ├── hero/
│   │   │   ├── projects/
│   │   │   └── skillset/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   └── main.tsx
├── docs/
│   ├── DECISION_LOG.md
│   ├── PRD.md
│   └── RESUME.md
└── package.json
```

---

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the local development server:

```bash
npm run dev
```

3. Run static code analysis:

```bash
npm run lint
```

4. Build for production:

```bash
npm run build
```

5. Preview the production build locally:

```bash
npm run preview
```
