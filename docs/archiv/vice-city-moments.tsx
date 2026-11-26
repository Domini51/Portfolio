// Archív: dáta, texty a vizuál karty Vice City Moments (odstránené z webu)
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
  /** Len technológie – platformy sú v `channels` */
  tech: ['ffmpeg', 'Metricool'],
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

export function ViceCityVisual() {
  const reduce = useReducedMotion()
  const phones = [
    { rot: -10, x: -46, label: 'TikTok' },
    { rot: 0, x: 0, label: 'Shorts' },
    { rot: 10, x: 46, label: 'Reels' },
  ]
  return (
    <div className="relative grid aspect-[16/10] w-full place-items-center overflow-hidden">
      {phones.map((p, i) => (
        <m.div
          key={p.label}
          className="absolute aspect-[9/16] w-[24%] overflow-hidden rounded-[12%/7%] bg-forest p-[3%] shadow-[0_14px_30px_-16px_rgb(30_59_47/0.6)]"
          style={{ zIndex: i === 1 ? 2 : 1 }}
          variants={{
            rest: { rotate: p.rot * 0.6, x: `${p.x * 0.7}%`, y: i === 1 ? -4 : 6, transition: { duration: 0.5, ease: EASE } },
            hover: { rotate: p.rot, x: `${p.x}%`, y: i === 1 ? -12 : 4, transition: { duration: 0.6, ease: EASE } },
          }}
        >
          <div className="relative size-full overflow-hidden rounded-[10%/6%] bg-forest-2">
            <m.span
              className="absolute inset-x-[12%] bottom-[18%] h-[6%] origin-left rounded-full bg-oak-light"
              variants={still({ rest: { scaleX: 0.55 }, hover: { scaleX: [0.2, 1], transition: { duration: 1.4, repeat: Infinity, delay: i * 0.2 } } }, reduce)}
            />
            <span className="absolute inset-x-[12%] bottom-[30%] h-[4%] rounded-full bg-cream-on-forest/40" />
            <span className="absolute left-1/2 top-[38%] size-[22%] -translate-x-1/2 rounded-full border-2 border-cream-on-forest/60" />
          </div>
        </m.div>
      ))}
    </div>
  )
}

  vcm: {
    pipelineTitle: { sk: 'Ako to funguje', en: 'How it works' },
    channels: { sk: 'Kanály', en: 'Channels' },
    soon: { sk: 'čoskoro', en: 'coming soon' },
    launches: { sk: 'Spúšťa sa s vydaním GTA 6 –', en: 'Launches with GTA 6 –' },
    live: { sk: 'Beží od', en: 'Live since' },
    clipSoon: { sk: 'Ukážka klipu po spustení', en: 'Clip preview after launch' },
  },
