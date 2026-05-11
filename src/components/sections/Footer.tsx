import { useTranslations } from 'next-intl';
import { Link } from '../../../i18n/navigation';
import Logo from '../ui/Logo';

export default function Footer() {
  const t = useTranslations('footer');

  const cols = t.raw('cols') as Array<{
    h: string;
    links: Array<{ label: string; href: string }>;
  }>;

  return (
    <footer
      className="relative z-10 px-6 pt-16 pb-10"
      style={{ borderTop: '1px solid var(--line)' }}
      aria-label="Footer"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-12 mb-12">
          {/* Brand column */}
          <div className="col-span-2">
            <div className="mb-3">
              <Logo size={32} showTagline />
            </div>
            <p className="text-sm text-[#5a5d7a] leading-relaxed max-w-xs">
              {t('desc')}
            </p>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.h}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#f4f4fb] mb-4 font-mono">
                {col.h}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => {
                  // Externos (https://, mailto:) y anchors (#producto) NO
                  // pasan por next-intl Link — éste solo prepara locale para
                  // paths internos absolutos como /privacy y /terms.
                  const isExternal =
                    link.href.startsWith('http') ||
                    link.href.startsWith('mailto:') ||
                    link.href.startsWith('tel:');
                  const isAnchor = link.href.startsWith('#');
                  const className =
                    'text-sm text-[#5a5d7a] hover:text-[#9a9cb8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded';
                  return (
                    <li key={link.label}>
                      {isExternal || isAnchor ? (
                        <a
                          href={link.href}
                          target={isExternal && link.href.startsWith('http') ? '_blank' : undefined}
                          rel={isExternal && link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className={className}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className={className}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid var(--line)' }}
        >
          <p className="text-xs text-[#5a5d7a]">
            © {new Date().getFullYear()} Navapex LLC · Umatilla, FL · Todos los derechos reservados
          </p>
          <div className="flex items-center gap-4">
            <span
              className="rounded-full px-3 py-1 text-xs font-mono"
              style={{
                background: 'rgba(34,211,255,0.08)',
                border: '1px solid rgba(34,211,255,0.15)',
                color: '#22d3ff',
              }}
            >
              SOC 2 · GDPR · LGPD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
