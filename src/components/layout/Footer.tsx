import { contact } from '../../data/contact'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { Monogram } from '../ui/Monogram'
import { Reveal } from '../ui/Reveal'

export function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()
  return (
    <footer id="pata" className="on-forest border-t border-cream-on-forest/10 bg-forest-ink py-14 text-cream-on-forest/85">
      <Reveal className="wrap grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-start">
        <div className="flex items-center gap-3">
          <Monogram className="size-10 text-[1.1rem]" />
          <div>
            <p className="font-display font-semibold text-cream-on-forest">{contact.name}</p>
            <p className="text-[0.88rem]">© {year}</p>
          </div>
        </div>
        <div className="space-y-3 text-[0.88rem] leading-relaxed">
          <p>
            <span className="font-display font-semibold text-cream-on-forest">{t(ui.footer.privacyTitle)}. </span>
            {t(ui.footer.privacy)}
          </p>
          <p>{t(ui.footer.built)}</p>
        </div>
        <a href="#top" className="link-draw inline-flex min-h-11 items-center self-start justify-self-start font-display text-[0.95rem] font-semibold text-cream-on-forest">
          {t(ui.footer.top)}
        </a>
      </Reveal>
    </footer>
  )
}
