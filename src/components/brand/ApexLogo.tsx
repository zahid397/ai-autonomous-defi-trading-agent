interface ApexLogoProps {
  size?: number;
}

export function ApexLogo({ size = 40 }: ApexLogoProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" width={size} height={size}>
      <defs>
        <linearGradient id="apexG" x1="0" y1="48" x2="48" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(219,100%,58%)" />
          <stop offset="100%" stopColor="hsl(187,100%,50%)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M24 2L43 13V35L24 46L5 35V13L24 2Z"
        fill="none"
        stroke="url(#apexG)"
        strokeWidth="1.5"
        filter="url(#glow)"
      />
      <path
        d="M24 33V15M24 15L15 26M24 15L33 26"
        stroke="url(#apexG)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#glow)"
      />
      <line x1="15" y1="34" x2="33" y2="34" stroke="url(#apexG)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
