// Watercolor-inspired floral corner ornaments (gold line-art with soft fills)

export function FloralCorner({ style, flip = false }: { style?: React.CSSProperties; flip?: boolean }) {
  return (
    <svg viewBox="0 0 160 160" style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="petalG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB88C" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF6FA5" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="leafG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9BC49A" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#6FA86E" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* stem */}
      <path d="M10 150 Q40 120 50 80 Q58 48 90 30" stroke="#C9A86C" strokeWidth="1.4" fill="none" />
      {/* leaves */}
      <path d="M30 110 Q14 104 10 86 Q30 88 38 104 Z" fill="url(#leafG)" stroke="#9BC49A" strokeWidth="0.8" />
      <path d="M48 78 Q36 62 42 44 Q58 54 56 74 Z" fill="url(#leafG)" stroke="#9BC49A" strokeWidth="0.8" />
      {/* big rose */}
      <g transform="translate(96,28)">
        <circle r="16" fill="url(#petalG)" stroke="#FF9EC4" strokeWidth="0.8" />
        <path d="M-8 0 Q0 -10 8 0 Q0 10 -8 0Z" fill="#FF9EC4" opacity="0.5" />
        <circle r="5" fill="#FFE8A3" opacity="0.8" />
        <path d="M0 -16 Q6 -8 0 0 Q-6 -8 0 -16Z" fill="#FFB88C" opacity="0.4" />
      </g>
      {/* small bud */}
      <g transform="translate(58,96)">
        <circle r="8" fill="url(#petalG)" stroke="#FF9EC4" strokeWidth="0.7" />
        <circle r="3" fill="#FFE8A3" opacity="0.8" />
      </g>
      {/* tiny accent flower */}
      <g transform="translate(28,132)">
        <circle r="5" fill="#C9A7F5" opacity="0.5" stroke="#C9A7F5" strokeWidth="0.6" />
        <circle r="1.6" fill="#FFE8A3" />
      </g>
      {/* gold sprigs */}
      <path d="M70 60 Q80 56 88 60" stroke="#F4C95D" strokeWidth="0.8" fill="none" />
      <path d="M40 120 Q48 116 56 120" stroke="#F4C95D" strokeWidth="0.8" fill="none" />
    </svg>
  )
}

export function ArchDivider({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 300 40" style={style} xmlns="http://www.w3.org/2000/svg">
      <path d="M10 30 Q60 8 100 28 Q120 38 150 22 Q180 38 200 28 Q240 8 290 30" stroke="#F4C95D" strokeWidth="1" fill="none" />
      <circle cx="150" cy="22" r="4" fill="none" stroke="#F4C95D" strokeWidth="1" />
      <circle cx="150" cy="22" r="1.6" fill="#FF9EC4" />
      <path d="M138 22 Q132 16 126 22" stroke="#FF9EC4" strokeWidth="0.8" fill="none" />
      <path d="M162 22 Q168 16 174 22" stroke="#FF9EC4" strokeWidth="0.8" fill="none" />
      {/* small leaves */}
      <path d="M120 26 Q114 22 116 16 Q122 20 122 26Z" fill="#9BC49A" opacity="0.5" />
      <path d="M180 26 Q186 22 184 16 Q178 20 178 26Z" fill="#9BC49A" opacity="0.5" />
    </svg>
  )
}
