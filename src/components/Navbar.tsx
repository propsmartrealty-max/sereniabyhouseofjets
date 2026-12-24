import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.79h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.45-4.44 9.89-9.88 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface NavbarProps {
  onOpenEnquiry: (interest?: string) => void;
  onNavigate: (path: string) => void;
}

export function Navbar({ onOpenEnquiry, onNavigate }: NavbarProps) {
  const { meta, navigation } = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07272A]/95 backdrop-blur-md border-b border-[#C8A464]/20 shadow-lg py-4'
          : 'bg-gradient-to-b from-[#07272A]/90 via-[#07272A]/50 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo kept cleanly outside the pill */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="flex items-center gap-3.5 group shrink-0"
        >
          <img
            src={meta.logoLight}
            alt={meta.fullTitle}
            width={44}
            height={44}
            decoding="async"
            className="h-10 w-10 sm:h-11 sm:w-11 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-none whitespace-nowrap">
            <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-[0.14em] text-[#FAF7F2] block">
              {meta.brandName}
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#C8A464] block mt-1">
              {meta.brandSub}
            </span>
          </div>
        </a>

        {/* Navigation links inside luxury glass pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#C8A464]/30 bg-[#07272A]/75 backdrop-blur-md px-2.5 py-1.5 shadow-lg shadow-black/20"
        >
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF7F2]/85 hover:bg-white/10 hover:text-[#E2CB9E] transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={meta.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
            className="inline-flex items-center justify-center rounded-full border border-[#C8A464]/35 bg-[#07272A]/70 p-2.5 text-[#25D366] hover:border-[#C8A464] hover:bg-white/10 transition-all"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            onClick={() => onOpenEnquiry()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#C8A464] px-6 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#07272A] hover:bg-[#E2CB9E] transition-all shadow-md cursor-pointer"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden rounded-lg p-2.5 text-[#FAF7F2] hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#07272A]/98 backdrop-blur-lg border-t border-[#C8A464]/20 px-6 py-6 space-y-4 mt-3">
          <div className="grid grid-cols-2 gap-3">
            {navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate(link.href);
                }}
                className="text-sm uppercase tracking-[0.14em] text-[#FAF7F2]/90 hover:text-[#C8A464] py-2 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <a
              href={meta.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-[#C8A464]/40 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FAF7F2]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp {meta.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full rounded-full bg-[#C8A464] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#07272A]"
            >
              {navigation.ctaLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
