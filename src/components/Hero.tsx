import { ArrowUpRight, MapPin, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';
import { useDynamicContext } from '../context/ContentContext';

interface HeroProps {
  onOpenEnquiry: (interest?: string) => void;
  onNavigate: (path: string) => void;
}

const MARQUEE_ITEMS = [
  '10 ACRES GATED ESTATE',
  '9 HIGH-RISE TOWERS',
  'TOWER C · CELEBRITY',
  '2 BHK & 3 BHK RESIDENCES',
  '2+2 & 3+3 SKY SIMPLEXES',
  'KIWALE · PIMPRI-CHINCHWAD',
  'MUMBAI–PUNE EXPRESSWAY',
  'ABHIKALPAN ARCHITECTS',
  'MAHARERA PM1260002602794',
];

export function Hero({ onOpenEnquiry, onNavigate }: HeroProps) {
  const { content, activePersona, setPersonaId } = useDynamicContext();
  const { hero, meta } = content;

  return (
    <>
      <section
        id="top"
        className="relative min-h-[94vh] flex items-end pb-14 pt-32 sm:pt-40 overflow-hidden bg-[#07272A]"
      >
        <img
          src={hero.backgroundImage}
          alt={`${meta.fullTitle} — ${meta.locationShort}`}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center animate-ken-burns"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#07272A] via-[#07272A]/65 to-[#07272A]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07272A]/92 via-[#07272A]/50 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            {/* Semantic Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="mb-4 text-[11px] text-[#FAF7F2]/65">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/');
                    }}
                    className="hover:text-[#E2CB9E] transition-colors"
                  >
                    Pune
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a
                    href="/neighbourhood"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/neighbourhood');
                    }}
                    className="hover:text-[#E2CB9E] transition-colors"
                  >
                    Kiwale, Pimpri-Chinchwad
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[#E2CB9E] font-medium">
                  Serenia by House of Jets
                </li>
              </ol>
            </nav>

            {/* Dynamic Buyer Profile Switcher */}
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/60 mr-1">
                Tailor View:
              </span>
              {hero.personas.map((p) => {
                const active = p.id === activePersona.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setPersonaId(p.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#C8A464] text-[#07272A] shadow-md shadow-black/20 scale-[1.03]'
                        : 'border border-white/20 bg-white/5 text-[#FAF7F2]/80 hover:border-[#C8A464]/60 hover:bg-white/10'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A464]/50 bg-[#07272A]/80 backdrop-blur-md px-4 py-1.5 mb-5">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A464] animate-pulse" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E2CB9E]">
                {activePersona.eyebrow}
              </span>
            </div>

            <h1
              key={activePersona.id}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium leading-[1.06] tracking-tight text-[#FAF7F2] animate-fade-up"
            >
              {activePersona.headlinePrefix} <br className="hidden sm:block" />
              <span className="text-[#E2CB9E] italic font-normal">
                {activePersona.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#FAF7F2]/85 font-light">
              {activePersona.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#FAF7F2]/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C8A464]" />
                {hero.locationBadge}
              </span>
              <span className="text-white/25">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C8A464]" />
                {hero.reraBadgePrefix}: {meta.reraNumber}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenEnquiry(activePersona.recommendedConfig)}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#C8A464] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#07272A] hover:bg-[#E2CB9E] hover:-translate-y-0.5 transition-all shadow-lg shadow-black/25 cursor-pointer"
              >
                <span>{activePersona.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="/plans"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/plans');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/35 bg-white/5 backdrop-blur-sm px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:border-[#C8A464] hover:text-[#E2CB9E] hover:-translate-y-0.5 transition-all"
              >
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-[#C8A464]/25 bg-[#C8A464]/20 backdrop-blur-md">
            {hero.metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-[#07272A]/85 px-6 py-5 hover:bg-[#0B3B3F]/90 transition-colors"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8A464]">
                  {metric.label}
                </p>
                <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F2]">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 hidden sm:flex justify-center">
            <a
              href="/design"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/design');
              }}
              aria-label="Scroll to explore"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#FAF7F2]/55 hover:text-[#E2CB9E] transition-colors animate-float-slow"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#C8A464]" />
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Marquee Ticker */}
      <div className="overflow-hidden bg-[#0B3B3F] border-y border-[#C8A464]/25 py-3.5 select-none">
        <div className="animate-marquee items-center gap-8 text-[11px] font-medium uppercase tracking-[0.24em] text-[#E2CB9E]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A464]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
