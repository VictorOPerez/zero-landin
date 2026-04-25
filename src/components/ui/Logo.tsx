/**
 * Logo de Zero — espejo visual del panel (Zero-Dashboard/zero-panel).
 * Cuadradito con gradiente aurora + "0" estilo dotted (rect outline + punto
 * central) replicado por SVG para que matchee exacto sea cual sea la fuente
 * cargada. Variantes:
 *   - size: alto del cuadradito en px (default 28)
 *   - showWordmark: muestra "Zero" al lado (default true)
 *   - showTagline:  muestra "by Navapex" en mono pequeño (default false)
 */
type Props = {
  size?: number;
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
};

export default function Logo({
  size = 28,
  showWordmark = true,
  showTagline = false,
  className,
}: Props) {
  const wordSize = Math.round(size * 0.72);
  const tagSize = Math.round(size * 0.36);
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.32 }}
    >
      <ZeroMark size={size} />
      {showWordmark && (
        <span
          style={{
            fontWeight: 600,
            fontSize: wordSize,
            letterSpacing: '-0.02em',
            color: '#f4f4fb',
            lineHeight: 1,
          }}
        >
          Zero
        </span>
      )}
      {showTagline && (
        <span
          className="font-mono"
          style={{
            fontSize: tagSize,
            color: '#5a5d7a',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            paddingTop: size * 0.16,
          }}
        >
          by Navapex
        </span>
      )}
    </span>
  );
}

export function ZeroMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      style={{
        flexShrink: 0,
        borderRadius: size * 0.22,
        boxShadow: `0 0 ${size * 0.55}px rgba(109, 59, 255, 0.45)`,
      }}
    >
      <defs>
        <linearGradient id="zero-aurora" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6d3bff" />
          <stop offset="100%" stopColor="#22d3ff" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="64" height="64" rx="14" ry="14" fill="url(#zero-aurora)" />
      <rect
        x="20"
        y="14"
        width="24"
        height="36"
        rx="6"
        ry="6"
        fill="none"
        stroke="#0a0a0f"
        strokeWidth="5"
      />
      <circle cx="32" cy="32" r="2.6" fill="#0a0a0f" />
    </svg>
  );
}
