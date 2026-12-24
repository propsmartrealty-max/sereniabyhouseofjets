import { useState } from 'react';
import { MapPin, ShieldCheck, ExternalLink, Navigation } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { Reveal } from './Reveal';

interface DeveloperAndLocationProps {
  onOpenEnquiry: (interest?: string) => void;
}

export function DeveloperAndLocation({ onOpenEnquiry }: DeveloperAndLocationProps) {
  const { developerSection, locationSection, meta } = useSiteContent();
  const [locFilter, setLocFilter] = useState<string>('All');

  const visibleConnectivity =
    locFilter === 'All'
      ? locationSection.items
      : locationSection.items.filter((c) => c.filterGroup === locFilter);

  return (
    <>
      <section id="about" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-3xl border border-[#C8A464]/30 shadow-xl bg-[#07272A]">
                <img
                  src={developerSection.image}
                  alt={developerSection.imageCaption}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07272A] via-[#07272A]/80 to-transparent p-6 text-[#FAF7F2]">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A464]">
                    {developerSection.imageEyebrow}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium">
                    {developerSection.imageCaption}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
                {developerSection.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
                {developerSection.title}
              </h2>
              <p className="mt-4 text-base text-[#142021]/75 leading-relaxed">
                {developerSection.description}
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {developerSection.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.letter}
                    style={{ transitionDelay: `${idx * 60}ms` }}
                    className="group rounded-2xl border border-[#0B3B3F]/12 bg-white p-4 text-center shadow-xs hover:-translate-y-1 hover:border-[#C8A464]/60 hover:shadow-md transition-all duration-300"
                  >
                    <span className="font-serif text-3xl font-semibold text-[#C8A464] block group-hover:scale-110 transition-transform">
                      {pillar.letter}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-[#142021]">{pillar.name}</p>
                    <p className="mt-0.5 text-[10px] text-[#142021]/60">{pillar.role}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0B3B3F]/15 bg-[#F3EDE2] px-6 py-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-[#0B3B3F] shrink-0" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#142021]/60">
                      {developerSection.reraLabel}
                    </p>
                    <p className="font-mono text-sm font-semibold text-[#0B3B3F]">
                      {meta.reraNumber}
                    </p>
                  </div>
                </div>
                <a
                  href={meta.reraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0B3B3F] hover:text-[#C8A464]"
                >
                  <span>{developerSection.reraVerifyLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="location" className="py-20 sm:py-28 bg-[#07272A] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal direction="left" className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C8A464]">
                {locationSection.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight">
                {locationSection.title}
              </h2>
              <p className="mt-4 text-base text-[#FAF7F2]/80 leading-relaxed">
                {locationSection.description}
              </p>

              <div className="mt-8 space-y-3 text-sm text-[#FAF7F2]/85">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#C8A464] shrink-0" />
                  <span>{locationSection.addressLine}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Navigation className="h-4 w-4 text-[#C8A464] shrink-0" />
                  <span>{locationSection.expresswayLine}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => onOpenEnquiry(`Site Visit · ${meta.locationShort}`)}
                  className="btn-shimmer rounded-full bg-[#C8A464] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#07272A] hover:bg-[#E2CB9E] transition-colors cursor-pointer"
                >
                  {locationSection.siteVisitCta}
                </button>
                <a
                  href={locationSection.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] hover:border-[#C8A464] hover:text-[#E2CB9E] transition-colors"
                >
                  <span>{locationSection.mapsCta}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7">
              <div className="inline-flex flex-wrap gap-2 rounded-full bg-white/5 p-1.5 border border-white/10 mb-5">
                {locationSection.filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setLocFilter(f)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.1em] transition-all cursor-pointer ${
                      locFilter === f
                        ? 'bg-[#C8A464] text-[#07272A] scale-[1.03]'
                        : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {visibleConnectivity.map((item) => (
                  <div
                    key={item.place}
                    className={`rounded-2xl border p-5 flex items-center justify-between gap-4 hover:-translate-y-1 transition-all duration-300 ${
                      item.highlight
                        ? 'border-[#C8A464]/45 bg-[#0B3B3F] shadow-lg'
                        : 'border-white/10 bg-white/[0.04] hover:border-[#C8A464]/40'
                    }`}
                  >
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#C8A464]">
                        {item.highlight && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C8A464] animate-pulse" />
                        )}
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-medium text-sm sm:text-base text-[#FAF7F2]">
                        {item.place}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#E2CB9E]">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#FAF7F2]/55">{locationSection.distanceNote}</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
