import { useTranslations } from 'next-intl';

export default function Uses() {
  const t = useTranslations('uses');

  const cards = t.raw('cards') as Array<{
    tag: string;
    t: string;
    d: string;
    metrics: Array<{ k: string; l: string }>;
  }>;

  return (
    <section
      id="casos"
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="uses-heading"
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
          id="uses-heading"
          className="mx-auto max-w-3xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-16"
        >
          {t('heading')}
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <article
              key={i}
              className="rounded-2xl p-8 flex flex-col gap-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--line-strong)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <span className="text-xs font-mono tracking-widest uppercase text-[#6d3bff]">
                {card.tag}
              </span>
              <h3 className="text-lg font-semibold text-[#f4f4fb] leading-snug">{card.t}</h3>
              <p className="text-sm text-[#9a9cb8] leading-relaxed flex-1">{card.d}</p>

              {/* Metrics */}
              <div
                className="flex gap-6 pt-4"
                style={{ borderTop: '1px solid var(--line)' }}
              >
                {card.metrics.map((m) => (
                  <div key={m.l}>
                    <div
                      className="text-2xl font-bold font-mono tracking-tight"
                      style={{
                        background: 'var(--grad)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {m.k}
                    </div>
                    <div className="text-xs text-[#5a5d7a] mt-0.5">{m.l}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
