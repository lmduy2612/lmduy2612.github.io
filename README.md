# Duy Luong (@lmduy2612) — Personal Portfolio

Static portfolio website for **Duy Luong**, Freelance Senior Software Engineer focused on AI-Native systems, Hybrid RAG, LLM pipelines, and distributed backends: **[https://lmduy2612.github.io](https://lmduy2612.github.io)**.

## Architecture

- **Zero dependencies**: Semantic HTML5, modern CSS, and vanilla JavaScript (`index.html`, `styles.css`, `app.js`).
- **Indigo + Slate Design System**: Flat hairline layout using CSS `light-dark()`, `html[data-theme]` + `<meta name="color-scheme">` sync, and a 2-state theme toggle with zero `:has()` root scans.
- **Single-Source-of-Truth Bilingual (EN / VI)**: English lives solely in `index.html` with zero initial DOM mutation on load; Vietnamese translations and cached DOM bindings activate lazily on switch.
- **Performance & Accessibility**: Non-blocking Google Fonts preload, `content-visibility: auto` on below-the-fold sections, delegated event listeners, keyboard-navigable ARIA tabs, skip link, `:focus-visible` outlines, and WCAG AA contrast.
