# Portfólio – Dominik Škorvánek

Osobné portfólio: Vite + React + TypeScript + Tailwind CSS 4 + Motion, nasadenie na Firebase Hosting.

## Spustenie

```bash
npm install
npm run dev        # vývojový server na http://localhost:5173
npm run build      # kontrola typov + produkčný build do dist/
npm run preview    # náhľad buildu na http://localhost:4173
```

Úvodná animácia sa prehrá raz za reláciu prehliadača. Pri testovaní ju preskočíš cez `?intro=0`
(napr. `http://localhost:5173/?intro=0`).

## Kde čo upraviť

| Čo | Súbor |
|---|---|
| Projekty (Investičná banka, Jarvis, weby), funkcie a plány Jarvisa (`inDevelopment`, `next`) | `src/data/projects.ts` |
| Časová os „Čo práve staviam“ | `src/data/timeline.ts` |
| Zručnosti, text O mne, úspechy | `src/data/skills.ts` |
| Telefón, e-mail, GitHub, Instagram | `src/data/contact.ts` |
| Texty rozhrania (SK + EN) | `src/i18n/strings.ts` |
| Farby, písma, typografická škála | `src/index.css` (`@theme`) |
| Adresa webu (canonical, OG, sitemap, robots) | `vite.config.ts` → `SITE_URL` |

Všetky texty sú v tvare `{ sk: '…', en: '…' }`.

### Pridanie webu do ukážok
Do poľa `websites` v `src/data/projects.ts` pridaj objekt (názov, popis, rok, technológie, `url`).
Screenshot ulož do `public/projects/` (WebP, ideálne 1600 × 1000) a vyplň `image: '/projects/nazov.webp'`.

### Doplnenie videa Jarvisa / Investičnej banky
Video Jarvisa ulož do `public/projects/` (MP4, H.264) a v `projects.ts` nastav `jarvis.video` (napr. `'/projects/jarvis-demo.mp4'`).
Videá Investičnej banky sú v `public/projects/banka/` (`<id>.mp4` + náhľad `<id>-nahlad.jpg`), zoznam je v `bank.videos`.

### Screenshoty Investičnej banky
Každý panel aplikácie má v `bank.screens` pole `image` – napr. `image: '/projects/banka-historia.webp'`.

## Čo ešte treba doplniť (`[DOPLNIŤ]`)
- `SITE_URL` vo `vite.config.ts` – po výbere Firebase projektu
- rok a presný názov podujatia ZAIT (`bank.achievement`, `timeline.ts` → `zait.year`, `skills.ts` → achievements)
- URL GitHub repozitára Investičnej banky (`bank.repo` – kým chýba, tlačidlo sa nezobrazí)
- screenshoty Investičnej banky (`bank.screens[].image`)
- screenshoty StageUp a webu pre pizzeriu (`websites[].image`)
- demo video Jarvisa (`jarvis.video`)
- popis hackathonu 2024 (`timeline.ts`)
- tvoja fotka (sekcia O mne – `PhotoPlaceholder` v `src/components/sections/About.tsx`)

## Nasadenie na Firebase Hosting

```bash
npx firebase-tools login
npx firebase-tools projects:list
npx firebase-tools use --add          # vyber projekt, vytvorí .firebaserc
npm run build
npx firebase-tools deploy --only hosting
```

`firebase.json` už obsahuje bezpečnostné hlavičky (CSP, HSTS, nosniff, Referrer-Policy,
Permissions-Policy) a cache pre súbory s hashom v `assets/`. Stránku 404 berie Firebase z `public/404.html`.

## Poznámky
- Písma (Bricolage Grotesque, Literata – licencia OFL, súbory `src/assets/fonts/LICENSE-*`) sú zmenšené
  na latinku so slovenskými a českými znakmi. Ak by chýbal nejaký znak, treba ich vygenerovať nanovo.
- Kontaktný formulár nemá backend – otvorí e-mailového klienta (`mailto:`).
