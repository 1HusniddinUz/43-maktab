export function Logo({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="43-maktab logotipi"
    >
      <defs>
        <linearGradient id="logo-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#434f38" />
          <stop offset="1" stopColor="#2e3a28" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#logo-navy)" />
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        fill="none"
        stroke="#e8412c"
        strokeWidth="1.5"
      />
      <text
        x="24"
        y="25"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="700"
        fontSize="20"
        fill="#f7f5ef"
      >
        43
      </text>
      <rect x="14" y="33" width="20" height="2" rx="1" fill="#e8412c" />
    </svg>
  )
}
