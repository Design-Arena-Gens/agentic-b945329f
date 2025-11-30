## Oceanic Industries Platform

Oceanic Industries is a multilingual commercial and industrial platform built with Next.js 16. It provides an interactive landing experience in Arabic, English, and French with sections that highlight transformation programs, industry coverage, and validated success stories. The application includes a contact workflow backed by a serverless API route and a dynamic language switcher with automatic direction handling (RTL/LTR).

### Local Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000 to explore the experience. The app uses the App Router, Tailwind CSS v4, and client-side language state persisted in local storage.

### Production Build

```bash
npm run build
npm start
```

### Key Features

- Fully localized content (AR / EN / FR) with persistent language preference
- Industry-grade solution showcases and KPIs
- Glassmorphism-inspired visuals with adaptive RTL typography
- Contact form integrated with `/api/contact` for backend processing stubs
