import { useTranslations } from 'next-intl';
import FaqAccordion from '../ui/FaqAccordion';

export default function FAQ() {
  const t = useTranslations('faq');

  const items = t.raw('items') as Array<{ q: string; a: string }>;

  return (
    <section
      id="faq"
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl">
        {/* Eyebrow */}
        <div className="flex justify-center mb-6">
          <span className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#22d3ff] before:h-px before:w-6 before:bg-gradient-to-r before:from-transparent before:to-[#22d3ff] after:h-px after:w-6 after:bg-gradient-to-l after:from-transparent after:to-[#22d3ff]">
            {t('eyebrow')}
          </span>
        </div>

        {/* Heading */}
        <h2
          id="faq-heading"
          className="mx-auto max-w-2xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-12"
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

        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
