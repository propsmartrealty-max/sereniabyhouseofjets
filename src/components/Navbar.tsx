import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';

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
            href={meta.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap text-xs tracking-wider text-[#FAF7F2]/90 hover:text-[#C8A464] transition-colors px-2.5 py-2"
          >
            <Phone className="h-4 w-4 text-[#C8A464]" />
            <span>{meta.phone}</span>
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
              href={meta.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-[#C8A464]/40 py-2.5 text-xs uppercase tracking-[0.14em] text-[#FAF7F2]"
            >
              <Phone className="h-4 w-4 text-[#C8A464]" />
              <span>
                {navigation.callPrefix} {meta.phone}
              </span>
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
