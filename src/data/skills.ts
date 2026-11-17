import type { L } from '../i18n/LanguageProvider'

/** ZRUČNOSTI – skupiny v sekcii O mne. Ikony sú z lucide-react (pozri SkillIcon v About.tsx). */
export type SkillGroup = {
  id: string
  icon: 'frontend' | 'cloud' | 'desktop' | 'automation' | 'network' | 'languages'
  title: L
  items: (string | L)[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    icon: 'frontend',
    title: { sk: 'Frontend', en: 'Frontend' },
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'cloud',
    icon: 'cloud',
    title: { sk: 'Backend a cloud', en: 'Backend & cloud' },
    items: ['Firebase', 'Firestore'],
  },
  {
    id: 'desktop',
    icon: 'desktop',
    title: { sk: 'Desktop', en: 'Desktop' },
    items: ['C#', '.NET', 'WPF'],
  },
  {
    id: 'automation',
    icon: 'automation',
    title: { sk: 'Automatizácia a AI', en: 'Automation & AI' },
    items: ['n8n', { sk: 'AI agenti', en: 'AI agents' }, { sk: 'Automatizačné pipeline', en: 'Automation pipelines' }],
  },
  {
    id: 'network',
    icon: 'network',
    title: { sk: 'Siete, servery a elektro', en: 'Networks, servers & electronics' },
    items: [{ sk: 'Počítačové siete', en: 'Computer networks' }, { sk: 'Servery', en: 'Servers' }, { sk: 'Elektrotechnika', en: 'Electrical engineering' }],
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
      sk: 'Najviac ma baví robiť veci, ktoré naozaj fungujú a niekto ich používa – od webových aplikácií až po vlastného AI asistenta. Pracujem s Reactom a TypeScriptom, C#/.NET, Firebase a nástrojmi na automatizáciu. Nové technológie sa učím rýchlo, hlavne tak, že na nich hneď niečo postavím.',
      en: 'What I enjoy most is building things that actually work and that people use – from web apps to my own AI assistant. I work with React and TypeScript, C#/.NET, Firebase and automation tools. I pick up new technologies fast, mostly by building something with them straight away.',
    },
    {
      sk: 'Ak máš nápad, ktorý treba premeniť na fungujúci produkt, napíš mi.',
      en: 'If you have an idea that needs to become a working product, get in touch.',
    },
  ] satisfies L[],
  achievements: [
    { value: 'Top 10', label: { sk: 'Hackathon 2024', en: 'Hackathon 2024' } },
    { value: 'Top 5', label: { sk: 'Hackathon 2025', en: 'Hackathon 2025' } },
    { value: '2 roky', valueEn: '2 years', label: { sk: 'prax v spoločnostiach Siemens a Kross', en: 'work placement at Siemens and Kross' } },
  ] as { value: string; valueEn?: string; label: L }[],
}
