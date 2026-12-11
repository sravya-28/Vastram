import { Reveal } from './Reveal';

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
}: SectionTitleProps) {
  const isCenter = align === 'center';
  const titleColor = theme === 'dark' ? 'text-[#F5EFE5]' : 'text-[#291817]';
  const subtitleColor =
    theme === 'dark' ? 'text-[#DFD4C2]/85' : 'text-[#291817]/75';

  return (
    <Reveal
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`flex items-center gap-3 mb-3 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-7 bg-[#C5A36B]" aria-hidden="true" />
        <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
          {eyebrow}
        </span>
        {isCenter && (
          <span className="h-px w-7 bg-[#C5A36B]" aria-hidden="true" />
        )}
      </div>

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] tracking-[0.01em] ${titleColor}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
