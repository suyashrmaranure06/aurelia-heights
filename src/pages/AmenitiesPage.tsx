import { useState } from 'react';
import { AMENITIES, AMENITY_CATEGORIES, type AmenityCategory } from '../data/amenities';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export function AmenitiesPage() {
  const [activeCategory, setActiveCategory] = useState<AmenityCategory | 'All'>('All');

  usePageMeta(
    'Amenities & Lifestyle',
    'Explore fitness, outdoor recreation, family, social, security, and green podium amenities at Aurelia Heights.'
  );

  const filtered = activeCategory === 'All' ? AMENITIES : AMENITIES.filter((a) => a.category === activeCategory);

  return (
    <div>
      <PageHeader
        eyebrow="Lifestyle & Wellness"
        title="Curated Spaces for Every Generation"
        subtitle="From quiet morning laps and fitness studios to vehicle-free landscaped courts, every amenity is planned for daily use rather than spectacle. Illustrative concept specifications."
        breadcrumb="Amenities"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                activeCategory === 'All'
                  ? 'bg-[#242424] text-[#F7F5F0]'
                  : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
              }`}
            >
              All Amenities
            </button>
            {AMENITY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#242424] text-[#F7F5F0]'
                    : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Amenity Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-[#EAE8E2] overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#242424]/80 text-[#F7F5F0] text-[11px]">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-[#242424]">{item.title}</h2>
                    <p className="text-sm text-[#242424]/75 leading-relaxed">{item.description}</p>
                  </div>
                  <p className="text-xs font-medium text-[#B89B62] pt-3 border-t border-[#EAE8E2]">{item.specs}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
