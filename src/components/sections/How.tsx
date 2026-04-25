import { useTranslations } from 'next-intl';

export default function How() {
  const t = useTranslations('how');

  const steps = t.raw('steps') as Array<{
    n: string;
    t: string;
    d: string;
    time: string;
  }>;

  return (
    <section
      id="como-funciona"
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-5xl">
        {/* Eyebrow */}
        <div className="flex justify-center mb-6">
          <span className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#22d3ff] before:h-px before:w-6 before:bg-gradient-to-r before:from-transparent before:to-[#22d3ff] after:h-px after:w-6 after:bg-gradient-to-l after:from-transparent after:to-[#22d3ff]">
            {t('eyebrow')}
          </span>
        </div>

        {/* Heading */}
        <h2
          id="how-heading"
          className="mx-auto max-w-3xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-4"
        >
          <em
            className="not-italic font-serif font-light italic"
            style={{
              background: 'linear-gradient(100deg, #8b6bff 0%, #22d3ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {t('heading')}
          </em>
        </h2>
        <p className="mx-auto max-w-xl text-center text-base text-[#9a9cb8] mb-16">
          {t('sub')}
        </p>

        {/* Steps */}
        <div className="relative flex flex-col gap-0">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-7 top-12 bottom-12 w-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #6d3bff, #22d3ff)' }}
          />

          {steps.map((step, i) => (
            <article
              key={i}
              className="relative flex gap-6 md:gap-10 items-start py-8"
            >
              {/* Step number */}
              <div
                className="relative z-10 flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-full font-mono text-sm font-semibold text-white"
                style={{
                  background: 'var(--grad)',
                  boxShadow: '0 0 0 4px rgba(7,9,26,1), 0 0 0 5px rgba(109,59,255,0.3)',
                }}
              >
                {step.n}
              </div>

              {/* Content */}
              <div
                className="flex-1 rounded-2xl p-6 md:p-8"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--line-strong)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-[#f4f4fb]">{step.t}</h3>
                  <span
                    className="flex-shrink-0 rounded-full px-3 py-1 text-xs font-mono font-medium"
                    style={{
                      background: 'rgba(34,211,255,0.08)',
                      border: '1px solid rgba(34,211,255,0.2)',
                      color: '#22d3ff',
                    }}
                  >
                    {step.time}
                  </span>
                </div>
                <p className="text-sm text-[#9a9cb8] leading-relaxed">{step.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
