import { useParams, Link } from 'react-router-dom';
import { Download, ArrowRight, Check, Heart, Scale } from 'lucide-react';
import { CONFIGURATIONS } from '../data/configurations';
import { PageHeader } from '../components/PageHeader';
import { ConfigurationCard } from '../components/ConfigurationCard';
import { formatIndianCompact, formatINR, downloadTextOrHtmlFile } from '../utils/formatters';
import { generateFloorPlanHtml } from '../utils/brochureGenerator';
import { useWishlist } from '../context/WishlistContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ConfigurationsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { isSaved, toggleSave, isCompared, toggleCompare } = useWishlist();

  const selected = slug ? CONFIGURATIONS.find((c) => c.slug === slug) : undefined;

  usePageMeta(
    selected ? selected.title : 'Residences & Configurations',
    'Explore 1, 2 & 3 BHK contemporary apartments at Aurelia Heights, Wakad, Pune (Concept Demo).'
  );

  if (selected) {
    const saved = isSaved(selected.id);
    const compared = isCompared(selected.id);

    return (
      <div>
        <PageHeader
          eyebrow="Residence Specification (Demo)"
          title={selected.title}
          subtitle={selected.subtitle}
          breadcrumb={selected.title}
        />

        <section className="py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Configuration Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {CONFIGURATIONS.map((cfg) => (
                  <Link
                    key={cfg.id}
                    to={`/configurations/${cfg.slug}`}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      cfg.id === selected.id
                        ? 'bg-[#242424] text-[#F7F5F0]'
                        : 'bg-white border border-[#EAE8E2] text-[#242424] hover:border-[#B89B62]'
                    }`}
                  >
                    {cfg.title}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleSave(selected.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                    saved ? 'bg-[#B89B62] text-white border-[#B89B62]' : 'bg-white border-[#EAE8E2] text-[#242424]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                  <span>{saved ? 'Saved' : 'Save Residence'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(selected.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                    compared ? 'bg-[#242424] text-[#B89B62] border-[#242424]' : 'bg-white border-[#EAE8E2] text-[#242424]'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{compared ? 'In Compare' : 'Compare'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="relative rounded-2xl overflow-hidden border border-[#EAE8E2] aspect-[16/10] bg-white">
                  <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-[#242424]/80 text-[#F7F5F0] text-[11px]">
                    Artist’s Impression • Concept Demo
                  </span>
                </div>

                <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 space-y-4">
                  <h2 className="text-lg font-semibold text-[#242424]">Key Residence Highlights</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#242424]/80">
                        <Check className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#777B65]">Illustrative Starting Price</p>
                  <p className="text-3xl font-semibold text-[#242424] mt-1">
                    {formatIndianCompact(selected.startingPriceINR)}
                  </p>
                  <p className="text-xs text-[#777B65] mt-0.5">
                    ({formatINR(selected.startingPriceINR)} • Sample estimate only)
                  </p>
                </div>

                <dl className="divide-y divide-[#EAE8E2] text-sm">
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#777B65]">Carpet Area</dt>
                    <dd className="font-medium">{selected.carpetAreaSqFt} sq.ft.</dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#777B65]">Balcony Area</dt>
                    <dd className="font-medium">{selected.balconyAreaSqFt} sq.ft.</dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#777B65]">Living & Dining</dt>
                    <dd className="font-medium">{selected.livingDiningDim}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#777B65]">Kitchen</dt>
                    <dd className="font-medium">{selected.kitchenDim}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <dt className="text-[#777B65]">Master Bedroom</dt>
                    <dd className="font-medium">{selected.masterBedroomDim}</dd>
                  </div>
                  {selected.secondBedroomDim && (
                    <div className="py-2.5 flex justify-between">
                      <dt className="text-[#777B65]">Bedroom 2</dt>
                      <dd className="font-medium">{selected.secondBedroomDim}</dd>
                    </div>
                  )}
                  {selected.thirdBedroomDim && (
                    <div className="py-2.5 flex justify-between">
                      <dt className="text-[#777B65]">Bedroom 3</dt>
                      <dd className="font-medium">{selected.thirdBedroomDim}</dd>
                    </div>
                  )}
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#777B65]">Balcony Details</dt>
                    <dd className="font-medium text-right text-xs max-w-[210px]">{selected.balconyInfo}</dd>
                  </div>
                </dl>

                <div className="space-y-2.5 pt-2">
                  <Link
                    to={`/floor-plans?config=${selected.id}`}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium"
                  >
                    <span>Explore Interactive Floor Plan</span>
                    <ArrowRight className="w-4 h-4 text-[#B89B62]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextOrHtmlFile(
                        `Aurelia-Heights-${selected.id.toUpperCase()}-Floor-Plan.html`,
                        generateFloorPlanHtml(selected)
                      )
                    }
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0] text-sm font-medium hover:border-[#B89B62]"
                  >
                    <Download className="w-4 h-4 text-[#B89B62]" />
                    <span>Download Sample Floor Plan Sheet</span>
                  </button>
                  <Link
                    to="/book-visit"
                    className="w-full flex items-center justify-center py-2.5 px-4 rounded-lg border border-[#242424] text-sm font-medium hover:bg-[#242424] hover:text-white transition-colors"
                  >
                    Enquire / Book Site Visit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Residences"
        title="1, 2 & 3 BHK Configurations"
        subtitle="Compare thoughtfully scaled apartment layouts crafted for contemporary family life. All areas and prices are illustrative sample data."
        breadcrumb="Configurations"
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CONFIGURATIONS.map((cfg) => (
              <ConfigurationCard key={cfg.id} config={cfg} />
            ))}
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-5 overflow-x-auto">
            <h2 className="text-xl font-semibold text-[#242424]">Side-by-Side Specification Matrix (Sample Data)</h2>
            <table className="w-full text-sm text-left min-w-[600px]">
              <thead className="bg-[#F7F5F0] border-b border-[#EAE8E2]">
                <tr>
                  <th className="p-3.5 font-semibold text-[#777B65]">Attribute</th>
                  {CONFIGURATIONS.map((c) => (
                    <th key={c.id} className="p-3.5 font-semibold text-[#242424]">{c.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8E2]">
                <tr>
                  <td className="p-3.5 text-[#777B65]">Carpet Area</td>
                  {CONFIGURATIONS.map((c) => <td key={c.id} className="p-3.5 font-medium">{c.carpetAreaSqFt} sq.ft.</td>)}
                </tr>
                <tr>
                  <td className="p-3.5 text-[#777B65]">Balcony Area</td>
                  {CONFIGURATIONS.map((c) => <td key={c.id} className="p-3.5">{c.balconyAreaSqFt} sq.ft.</td>)}
                </tr>
                <tr>
                  <td className="p-3.5 text-[#777B65]">Living & Dining</td>
                  {CONFIGURATIONS.map((c) => <td key={c.id} className="p-3.5">{c.livingDiningDim}</td>)}
                </tr>
                <tr>
                  <td className="p-3.5 text-[#777B65]">Master Suite</td>
                  {CONFIGURATIONS.map((c) => <td key={c.id} className="p-3.5">{c.masterBedroomDim}</td>)}
                </tr>
                <tr>
                  <td className="p-3.5 text-[#777B65]">Illustrative Price</td>
                  {CONFIGURATIONS.map((c) => (
                    <td key={c.id} className="p-3.5 font-semibold">{formatIndianCompact(c.startingPriceINR)}*</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
