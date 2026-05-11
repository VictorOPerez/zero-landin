import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Inter_Tight, Fraunces, JetBrains_Mono } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '../../../i18n/routing';
import '../globals.css';

const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const fraunces = Fraunces({
  variable: '--font-fraunces',
  subsets: ['latin'],
  weight: 'variable',
  style: ['italic', 'normal'],
  axes: ['opsz', 'SOFT', 'WONK'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Zero — Atención al cliente con IA · Multi-canal',
  description:
    'Zero es atención al cliente con IA que responde en WhatsApp, Instagram, email y tu web — con la coherencia de un equipo humano, a una fracción del costo.',
  keywords: ['atención al cliente', 'IA', 'WhatsApp', 'chatbot', 'multi-canal', 'pymes', 'Florida', 'LATAM'],
  authors: [{ name: 'Navapex', url: 'https://navapex.com' }],
  openGraph: {
    title: 'Zero — Atención al cliente con IA · Multi-canal',
    description:
      'Un solo sistema atiende a todos tus clientes. En todos los canales. 24/7.',
    url: 'https://zero.navapex.com',
    siteName: 'Zero by Navapex',
    locale: 'es_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zero — Atención al cliente con IA · Multi-canal',
    description: 'Un solo sistema atiende a todos tus clientes. En todos los canales. 24/7.',
    creator: '@navapex',
  },
  robots: {
    index: true,
    follow: true,
  },
  // Los iconos se detectan automáticamente desde src/app/icon.svg y
  // src/app/apple-icon.svg (convención de Next App Router) — no hace falta
  // declararlos acá.
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  // Sin esto, Next.js routea cualquier primera segmento (ej. /terms, /foo)
  // como si fuera una locale válida y renderiza la homepage con
  // lang="terms". Rompe los links del Footer (`/privacy`, `/terms`) y
  // confunde a Google al hacer crawl. 404 explícito para locales no
  // listadas en routing.locales.
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${interTight.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {props.children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
