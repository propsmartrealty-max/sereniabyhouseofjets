import { useState, FormEvent } from 'react';
import {
  ChevronDown,
  Phone,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { SEO_ROUTES } from '../data/seoRoutes';
import { EDITORIAL_ROUTES } from '../data/editorialContent';
import { Reveal } from './Reveal';
import { submitEnquiry } from '../utils/submitEnquiry';

interface BookingFaqFooterProps {
  onOpenEnquiry: (interest?: string) => void;
  onNavigate?: (path: string) => void;
}

export function BookingFaqFooter({ onOpenEnquiry, onNavigate }: BookingFaqFooterProps) {
  const { meta, navigation, bookingSection, faqSection, enquirySection, footer } = useSiteContent();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [interest, setInterest] = useState(enquirySection.interestOptions[0] || '');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setFallbackUrl(null);
    setSubmitting(true);

    const result = await submitEnquiry({
      name,
      phone,
      email,
      interest,
      honeypot,
      source: 'Footer Enquiry Form',
    });

    setSubmitting(false);
    if (result.ignored) return;
    if (!result.ok) {
      setError(result.error || 'Unable to submit your enquiry.');
      setFallbackUrl(result.whatsappFallbackUrl || null);
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <section className="py-20 sm:py-24 bg-[#F3EDE2] border-b border-[#0B3B3F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
              {bookingSection.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
              {bookingSection.title}
            </h2>
            <p className="mt-3 text-base text-[#142021]/75">{bookingSection.subtitle}</p>
          </div>

          <div className="relative mt-12">
            {/* Desktop connecting timeline line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#C8A464]/20 via-[#C8A464]/70 to-[#C8A464]/20"
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {bookingSection.steps.map((s, idx) => (
                <Reveal key={s.step} delayMs={idx * 90}>
                  <div className="group h-full rounded-2xl border border-[#0B3B3F]/12 bg-white p-7 shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:border-[#C8A464]/60 transition-all duration-300">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#07272A] font-serif text-xl font-semibold text-[#E2CB9E] group-hover:bg-[#C8A464] group-hover:text-[#07272A] transition-colors">
                      {s.step}
                    </span>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#142021]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#142021]/70 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
              {faqSection.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
              {faqSection.title}
            </h2>
          </div>

          <div className="mt-12 space-y-3">
            {faqSection.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-[#0B3B3F]/12 bg-white overflow-hidden transition-shadow hover:shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl font-medium text-[#142021]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0B3B3F] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-[#142021]/75 leading-relaxed border-t border-[#142021]/5">
                      <p className="pt-4">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="enquire" className="py-20 sm:py-28 bg-[#0B3B3F] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C8A464]">
                {enquirySection.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight">
                {enquirySection.title}
              </h2>
              <p className="mt-4 text-base text-[#FAF7F2]/80 leading-relaxed">
                {enquirySection.description}
              </p>

              <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-[#C8A464]/35 bg-[#07272A]/80 px-5 py-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C8A464] font-serif text-2xl font-semibold text-[#07272A]">
                  {meta.relationshipManager.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-[#FAF7F2]">{meta.relationshipManager}</p>
                  <p className="text-xs text-[#C8A464]">{enquirySection.rmSubtitle}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={meta.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] hover:border-[#C8A464]"
                >
                  <Phone className="h-4 w-4 text-[#C8A464]" />
                  <span>{meta.phone}</span>
                </a>
                <a
                  href={meta.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] hover:border-[#C8A464]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C8A464]" />
                  <span>{enquirySection.whatsappLabel}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#FAF7F2] p-7 sm:p-10 text-[#142021] shadow-2xl">
                {submitted ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B3B3F]" />
                    <h3 className="mt-4 font-serif text-3xl font-medium">
                      {enquirySection.thankYouPrefix} {name}
                    </h3>
                    <p className="mt-2 text-sm text-[#142021]/75">
                      {meta.relationshipManager} {enquirySection.thankYouSuffix}{' '}
                      <strong>{interest}</strong>.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full border border-[#0B3B3F]/25 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0B3B3F] cursor-pointer"
                    >
                      {enquirySection.resetLabel}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                    />
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-3xl font-medium">{enquirySection.formTitle}</h3>
                      <span className="text-[11px] uppercase tracking-wider text-[#0B3B3F] font-medium">
                        {enquirySection.responseBadge}
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1">
                        {enquirySection.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={enquirySection.namePlaceholder}
                        className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm focus:border-[#0B3B3F] focus:outline-none"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1">
                          {enquirySection.phoneLabel}
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={25}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={enquirySection.phonePlaceholder}
                          className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm focus:border-[#0B3B3F] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1">
                          {enquirySection.emailLabel}
                        </label>
                        <input
                          type="email"
                          maxLength={120}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={enquirySection.emailPlaceholder}
                          className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm focus:border-[#0B3B3F] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1">
                        {enquirySection.interestLabel}
                      </label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm focus:border-[#0B3B3F] focus:outline-none"
                      >
                        {enquirySection.interestOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 space-y-2"
                      >
                        <p>{error}</p>
                        {fallbackUrl && (
                          <a
                            href={fallbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#0B3B3F] underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Send Enquiry via WhatsApp Instead
                          </a>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B3F] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#145055] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>{submitting ? 'Submitting...' : enquirySection.submitLabel}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C8A464]" />
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#142021]/60">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0B3B3F]" />
                      {enquirySection.privacyNote}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#07272A] text-[#FAF7F2]/80 border-t border-[#C8A464]/20 pb-24 md:pb-12 pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src={meta.logoLight}
                alt={meta.fullTitle}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-serif text-2xl tracking-[0.12em] text-[#FAF7F2]">
                  {meta.brandName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8A464]">
                  {meta.brandSub} · {meta.locationShort}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.14em]">
              {navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(link.href);
                    }
                  }}
                  className="hover:text-[#C8A464]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Dedicated SEO Guides & Configuration Links */}
          <div className="py-6 border-b border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span className="uppercase tracking-[0.18em] text-[#C8A464] text-[10px]">
              Residence Guides:
            </span>
            {SEO_ROUTES.map((route) => (
              <a
                key={route.path}
                href={route.path}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(route.path);
                  }
                }}
                className="text-[#FAF7F2]/75 hover:text-[#E2CB9E] transition-colors"
              >
                {route.navLabel}
              </a>
            ))}
          </div>

          {/* Internal Projects, Blogs, Articles, Artifacts & Master FAQ */}
          <div className="py-5 border-b border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span className="uppercase tracking-[0.18em] text-[#C8A464] text-[10px]">
              Projects, Blogs &amp; Dossiers:
            </span>
            {EDITORIAL_ROUTES.map((route) => (
              <a
                key={route.path}
                href={route.path}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(route.path);
                  }
                }}
                className="text-[#FAF7F2]/75 hover:text-[#E2CB9E] transition-colors"
              >
                {route.navLabel}
              </a>
            ))}
          </div>

          <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
            <p>
              © {new Date().getFullYear()} {footer.copyrightBrand}. All rights reserved.
            </p>
            <p className="font-mono text-[#E2CB9E]">MahaRERA No. {meta.reraNumber}</p>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-[#FAF7F2]/45">{footer.disclaimer}</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden grid grid-cols-3 border-t border-[#C8A464]/30 bg-[#07272A]/95 backdrop-blur-md text-[11px] font-medium uppercase tracking-wider text-[#FAF7F2]">
        <a
          href={meta.phoneHref}
          className="flex items-center justify-center gap-1.5 py-3.5 border-r border-white/10"
        >
          <Phone className="h-3.5 w-3.5 text-[#C8A464]" />
          <span>{footer.mobileCall}</span>
        </a>
        <a
          href={meta.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3.5 border-r border-white/10"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#C8A464]" />
          <span>{footer.mobileWhatsapp}</span>
        </a>
        <button
          onClick={() => onOpenEnquiry()}
          className="flex items-center justify-center gap-1.5 py-3.5 bg-[#C8A464] text-[#07272A] font-semibold"
        >
          <span>{footer.mobileEnquire}</span>
        </button>
      </div>
    </>
  );
}
