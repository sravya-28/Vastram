import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, AlertCircle, Info } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { siteConfig } from '../config/siteConfig';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialState: ContactForm = {
  name: '',
  email: '',
  phone: '',
  subject: 'Bridal & Festive Styling Guidance',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialState);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [validatedSummary, setValidatedSummary] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: Partial<ContactForm> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter an inquiry message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setValidatedSummary(form.name.trim());
    setForm(initialState);
    setErrors({});
  };

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-[#F5EFE5] text-[#291817]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A36B]" aria-hidden="true" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#C5A36B] font-medium">
              Boutique Concierge
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#291817]">
            Connect With VASTRAM
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#291817]/78 leading-relaxed">
            For guidance on bridal textiles, fabric selection, or care notes,
            reach our editorial concierge below.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5 bg-[#291817] text-[#F5EFE5] p-8 sm:p-10 space-y-8 border border-[#C5A36B]/25">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C5A36B]">
                Atelier &amp; Correspondence
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#F5EFE5]">
                {siteConfig.brandName}
              </h2>
              <p className="mt-1 font-serif italic text-[#C5A36B]">
                {siteConfig.tagline}
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#C5A36B]/20 text-sm text-[#DFD4C2]/85">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-4 w-4 text-[#C5A36B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5EFE5]">Boutique Flagship</p>
                  <p>{siteConfig.contact.addressLine1}</p>
                  <p>{siteConfig.contact.addressLine2}</p>
                  <p>{siteConfig.contact.cityStatePin}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-4 w-4 text-[#C5A36B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5EFE5]">Email</p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-[#C5A36B]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-4 w-4 text-[#C5A36B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5EFE5]">Telephone</p>
                  <p>{siteConfig.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-4 w-4 text-[#C5A36B] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#F5EFE5]">Visiting Hours</p>
                  <p>{siteConfig.contact.hours}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-7 bg-[#EAE1D3]/45 border border-[#291817]/15 p-8 sm:p-10"
          >
            <h2 className="font-serif text-3xl text-[#291817]">
              Send an Inquiry
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#291817]/75">
              Required fields validate locally in this storefront preview.
            </p>

            {validatedSummary && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 border border-[#C5A36B] bg-[#F5EFE5] p-4 text-sm text-[#291817]"
              >
                <Info className="h-5 w-5 text-[#C5A36B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">
                    Inquiry validated for {validatedSummary}.
                  </p>
                  <p className="mt-1 text-xs text-[#291817]/75">
                    Preview mode notice: Connect a backend email handler or API
                    to transmit inquiries externally.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="vastram-contact-name"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="vastram-contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Kavya Subramanian"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vastram-contact-email"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="vastram-contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="kavya@example.com"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs">
                      <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="vastram-contact-phone"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="vastram-contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98000 00000"
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="vastram-contact-subject"
                    className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                  >
                    Subject
                  </label>
                  <select
                    id="vastram-contact-subject"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                  >
                    <option>Bridal &amp; Festive Styling Guidance</option>
                    <option>Fabric &amp; Weave Inquiry</option>
                    <option>Shipping &amp; Orders</option>
                    <option>General House Correspondence</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="vastram-contact-message"
                  className="block text-[11px] uppercase tracking-[0.2em] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="vastram-contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Share the saree lineage, shade, or occasion you are seeking..."
                  className="w-full border border-[#291817]/25 bg-[#F5EFE5] px-4 py-3 text-sm focus:border-[#291817] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs">
                    <AlertCircle className="h-3.5 w-3.5 text-[#9C8677]" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="bg-[#291817] px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-[#F5EFE5] hover:bg-[#1E1918] transition-colors cursor-pointer"
              >
                Submit Preview Inquiry
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
