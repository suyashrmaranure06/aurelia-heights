import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Wind, Trees, ShieldCheck, ArrowRight, Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BrochureModal } from '../components/BrochureModal';
import { PROJECT_CONFIG } from '../config/project';
import { PROJECT_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

export function OverviewPage() {
  const [brochureOpen, setBrochureOpen] = useState(false);

  usePageMeta(
    'Project Overview',
    'Explore the architectural vision, masterplan principles, and key specifications of Aurelia Heights in Wakad, Pune.'
  );

  const pillars = [
    {
      icon: Sun,
      title: 'Daylight & Orientation',
      desc: 'East- and North-facing residences positioned to maximize soft morning light and minimize afternoon heat gain.',
    },
    {
      icon: Wind,
      title: 'Cross Ventilation',
      desc: 'Thoughtful window placement and openable balcony sliders encourage natural airflow across living and sleeping zones.',
    },
    {
      icon: Trees,
      title: '65% Open Podium',
      desc: 'Pedestrian-only landscaped courtyard at podium level separating vehicular movement to basement levels.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Specifications',
      desc: 'Clearly documented illustrative finishes, acoustic glazing provisions, and modular utility planning.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Project Overview"
        title="Architecture Guided by Space, Light & Calm"
        subtitle="Aurelia Heights is a conceptual residential enclave in Wakad, Pune, designed to balance contemporary urban convenience with serene landscaped living."
        breadcrumb="Project Overview"
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#EAE8E2] aspect-[16/10]">
              <img
                src={PROJECT_IMAGES.heroExterior}
                alt="Aurelia Heights elevation overview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#242424]">Masterplan at a Glance</h2>
              <dl className="divide-y divide-[#EAE8E2] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#777B65]">Location</dt>
                  <dd className="font-medium text-right">Wakad, Pune</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#777B65]">Land Parcel (Illustrative)</dt>
                  <dd className="font-medium text-right">{PROJECT_CONFIG.highlights.landArea}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#777B65]">Towers</dt>
                  <dd className="font-medium text-right">{PROJECT_CONFIG.highlights.towers}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#777B65]">Residences</dt>
                  <dd className="font-medium text-right">{PROJECT_CONFIG.highlights.configurations}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#777B65]">Possession (Demo)</dt>
                  <dd className="font-medium text-right">{PROJECT_CONFIG.highlights.possessionTimeline}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/configurations"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium"
                >
                  <span>View Configurations</span>
                  <ArrowRight className="w-4 h-4 text-[#B89B62]" />
                </Link>
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#EAE8E2] text-sm font-medium hover:border-[#B89B62]"
                >
                  <Download className="w-4 h-4 text-[#B89B62]" />
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="p-6 rounded-2xl bg-white border border-[#EAE8E2] space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F5F0] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#B89B62]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#242424]">{p.title}</h3>
                  <p className="text-sm text-[#242424]/75 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  );
}
