@AGENTS.md

# Decisions Log

## Architecture

- **next-intl routing**: `i18n/routing.ts` with locales `['es', 'en']`, defaultLocale `es`.
- **proxy.ts** (not middleware.ts): Next.js 16 renamed middleware to proxy; the exported function is `proxy`.
- **Root layout** (`src/app/layout.tsx`): Minimal pass-through — returns `children as unknown as React.ReactElement`. All html/body/fonts live in `src/app/[locale]/layout.tsx`.
- **LayoutProps global helper**: Used `LayoutProps<'/[locale]'>` in `[locale]/layout.tsx` per Next.js 16 conventions. `params` is always awaited.
- **All section components** are Server Components (no `'use client'`). `useTranslations` from next-intl works server-side.
- **Client components**: `DemoButton`, `DemoModal`, `FaqAccordion` — only these use `'use client'`.
- **`t.raw()`** used for arrays (pains, pillars, steps, etc.) since next-intl doesn't support array iteration with `t()` directly.

## Design

- **Aurora Glass**: deep navy `#07091a` bg, purple→cyan gradient, glassmorphic cards (`bg-white/4 border border-white/12 backdrop-blur-xl`).
- **Fonts**: Inter Tight (sans), Fraunces (serif italic for emphasis), JetBrains Mono (labels, stats, badges).
- **Gradient text** on `<em>` elements using `bg-clip-text text-transparent`.
- **AuroraBackground**: fixed `pointer-events-none z-0` div with radial blurred orbs. Animates with `aurora-drift` keyframe.
- **Eyebrow pattern**: `flex items-center gap-2` with CSS `before`/`after` pseudo-element lines pointing to the label.
- **Hero mockup**: Desktop-only product preview (`hidden md:block`) showing a simulated chat inbox.

## CTAs

- Primary CTA → `https://app.zero.navapex.com/register`
- "Ver demo" / "Agendar demo" → opens `DemoModal` (Cal.com integration stub with mailto fallback)
- Scale tier → `mailto:sales@navapex.com`
