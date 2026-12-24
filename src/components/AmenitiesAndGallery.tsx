import { useState } from 'react';
import { Check, Maximize2, X } from 'lucide-react';
import { useSiteContent } from '../context/ContentContext';
import { Reveal } from './Reveal';

export function AmenitiesAndGallery() {
  const { amenitiesSection, gallerySection } = useSiteContent();
  const [category, setCategory] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleAmenities =
    category === 'All'
      ? amenitiesSection.items
      : amenitiesSection.items.filter((a) => a.category === category);

  return (
    <>
      <section id="amenities" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
                  {amenitiesSection.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
                  {amenitiesSection.title}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#142021]/75">
                  {amenitiesSection.subtitle}
                </p>
              </div>

              <div className="inline-flex flex-wrap gap-2 rounded-full bg-[#F3EDE2] p-1.5 border border-[#0B3B3F]/10 self-start">
                {amenitiesSection.categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-all cursor-pointer ${
                      category === cat
                        ? 'bg-[#0B3B3F] text-[#FAF7F2] shadow-sm scale-[1.02]'
                        : 'text-[#142021]/75 hover:text-[#0B3B3F]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleAmenities.map((item, idx) => (
              <Reveal key={item.name} delayMs={(idx % 6) * 60}>
                <div className="group h-full rounded-2xl border border-[#0B3B3F]/10 bg-white p-6 hover:-translate-y-1 hover:border-[#C8A464]/50 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B3B3F]/10 text-[#0B3B3F] group-hover:bg-[#0B3B3F] group-hover:text-[#E2CB9E] group-hover:scale-110 transition-all duration-300">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#C8A464] font-medium">
                        {item.category}
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl font-medium text-[#142021]">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#142021]/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 sm:py-28 bg-[#F3EDE2] border-y border-[#0B3B3F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#0B3B3F]">
                {gallerySection.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#142021]">
                {gallerySection.title}
              </h2>
              <p className="mt-3 text-base text-[#142021]/75">{gallerySection.subtitle}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
            {gallerySection.items.map((img, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-8 aspect-[16/10]'
                  : idx === 1
                  ? 'md:col-span-4 aspect-[4/3] md:aspect-auto'
                  : 'md:col-span-4 aspect-[4/3]';
              return (
                <Reveal key={img.src} delayMs={idx * 80} className={spanClass}>
                  <div
                    onClick={() => setLightboxIdx(idx)}
                    className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#07272A] cursor-zoom-in shadow-md hover:shadow-2xl transition-shadow duration-500"
                  >
                    <img
                      src={img.src}
                      alt={img.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07272A]/95 via-[#07272A]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#FAF7F2]">
                          {img.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#FAF7F2]/75">{img.caption}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/15 p-2.5 text-[#FAF7F2] backdrop-blur-sm group-hover:bg-[#C8A464] group-hover:text-[#07272A] transition-colors">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-up"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-5xl w-full">
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Close image preview"
              className="absolute -top-12 right-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={gallerySection.items[lightboxIdx].src}
              alt={gallerySection.items[lightboxIdx].title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="mt-4 text-center text-[#FAF7F2]">
              <h4 className="font-serif text-2xl">{gallerySection.items[lightboxIdx].title}</h4>
              <p className="text-sm text-[#FAF7F2]/70">
                {gallerySection.items[lightboxIdx].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
