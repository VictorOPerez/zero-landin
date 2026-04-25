import { useTranslations } from 'next-intl';
import Link from 'next/link';
import DemoButton from '../ui/DemoButton';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
      aria-label="Hero"
    >
      {/* Eyebrow */}
      <div className="mb-6 inline-flex items-center gap-2">
        <span
          className="rounded-full border px-4 py-1.5 text-xs font-mono tracking-widest uppercase"
          style={{
            borderColor: 'var(--line-strong)',
            background: 'rgba(109,59,255,0.1)',
            color: '#22d3ff',
          }}
        >
          {t('eyebrow')}
        </span>
      </div>

      {/* Heading */}
      <h1 className="mx-auto max-w-5xl text-[clamp(32px,5.5vw,72px)] font-medium leading-[1.04] tracking-[-0.03em] text-[#f4f4fb]">
        {t('title1')}{' '}
        <br className="hidden sm:block" />
        <em
          className="not-italic font-serif font-light italic"
          style={{
            background: 'linear-gradient(100deg, #8b6bff 0%, #22d3ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {t('title2')}
        </em>{' '}
        <em
          className="not-italic font-serif font-light italic"
          style={{
            background: 'linear-gradient(100deg, #8b6bff 0%, #22d3ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {t('title3')}
        </em>
      </h1>

      {/* Subtitle */}
      <p className="mx-auto mt-6 max-w-xl text-base md:text-lg text-[#9a9cb8] leading-relaxed">
        {t('sub')}
      </p>

      {/* CTAs */}
      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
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

      {/* Trust line */}
      <p className="mt-6 text-xs text-[#5a5d7a] font-mono tracking-wide">
        {t('trust')}
      </p>

      {/* Product mockup */}
      <div className="relative mt-16 w-full max-w-3xl mx-auto hidden md:block">
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--line-strong)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 32px 80px -20px rgba(109,59,255,0.35)',
          }}
        >
          {/* Window chrome */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ borderBottom: '1px solid var(--line)' }}
          >
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-4 text-xs text-[#5a5d7a] font-mono">Zero Inbox — Panel unificado</span>
          </div>

          {/* Mock inbox layout */}
          <div className="flex h-72">
            {/* Sidebar */}
            <div
              className="w-56 flex-shrink-0 flex flex-col gap-1 p-3"
              style={{ borderRight: '1px solid var(--line)' }}
            >
              {[
                { name: 'María García', channel: 'WhatsApp', msg: 'Cuándo es mi cita?', time: '2m', unread: true },
                { name: 'Carlos López', channel: 'Instagram', msg: 'Tienen talla M?', time: '5m', unread: true },
                { name: 'Ana Martínez', channel: 'Email', msg: 'Re: Pedido #1048', time: '12m', unread: false },
                { name: 'Luis Pérez', channel: 'Web', msg: 'Hola, necesito ayuda', time: '1h', unread: false },
              ].map((conv, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-lg p-2 cursor-pointer transition-colors"
                  style={{
                    background: i === 0 ? 'rgba(109,59,255,0.15)' : 'transparent',
                  }}
                >
                  <div
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                    style={{ background: 'rgba(109,59,255,0.2)', color: '#8b6bff' }}
                  >
                    {conv.name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#f4f4fb] truncate">{conv.name}</span>
                      <span className="text-[10px] text-[#5a5d7a] ml-1 flex-shrink-0">{conv.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-[#22d3ff]">{conv.channel}</span>
                      {conv.unread && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ff] animate-pulse-dot" />
                      )}
                    </div>
                    <p className="text-[10px] text-[#5a5d7a] truncate">{conv.msg}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat area */}
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold"
                  style={{ background: 'rgba(109,59,255,0.2)', color: '#8b6bff' }}
                >
                  M
                </div>
                <div>
                  <div className="text-sm font-medium text-[#f4f4fb]">María García</div>
                  <div className="text-xs text-[#22d3ff]">WhatsApp · hace 2 min</div>
                </div>
              </div>

              <div className="flex flex-col gap-3 flex-1">
                {/* Customer message */}
                <div className="flex justify-start">
                  <div
                    className="max-w-[70%] rounded-2xl rounded-tl-sm px-3 py-2 text-xs text-[#f4f4fb]"
                    style={{ background: 'rgba(255,255,255,0.07)' }}
                  >
                    Hola! Cuándo es mi próxima cita con el Dr. Ramos?
                  </div>
                </div>

                {/* Zero response */}
                <div className="flex justify-end">
                  <div
                    className="max-w-[72%] rounded-2xl rounded-tr-sm px-3 py-2 text-xs text-white"
                    style={{ background: 'rgba(109,59,255,0.35)' }}
                  >
                    <p>Hola María! Tu cita es el <strong>miércoles 23 de abril</strong> a las <strong>10:30 AM</strong>.</p>
                    <p className="mt-1">¿Te envío un recordatorio el día anterior?</p>
                    <div className="mt-1.5 flex items-center gap-1 opacity-60">
                      <span className="text-[10px] font-mono">Zero · IA</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ff]" />
                    </div>
                  </div>
                </div>

                {/* Typing indicator */}
                <div className="flex justify-start">
                  <div
                    className="rounded-2xl rounded-tl-sm px-4 py-3"
                    style={{ background: 'rgba(255,255,255,0.07)' }}
                  >
                    <div className="flex items-center gap-1">
                      {[0, 0.2, 0.4].map((delay, i) => (
                        <span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-[#5a5d7a] animate-typing-bounce"
                          style={{ animationDelay: `${delay}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Glow under mockup */}
        <div
          aria-hidden="true"
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 h-20 w-3/4 rounded-full opacity-40"
          style={{
            background: 'radial-gradient(ellipse at center, #6d3bff 0%, transparent 70%)',
            filter: 'blur(30px)',
          }}
        />
      </div>
    </section>
  );
}
