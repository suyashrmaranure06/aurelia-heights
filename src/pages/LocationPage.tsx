import { useState } from 'react';
import { MapPin, Navigation, Clock, Info } from 'lucide-react';
import { LOCATION_CATEGORIES, NEARBY_PLACES, type LocationCategory } from '../data/location';
import { PROJECT_CONFIG } from '../config/project';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export function LocationPage() {
  const [selectedCategory, setSelectedCategory] = useState<LocationCategory | 'All'>('All');
  const [activePlaceId, setActivePlaceId] = useState<string>(NEARBY_PLACES[0].id);

  usePageMeta(
    'Location & Connectivity',
    'Explore Wakad, Pune neighbourhood connectivity, schools, hospitals, retail, and IT parks (Illustrative Demo).'
  );

  const filteredPlaces =
    selectedCategory === 'All'
      ? NEARBY_PLACES
      : NEARBY_PLACES.filter((p) => p.category === selectedCategory);

  const activePlace = NEARBY_PLACES.find((p) => p.id === activePlaceId) ?? filteredPlaces[0];

  return (
    <div>
      <PageHeader
        eyebrow="Wakad • West Pune"
        title="Connected to Everything That Matters"
        subtitle="Positioned near the Wakad–Hinjewadi corridor with swift access to schools, healthcare, retail, and business hubs. All places and travel times below are illustrative."
        breadcrumb="Location & Connectivity"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-[#242424] text-[#F7F5F0]'
                  : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
              }`}
            >
              All Categories
            </button>
            {LOCATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#242424] text-[#F7F5F0]'
                    : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Polished Architectural Map Visual (No broken API key map) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EAE8E2] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#242424]">
                  Illustrative Neighbourhood Map — Wakad, Pune
                </h2>
                <span className="text-[11px] text-[#777B65]">{PROJECT_CONFIG.location.coordinatesLabel}</span>
              </div>

              <div className="relative aspect-[16/10] rounded-xl bg-[#F7F5F0] border border-[#EAE8E2] overflow-hidden">
                {/* Stylized Road & River Grid */}
                <svg viewBox="0 0 800 500" className="w-full h-full" aria-hidden="true">
                  <path d="M 0 120 Q 400 90 800 140" stroke="#EAE8E2" strokeWidth="14" fill="none" />
                  <path d="M 160 0 L 220 500" stroke="#EAE8E2" strokeWidth="10" fill="none" />
                  <path d="M 520 0 Q 500 260 560 500" stroke="#EAE8E2" strokeWidth="10" fill="none" />
                  <path d="M 0 340 L 800 310" stroke="#EAE8E2" strokeWidth="8" fill="none" />
                  <circle cx="400" cy="250" r="145" stroke="#B89B62" strokeOpacity="0.25" strokeDasharray="6 6" fill="none" />
                  <circle cx="400" cy="250" r="240" stroke="#B89B62" strokeOpacity="0.15" strokeDasharray="6 6" fill="none" />
                </svg>

                {/* Aurelia Heights Central Pin */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
                  title="Aurelia Heights (Illustrative Site)"
                >
                  <div className="px-3 py-1.5 rounded-full bg-[#242424] text-[#B89B62] text-xs font-semibold shadow-lg border border-[#B89B62] whitespace-nowrap">
                    Aurelia Heights (Demo Site)
                  </div>
                </div>

                {/* Nearby Sample Pins */}
                {filteredPlaces.map((place) => {
                  const isActive = activePlace?.id === place.id;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => setActivePlaceId(place.id)}
                      style={{ left: `${place.mapX}%`, top: `${place.mapY}%` }}
                      aria-label={place.name}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full border transition-all ${
                        isActive
                          ? 'bg-[#B89B62] text-white border-[#242424] scale-125 shadow-md'
                          : 'bg-white text-[#242424] border-[#777B65] hover:scale-110'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>

              {activePlace && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#F7F5F0] border border-[#EAE8E2]">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B89B62]">
                      {activePlace.category}
                    </span>
                    <h3 className="text-sm font-semibold text-[#242424]">{activePlace.name}</h3>
                    <p className="text-xs text-[#777B65]">{activePlace.note}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right text-xs">
                      <p className="font-semibold text-[#242424]">{activePlace.distanceKm}</p>
                      <p className="text-[#777B65]">{activePlace.estimatedTime}</p>
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${activePlace.name.replace('(Sample)', '')} Wakad Pune`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#B89B62]" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Location Cards List */}
            <div className="lg:col-span-5 space-y-3 max-h-[560px] overflow-y-auto pr-1">
              {filteredPlaces.map((place) => {
                const isActive = activePlace?.id === place.id;
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setActivePlaceId(place.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      isActive
                        ? 'bg-white border-[#B89B62] shadow-sm'
                        : 'bg-white/80 border-[#EAE8E2] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#777B65]">
                          {place.category}
                        </span>
                        <h3 className="text-sm font-semibold text-[#242424]">{place.name}</h3>
                        <p className="text-xs text-[#777B65]">{place.note}</p>
                      </div>
                      <div className="text-right shrink-0 text-xs">
                        <span className="font-semibold text-[#242424] block">{place.distanceKm}</span>
                        <span className="inline-flex items-center gap-1 text-[#B89B62] mt-0.5">
                          <Clock className="w-3 h-3" />
                          {place.estimatedTime}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-[#EAE8E2] text-xs text-[#777B65]">
            <Info className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
            <span>
              *Indicative travel times and sample landmarks are provided for conceptual demonstration only and vary by
              traffic conditions. Replace with verified Google Maps API coordinates for a live deployment.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
