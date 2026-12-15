# Monetunes Hero

A rebuild of the Monetunes homepage hero section. It is fully responsive, animated and keyboard accessible.

**Live demo:** https://monetunes-hero-build.vercel.app

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- Motion (Framer Motion)
- Vitest and Testing Library

## Getting started

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Runs the tests |
| `npm run build` | Type-checks and builds into `dist` |
| `npm run preview` | Serves the production build locally |

## Features

- **Opening sequence:** rings spread from the logo, lines shoot out, each society lights up and an equaliser rises.
- **Interactive search:** submitting an artist name lights up the societies one by one.
- **Society diagram:** hover, tap or tab to a society to see its name and country. It also works on mobile.
- **Mobile menu:** a full-screen menu that closes with Escape or after a tap.
- **Validation:** empty input and non-Spotify links show a clear message.
- **Logo strip:** scrolls on its own and pauses while the mouse is over it.
- **Reduced motion:** slide and scale entrances are dropped when the device asks for it.

The search is a visual demo and does not call an API. Navigation and menu items, "Sign up" and "Book a demo" are display only.

## Project structure

```
src/
  components/
    layout/
      Header.tsx           Logo and navigation
      MobileMenu.tsx       Three-line menu for phones
    hero/
      Hero.tsx             Layout and entrance animation
      RoyaltySearch.tsx    Search form
      ScanStatus.tsx       Message below the form
      SocietyNetwork.tsx   Animated society diagram
      NetworkNode.tsx      One society in the diagram
      CentreTile.tsx       Monetunes logo in the centre
      networkLayout.ts     Diagram sizes, positions and timing
      SoundWave.tsx        Equaliser background
      SocietyMarquee.tsx   Moving logo strip
    ui/
      Button.tsx           Shared button
  data/                    Menu items, societies and logos
  hooks/useScan.ts         Scan state shared by the form and diagram
  lib/parseArtistQuery.ts  Input validation
```

## Deployment

Works on Vercel and Netlify with no environment variables.

- Build command: `npm run build`
- Output directory: `dist`
