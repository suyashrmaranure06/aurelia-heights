import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, GALLERY_TABS, type GalleryTab } from '../data/gallery';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export function GalleryPage() {
  const [activeTab, setActiveTab] = useState<GalleryTab>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMeta(
    'Gallery',
    'Browse architectural exteriors, sunlit interiors, amenities, and construction imagery for Aurelia Heights.'
  );

  const visibleItems =
    activeTab === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
  };

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        eyebrow="Visual Archive"
        title="Architectural & Lifestyle Gallery"
        subtitle="Explore exterior elevations, interior concepts, podium amenities, and illustrative construction milestones."
        breadcrumb="Gallery"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
            {GALLERY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => {
                  setActiveTab(tab);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-[#242424] text-[#F7F5F0]'
                    : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group text-left bg-white rounded-2xl border border-[#EAE8E2] overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE8E2]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.isArtistsImpression && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#242424]/80 text-[#F7F5F0] text-[10px] font-medium">
                      Artist’s Impression
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 p-2 rounded-full bg-white/90 text-[#242424] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#B89B62]">
                    {item.category}
                  </span>
                  <h2 className="text-base font-semibold text-[#242424]">{item.title}</h2>
                  <p className="text-xs text-[#777B65]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#242424]/95 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-5xl w-full space-y-4 text-center">
            <div className="relative rounded-2xl overflow-hidden bg-black max-h-[75vh] flex items-center justify-center">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="text-white space-y-1">
              <p className="text-sm font-semibold">
                {activeLightboxItem.title}{' '}
                {activeLightboxItem.isArtistsImpression && (
                  <span className="text-[#B89B62] text-xs font-normal">(Artist’s Impression)</span>
                )}
              </p>
              <p className="text-xs text-white/70">{activeLightboxItem.caption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
