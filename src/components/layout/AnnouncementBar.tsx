import { useState } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#291817] text-[#F5EFE5] border-b border-[#C5A36B]/30 px-10 py-2 text-center">
      <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F5EFE5]/90 leading-snug">
        {siteConfig.announcement}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#C5A36B]/80 hover:text-[#F5EFE5] transition-colors cursor-pointer"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
}
