import { useState } from 'react';
import { SlidersHorizontal, X, RotateCcw, Download } from 'lucide-react';
import { useDynamicContext } from '../context/ContentContext';

export function ContentStudioModal() {
  const { content, activePersona, updateContent, resetContent, hasCustomEdits } =
    useDynamicContext();
  const [open, setOpen] = useState(false);

  const isStudioEnabled =
    import.meta.env.DEV ||
    (typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('studio') === '1');

  if (!isStudioEnabled) return null;

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-content.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title="Open Dynamic Content Studio"
        className="fixed bottom-20 md:bottom-6 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#C8A464]/50 bg-[#07272A]/95 px-4 py-2.5 text-xs font-medium text-[#E2CB9E] shadow-xl backdrop-blur-md hover:bg-[#0B3B3F] transition-all cursor-pointer"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-[#C8A464]" />
        <span>Live Content Studio</span>
        {hasCustomEdits && <span className="h-2 w-2 rounded-full bg-[#C8A464]" />}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FAF7F2] text-[#142021] h-full overflow-y-auto shadow-2xl border-l border-[#C8A464]/30 flex flex-col">
            <div className="bg-[#07272A] text-[#FAF7F2] px-6 py-5 flex items-center justify-between sticky top-0 z-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C8A464]">
                  Dynamic CMS Feed
                </p>
                <h3 className="font-serif text-2xl font-medium">Live Content Studio</h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close studio"
                className="rounded-full p-1.5 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 flex-1">
              <p className="text-xs text-[#142021]/70 leading-relaxed">
                Every section on this website is driven by <code>/data/site-content.json</code>.
                Edit fields below to see live updates across the page.
              </p>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#0B3B3F] mb-1">
                  Active Hero Headline ({activePersona.label})
                </label>
                <input
                  type="text"
                  value={activePersona.headlinePrefix}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        personas: prev.hero.personas.map((p) =>
                          p.id === activePersona.id ? { ...p, headlinePrefix: val } : p
                        ),
                      },
                    }));
                  }}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#0B3B3F] mb-1">
                  Hero Accent Line ({activePersona.label})
                </label>
                <input
                  type="text"
                  value={activePersona.headlineAccent}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        personas: prev.hero.personas.map((p) =>
                          p.id === activePersona.id ? { ...p, headlineAccent: val } : p
                        ),
                      },
                    }));
                  }}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#0B3B3F] mb-1">
                  Starting Price Metric
                </label>
                <input
                  type="text"
                  value={content.hero.metrics[0]?.value || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateContent((prev) => ({
                      ...prev,
                      hero: {
                        ...prev.hero,
                        metrics: prev.hero.metrics.map((m, i) =>
                          i === 0 ? { ...m, value: val } : m
                        ),
                      },
                    }));
                  }}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#0B3B3F] mb-1">
                  Relationship Manager Name
                </label>
                <input
                  type="text"
                  value={content.meta.relationshipManager}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateContent((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, relationshipManager: val },
                    }));
                  }}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#0B3B3F] mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={content.meta.phone}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateContent((prev) => ({
                      ...prev,
                      meta: { ...prev.meta, phone: val },
                    }));
                  }}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#0B3B3F] mb-1">
                  Pricing Section Title
                </label>
                <input
                  type="text"
                  value={content.pricingSection.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateContent((prev) => ({
                      ...prev,
                      pricingSection: { ...prev.pricingSection, title: val },
                    }));
                  }}
                  className="w-full rounded-xl border border-[#142021]/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="p-6 border-t border-[#142021]/10 bg-[#F3EDE2] flex gap-3">
              <button
                onClick={resetContent}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0B3B3F]/25 py-2.5 text-xs font-medium text-[#0B3B3F] hover:bg-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Default
              </button>
              <button
                onClick={exportJson}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B3B3F] py-2.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#145055] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-[#C8A464]" />
                Export JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
