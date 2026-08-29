# Portfolio — Ink Navy / Citrus Amber

React + Tailwind CSS + Framer Motion build of the 6 sections from the brief:
Preloader, Navbar, Hero, About, Process (How We Work), Footer.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL. `npm run build` produces a production bundle in `dist/`.

## What's included

- `src/components/Preloader.jsx` — fullscreen ink-navy loader, amber clip-path
  wipe (left→right), progress rule, two-panel split-apart exit.
- `src/components/Navbar.jsx` — transparent → frosted pill navbar on scroll,
  animated underline links, glassmorphism "Hire Me" CTA, full-width mobile
  panel.
- `src/components/Hero.jsx` — fullscreen background video (`public/videos/intro.mp4`,
  copied from your upload), outlined headline, hexagonal glass play control,
  staggered entrance, bouncing scroll arrow.
- `src/components/About.jsx` — floating "code editor" terminal card holding
  your photo (`src/assets/profile.png`, copied from your upload), pulsing
  `</>` glyphs, wave divider.
- `src/components/Process.jsx` — scroll-revealed dashed path with four
  alternating step cards (Define / Design / Build / Launch) that shift to
  amber on scroll activation.
- `src/components/Footer.jsx` — three-column dark footer, giant branding
  text, contact/email/privacy row.

## Notes / next steps

- The `#projects` section is a placeholder — drop your project grid in
  `src/App.jsx` where marked.
- Swap `johndoe` / `John Doe` / `hello@johndoe.dev` for your real name and
  contact details across `Hero.jsx`, `About.jsx`, `Navbar.jsx`, and
  `Footer.jsx`.
- The uploaded self-intro video plays muted/looped as the Hero background
  per the brief; the hexagonal button just toggles play/pause on that same
  element rather than opening a separate reel — tell me if you'd rather it
  launch a full "reel" video in a modal instead.
- Colors live in `tailwind.config.js` (`navy`, `amber`, `cream`, `mist`) if
  you want to retune the palette.
