import { useTranslations } from 'next-intl';

const painColors = ['#ff5f57', '#ffbd2e', '#6d3bff', '#22d3ff'];

export default function Problem() {
  const t = useTranslations('problem');

  const pains = t.raw('pains') as Array<{ k: string; label: string; body: string }>;

  return (
    <section
      id="producto"
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="problem-heading"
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
          id="problem-heading"
          className="mx-auto max-w-3xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-4"
        >
          {t('heading')}
        </h2>
        <p className="mx-auto max-w-xl text-center text-base text-[#9a9cb8] mb-16">
          {t('sub')}
        </p>

        {/* Pain cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pains.map((pain, i) => (
            <article
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--line-strong)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <span
                className="text-4xl font-bold font-mono tracking-tight"
                style={{ color: painColors[i] }}
              >
                {pain.k}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#f4f4fb] mb-1">{pain.label}</h3>
                <p className="text-sm text-[#9a9cb8] leading-relaxed">{pain.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
