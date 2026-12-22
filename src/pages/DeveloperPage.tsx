import { Link } from 'react-router-dom';
import { Award, Compass, ShieldCheck, Layers, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PROJECT_CONFIG } from '../config/project';
import { PROJECT_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

export function DeveloperPage() {
  usePageMeta(
    'About the Developer',
    'Conceptual profile of Aurelia Urban Spaces — a fictional developer created for this portfolio demonstration.'
  );

  const principles = [
    {
      icon: Compass,
      title: 'Human-Scaled Masterplanning',
      desc: 'Prioritizing pedestrian courtyards, shaded walkways, and natural ventilation over maximum floor-plate density.',
    },
    {
      icon: Layers,
      title: 'Honest Materiality',
      desc: 'Warm limestone tones, natural timber accents, and durable exterior finishes suited to Pune’s monsoon and summer climate.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Digital Experience',
      desc: 'Clear unit dimensions, upfront cost breakdowns, and regular construction milestone documentation.',
    },
    {
      icon: Award,
      title: 'Portfolio Concept Showcase',
      desc: 'Every element on this website is crafted as a demonstration of agency-grade real estate UX and frontend architecture.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Concept Studio Profile"
        title="About the Developer"
        subtitle={PROJECT_CONFIG.developer.philosophy}
        breadcrumb="About the Developer"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B89B62]">
                {PROJECT_CONFIG.developer.name}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#242424]">
                Crafted for Calm, Contemporary Living
              </h2>
              <p className="text-sm sm:text-base text-[#242424]/80 leading-relaxed">
                Aurelia Urban Spaces is a fictional residential brand created to demonstrate how a modern real estate
                developer can present architectural intent, floor plan clarity, and pricing transparency without
                cluttered sales gimmicks.
              </p>
              <Link
                to="/overview"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium"
              >
                <span>Explore Project Overview</span>
                <ArrowRight className="w-4 h-4 text-[#B89B62]" />
              </Link>
            </div>
            <div className="lg:col-span-6 rounded-xl overflow-hidden aspect-[16/10]">
              <img
                src={PROJECT_IMAGES.clubhousePool}
                alt="Aurelia Urban Spaces lifestyle concept"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 rounded-2xl bg-white border border-[#EAE8E2] space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F5F0] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#B89B62]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#242424]">{item.title}</h3>
                  <p className="text-sm text-[#242424]/75 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
