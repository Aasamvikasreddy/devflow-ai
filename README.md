# DevFlow AI — Landing Page

**Author:** Aasam Vikas Reddy  
**Assessment:** Acdyon Technologies Frontend Assessment  

A premium, production-quality landing page for **DevFlow AI** — an AI-powered code review and development tool.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Vite | 8.x | Build tool & dev server |
| React | 19.x | UI library |
| Tailwind CSS | 4.x | Utility CSS |
| Framer Motion | 13.x | Animations & micro-interactions |
| Lucide React | 1.x | Icon library |
| oxlint | 1.x | Fast Rust-based linter |

---

## Features

- 🎨 Dark navy UI with violet accent colour palette
- ⚡ Scroll-triggered AI analysis animation (Framer Motion)
- 📱 Fully responsive — 390px to 1440px
- ♿ Accessible: semantic HTML, `aria-*` attributes, reduced-motion support
- 🚀 No fake social proof — honest, specific copy throughout

---

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
├── components/     # One file per section component
├── App.jsx         # Root component
├── main.jsx        # Entry point
└── index.css       # Global styles & Tailwind imports
```

---

## Design Decisions

See [DECISIONS.md](./DECISIONS.md) for a full write-up of every architectural and design decision made in this project.
