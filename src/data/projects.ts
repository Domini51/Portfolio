import type { L } from '../i18n/LanguageProvider'

/**
 * PROJEKTY – všetko, čo sa zobrazuje v sekcii Projekty a v ich detailoch.
 *
 * Ako pridať web: pridaj objekt do `websites` nižšie.
 * Ako zmeniť stav funkcie Jarvisa: prepni `inDevelopment` v `jarvis.features`.
 * Screenshot: ulož obrázok do /public/projects/ a vyplň `image` (napr. '/projects/stageup.webp').
 */

export type ProjectSlug = 'weby' | 'jarvis' | 'vice-city'

export type ProjectCardData = {
  slug: ProjectSlug
  title: L
  summary: L
  tags: string[]
  status: L
  tone: 'paper' | 'forest' | 'oak'
}

export const projectCards: ProjectCardData[] = [
  {
    slug: 'weby',
    title: { sk: 'Programovanie webstránok', en: 'Web development' },
    summary: {
      sk: 'Weby a webové aplikácie od návrhu po nasadenie. Medzi nimi StageUp – platforma pre tuningovú komunitu.',
      en: 'Websites and web apps from design to deployment, including StageUp – a platform for the car-tuning community.',
    },
    tags: ['React', 'TypeScript', 'Tailwind', 'Firebase'],
    status: { sk: '2 weby', en: '2 websites' },
    tone: 'paper',
  },
  {
    slug: 'jarvis',
    title: { sk: 'Jarvis', en: 'Jarvis' },
    summary: {
      sk: 'Môj osobný AI asistent inšpirovaný Iron Manom. Beží na mojom MacBooku a rozpráva po slovensky.',
      en: 'My personal AI assistant inspired by Iron Man. It runs on my MacBook and speaks Slovak.',
    },
    tags: ['macOS', 'Claude', 'Gemini'],
    status: { sk: 'Funkčný prototyp', en: 'Working prototype' },
    tone: 'forest',
  },
  {
    slug: 'vice-city',
    title: { sk: 'Vice City Moments', en: 'Vice City Moments' },
    summary: {
      sk: 'Automat, ktorý v streamoch GTA 6 nájde najlepšie momenty, zostrihá ich na výšku a naplánuje na sociálne siete.',
      en: 'An automated system that finds the best moments in GTA 6 streams, cuts them into vertical clips and schedules them on social media.',
    },
    tags: ['ffmpeg', 'Metricool', '9:16'],
    // stav karty Vice City Moments sa skladá z dátumu spustenia (pozri Projects.tsx)
    status: { sk: 'Spúšťa sa', en: 'Launches' },
    tone: 'oak',
  },
]

/* ---------- Weby ---------- */

export type Website = {
  id: string
  name: L
  description: L
  year: string
  role: L
  status?: L
  tech: string[]
  url?: string
  /** Cesta k screenshotu v /public. Kým chýba, zobrazí sa placeholder. */
  image?: string
}

export const websites: Website[] = [
  {
    id: 'stageup',
    name: { sk: 'StageUp', en: 'StageUp' },
    description: {
      sk: 'B2C SaaS pre slovenskú a českú tuningovú komunitu. Garáž s profilom auta, build log úprav s nákladmi a fotkami pred a po, pripomienky STK, EK, PZP a výmeny oleja na jednom mieste a komunita, kde si ľudia prezerajú buildy podľa regiónu a značky. Funguje ako PWA.',
      en: 'A B2C SaaS for the Slovak and Czech car-tuning community. A garage with your car’s profile, a build log of modifications with costs and before/after photos, reminders for inspections, emissions checks, insurance and oil changes in one place, and a community where people browse builds by region and brand. Works as a PWA.',
    },
    year: '2025',
    role: { sk: 'Navrhol a naprogramoval som ho sám, s pomocou Claude.', en: 'Designed and built by me, with help from Claude.' },
    status: { sk: 'Beta', en: 'Beta' },
    tech: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'PWA'],
    url: 'https://stageup-app.web.app',
  },
  {
    id: 'pizzeria',
    name: { sk: 'Web pre pizzeriu v Čadci', en: 'Website for a pizzeria in Čadca' },
    description: {
      sk: 'Prezentačný web pre klienta – pizzeriu v Čadci.',
      en: 'A presentation website for a client – a pizzeria in Čadca, Slovakia.',
    },
    year: '2026',
    role: { sk: 'Zákazka pre klienta.', en: 'Client project.' },
    tech: ['HTML', 'CSS'],
  },
]

/* ---------- Jarvis ---------- */

export type JarvisFeature = {
  id: string
  title: L
  text: L
  /** true = funkcia je vo vývoji (zobrazí sa štítok „Vo vývoji“) */
  inDevelopment: boolean
  icon: 'voice' | 'wake' | 'tasks' | 'screen' | 'code' | 'notify' | 'shield'
}

export const jarvis = {
  intro: {
    sk: 'Jarvis je môj osobný AI asistent inšpirovaný Iron Manom. Beží na mojom MacBooku, rozpráva po slovensky a vie priamo na počítači urobiť to, o čo ho poprosím.',
    en: 'Jarvis is my personal AI assistant inspired by Iron Man. It runs on my MacBook, speaks Slovak and can do what I ask directly on my computer.',
  } satisfies L,
  tech: [
    { sk: 'Beží na MacBooku (macOS)', en: 'Runs on my MacBook (macOS)' },
    { sk: 'Claude ako AI mozog, Gemini ako záloha', en: 'Claude as the AI brain, Gemini as a fallback' },
    { sk: 'Slovenský hlas Microsoft „Lukáš“', en: 'Slovak Microsoft voice “Lukáš”' },
    { sk: 'Aktivácia klávesovou skratkou', en: 'Activated with a keyboard shortcut' },
  ] satisfies L[],
  features: [
    {
      id: 'voice',
      icon: 'voice',
      title: { sk: 'Hlasová komunikácia po slovensky', en: 'Voice conversation in Slovak' },
      text: { sk: 'Rozprávam sa s ním normálne a odpovedá hlasom.', en: 'I talk to it normally and it answers out loud.' },
      inDevelopment: false,
    },
    {
      id: 'wake',
      icon: 'wake',
      title: { sk: 'Aktivácia slovami „Hey Jarvis“', en: 'Wake word “Hey Jarvis”' },
      text: { sk: 'Zapne sa sám, keď ho oslovím.', en: 'It wakes up on its own when I call it.' },
      inDevelopment: true,
    },
    {
      id: 'tasks',
      icon: 'tasks',
      title: { sk: 'Vykonáva úlohy na počítači', en: 'Does tasks on my computer' },
      text: { sk: 'Otvorí aplikácie, súbory a urobí kroky za mňa.', en: 'Opens apps and files and does the steps for me.' },
      inDevelopment: false,
    },
    {
      id: 'screen',
      icon: 'screen',
      title: { sk: 'Vidí moju obrazovku', en: 'Sees my screen' },
      text: { sk: 'Len vtedy, keď mu to dovolím.', en: 'Only when I allow it.' },
      inDevelopment: false,
    },
    {
      id: 'code',
      icon: 'code',
      title: { sk: 'Pomáha s programovaním', en: 'Helps me code' },
      text: { sk: 'Vysvetlí chybu, navrhne riešenie, napíše kód.', en: 'Explains errors, suggests fixes, writes code.' },
      inDevelopment: false,
    },
    {
      id: 'notify',
      icon: 'notify',
      title: { sk: 'Sám ma upozorní', en: 'Tells me when it’s done' },
      text: { sk: 'Keď dokončí úlohu, ozve sa.', en: 'When it finishes a task, it lets me know.' },
      inDevelopment: false,
    },
    {
      id: 'shield',
      icon: 'shield',
      title: { sk: 'Pred rizikom sa opýta', en: 'Asks before risky actions' },
      text: { sk: 'Nič nezmaže ani neodošle bez môjho súhlasu.', en: 'It won’t delete or send anything without my OK.' },
      inDevelopment: false,
    },
  ] satisfies JarvisFeature[],
  /** Scenár hlavného videa (kým nie je video, zobrazí sa ako animované titulky). */
  videoScript: [
    { who: 'me', text: { sk: 'Hey Jarvis, čo mám v ruke?', en: 'Hey Jarvis, what am I holding?' } },
    {
      who: 'jarvis',
      text: {
        sk: 'Ahoj, vidím, že držíš jablko. Chceš ho nájsť v obchode a pridať do košíka?',
        en: 'Hi, I can see you’re holding an apple. Want me to find it in a store and add it to your cart?',
      },
    },
  ] as { who: 'me' | 'jarvis'; text: L }[],
  /** Cesta k videu v /public (napr. '/projects/jarvis-demo.mp4'). Kým chýba, zobrazí sa placeholder. */
  video: undefined as string | undefined,
  /** Krátke názvy rozhovorov na prepínačoch pod chatom (v rovnakom poradí ako `chat`). */
  chatLabels: [
    { sk: 'VS Code', en: 'VS Code' },
    { sk: 'Úlohy', en: 'Tasks' },
    { sk: 'Mazanie', en: 'Deleting' },
    { sk: 'Hotovo', en: 'Done' },
  ] satisfies L[],
  /** Ilustračné rozhovory pre animovaný chat. */
  chat: [
    [
      { who: 'me', text: { sk: 'Hey Jarvis, otvor VS Code.', en: 'Hey Jarvis, open VS Code.' } },
      { who: 'jarvis', text: { sk: 'Otváram Visual Studio Code.', en: 'Opening Visual Studio Code.' } },
      { who: 'action', text: { sk: 'Spustené: Visual Studio Code', en: 'Launched: Visual Studio Code' } },
    ],
    [
      { who: 'me', text: { sk: 'Hey Jarvis, aké mám dnes úlohy?', en: 'Hey Jarvis, what’s on my list today?' } },
      {
        who: 'jarvis',
        text: {
          sk: 'Dnes máš dve úlohy: dokončiť portfólio a odovzdať zadanie do školy.',
          en: 'You have two tasks today: finish your portfolio and hand in your school assignment.',
        },
      },
    ],
    [
      { who: 'me', text: { sk: 'Hey Jarvis, vymaž priečinok Stiahnuté.', en: 'Hey Jarvis, empty my Downloads folder.' } },
      {
        who: 'jarvis',
        text: {
          sk: 'Toto natrvalo zmaže všetky súbory v priečinku. Mám naozaj pokračovať?',
          en: 'This will permanently delete every file in the folder. Should I really go ahead?',
        },
      },
      { who: 'action', text: { sk: 'Čaká na potvrdenie', en: 'Waiting for confirmation' } },
    ],
    [
      { who: 'jarvis', text: { sk: 'Export videa je hotový. Uložil som ho na plochu.', en: 'The video export is done. I saved it to your desktop.' } },
      { who: 'action', text: { sk: 'Upozornenie: úloha dokončená', en: 'Notification: task finished' } },
    ],
  ] as { who: 'me' | 'jarvis' | 'action'; text: L }[][],
}

/* ---------- Vice City Moments ---------- */

export const viceCity = {
  intro: {
    sk: 'Automatický systém, ktorý v streamoch GTA 6 nájde najlepšie momenty, zostrihá ich na výšku 9:16 s titulkami a naplánuje na TikTok, YouTube Shorts a Instagram Reels.',
    en: 'An automated system that finds the best moments in GTA 6 streams, cuts them into vertical 9:16 clips with captions and schedules them on TikTok, YouTube Shorts and Instagram Reels.',
  } satisfies L,
  /** Dátum spustenia – stav sa podľa neho prepína sám. */
  launchDate: '2026-11-19',
  launchLabel: { sk: '19. 11. 2026', en: '19 Nov 2026' } satisfies L,
  pipeline: [
    { id: 'stream', title: { sk: 'Stream', en: 'Stream' }, text: { sk: 'Záznamy streamov GTA 6', en: 'GTA 6 stream recordings' } },
    { id: 'find', title: { sk: 'Nájde moment', en: 'Finds the moment' }, text: { sk: 'Vyberie najlepšie chvíle', en: 'Picks the best bits' } },
    { id: 'cut', title: { sk: 'Strih 9:16', en: '9:16 cut' }, text: { sk: 'Na výšku s titulkami cez ffmpeg', en: 'Vertical, captioned, via ffmpeg' } },
    { id: 'plan', title: { sk: 'Naplánuje', en: 'Schedules' }, text: { sk: 'Cez Metricool', en: 'Through Metricool' } },
    { id: 'post', title: { sk: 'Zverejní', en: 'Publishes' }, text: { sk: 'TikTok, Shorts, Reels', en: 'TikTok, Shorts, Reels' } },
  ] satisfies { id: string; title: L; text: L }[],
  facts: [
    { value: '3', label: { sk: 'klipy denne na každú sieť', en: 'clips a day on each network' } },
    { value: '1×', label: { sk: 'týždenne kompilácia top momentov', en: 'weekly compilation of top moments' } },
    { value: '9:16', label: { sk: 'na výšku, s titulkami', en: 'vertical, with captions' } },
  ] satisfies { value: string; label: L }[],
  tech: ['ffmpeg', 'Metricool', 'TikTok', 'YouTube Shorts', 'Instagram Reels'],
  channels: [
    { id: 'youtube', name: 'YouTube', handle: '@streamsofvicecity', url: 'https://www.youtube.com/@streamsofvicecity' },
    { id: 'tiktok', name: 'TikTok', handle: '@streamsofvicecity', url: 'https://www.tiktok.com/@streamsofvicecity' },
    // [DOPLNIŤ: Instagram účet Vice City Moments] – vyplň handle a url
    { id: 'instagram', name: 'Instagram', handle: undefined, url: undefined },
  ] as { id: 'youtube' | 'tiktok' | 'instagram'; name: string; handle?: string; url?: string }[],
}

export function isLaunched(date = new Date()) {
  return date >= new Date(`${viceCity.launchDate}T00:00:00`)
}
