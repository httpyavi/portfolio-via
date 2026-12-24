# Via Celis, portfolio

A scrolling portfolio with a pixel-art Via along for the walk. React, TypeScript, Vite and GSAP.

## Run it

    npm install
    npm run dev

`npm run build` writes the site to `dist/`, and `npm run lint` checks the code.

## Where things live

- `index.html` is the portfolio, `about.html` is the longer "about me" page, `works.html` lists the other works
- `src/sections/` one file per part of the page (`Work.tsx` holds the three main project cards, `Achievements.tsx` the trophy shelf)
- `src/art/scenery.ts` the landscapes, `palette.ts` their colors by time of day, `via.ts` the character, `sprites.tsx` the trophies
- `src/components/Scenery.tsx` the swaying layers and chimney smoke
- `src/data/` the smaller projects, the certificate list and the résumé link (`resume.ts`)
- `src/theme.ts` the day and night toggle, `src/motion.ts` scroll animation
- `public/img/` screenshots and pictures

## Fonts

Pixelify Sans for short headings and navigation, Figtree for everything else, both from Google Fonts.

## Publishing

Hosted as a Render static site at https://viacelis.onrender.com (build `npm ci && npm run build`, publish `dist`).

## Contact form

Messages are sent through [Web3Forms](https://web3forms.com). The access key in `src/data/contact.ts` is a public key.
