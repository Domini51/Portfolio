import type { L } from '../i18n/LanguageProvider'

/**
 * PROJEKTY – všetko, čo sa zobrazuje v sekcii Projekty a v ich detailoch.
 *
 * Poradie kariet = poradie v `projectCards`. Prvá karta je široká (hlavný projekt).
 * Ako pridať web: pridaj objekt do `websites` nižšie.
 * Ako zmeniť stav funkcie Jarvisa: prepni `inDevelopment` v `jarvis.features`.
 * Screenshot: ulož obrázok do /public/projects/ a vyplň `image` (napr. '/projects/stageup.webp').
 */

export type ProjectSlug = 'investicna-banka' | 'jarvis' | 'weby'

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
    slug: 'investicna-banka',
    title: { sk: 'Investičná banka', en: 'Investment Bank' },
    summary: {
      sk: 'Desktopová aplikácia na osobné financie a investovanie v C# a WPF. Robili sme ju v tíme so spolužiakom a prezentovali sme ju firmám na ZAIT.',
      en: 'A desktop app for personal finance and investing, built in C# and WPF. A classmate and I made it as a team and presented it to companies at ZAIT.',
    },
    tags: ['C#', 'WPF', '.NET 8', 'Firebase', 'Gemini'],
    status: { sk: 'Tímový projekt · 1. rok praxe', en: 'Team project · work placement, year 1' },
    tone: 'oak',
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
    slug: 'weby',
    title: { sk: 'Programovanie webstránok', en: 'Web development' },
    summary: {
      sk: 'Web pre pizzeriu v Čadci, ktorý práve robím, a menší projekt StageUp – platforma pre tuningovú komunitu postavená s pomocou AI.',
      en: 'A website for a pizzeria in Čadča that I’m working on now, plus a smaller project, StageUp – a car-tuning community platform built with the help of AI.',
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    status: { sk: 'Rozpracované', en: 'In progress' },
    tone: 'paper',
  },
]

export const projectSlugs = projectCards.map((c) => c.slug)

/* ---------- Investičná banka ---------- */

export const bank = {
  intro: {
    sk: 'Desktopová aplikácia na správu osobných financií a investícií v C#, WPF a .NET 8. Robili sme ju vo dvojici so spolužiakom počas 1. roku praxe – je to môj najväčší projekt.',
    en: 'A desktop app for managing personal finances and investments, built in C#, WPF and .NET 8. A classmate and I built it as a two-person team during my first year of work placement – it’s my biggest project so far.',
  } satisfies L,
  /** Úspech projektu. [DOPLNIŤ: rok a presný názov podujatia ZAIT] */
  achievement: {
    sk: 'S projektom sme postúpili a prezentovali sme ho firmám na ZAIT.',
    en: 'The project made it through the selection and we presented it to companies at ZAIT.',
  } satisfies L,
  /** Prezentácia projektu (Canva). */
  presentation: 'https://canva.link/3sjmoo007mgi0y3' as string | undefined,
  /** [DOPLNIŤ: URL GitHub repozitára – až po odstránení API kľúča z repozitára] – kým chýba, tlačidlo sa nezobrazí. */
  repo: undefined as string | undefined,
  /** Galéria videí v /public/projects/banka/ – prvé sa zobrazí ako hlavné. Poster = náhľad videa. Rozmery 1920 × 992. */
  videos: [
    { id: 'registracia', label: { sk: 'Registrácia a prihlásenie', en: 'Sign-up and sign-in' } },
    { id: 'vydavky', label: { sk: 'Výpočet výdavkov', en: 'Expense calculator' } },
    { id: 'investicie', label: { sk: 'Investície', en: 'Investments' } },
    { id: 'ucet', label: { sk: 'Účet a portfólio', en: 'Account & portfolio' } },
    { id: 'nastavenia', label: { sk: 'Nastavenia a tmavý režim', en: 'Settings & dark mode' } },
  ].map((v) => ({ ...v, src: `/projects/banka/${v.id}.mp4`, poster: `/projects/banka/${v.id}-nahlad.jpg` })) as {
    id: string
    label: L
    src: string
    poster: string
  }[],
  /** Panely aplikácie – ku každému sa dá doplniť screenshot (`image`, napr. '/projects/banka-historia.webp'). */
  screens: [
    { id: 'expenses', label: { sk: 'Výpočet výdavkov', en: 'Expense calculator' }, image: undefined },
    { id: 'history', label: { sk: 'História', en: 'History' }, image: undefined },
    { id: 'investments', label: { sk: 'Investície', en: 'Investments' }, image: undefined },
    { id: 'account', label: { sk: 'Účet', en: 'Account' }, image: undefined },
    { id: 'settings', label: { sk: 'Nastavenia', en: 'Settings' }, image: undefined },
  ] as { id: string; label: L; image?: string }[],
  features: [
    {
      id: 'auth',
      icon: 'auth',
      title: { sk: 'Registrácia a prihlásenie', en: 'Sign-up and sign-in' },
      text: {
        sk: 'Heslá sú bezpečne hashované cez BCrypt, heslo si používateľ vie aj zmeniť.',
        en: 'Passwords are securely hashed with BCrypt, and users can change their password.',
      },
    },
    {
      id: 'budget',
      icon: 'budget',
      title: { sk: 'Výpočet výdavkov', en: 'Expense calculator' },
      text: {
        sk: 'Príjem a výdavky v kategóriách, prehľadné metriky a graf výdavkov (LiveCharts).',
        en: 'Income and expenses by category, clear metrics and an expense chart (LiveCharts).',
      },
    },
    {
      id: 'invest',
      icon: 'invest',
      title: { sk: 'Investície', en: 'Investments' },
      text: {
        sk: 'Živé ceny akcií, ETF a kryptomien z Yahoo Finance a rozdelenie investícií pomocou sliderov.',
        en: 'Live prices of stocks, ETFs and crypto from Yahoo Finance, and splitting investments with sliders.',
      },
    },
    {
      id: 'account',
      icon: 'account',
      title: { sk: 'Účet a portfólio', en: 'Account & portfolio' },
      text: {
        sk: 'Pozície s aktuálnymi kurzami, graf portfólia, nákup aj čiastočný predaj.',
        en: 'Positions with current prices, a portfolio chart, buying and partial selling.',
      },
    },
    {
      id: 'history',
      icon: 'history',
      title: { sk: 'História transakcií', en: 'Transaction history' },
      text: {
        sk: 'Prehľad všetkých nákupov a predajov na jednom mieste, uložený vo Firebase Firestore.',
        en: 'Every purchase and sale in one place, stored in Firebase Firestore.',
      },
    },
    {
      id: 'ai',
      icon: 'ai',
      title: { sk: 'AI asistent', en: 'AI assistant' },
      text: {
        sk: 'Asistent na Google Gemini, ktorý pozná finančné údaje používateľa a radí mu.',
        en: 'An assistant powered by Google Gemini that knows the user’s financial data and gives advice.',
      },
    },
    {
      id: 'ui',
      icon: 'ui',
      title: { sk: 'Rozhranie', en: 'Interface' },
      text: {
        sk: 'Svetlá a tmavá téma, splash screen a animácie.',
        en: 'Light and dark theme, a splash screen and animations.',
      },
    },
  ] as { id: string; icon: 'auth' | 'budget' | 'invest' | 'account' | 'history' | 'ai' | 'ui'; title: L; text: L }[],
  tech: ['C#', 'WPF', '.NET 8', 'Firebase Firestore', 'LiveCharts', 'YahooFinanceApi', 'Gemini API', 'BCrypt'],
}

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
  /** Hlavná ukážka – zobrazí sa veľká, ostatné weby ako menšie karty. */
  featured?: boolean
}

export const websites: Website[] = [
  {
    id: 'pizzeria',
    name: { sk: 'Web pre pizzeriu v Čadci', en: 'Website for a pizzeria in Čadca' },
    description: {
      sk: 'Prezentačný web pre pizzeriu v Čadci. Robím ho počas 2. roku praxe.',
      en: 'A presentation website for a pizzeria in Čadca, Slovakia. I’m building it during my second year of work placement.',
    },
    year: '2026',
    role: { sk: 'Práve na ňom pracujem.', en: 'Work in progress.' },
    status: { sk: 'Rozpracované', en: 'In progress' },
    tech: ['HTML', 'CSS'],
    featured: true,
  },
  {
    id: 'stageup',
    name: { sk: 'StageUp', en: 'StageUp' },
    description: {
      sk: 'Platforma pre tuningovú komunitu: garáž s profilom auta, build log úprav a pripomienky STK, EK a PZP. Funguje ako PWA.',
      en: 'A platform for the car-tuning community: a garage with your car’s profile, a build log of modifications and reminders for inspections and insurance. Works as a PWA.',
    },
    year: '2025',
    role: { sk: 'Postavený s pomocou AI (Claude).', en: 'Built with the help of AI (Claude).' },
    status: { sk: 'Beta', en: 'Beta' },
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'PWA'],
    url: 'https://stageup-app.web.app',
  },
]

/* ---------- Jarvis ---------- */

export type JarvisFeature = {
  id: string
  /** Jedna veta – čo Jarvis vie */
  text: L
  /** true = funkcia je vo vývoji (zobrazí sa štítok „Vo vývoji“) */
  inDevelopment: boolean
  icon: 'voice' | 'tasks' | 'screen' | 'code' | 'notify' | 'shield'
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
      text: { sk: 'Rozpráva po slovensky a odpovedá hlasom.', en: 'Speaks Slovak and answers out loud.' },
      inDevelopment: false,
    },
    {
      id: 'tasks',
      icon: 'tasks',
      text: { sk: 'Otvára aplikácie a súbory a robí kroky na počítači za mňa.', en: 'Opens apps and files and does the steps on my computer for me.' },
      inDevelopment: false,
    },
    {
      id: 'screen',
      icon: 'screen',
      text: { sk: 'Vidí moju obrazovku – ale len vtedy, keď mu to dovolím.', en: 'Sees my screen – but only when I allow it.' },
      inDevelopment: false,
    },
    {
      id: 'code',
      icon: 'code',
      text: { sk: 'Pomáha s programovaním: vysvetlí chybu, navrhne riešenie a napíše kód.', en: 'Helps me code: explains errors, suggests fixes and writes code.' },
      inDevelopment: false,
    },
    {
      id: 'notify',
      icon: 'notify',
      text: { sk: 'Sám ma upozorní, keď dokončí úlohu.', en: 'Lets me know on its own when a task is done.' },
      inDevelopment: false,
    },
    {
      id: 'shield',
      icon: 'shield',
      text: { sk: 'Pred rizikovými akciami sa najprv opýta – nič nezmaže ani neodošle bez môjho súhlasu.', en: 'Asks before anything risky – it won’t delete or send anything without my OK.' },
      inDevelopment: false,
    },
  ] satisfies JarvisFeature[],
  /** Scenár hlavného videa (kým nie je video, zobrazí sa ako animované titulky). Len to, čo už funguje. */
  videoScript: [
    { who: 'me', text: { sk: 'Otvor VS Code a vysvetli mi túto chybu.', en: 'Open VS Code and explain this error to me.' } },
    {
      who: 'jarvis',
      text: {
        sk: 'Otváram VS Code. Chyba je v tom, že premenná ešte nemá hodnotu – navrhujem ju najprv nastaviť.',
        en: 'Opening VS Code. The error is that the variable has no value yet – I suggest setting it first.',
      },
    },
  ] as { who: 'me' | 'jarvis'; text: L }[],
  /** Čo ďalej – najbližšie plány (status: 'progress' = rozpracované, 'planned' = plánované). */
  next: [
    {
      id: 'wake',
      title: { sk: 'Aktivácia hlasom', en: 'Voice activation' },
      text: { sk: 'Zapne sa sám, keď poviem „Hey Jarvis“ – bez klávesovej skratky.', en: 'It wakes up when I say “Hey Jarvis” – no keyboard shortcut needed.' },
      status: 'progress',
    },
    {
      id: 'camera',
      title: { sk: 'Rozpoznávanie predmetov cez kameru', en: 'Recognising objects through the camera' },
      text: { sk: 'Ukážem mu jablko a on povie, čo držím – a ponúkne, že ho nájde v obchode.', en: 'I show it an apple and it tells me what I’m holding – and offers to find it in a store.' },
      status: 'planned',
    },
    {
      id: 'mobile',
      title: { sk: 'Jarvis na mobile', en: 'Jarvis on mobile' },
      text: { sk: 'Aby som ho mal pri sebe aj mimo počítača.', en: 'So I can use it away from my computer too.' },
      status: 'planned',
    },
    {
      id: 'own-ai',
      title: { sk: 'Vlastná AI na vlastnom serveri', en: 'My own AI on my own server' },
      text: { sk: 'Neskôr – keď bude hotový domáci server.', en: 'Later on – once my home server is ready.' },
      status: 'planned',
    },
  ] as { id: string; title: L; text: L; status: 'progress' | 'planned' }[],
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
      { who: 'me', text: { sk: 'Otvor VS Code.', en: 'Open VS Code.' } },
      { who: 'jarvis', text: { sk: 'Otváram Visual Studio Code.', en: 'Opening Visual Studio Code.' } },
      { who: 'action', text: { sk: 'Spustené: Visual Studio Code', en: 'Launched: Visual Studio Code' } },
    ],
    [
      { who: 'me', text: { sk: 'Aké mám dnes úlohy?', en: 'What’s on my list today?' } },
      {
        who: 'jarvis',
        text: {
          sk: 'Dnes máš dve úlohy: dokončiť portfólio a odovzdať zadanie do školy.',
          en: 'You have two tasks today: finish your portfolio and hand in your school assignment.',
        },
      },
    ],
    [
      { who: 'me', text: { sk: 'Vymaž priečinok Stiahnuté.', en: 'Empty my Downloads folder.' } },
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
