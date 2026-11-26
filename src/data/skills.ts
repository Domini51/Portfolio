import type { L } from '../i18n/LanguageProvider'

/**
 * ZRUČNOSTI – skupiny v sekcii O mne. „Ovládam“ = s tým reálne pracujem, „Učím sa“ = zatiaľ sa to učím.
 * Ikony sú z lucide-react (pozri ICONS v About.tsx).
 */
export type SkillGroup = {
  id: string
  icon: 'know' | 'learn' | 'automation' | 'languages'
  title: L
  items: (string | L)[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'know',
    icon: 'know',
    title: { sk: 'Ovládam', en: 'What I know' },
    items: [
      'C#',
      '.NET',
      'WPF',
      'HTML',
      'CSS',
      'Firebase / Firestore',
      'n8n',
      { sk: 'Počítačové siete', en: 'Computer networks' },
      { sk: 'Elektrotechnika', en: 'Electrical engineering' },
    ],
  },
  {
    id: 'learn',
    icon: 'learn',
    title: { sk: 'Učím sa', en: 'What I’m learning' },
    items: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', { sk: 'Servery (Linux, Docker)', en: 'Servers (Linux, Docker)' }],
  },
  {
    id: 'automation',
    icon: 'automation',
    title: { sk: 'Automatizácia a AI', en: 'Automation & AI' },
    items: [{ sk: 'AI agenti', en: 'AI agents' }, { sk: 'AI nástroje na automatický strih videa', en: 'AI tools for automatic video editing' }],
  },
  {
    id: 'languages',
    icon: 'languages',
    title: { sk: 'Jazyky', en: 'Languages' },
    items: [{ sk: 'Slovenčina – materinský', en: 'Slovak – native' }, { sk: 'Angličtina – B2', en: 'English – B2' }],
  },
]

export const about = {
  paragraphs: [
    {
      sk: 'Volám sa Dominik a som z Kysúc. Študujem na SPŠ informačných technológií v Kysuckom Novom Meste, odbor informačné a sieťové technológie. Okrem programovania sa venujem aj elektrotechnike a sieťam, takže technológie poznám aj „pod kapotou“.',
      en: 'I’m Dominik, from the Kysuce region of Slovakia. I study information and network technologies at the Secondary School of Information Technology in Kysucké Nové Mesto. Besides programming I’m into electronics and networking, so I know how technology works under the hood too.',
    },
    {
      sk: 'Najviac ma baví robiť veci, ktoré naozaj fungujú – od desktopovej aplikácie na investovanie až po vlastného AI asistenta. Najviac robím v C# a .NET, weby a moderný frontend sa práve učím. Nové veci sa najlepšie učím tak, že na nich hneď niečo postavím.',
      en: 'What I enjoy most is building things that actually work – from a desktop investing app to my own AI assistant. I mostly work in C# and .NET; web and modern frontend development is what I’m learning right now. I learn new things best by building something with them straight away.',
    },
    {
      sk: 'Ak máš nápad, ktorý treba premeniť na fungujúci produkt, napíš mi.',
      en: 'If you have an idea that needs to become a working product, get in touch.',
    },
  ] satisfies L[],
  achievements: [
    { value: 'Top 10', label: { sk: 'Hackathon 2024', en: 'Hackathon 2024' } },
    // [DOPLNIŤ: rok ZAIT]
    { value: 'ZAIT', label: { sk: 'Investičná banka – medzi najlepšími projektmi, prezentovaná firmám', en: 'Investment Bank – among the best projects, presented to companies' } },
    { value: '2 roky', valueEn: '2 years', label: { sk: 'prax v spoločnostiach Siemens a Kross', en: 'work placement at Siemens and Kross' } },
  ] as { value: string; valueEn?: string; label: L }[],
}
