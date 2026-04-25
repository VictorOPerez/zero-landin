import { useTranslations } from 'next-intl';

export default function Features() {
  const t = useTranslations('features');

  const list = t.raw('list') as Array<{ t: string; d: string }>;

  return (
    <section
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="features-heading"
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
          id="features-heading"
          className="mx-auto max-w-3xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-4"
        >
          {t('heading').split('. ')[0]}.{' '}
          <em
            className="not-italic font-serif font-light italic"
            style={{
              background: 'linear-gradient(100deg, #8b6bff 0%, #22d3ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {t('heading').split('. ')[1]}
          </em>
        </h2>

        {/* Feature grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {list.map((feature, i) => (
            <article
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--line-strong)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Check icon */}
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm"
                style={{
                  background: 'rgba(34,211,255,0.1)',
                  border: '1px solid rgba(34,211,255,0.2)',
                  color: '#22d3ff',
                }}
                aria-hidden="true"
              >
                ✓
              </div>
              <h3 className="text-sm font-semibold text-[#f4f4fb]">{feature.t}</h3>
              <p className="text-xs text-[#9a9cb8] leading-relaxed">{feature.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
