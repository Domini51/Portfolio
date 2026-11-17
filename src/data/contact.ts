/** KONTAKTY – jedno miesto pre telefón, e-mail a siete. Prázdne `url` = zobrazí sa ako „doplním“. */
export const contact = {
  name: 'Dominik Škorvánek',
  phoneDisplay: '0910 151 522',
  phoneHref: 'tel:+421910151522',
  email: 'skorvanekd25@gmail.com',
  socials: [
    { id: 'github', name: 'GitHub', handle: 'Domini51', url: 'https://github.com/Domini51' },
    { id: 'instagram', name: 'Instagram', handle: 'skorvanek_d', url: 'https://www.instagram.com/skorvanek_d/' },
  ] as { id: 'github' | 'instagram'; name: string; handle: string; url?: string }[],
}
