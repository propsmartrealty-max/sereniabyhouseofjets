import { useState } from 'react';
import { Maximize2, X, Sparkles, ArrowUpRight, MessageCircle } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { FloorPlanItem } from '../data/siteContent';
import { Reveal } from './Reveal';

interface FloorPlansAndSimplexProps {
  onOpenEnquiry: (interest?: string) => void;
}

type PlanFilter = 'all' | '2bhk' | '3bhk' | 'tower';

export function FloorPlansAndSimplex({ onOpenEnquiry }: FloorPlansAndSimplexProps) {
  const { floorPlansSection, simplexSection, meta } = useSiteContent();
  const [filter, setFilter] = useState<PlanFilter>('all');
  const [activePlan, setActivePlan] = useState<FloorPlanItem | null>(null);

  const filteredPlans =
    filter === 'all'
      ? floorPlansSection.items
      : floorPlansSection.items.filter((p) => p.category === filter);

  return (
    <>
      <section id="floor-plans" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
                  {floorPlansSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
                  {floorPlansSection.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#142021]/75">
                  {floorPlansSection.subtitle}
                </p>
              </div>

              <div className="inline-flex flex-wrap gap-2 rounded-full bg-[#F3EDE2] p-1.5 border border-[#0B3B3F]/10 self-start">
                {floorPlansSection.filters.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      filter === tab.id
                        ? 'bg-[#0B3B3F] text-[#FAF7F2] shadow-sm scale-[1.02]'
                        : 'text-[#142021]/75 hover:text-[#0B3B3F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPlans.map((plan, idx) => (
              <Reveal key={plan.id} delayMs={idx * 75}>
                <div className="group h-full overflow-hidden rounded-2xl border border-[#0B3B3F]/12 bg-white shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-[#C8A464]/50 transition-all duration-300 flex flex-col">
                  <div
                    onClick={() => setActivePlan(plan)}
                    className="relative aspect-[4/3] bg-[#F3EDE2]/60 overflow-hidden cursor-zoom-in p-4 flex items-center justify-center"
                  >
                    <img
                      src={plan.image}
                      alt={plan.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#07272A]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#E2CB9E]">
                      {plan.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#0B3B3F] shadow-sm opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all">
                      <Maximize2 className="h-3 w-3" />
                      {floorPlansSection.zoomLabel}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#142021]">{plan.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#142021]/70">
                        <span>{plan.carpetArea}</span>
                        <span>·</span>
                        <span>{plan.parking}</span>
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#142021]/10 flex items-center justify-between">
                      <button
                        onClick={() => setActivePlan(plan)}
                        className="text-xs font-medium uppercase tracking-[0.14em] text-[#0B3B3F] hover:text-[#C8A464] transition-colors cursor-pointer"
                      >
                        {floorPlansSection.inspectLabel}
                      </button>
                      <button
                        onClick={() => onOpenEnquiry(plan.title)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#0B3B3F]/8 px-4 py-2 text-xs font-medium text-[#0B3B3F] hover:bg-[#0B3B3F] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                      >
                        <span>{floorPlansSection.enquireLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="simplex"
        className="relative py-20 sm:py-28 bg-[#07272A] text-[#FAF7F2] overflow-hidden bg-arch-grid"
      >
        {/* Ambient luxury glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C8A464]/10 blur-3xl animate-float-slow"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A464]/40 bg-[#C8A464]/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E2CB9E]">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                {simplexSection.badge}
              </span>
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight">
                {simplexSection.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#FAF7F2]/80 leading-relaxed">
                {simplexSection.description}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {simplexSection.tiers.map((simplex, idx) => (
              <Reveal key={simplex.badge} delayMs={idx * 140} direction={idx === 0 ? 'left' : 'right'}>
                <div className="group h-full rounded-3xl border border-[#C8A464]/30 bg-[#0B3B3F]/65 backdrop-blur-sm p-8 sm:p-10 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#E2CB9E]/70 hover:shadow-2xl transition-all duration-300">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C8A464]">
                      {simplex.badge}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#FAF7F2]">
                      {simplex.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base text-[#FAF7F2]/75 leading-relaxed">
                      {simplex.description}
                    </p>

                    <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/15 py-5 text-xs">
                      <div>
                        <p className="text-[#FAF7F2]/55 uppercase tracking-wider">
                          {simplexSection.levelsLabel}
                        </p>
                        <p className="mt-1 font-medium text-[#E2CB9E]">{simplex.levels}</p>
                      </div>
                      <div>
                        <p className="text-[#FAF7F2]/55 uppercase tracking-wider">
                          {simplexSection.availabilityLabel}
                        </p>
                        <p className="mt-1 font-medium text-[#FAF7F2]">{simplex.availability}</p>
                      </div>
                      <div>
                        <p className="text-[#FAF7F2]/55 uppercase tracking-wider">
                          {simplexSection.presentationLabel}
                        </p>
                        <p className="mt-1 font-medium text-[#FAF7F2]">{simplex.presentation}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      onClick={() => onOpenEnquiry(simplex.interestValue)}
                      className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#C8A464] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#07272A] hover:bg-[#E2CB9E] transition-colors cursor-pointer"
                    >
                      <span>{simplexSection.primaryCta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <a
                      href={meta.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] hover:border-[#C8A464] hover:text-[#E2CB9E] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C8A464]" />
                      <span>{simplexSection.whatsappCta}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {activePlan && (
        <div
          onClick={() => setActivePlan(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-[#FAF7F2] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#0B3B3F] px-6 py-4 text-[#FAF7F2]">
              <div>
                <h4 className="font-serif text-2xl font-medium">{activePlan.title}</h4>
                <p className="text-xs text-[#E2CB9E]">
                  {activePlan.carpetArea} · {activePlan.totalArea} · {activePlan.parking}
                </p>
              </div>
              <button
                onClick={() => setActivePlan(null)}
                aria-label="Close floor plan preview"
                className="rounded-full p-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-white p-4 sm:p-8 flex items-center justify-center max-h-[72vh] overflow-auto">
              <img
                src={activePlan.image}
                alt={activePlan.title}
                className="max-h-[64vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#F3EDE2] px-6 py-4">
              <p className="text-xs text-[#142021]/70">
                {floorPlansSection.architectPrefix} {meta.architect}
              </p>
              <button
                onClick={() => {
                  const title = activePlan.title;
                  setActivePlan(null);
                  onOpenEnquiry(title);
                }}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0B3B3F] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] hover:bg-[#145055] cursor-pointer"
              >
                <span>{floorPlansSection.modalCta}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A464]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
