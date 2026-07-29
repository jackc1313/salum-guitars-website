# Salum Guitars — Website Design Spec

## Overview

Personal website for the "Salum Guitars" brand. Three sections: Home (bio + images), Contact Me (contacts + mail form), Gwizard (interactive guitar prototype configurator with 2.5D preview).

## Tech Stack

- **Framework**: React + Vite + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router (3 routes: `/`, `/contact`, `/gwizard`)
- **State**: React useState/useContext (wizard-local state, no Redux)
- **Mail**: EmailJS (form contatti + invio configurazione wizard)
- **Icons**: react-icons
- **Theme**: Dark only, no light toggle
- **Deploy**: Static build (Vercel/Netlify/S3 — TBD)

## Folder Structure

```
salum-guitars/
├── src/
│   ├── components/          # Shared UI (Navbar, Footer, Button, CTA)
│   ├── pages/
│   │   ├── Home/
│   │   ├── Contact/
│   │   └── Gwizard/
│   │       ├── components/  # Step components, Preview2D
│   │       ├── config/      # Wizard data (woods, shapes, pickups, etc.)
│   │       └── index.ts
│   ├── assets/              # SVG, textures, mockup images
│   ├── hooks/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## Pages

### Navbar (shared)

- Fixed top, always visible
- "Salum Guitars" logo/brand left
- Links right: Home, Contact Me, Gwizard
- Gwizard link styled as accent button (primary CTA)

### Home (`/`)

Three sections separated by a CTA bar:

1. **Hero**: Large title "Salum Guitars" + tagline + full-width mockup image
2. **CTA Bar**: Horizontal separator with Gwizard button ("Build Your Guitar")
3. **Bio**: 2-3 lines about the maker (lorem ipsum for now) + 2-3 mockup images grid
4. **CTA Bar**: Second separator with Gwizard button
5. **Mini contacts**: Phone, email, Instagram — clickable links, no form

### Contact Me (`/contact`)

- **Contact info**: Phone, email, Instagram with icons (react-icons)
- **Mail form**: Fields: name, sender email, subject, message body
- **Send via EmailJS** to owner's inbox
- **Visual feedback**: Loading, success, error states

### Footer (shared)

- Minimal: "Salum Guitars" + year

## Gwizard (`/gwizard`)

### Layout

- **Desktop**: Two columns — steps left, 2.5D preview right (sticky)
- **Mobile**: Stacked — preview top, steps below
- **Progress bar** at top showing completed steps

### Wizard Steps

| # | Step | Options |
|---|------|---------|
| 1 | Body Shape | Stratocaster, Telecaster, Les Paul, Custom Salum |
| 2 | Body Wood | Alder, Ash, Mahogany, Basswood |
| 3 | Top | Yes/No. If Yes: Maple, Flame Maple, Quilted Maple, Walnut |
| 4 | Neck Profile + Wood | Profile: C, D, S (wizard neck — flatter contour following thumb movement). Wood: Maple, Roasted Maple |
| 5 | Scale | 25.5" (Fender), 24.75" (Gibson), Multiscale/Fanned Fret |
| 6 | Fretboard | Wood: Rosewood, Ebony, Maple. Radius: 9.5", 12", compound. Frets: 21, 22, 24 |
| 7 | Pickups | SSS, HSH, HH, Humbucker (bridge only) |
| 8 | Hardware | Bridge: Tremolo, Fixed, Tune-o-matic. Tuners: Standard, Locking. Color: Chrome, Black, Gold |
| 9 | Finish | Sunburst, Natural, Solid Black, Solid White, Custom (color picker) |
| 10 | Summary | Final preview + choices table + "Send to Salum Guitars" button |

### Neck Profile S — Note

The "S" profile is a Salum Guitars signature: a wizard-style neck with a flatter contour that follows the natural thumb movement, creating an S-shaped cross section. No special 2.5D rendering for this profile at this stage — it is a selectable option with a text description only.

### 2.5D Preview

- **Technology**: SVG with layered elements
- **Layers** (bottom to top): body shape → top wood (if enabled) → neck → fretboard → pickups → hardware
- **Real-time updates**: Each wizard step updates the corresponding SVG layer
- **Wood textures**: CSS patterns or images from ambientCG.com / Poly Haven applied as SVG fills
- **Body shapes**: Separate SVG files per shape (Strat, Tele, LP, Custom Salum) — swapped on selection
- **Depth effect**: Subtle parallax on mouse movement over the preview area
- **Fixed view**: Front-facing only

### Summary Step (Step 10)

- Full 2.5D preview of final configuration
- Table listing all choices
- "Send to Salum Guitars" button:
  - Sends via EmailJS to owner's inbox
  - Mail contains: all choices in readable table format + configuration summary
  - User sees send confirmation (success/error)
- View only — no download/export for the user

## Configuration Data Architecture

All wizard options defined in TypeScript files under `Gwizard/config/`:

```typescript
// Example: woods.ts
export const bodyWoods = [
  { id: "alder", label: "Alder", description: "Balanced tone, versatile", texture: "alder.svg" },
  { id: "ash", label: "Ash", description: "Bright, snappy", texture: "ash.svg" },
  // ...
] as const;
```

Each option has: `id`, `label`, `description`, and optionally `texture` or `svgPath`. Easy to extend with new options.

## External Dependencies

- `react-router-dom` — routing
- `react-icons` — icons for contacts and UI
- `@emailjs/browser` — mail sending
- No other external libraries

## Assets Needed

- **SVG guitar shapes**: 4 body outlines (Strat, Tele, LP, Custom Salum)
- **SVG parts**: Neck, fretboard, pickup layouts (SSS, HSH, HH, single bridge), bridge types, tuner types
- **Wood textures**: From ambientCG.com or Poly Haven (CC0 license) — alder, ash, mahogany, basswood, maple variants, rosewood, ebony, walnut
- **Mockup images**: Placeholder photos for Home hero and bio grid
