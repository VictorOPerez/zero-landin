import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Pricing() {
  const t = useTranslations('pricing');

  const tiers = t.raw('tiers') as Array<{
    name: string;
    price: string;
    period: string;
    tagline: string;
    bullets: string[];
    cta: string;
    featured: boolean;
    badge?: string;
  }>;

  // Nota opcional debajo de los planes (enterprise/custom).
  let note: string | null = null;
  try {
    note = t('note');
  } catch {
    note = null;
  }

  // Layout dinámico según cantidad de tiers para que 2 cards se vean
  // centradas y simétricas (en vez de estiradas a 3 columnas vacías).
  const gridCols =
    tiers.length === 1
      ? 'md:grid-cols-1 max-w-md mx-auto'
      : tiers.length === 2
        ? 'md:grid-cols-2 max-w-3xl mx-auto'
        : 'md:grid-cols-3';

  return (
    <section
      id="precios"
      className="relative z-10 px-6 py-24 md:py-32"
      aria-labelledby="pricing-heading"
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
          id="pricing-heading"
          className="mx-auto max-w-2xl text-center text-[clamp(28px,4.2vw,50px)] font-medium leading-[1.1] tracking-[-0.03em] text-[#f4f4fb] mb-4"
        >
          {t('heading')}
        </h2>
        <p className="mx-auto max-w-xl text-center text-base text-[#9a9cb8] mb-16">
          {t('sub')}
        </p>

        {/* Tiers */}
        <div className={`grid grid-cols-1 ${gridCols} gap-6 items-stretch`}>
          {tiers.map((tier, i) => (
            <article
              key={i}
              className="relative rounded-2xl p-8 flex flex-col gap-6 transition-all duration-200 hover:-translate-y-1"
              style={
                tier.featured
                  ? {
                      background: 'rgba(109,59,255,0.12)',
                      border: '1px solid rgba(109,59,255,0.5)',
                      backdropFilter: 'blur(20px)',
                      boxShadow: '0 0 0 1px rgba(109,59,255,0.25), 0 24px 60px -16px rgba(109,59,255,0.4)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--line-strong)',
                      backdropFilter: 'blur(20px)',
                    }
              }
            >
              {/* Badge */}
              {tier.badge && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-semibold text-white whitespace-nowrap"
                  style={{ background: 'var(--grad)' }}
                >
                  {tier.badge}
                </div>
              )}

              {/* Plan name + tagline */}
              <div>
                <h3 className="text-lg font-semibold text-[#f4f4fb] mb-1">{tier.name}</h3>
                <p className="text-xs text-[#5a5d7a]">{tier.tagline}</p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1">
                <span
                  className="text-4xl font-bold font-mono tracking-tight"
                  style={
                    tier.featured
                      ? {
                          background: 'var(--grad)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }
                      : { color: '#f4f4fb' }
                  }
                >
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="mb-1 text-sm text-[#5a5d7a]">{tier.period}</span>
                )}
              </div>

              {/* Bullets */}
              <ul className="flex flex-col gap-2.5 flex-1">
                {tier.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex-shrink-0 text-xs"
                      style={{ color: '#22d3ff' }}
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                    <span className="text-sm text-[#9a9cb8]">{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={
                  tier.name === 'Scale' || tier.cta?.toLowerCase().includes('ventas') ||
                  tier.cta?.toLowerCase().includes('sales')
                    ? 'mailto:sales@navapex.com'
                    : 'https://app.zero.navapex.com/register'
                }
                className="inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                style={
                  tier.featured
                    ? {
                        background: 'var(--grad)',
                        color: '#fff',
                        boxShadow:
                          '0 0 0 1px rgba(109,59,255,0.35), 0 12px 40px -10px rgba(34,211,255,0.45)',
                      }
                    : {
                        background: 'rgba(255,255,255,0.06)',
                        color: '#f4f4fb',
                        border: '1px solid var(--line-strong)',
                      }
                }
              >
                {tier.cta}
              </Link>
            </article>
          ))}
        </div>

        {/* Nota opcional para enterprise / custom */}
        {note && (
          <p className="mx-auto max-w-2xl text-center text-sm text-[#9a9cb8] mt-12 leading-relaxed">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
