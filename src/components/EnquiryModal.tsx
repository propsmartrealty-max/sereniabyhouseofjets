import { useState, useEffect, FormEvent } from 'react';
import { X, CheckCircle2, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { submitEnquiry } from '../utils/submitEnquiry';

interface EnquiryModalProps {
  isOpen: boolean;
  initialInterest?: string;
  onClose: () => void;
}

export function EnquiryModal({ isOpen, initialInterest, onClose }: EnquiryModalProps) {
  const { meta, enquirySection } = useSiteContent();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [interest, setInterest] = useState(
    initialInterest || enquirySection.interestOptions[0] || ''
  );
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialInterest) {
      setInterest(initialInterest);
    } else if (enquirySection.interestOptions.length > 0) {
      setInterest(enquirySection.interestOptions[0]);
    }
  }, [initialInterest, enquirySection.interestOptions]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
      source: 'Enquiry Modal',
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

  const resetAndClose = () => {
    setSubmitted(false);
    setSubmitting(false);
    setError(null);
    setFallbackUrl(null);
    setName('');
    setPhone('');
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07272A]/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#C8A464]/30 bg-[#FAF7F2] shadow-2xl">
        <div className="bg-[#0B3B3F] px-6 py-5 text-[#FAF7F2] flex items-start justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A464]">
              {enquirySection.modalEyebrow}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium">
              {enquirySection.modalTitle}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-[#FAF7F2]/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B3B3F]" />
              <h4 className="mt-4 font-serif text-3xl font-medium text-[#142021]">
                {enquirySection.thankYouPrefix} {name}
              </h4>
              <p className="mt-2 text-sm text-[#142021]/75 leading-relaxed">
                <strong className="text-[#0B3B3F]">{meta.relationshipManager}</strong>{' '}
                {enquirySection.thankYouSuffix} <span className="font-medium">{interest}</span>.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={meta.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B3F] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] hover:bg-[#145055]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C8A464]" />
                  {enquirySection.whatsappLabel}
                </a>
                <a
                  href={meta.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B3B3F]/25 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0B3B3F] hover:bg-[#0B3B3F]/5"
                >
                  <Phone className="h-4 w-4" />
                  {meta.phone}
                </a>
              </div>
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
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1.5">
                  {enquirySection.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={enquirySection.namePlaceholder}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm text-[#142021] focus:border-[#0B3B3F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1.5">
                    {enquirySection.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={25}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={enquirySection.phonePlaceholder}
                    className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm text-[#142021] focus:border-[#0B3B3F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1.5">
                    {enquirySection.emailLabel}
                  </label>
                  <input
                    type="email"
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={enquirySection.emailPlaceholder}
                    className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm text-[#142021] focus:border-[#0B3B3F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#142021]/70 mb-1.5">
                  {enquirySection.interestLabel}
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-4 py-3 text-sm text-[#142021] focus:border-[#0B3B3F] focus:outline-none"
                >
                  {enquirySection.interestOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {!enquirySection.interestOptions.includes(interest) && interest && (
                    <option value={interest}>{interest}</option>
                  )}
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
                className="w-full rounded-full bg-[#0B3B3F] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#145055] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : enquirySection.modalSubmitLabel}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#142021]/60 pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0B3B3F]" />
                {enquirySection.privacyNote} · MahaRERA {meta.reraNumber}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
