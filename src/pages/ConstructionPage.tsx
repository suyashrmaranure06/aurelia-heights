import { useState } from 'react';
import { HardHat, Play, X, Info, CheckCircle2, Clock } from 'lucide-react';
import {
  CONSTRUCTION_MILESTONES,
  OVERALL_CONSTRUCTION_PROGRESS,
  type MilestoneCategory,
} from '../data/construction';
import { PROJECT_IMAGES } from '../data/images';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export function ConstructionPage() {
  const [categoryFilter, setCategoryFilter] = useState<MilestoneCategory | 'All'>('All');
  const [sliderPos, setSliderPos] = useState(50);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  usePageMeta(
    'Construction Progress',
    'Illustrative construction timeline, monthly milestones, and before-and-after site comparison for Aurelia Heights.'
  );

  const categories: Array<MilestoneCategory | 'All'> = [
    'All',
    'Substructure',
    'Superstructure',
    'MEP & Interiors',
    'Landscape',
  ];

  const filteredMilestones =
    categoryFilter === 'All'
      ? CONSTRUCTION_MILESTONES
      : CONSTRUCTION_MILESTONES.filter((m) => m.category === categoryFilter);

  return (
    <div>
      <PageHeader
        eyebrow="Illustrative Site Timeline"
        title="Construction Progress & Milestones"
        subtitle="Track how Aurelia Heights progresses from excavation to landscaped handover. All dates, percentages, and updates below are fictional demonstration data."
        breadcrumb="Construction Progress"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Demo Notice */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#B89B62]/40 text-xs text-[#242424]/80">
            <Info className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
            <span>
              <strong>Fictional Demonstration Data:</strong> Aurelia Heights is a concept project. Construction
              milestones, completion percentages, and site photos are illustrative examples only.
            </span>
          </div>

          {/* Overall Progress Card */}
          <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B89B62]">
                <HardHat className="w-4 h-4" />
                <span>Overall Illustrative Progress</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#242424]">
                {OVERALL_CONSTRUCTION_PROGRESS}% Complete (Sample Milestone)
              </h2>
              <div className="h-3 rounded-full bg-[#EAE8E2] overflow-hidden">
                <div
                  className="h-full bg-[#B89B62] rounded-full transition-all"
                  style={{ width: `${OVERALL_CONSTRUCTION_PROGRESS}%` }}
                />
              </div>
              <p className="text-sm text-[#777B65]">
                Currently showcasing RCC superstructure slab casting across Towers A–C and initial masonry works.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#242424] text-[#F7F5F0] text-sm font-medium hover:bg-[#242424]/90"
              >
                <Play className="w-4 h-4 text-[#B89B62]" />
                <span>Watch Site Walkthrough (Demo)</span>
              </button>
            </div>
          </div>

          {/* Before & After Comparison Slider */}
          <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-semibold text-[#242424]">Before & After Site Comparison</h2>
                <p className="text-xs text-[#777B65]">
                  Drag the slider to compare early foundation excavation (left) with current RCC superstructure (right).
                </p>
              </div>
              <span className="text-xs font-medium text-[#B89B62]">Comparison: {sliderPos}%</span>
            </div>

            <div className="relative aspect-[16/9] max-h-[460px] w-full rounded-xl overflow-hidden border border-[#EAE8E2] select-none">
              {/* After Image (Full Background) */}
              <img
                src={PROJECT_IMAGES.constructionStructure}
                alt="After: RCC Superstructure progress"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={PROJECT_IMAGES.constructionFoundation}
                  alt="Before: Early foundation excavation"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#242424] border-2 border-[#B89B62] flex items-center justify-center text-white text-xs font-bold">
                  ↔
                </div>
              </div>

              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#242424]/80 text-white text-[11px]">
                Before: Foundation (Demo)
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#242424]/80 text-[#B89B62] text-[11px]">
                After: Superstructure (Demo)
              </span>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after construction comparison slider"
              className="w-full accent-[#B89B62] cursor-pointer"
            />
          </div>

          {/* Category Filter & Vertical Timeline */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#242424] text-[#F7F5F0]'
                      : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {filteredMilestones.map((m) => (
                <article
                  key={m.id}
                  className="bg-white rounded-2xl border border-[#EAE8E2] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-4 aspect-[16/10] rounded-xl overflow-hidden bg-[#EAE8E2]">
                    <img src={m.photo} alt={m.title} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#B89B62]">
                        Stage {m.stepNumber} • {m.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F5F0] text-xs font-medium text-[#242424]">
                        {m.completionPercent === 100 ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#777B65]" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-[#B89B62]" />
                        )}
                        {m.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#242424]">{m.title}</h3>
                    <p className="text-xs text-[#777B65]">{m.dateLabel}</p>
                    <p className="text-sm text-[#242424]/80 leading-relaxed">{m.description}</p>
                    <div className="pt-2 flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-[#EAE8E2] overflow-hidden">
                        <div
                          className="h-full bg-[#242424] rounded-full"
                          style={{ width: `${m.completionPercent}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#242424]">{m.completionPercent}%</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Preview Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#242424]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Site Walkthrough Video Preview"
        >
          <div className="w-full max-w-2xl bg-white rounded-2xl border border-[#EAE8E2] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAE8E2]">
              <h3 className="text-base font-semibold text-[#242424]">Site Walkthrough Preview (Demo Placeholder)</h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video preview"
                className="p-1.5 rounded-lg hover:bg-[#F7F5F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#242424]">
                <img
                  src={PROJECT_IMAGES.constructionStructure}
                  alt="Site walkthrough preview frame"
                  className="w-full h-full object-cover opacity-75"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6">
                  <Play className="w-12 h-12 text-[#B89B62] mb-3" />
                  <p className="text-sm font-medium">
                    Drone / Site Walkthrough Video Slot
                  </p>
                  <p className="text-xs text-white/75 mt-1 max-w-md">
                    Connect an MP4 or YouTube/Vimeo embed here when real site drone footage is recorded.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
