import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  MapPin,
  Building2,
  Calendar,
  Sparkles,
  Download,
  HardHat,
  Quote,
} from 'lucide-react';
import { PROJECT_CONFIG } from '../config/project';
import { PROJECT_IMAGES } from '../data/images';
import { CONFIGURATIONS } from '../data/configurations';
import { AMENITIES } from '../data/amenities';
import { NEARBY_PLACES } from '../data/location';
import { CONSTRUCTION_MILESTONES, OVERALL_CONSTRUCTION_PROGRESS } from '../data/construction';
import { GALLERY_ITEMS } from '../data/gallery';
import { SAMPLE_TESTIMONIALS } from '../data/faqs';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { ConfigurationCard } from '../components/ConfigurationCard';
import { LeadEnquiryForm } from '../components/LeadEnquiryForm';
import { BrochureModal } from '../components/BrochureModal';

export function HomePage() {
  const { t } = useLanguage();
  const [brochureOpen, setBrochureOpen] = useState(false);

  usePageMeta(
    'Home',
    'Aurelia Heights — Fictional concept demonstration of contemporary 1, 2 & 3 BHK residences in Wakad, Pune.'
  );

  const latestMilestone = CONSTRUCTION_MILESTONES[2];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-end pb-16 sm:pb-24 pt-20 overflow-hidden bg-[#242424]">
        <img
          src={PROJECT_IMAGES.heroExterior}
          alt="Aurelia Heights architectural exterior concept at golden hour"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#242424] via-[#242424]/55 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#B89B62]/40 text-xs text-[#F7F5F0]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B89B62]" />
              <span>{PROJECT_CONFIG.demoLabel}</span>
            </div>

            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#B89B62] font-medium">
              {t.hero.eyebrow}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.12]">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/overview"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#B89B62] text-[#242424] text-sm font-semibold hover:bg-[#c9ad74] transition-colors"
              >
                <span>{t.common.exploreProject}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/virtual-tour"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 backdrop-blur-md text-white border border-white/25 text-sm font-medium hover:bg-white/20 transition-colors"
              >
                <Compass className="w-4 h-4 text-[#B89B62]" />
                <span>{t.common.takeTour}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PROJECT HIGHLIGHTS */}
      <section className="bg-white border-b border-[#EAE8E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#777B65] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B89B62]" /> Location
              </p>
              <p className="text-sm font-semibold text-[#242424]">Wakad, Pune</p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#777B65] flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#B89B62]" /> Configurations
              </p>
              <p className="text-sm font-semibold text-[#242424]">{PROJECT_CONFIG.highlights.configurations}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#777B65]">Project Type</p>
              <p className="text-sm font-semibold text-[#242424]">Residential Apartments</p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#777B65] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#B89B62]" /> Possession (Demo)
              </p>
              <p className="text-sm font-semibold text-[#242424]">{PROJECT_CONFIG.highlights.possessionTimeline}</p>
            </div>
            <div className="space-y-1 col-span-2 lg:col-span-1">
              <p className="text-[11px] uppercase tracking-wider text-[#777B65]">Status</p>
              <p className="text-sm font-semibold text-[#777B65]">{PROJECT_CONFIG.highlights.projectStatus}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT THE PROJECT */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">
              Architectural Philosophy
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#242424] leading-tight">
              Designed Around Quiet Daylight, Proportion & Community
            </h2>
            <p className="text-base text-[#242424]/80 leading-relaxed">
              Positioned along the Wakad–Hinjewadi growth corridor, Aurelia Heights is conceived as a calm,
              low-density sanctuary. Three slender towers frame a vehicle-free landscaped podium, giving every
              1, 2, and 3 BHK residence generous cross-ventilation and private outdoor decks.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/overview"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium hover:bg-[#242424]/90 transition-colors"
              >
                <span>Read Project Overview</span>
                <ArrowRight className="w-4 h-4 text-[#B89B62]" />
              </Link>
              <button
                type="button"
                onClick={() => setBrochureOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#EAE8E2] text-[#242424] text-sm font-medium hover:border-[#B89B62] transition-colors"
              >
                <Download className="w-4 h-4 text-[#B89B62]" />
                <span>{t.common.downloadBrochure}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#EAE8E2] aspect-[16/10]">
              <img
                src={PROJECT_IMAGES.podiumGarden}
                alt="Landscaped podium garden concept at Aurelia Heights"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-[#242424]/80 text-[#F7F5F0] text-[11px]">
                Artist’s Impression • Concept Demo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONFIGURATIONS PREVIEW */}
      <section className="py-16 sm:py-24 bg-[#EAE8E2]/45 border-y border-[#EAE8E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">Residences</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#242424]">
                1, 2 & 3 BHK Living Spaces
              </h2>
            </div>
            <Link
              to="/configurations"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242424] hover:text-[#B89B62] transition-colors"
            >
              <span>Compare all residences</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CONFIGURATIONS.map((cfg) => (
              <ConfigurationCard key={cfg.id} config={cfg} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. VIRTUAL TOUR PREVIEW */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-[#242424] text-white grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B89B62] text-xs font-medium">
                <Compass className="w-3.5 h-3.5" />
                <span>Interactive 360° Experience</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
                Step Inside Before You Visit
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                Navigate our interactive multi-room 360° viewer across the living room, master suite, kitchen,
                balcony, and landscaped podium garden. Loaded on-demand for fast mobile performance.
              </p>
              <Link
                to="/virtual-tour"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B89B62] text-[#242424] text-sm font-semibold hover:bg-[#c9ad74] transition-colors"
              >
                <span>Launch 360° Virtual Tour</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-5 h-64 lg:h-full min-h-[280px]">
              <img
                src={PROJECT_IMAGES.livingRoom}
                alt="360 virtual tour preview of living room"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. AMENITIES PREVIEW */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#EAE8E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">Lifestyle</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#242424]">Curated Podium & Club Amenities</h2>
            </div>
            <Link
              to="/amenities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242424] hover:text-[#B89B62]"
            >
              <span>View all 6 amenity zones</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {AMENITIES.slice(0, 3).map((item) => (
              <div key={item.id} className="group rounded-2xl overflow-hidden border border-[#EAE8E2] bg-[#F7F5F0]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B89B62]">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-semibold text-[#242424]">{item.title}</h3>
                  <p className="text-sm text-[#242424]/75 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION HIGHLIGHTS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">
                Wakad • West Pune
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#242424]">Connected Neighbourhood</h2>
            </div>
            <Link
              to="/location"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242424] hover:text-[#B89B62]"
            >
              <span>Explore interactive neighbourhood map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NEARBY_PLACES.slice(0, 4).map((place) => (
              <div key={place.id} className="p-5 rounded-2xl bg-white border border-[#EAE8E2] space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777B65]">
                  {place.category}
                </span>
                <h3 className="text-base font-semibold text-[#242424]">{place.name}</h3>
                <p className="text-xs text-[#B89B62] font-medium">
                  {place.distanceKm} • {place.estimatedTime}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#777B65]">
            *All distances and travel times are illustrative estimates for demonstration purposes.
          </p>
        </div>
      </section>

      {/* 8. CONSTRUCTION PROGRESS PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#EAE8E2]/45 border-y border-[#EAE8E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B89B62]">
              <HardHat className="w-4 h-4" />
              <span>Illustrative Construction Update</span>
            </div>
            <h2 className="text-3xl font-semibold text-[#242424]">{latestMilestone.title}</h2>
            <p className="text-sm sm:text-base text-[#242424]/80 leading-relaxed">
              {latestMilestone.description}
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Overall Illustrative Progress</span>
                <span>{OVERALL_CONSTRUCTION_PROGRESS}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#EAE8E2] overflow-hidden">
                <div
                  className="h-full bg-[#B89B62] rounded-full"
                  style={{ width: `${OVERALL_CONSTRUCTION_PROGRESS}%` }}
                />
              </div>
            </div>
            <Link
              to="/construction"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium"
            >
              <span>View Full Progress Timeline</span>
              <ArrowRight className="w-4 h-4 text-[#B89B62]" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#EAE8E2] aspect-[16/10] bg-white">
              <img
                src={latestMilestone.photo}
                alt={latestMilestone.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. GALLERY PREVIEW */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">Visual Archive</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#242424]">Spaces & Atmosphere</h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242424] hover:text-[#B89B62]"
            >
              <span>Open full gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_ITEMS.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#EAE8E2]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/75 via-transparent to-transparent flex items-end p-3">
                  <p className="text-xs font-medium text-white">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ILLUSTRATIVE TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#EAE8E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">
              Illustrative Resident Perspectives
            </p>
            <h2 className="text-3xl font-semibold text-[#242424]">Sample Personas (Fictional Demo)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <div key={item.id} className="p-6 rounded-2xl bg-[#F7F5F0] border border-[#EAE8E2] space-y-4">
                <Quote className="w-6 h-6 text-[#B89B62]" />
                <p className="text-sm text-[#242424]/85 leading-relaxed">{item.quote}</p>
                <div className="pt-2 border-t border-[#EAE8E2]">
                  <p className="text-sm font-semibold text-[#242424]">{item.name}</p>
                  <p className="text-xs text-[#777B65]">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LEAD ENQUIRY */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#EAE8E2] shadow-sm p-6 sm:p-10 lg:p-12 space-y-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B89B62]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Demo Enquiry Form</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#242424]">
                Request Sample Brochure or Site Visit
              </h2>
              <p className="text-sm text-[#777B65]">
                Stored locally in your browser’s localStorage for portfolio demonstration.
              </p>
            </div>
            <LeadEnquiryForm />
          </div>
        </div>
      </section>

      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  );
}
