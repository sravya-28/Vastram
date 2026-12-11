import React, { useState } from 'react';
import { AlertCircle, Info } from 'lucide-react';
import { Reveal } from '../common/Reveal';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'preview-valid'>(
    'idle'
  );
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      setMessage('Please enter a valid email address before submitting.');
      return;
    }

    setStatus('preview-valid');
    setMessage(
      `Email address "${cleaned}" validated cleanly. Note: No mailing-list backend is connected in this storefront preview, so your email has not been subscribed externally.`
    );
    setEmail('');
  };

  return (
    <section
      id="vastram-newsletter"
      className="py-20 sm:py-28 bg-[#EAE1D3]/55 border-t border-[#291817]/12"
    >
      <div className="mx-auto max-w-2xl px-6 sm:px-8 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              Correspondence
            </span>
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-[#291817]">
            A NOTE FROM VASTRAM.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#291817]/80 leading-relaxed">
            Seasonal edits, archival weave essays, and private showcase
            announcements—delivered thoughtfully when live dispatch is enabled.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <label htmlFor="vastram-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="vastram-newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') {
                  setStatus('idle');
                  setMessage('');
                }
              }}
              placeholder="Enter your email address"
              className="flex-1 border border-[#291817]/30 bg-[#F5EFE5] px-5 py-3.5 text-sm text-[#291817] placeholder:text-[#291817]/45 focus:border-[#291817] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#291817] px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors shrink-0 cursor-pointer"
            >
              Join List
            </button>
          </form>

          {status === 'error' && (
            <p
              role="alert"
              className="mt-4 inline-flex items-center gap-2 text-xs text-[#291817]"
            >
              <AlertCircle className="h-4 w-4 text-[#9C8677] shrink-0" />
              <span>{message}</span>
            </p>
          )}

          {status === 'preview-valid' && (
            <div
              role="status"
              className="mt-4 inline-flex items-start gap-2.5 text-left text-xs text-[#291817] bg-[#F5EFE5] border border-[#C5A36B]/60 px-4 py-3 max-w-lg mx-auto"
            >
              <Info className="h-4 w-4 text-[#C5A36B] shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
