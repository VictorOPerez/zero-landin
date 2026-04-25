// Root layout required by Next.js — [locale]/layout.tsx handles html/body
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children as unknown as React.ReactElement;
}
