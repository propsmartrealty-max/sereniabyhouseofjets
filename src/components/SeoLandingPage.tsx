import { ArrowLeft, ArrowUpRight, Check, ChevronDown, MapPin, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { SeoRouteData, SEO_ROUTES } from '../data/seoRoutes';
import { EDITORIAL_ROUTES } from '../data/editorialContent';
import { useSiteContent } from '../context/ContentContext';

const ALL_ROUTES = [...SEO_ROUTES, ...EDITORIAL_ROUTES];

interface SeoLandingPageProps {
  route: SeoRouteData;
  onNavigate: (path: string) => void;
  onOpenEnquiry: (interest?: string) => void;
}

export function SeoLandingPage({ route, onNavigate, onOpenEnquiry }: SeoLandingPageProps) {
  const { meta, floorPlansSection } = useSiteContent();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const matchingPlans = route.planFilterCategory
    ? floorPlansSection.items.filter((p) => p.category === route.planFilterCategory)
    : [];

  return (
    <div className="bg-[#FAF7F2] text-[#142021]">
      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#07272A] text-[#FAF7F2] overflow-hidden">
        <img
          src={route.heroImage}
          alt={route.h1}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07272A] via-[#07272A]/80 to-[#07272A]/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#FAF7F2]/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <button
                  onClick={() => onNavigate('/')}
                  className="hover:text-[#E2CB9E] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li aria-hidden="true">/</li>
              <li>Kiwale, Pimpri-Chinchwad</li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#E2CB9E] font-medium">
                {route.navLabel}
              </li>
            </ol>
          </nav>

          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C8A464]">
            {route.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]">
            {route.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed font-light">
            {route.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#FAF7F2]/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C8A464]" />
              {meta.locationFull}
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C8A464]" />
              MahaRERA: {meta.reraNumber}
            </span>
            {route.publishedAt && (
              <>
                <span className="text-white/25">|</span>
                <span>Updated {route.publishedAt}</span>
              </>
            )}
            {route.readTime && (
              <>
                <span className="text-white/25">|</span>
                <span className="text-[#E2CB9E]">{route.readTime}</span>
              </>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => onOpenEnquiry(route.recommendedInterest)}
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A464] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#07272A] hover:bg-[#E2CB9E] transition-colors cursor-pointer"
            >
              <span>Request Cost Sheet &amp; Brochure</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] hover:border-[#C8A464] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Main Overview</span>
            </button>
          </div>

          {/* Metrics Grid */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-[#C8A464]/25 bg-[#C8A464]/20">
            {route.highlights.map((h) => (
              <div key={h.label} className="bg-[#07272A]/90 px-6 py-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A464]">{h.label}</p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#FAF7F2]">
                  {h.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Deep Dive */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          {route.sections.map((sec) => (
            <div
              key={sec.heading}
              className="rounded-3xl border border-[#0B3B3F]/12 bg-white p-8 shadow-xs"
            >
              <h2 className="font-serif text-3xl font-medium text-[#142021]">{sec.heading}</h2>
              <p className="mt-3 text-sm sm:text-base text-[#142021]/75 leading-relaxed">
                {sec.body}
              </p>
              {sec.bullets && (
                <ul className="mt-5 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#142021]/80">
                      <Check className="h-4 w-4 text-[#0B3B3F] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Matching Floor Plans */}
      {matchingPlans.length > 0 && (
        <section className="py-16 bg-[#F3EDE2] border-y border-[#0B3B3F]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#142021]">
              Architectural Drawings
            </h2>
            <p className="mt-2 text-sm text-[#142021]/70">
              Layouts designed by {meta.architect}.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="rounded-2xl border border-[#0B3B3F]/12 bg-white overflow-hidden shadow-xs"
                >
                  <div className="aspect-[4/3] bg-[#F3EDE2]/50 p-4 flex items-center justify-center">
                    <img
                      src={plan.image}
                      alt={plan.title}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl font-medium">{plan.title}</h3>
                      <p className="text-xs text-[#142021]/65">
                        {plan.carpetArea} · {plan.parking}
                      </p>
                    </div>
                    <button
                      onClick={() => onOpenEnquiry(plan.title)}
                      className="rounded-full bg-[#0B3B3F] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#145055] cursor-pointer"
                    >
                      Cost Sheet
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Route-Specific FAQs */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-center text-[#142021]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-3">
            {route.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#0B3B3F]/12 bg-white overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl font-medium">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#0B3B3F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#142021]/75 leading-relaxed border-t border-[#142021]/5">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internal Cross-Links to Other SEO Guides */}
      <section className="py-14 bg-[#07272A] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A464]">
            Explore Serenia Kiwale
          </p>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALL_ROUTES.map((r) => (
              <a
                key={r.path}
                href={r.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(r.path);
                }}
                className={`rounded-2xl border p-5 transition-colors ${
                  r.path === route.path
                    ? 'border-[#C8A464] bg-[#0B3B3F]'
                    : 'border-white/15 bg-white/5 hover:border-[#C8A464]/60'
                }`}
              >
                <p className="text-xs font-medium text-[#E2CB9E]">{r.navLabel}</p>
                <p className="mt-1 text-xs text-[#FAF7F2]/70 line-clamp-2">{r.metaDescription}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
