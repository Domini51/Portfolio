import type { L } from '../i18n/LanguageProvider'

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
  /** Odkaz na detail projektu (#investicna-banka, #jarvis, #weby) */
  link?: string
  /** Zobrazí sa v hero sekcii v karte „Teraz staviam“ */
  showInHero?: boolean
  /** Rozbaliteľný rozpis hardvéru (zatiaľ len server) */
  specs?: { label: L; value: L }[]
  runs?: L[]
}

/** Len podstatné míľniky. Plány Jarvisa sú v jeho detaile (projects.ts → jarvis.next). */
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
    id: 'practice-1',
    year: '2025',
    title: { sk: '1. rok praxe – Siemens a Kross', en: 'Year 1 of work placement – Siemens and Kross' },
    text: {
      sk: 'Investičná banka – desktopová aplikácia v C# a WPF, ktorú sme robili v tíme so spolužiakom.',
      en: 'Investment Bank – a desktop app in C# and WPF that a classmate and I built as a team.',
    },
    status: 'done',
    link: '#investicna-banka',
  },
  {
    id: 'zait',
    // [DOPLNIŤ: rok a presný názov podujatia ZAIT] – vyplň `year`
    title: { sk: 'Investičná banka prezentovaná firmám na ZAIT', en: 'Investment Bank presented to companies at ZAIT' },
    status: 'done',
    link: '#investicna-banka',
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
    id: 'practice-2',
    year: '2026',
    title: { sk: '2. rok praxe – web pre pizzeriu v Čadci', en: 'Year 2 of work placement – a website for a pizzeria in Čadca' },
    text: { sk: 'HTML a CSS.', en: 'HTML and CSS.' },
    status: 'progress',
    link: '#weby',
    showInHero: true,
  },
  {
    id: 'server',
    title: { sk: 'Vlastný server', en: 'My own server' },
    text: {
      sk: 'Repasovaná herná zostava sa mení na domáci server, ktorý pobeží 24/7.',
      en: 'A refurbished gaming PC turning into a home server that will run 24/7.',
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
      { sk: 'Služby v Dockeri', en: 'Services in Docker' },
      { sk: 'Neskôr vlastná AI pre Jarvisa', en: 'Later, my own AI for Jarvis' },
    ],
  },
]
