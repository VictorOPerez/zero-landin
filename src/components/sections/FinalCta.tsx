import { useTranslations } from 'next-intl';
import Link from 'next/link';
import DemoButton from '../ui/DemoButton';

export default function FinalCta() {
  const t = useTranslations('finalCta');

  return (
    <section
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="final-cta-heading"
    >
      <div className="mx-auto max-w-4xl text-center">
        {/* Glow orb */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, #6d3bff 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Card */}
        <div
          className="relative rounded-3xl p-12 md:p-16"
          style={{
            background: 'rgba(109,59,255,0.08)',
            border: '1px solid rgba(109,59,255,0.3)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <h2
            id="final-cta-heading"
            className="text-[clamp(28px,4.2vw,52px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-4"
          >
            {t('heading')}
          </h2>
          <p className="text-base md:text-lg text-[#9a9cb8] mb-10 max-w-lg mx-auto">
            {t('sub')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="https://app.zero.navapex.com/register"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              style={{
                background: 'var(--grad)',
                boxShadow:
                  '0 0 0 1px rgba(109,59,255,0.35), 0 12px 40px -10px rgba(34,211,255,0.45)',
              }}
            >
              {t('ctaPrimary')}
            </Link>
            <DemoButton label={t('ctaSecondary')} />
          </div>
        </div>
      </div>
    </section>
  );
}
