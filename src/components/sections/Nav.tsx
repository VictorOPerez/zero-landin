import { useTranslations } from 'next-intl';
import Link from 'next/link';

const navLinks = [
  { key: 'producto', href: '#producto' },
  { key: 'como', href: '#como' },
  { key: 'casos', href: '#casos' },
  { key: 'precios', href: '#precios' },
  { key: 'faq', href: '#faq' },
];

export default function Nav() {
  const t = useTranslations('nav');

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
        style={{
          background: 'rgba(7, 9, 26, 0.72)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--line)',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Zero — inicio"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          <span
            className="text-xl font-bold tracking-tight"
            style={{
              background: 'var(--grad)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Zero
          </span>
          <span className="text-xs text-[#5a5d7a] font-mono tracking-widest uppercase">
            by Navapex
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="text-sm text-[#9a9cb8] hover:text-[#f4f4fb] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-1"
            >
              {t(link.key as 'producto' | 'como' | 'casos' | 'precios' | 'faq')}
            </Link>
          ))}
        </nav>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="https://app.zero.navapex.com/login"
            className="hidden md:inline-flex text-sm text-[#9a9cb8] hover:text-[#f4f4fb] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
          >
            {t('login')}
          </Link>
          <Link
            href="https://app.zero.navapex.com/register"
            className="inline-flex items-center text-sm font-medium text-white rounded-full px-5 py-2.5 transition-all duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{
              background: 'var(--grad)',
              boxShadow: '0 0 0 1px rgba(109,59,255,0.35), 0 8px 30px -8px rgba(34,211,255,0.4)',
            }}
          >
            {t('cta')}
          </Link>
        </div>
      </div>
    </header>
  );
}
