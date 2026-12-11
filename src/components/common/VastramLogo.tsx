interface VastramLogoProps {
  variant?: 'full' | 'emblem' | 'mono';
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

/**
 * Custom symmetrical Indian textile-inspired emblem representing shuttle-and-warp geometry,
 * paired with VASTRAM uppercase serif typography and supporting microcopy.
 */
export function VastramLogo({
  variant = 'full',
  tone = 'dark',
  size = 'md',
  showTagline = true,
  className = '',
}: VastramLogoProps) {
  const isMono = variant === 'mono';
  const primaryText =
    tone === 'light' ? 'text-[#F5EFE5]' : 'text-[#291817]';
  const accentColor = isMono
    ? 'text-current'
    : 'text-[#C5A36B]';
  const secondaryStroke = isMono
    ? 'currentColor'
    : tone === 'light'
    ? '#F5EFE5'
    : '#291817';

  const emblemSizes = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-11 w-11',
  };

  const wordSizes = {
    sm: 'text-xl tracking-[0.26em]',
    md: 'text-2xl sm:text-[1.65rem] tracking-[0.28em]',
    lg: 'text-3xl sm:text-4xl tracking-[0.3em]',
  };

  const EmblemSvg = (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`${emblemSizes[size]} shrink-0 ${
        variant === 'emblem' ? accentColor : ''
      }`}
      aria-hidden="true"
    >
      {/* Architectural woven loom frame */}
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        stroke={isMono ? 'currentColor' : '#C5A36B'}
        strokeWidth="1.25"
        strokeOpacity={isMono ? 0.85 : 0.72}
      />
      {/* Corner warp intersections */}
      <path
        d="M11 4V9M37 4V9M11 39V44M37 39V44"
        stroke={isMono ? 'currentColor' : '#C5A36B'}
        strokeWidth="1.1"
        strokeOpacity={isMono ? 0.7 : 0.6}
      />
      {/* Symmetrical vertical double-shuttle zari geometry */}
      <path
        d="M24 9L32 24L24 39L16 24L24 9Z"
        stroke={secondaryStroke}
        strokeWidth="1.45"
      />
      {/* Symmetrical horizontal weft diamond */}
      <path
        d="M9 24L24 16L39 24L24 32L9 24Z"
        stroke={isMono ? 'currentColor' : '#C5A36B'}
        strokeWidth="1.25"
      />
      {/* Central kairi-seed loom motif */}
      <circle
        cx="24"
        cy="24"
        r="2.4"
        fill={isMono ? 'currentColor' : '#C5A36B'}
      />
    </svg>
  );

  if (variant === 'emblem') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        {EmblemSvg}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-3 ${
        isMono ? '' : primaryText
      } ${className}`}
    >
      {EmblemSvg}
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif uppercase font-medium ${wordSizes[size]}`}
        >
          VASTRAM
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[8.5px] sm:text-[9px] uppercase tracking-[0.28em] font-sans ${
              isMono
                ? 'opacity-80'
                : tone === 'light'
                ? 'text-[#C5A36B]'
                : 'text-[#9C8677]'
            }`}
          >
            THE ART OF INDIAN TEXTILES.
          </span>
        )}
      </span>
    </span>
  );
}
