import { useTranslations } from 'next-intl';

export default function What() {
  const t = useTranslations('what');

  const pillars = t.raw('pillars') as Array<{
    tag: string;
    t: string;
    d: string;
    channels: string[];
  }>;

  return (
    <section
      id="como"
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="what-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow */}
        <div className="flex justify-center mb-6">
          <span className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#22d3ff] before:h-px before:w-6 before:bg-gradient-to-r before:from-transparent before:to-[#22d3ff] after:h-px after:w-6 after:bg-gradient-to-l after:from-transparent after:to-[#22d3ff]">
            {t('eyebrow')}
          </span>
        </div>

        {/* Heading */}
        <h2
          id="what-heading"
          className="mx-auto max-w-3xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-4"
        >
          {t('heading').split(',')[0]},{' '}
          <em
            className="not-italic font-serif font-light italic"
            style={{
              background: 'linear-gradient(100deg, #8b6bff 0%, #22d3ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {t('heading').split(',')[1]}
          </em>
        </h2>
        <p className="mx-auto max-w-xl text-center text-base text-[#9a9cb8] mb-16">
          {t('sub')}
        </p>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <article
              key={i}
              className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-200 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--line-strong)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <span className="text-xs font-mono tracking-widest uppercase text-[#5a5d7a]">
                {pillar.tag}
              </span>
              <h3 className="text-lg font-semibold text-[#f4f4fb] leading-snug">{pillar.t}</h3>
              <p className="text-sm text-[#9a9cb8] leading-relaxed flex-1">{pillar.d}</p>

              {/* Channel pills */}
              <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: '1px solid var(--line)' }}>
                {pillar.channels.map((ch) => (
                  <span
                    key={ch}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      background: 'rgba(34,211,255,0.08)',
                      border: '1px solid rgba(34,211,255,0.2)',
                      color: '#22d3ff',
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
