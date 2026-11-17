import type { L } from '../i18n/LanguageProvider'
import { isLaunched, viceCity } from './projects'

/**
 * ČASOVÁ OS – životopis aj plány v jednom.
 * Položky so stavom 'done' sa zobrazia nad značkou „Dnes“, 'progress' a 'planned' pod ňou.
 * Poradie v rámci skupiny je poradie v tomto poli.
 */
export type TimelineStatus = 'done' | 'progress' | 'planned'

export type TimelineItem = {
  id: string
  year?: string
  title: L
  text?: L
  status: TimelineStatus
  /** Odkaz na detail projektu (#weby, #jarvis, #vice-city) */
  link?: string
  /** Zobrazí sa v hero sekcii v karte „Teraz staviam“ */
  showInHero?: boolean
  /** Rozbaliteľný rozpis hardvéru (zatiaľ len server) */
  specs?: { label: L; value: L }[]
  runs?: L[]
}

const vcmLaunched = isLaunched()

export const timeline: TimelineItem[] = [
  {
    id: 'hackathon-2024',
    year: '2024',
    title: { sk: 'Hackathon – umiestnenie v top 10', en: 'Hackathon – top 10 finish' },
    // [DOPLNIŤ: popis hackathonu 2024] – názov podujatia, čo ste postavili, tím
    text: { sk: 'Popis doplním', en: 'Description coming soon' },
    status: 'done',
  },
  {
    id: 'hackathon-2025',
    year: '2025',
    title: { sk: 'Hackathon – umiestnenie v top 5', en: 'Hackathon – top 5 finish' },
    // [DOPLNIŤ: popis hackathonu 2025] – názov podujatia, čo ste postavili, tím
    text: { sk: 'Popis doplním', en: 'Description coming soon' },
    status: 'done',
  },
  {
    id: 'practice-1',
    year: '2025',
    title: { sk: '1. rok praxe – Siemens a Kross', en: 'Year 1 of work placement – Siemens and Kross' },
    text: { sk: 'Desktopové aplikácie v C# a WPF.', en: 'Desktop applications in C# and WPF.' },
    status: 'done',
  },
  {
    id: 'stageup',
    year: '2025',
    title: { sk: 'StageUp (beta)', en: 'StageUp (beta)' },
    text: {
      sk: 'Platforma pre tuningovú komunitu – garáž, build logy, pripomienky STK, EK a PZP.',
      en: 'A platform for the car-tuning community – garage, build logs, inspection and insurance reminders.',
    },
    status: 'done',
    link: '#weby',
  },
  {
    id: 'practice-2',
    year: '2026',
    title: { sk: '2. rok praxe – Siemens a Kross', en: 'Year 2 of work placement – Siemens and Kross' },
    text: { sk: 'Web: HTML, CSS a JavaScript.', en: 'Web: HTML, CSS and JavaScript.' },
    status: 'done',
  },
  {
    id: 'pizzeria',
    year: '2026',
    title: { sk: 'Web pre pizzeriu v Čadci', en: 'Website for a pizzeria in Čadca' },
    status: 'done',
    link: '#weby',
  },
  {
    id: 'jarvis-1',
    year: '2026',
    title: { sk: 'Jarvis – funkčný prototyp s hlasom', en: 'Jarvis – working voice prototype' },
    text: {
      sk: 'Rozpráva po slovensky, ovláda počítač a pred rizikom sa opýta.',
      en: 'Speaks Slovak, controls my computer and asks before anything risky.',
    },
    status: 'done',
    link: '#jarvis',
  },
  {
    id: 'vice-city',
    year: '2026',
    title: vcmLaunched
      ? { sk: `Vice City Moments – spustené ${viceCity.launchLabel.sk}`, en: `Vice City Moments – launched ${viceCity.launchLabel.en}` }
      : { sk: `Vice City Moments – spustenie ${viceCity.launchLabel.sk}`, en: `Vice City Moments – launching ${viceCity.launchLabel.en}` },
    text: {
      sk: 'Automatické klipy zo streamov GTA 6 na TikTok, YouTube Shorts a Instagram Reels.',
      en: 'Automatic clips from GTA 6 streams for TikTok, YouTube Shorts and Instagram Reels.',
    },
    status: vcmLaunched ? 'done' : 'progress',
    link: '#vice-city',
    showInHero: !vcmLaunched,
  },
  {
    id: 'hey-jarvis',
    title: { sk: 'Jarvis 2.0 – „Hey Jarvis“', en: 'Jarvis 2.0 – “Hey Jarvis”' },
    text: {
      sk: 'Aktivácia hlasom namiesto klávesovej skratky.',
      en: 'Voice activation instead of a keyboard shortcut.',
    },
    status: 'progress',
    link: '#jarvis',
    showInHero: true,
  },
  {
    id: 'server',
    title: { sk: 'Vlastný server', en: 'My own server' },
    text: {
      sk: 'Repasovaná herná zostava sa mení na domáci server, na ktorom bude 24/7 bežať automatizácia klipov.',
      en: 'A refurbished gaming PC turning into a home server that will run the clip automation 24/7.',
    },
    status: 'progress',
    showInHero: true,
    specs: [
      {
        label: { sk: 'Doska', en: 'Motherboard' },
        value: { sk: 'ASUS TUF Gaming (Intel, DDR4, mATX, 2,5G LAN, Wi-Fi)', en: 'ASUS TUF Gaming (Intel, DDR4, mATX, 2.5G LAN, Wi-Fi)' },
      },
      { label: { sk: 'Procesor', en: 'CPU' }, value: { sk: 'Intel', en: 'Intel' } },
      { label: { sk: 'Pamäť', en: 'Memory' }, value: { sk: '2× Kingston FURY Beast DDR4 3200', en: '2× Kingston FURY Beast DDR4 3200' } },
      {
        label: { sk: 'Grafika', en: 'Graphics' },
        value: { sk: 'GT 1030 – len na inštaláciu, potom beží bez monitora', en: 'GT 1030 – only for setup, then it runs headless' },
      },
      { label: { sk: 'Zdroj', en: 'Power supply' }, value: { sk: 'FSP 500 W', en: 'FSP 500 W' } },
      { label: { sk: 'Disk', en: 'Storage' }, value: { sk: 'HDD sa mení na SSD', en: 'HDD being swapped for an SSD' } },
      {
        label: { sk: 'Systém', en: 'OS' },
        value: { sk: 'Rozhoduje sa: Proxmox, alebo Debian / Ubuntu Server s Dockerom', en: 'Still deciding: Proxmox, or Debian / Ubuntu Server with Docker' },
      },
    ],
    runs: [
      { sk: 'Automatizácia klipov Vice City Moments 24/7', en: 'Vice City Moments clip automation, 24/7' },
      { sk: 'Renderovanie cez ffmpeg', en: 'Rendering with ffmpeg' },
      { sk: 'Služby v Dockeri', en: 'Services in Docker' },
    ],
  },
  {
    id: 'jarvis-mobile',
    title: { sk: 'Jarvis na mobile', en: 'Jarvis on mobile' },
    status: 'planned',
  },
  {
    id: 'own-ai',
    title: { sk: 'Vlastná AI na vlastnom serveri', en: 'My own AI on my own server' },
    status: 'planned',
  },
]
