# LUMÉ STUDIO - React / Etapa 3

**Student:** Szabo Rebeca  
**E-mail:** suciu.rebeca@student.uoradea.ro  
**Project:** Photography Studio  
**Language:** English  
**Visual direction:** Dark Luxury

This is the React foundation for the existing LUMÉ STUDIO concept. It follows the Lucrarea 10 requirements: Vite + React, separate components, reusable props and children, JSON data imported into the page, lists rendered with `map()` and stable `key` values, and conditional labels.

## Run

```bash
npm install
npm run dev
```

## Structure

- `src/components/` - Header, Hero, Section, WorkCard, WorkGrid, ServiceCard, ServiceGrid, Footer.
- `src/data/portfolio.json` - sample portfolio cards.
- `src/data/services.json` - service cards.
- `public/img/` - local demonstration visuals.
- `src/App.jsx` - the page composition, kept readable like a table of contents.

## Important for the final project

The supplied Lucrarea 10 starter archive did not include the previous LUMÉ STUDIO website source or its final photographs. The image assets currently in `public/img/` are local SVG design placeholders, not real photographs. Replace them with your own authentic photographs before the final presentation, keeping the image paths in `portfolio.json` aligned with the file names.

The gallery images are grayscale by default and transition to color on hover, keyboard focus, or press. A persistent click-to-toggle interaction would require React state and belongs to the next lab (Lucrarea 11), together with filters, search, forms and additional pages.
