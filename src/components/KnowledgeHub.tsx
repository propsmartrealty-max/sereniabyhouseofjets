import { useState } from 'react';
import { ArrowUpRight, BookOpen, Building2, FileText, HelpCircle } from 'lucide-react';
import { SEO_ROUTES, SeoRouteData } from '../data/seoRoutes';
import { EDITORIAL_ROUTES } from '../data/editorialContent';
import { Reveal } from './Reveal';

interface KnowledgeHubProps {
  onNavigate: (path: string) => void;
}

type HubFilter = 'all' | 'project' | 'article' | 'guide' | 'artifact';

const ALL_HUB_ITEMS: SeoRouteData[] = [...EDITORIAL_ROUTES, ...SEO_ROUTES];

const FILTER_TABS: { id: HubFilter; label: string }[] = [
  { id: 'all', label: 'All Resources (22)' },
  { id: 'project', label: 'Internal Projects' },
  { id: 'article', label: 'Blogs & Articles' },
  { id: 'guide', label: 'Residence & Locality Guides' },
  { id: 'artifact', label: 'Dossiers & Master FAQ' },
];

function getBadgeLabel(item: SeoRouteData): string {
  if (item.kind === 'project') return 'Internal Project';
  if (item.kind === 'article') return item.readTime ? `Article · ${item.readTime}` : 'Article';
  if (item.kind === 'artifact') return 'Buyer Artifact';
  if (item.kind === 'faq') return 'Master FAQ';
  return 'Buyer Guide';
}

function getKindIcon(item: SeoRouteData) {
  if (item.kind === 'project') return Building2;
  if (item.kind === 'article') return BookOpen;
  if (item.kind === 'faq') return HelpCircle;
  return FileText;
}

export function KnowledgeHub({ onNavigate }: KnowledgeHubProps) {
  const [filter, setFilter] = useState<HubFilter>('all');

  const visibleItems = ALL_HUB_ITEMS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'guide') return !item.kind || item.kind === 'guide';
    if (filter === 'artifact') return item.kind === 'artifact' || item.kind === 'faq';
    return item.kind === filter;
  });

  return (
    <section
      id="knowledge-hub"
      aria-labelledby="knowledge-hub-heading"
      className="py-20 sm:py-24 bg-[#FAF7F2] border-b border-[#0B3B3F]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
              Serenia by House of JETS · Complete Knowledge Hub
            </p>
            <h2
              id="knowledge-hub-heading"
              className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]"
            >
              Internal Projects, Blogs &amp; Buyer Dossiers
            </h2>
            <p className="mt-3 text-base text-[#142021]/75 leading-relaxed">
              Explore every tower, floorplan, RERA specification, locality comparison, and editorial
              guide for <strong>Serenia by House of JETS</strong> in Kiwale, Pimpri-Chinchwad (PCMC).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Serenia resources"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B3B3F] text-[#FAF7F2] shadow-sm'
                      : 'border border-[#0B3B3F]/20 bg-white text-[#142021]/80 hover:border-[#C8A464]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => {
            const Icon = getKindIcon(item);
            return (
              <Reveal key={item.path} delayMs={Math.min(idx * 40, 240)}>
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#0B3B3F]/12 bg-white p-6 shadow-xs hover:-translate-y-1 hover:border-[#C8A464]/70 hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EDE2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B3B3F]">
                        <Icon className="h-3 w-3 text-[#C8A464]" />
                        {getBadgeLabel(item)}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#0B3B3F]/40 group-hover:text-[#0B3B3F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#142021] group-hover:text-[#0B3B3F] transition-colors">
                      {item.navLabel}
                    </h3>
                    <p className="mt-2 text-sm text-[#142021]/70 leading-relaxed line-clamp-3">
                      {item.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#142021]/8 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0B3B3F]">
                    Read Full Guide
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
