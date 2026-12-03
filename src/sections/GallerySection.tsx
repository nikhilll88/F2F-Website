import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const items = SITE_CONFIG.gallery;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, items.length]);

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <Section id="gallery" tone="obsidian">
      <SectionHeader
        eyebrow="Inside Fitless 2 Fitness"
        title="Space, light, and well-kept equipment."
        description="Click any frame to inspect the floor layout. Placeholder slots can be swapped with real club photography in src/data/site.ts."
      />

      {/* Responsive Masonry-like Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[240px]">
        {items.map((item, idx) => {
          const spanClass =
            item.aspect === 'wide'
              ? 'sm:col-span-2'
              : item.aspect === 'tall'
              ? 'sm:row-span-2'
              : '';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className={`group relative overflow-hidden rounded-2xl hairline-border bg-[#16171A] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8A45C] ${spanClass}`}
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                fallbackTitle={item.title}
                fallbackNote={item.caption}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/25 to-transparent" />

              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B0B0D]/70 text-[#F5F1EA] opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-medium text-[#C8A45C] uppercase tracking-wider">
                  {item.zone}
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-base sm:text-lg font-semibold text-[#F5F1EA]">
                  {item.title}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-[#0B0B0D]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-[#16171A] hairline-border overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
              <div>
                <p className="text-xs text-[#C8A45C] font-medium">{activeItem.zone}</p>
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F1EA]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#F5F1EA] hover:bg-white/[0.08] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-[#0B0B0D]">
              <ImageWithFallback
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                fallbackNote={activeItem.caption}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 border-t border-white/[0.08]">
              <p className="text-xs sm:text-sm text-[#9A9A9F]">{activeItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#F5F1EA] hover:border-[#C8A45C]/50 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#F5F1EA] hover:border-[#C8A45C]/50 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
