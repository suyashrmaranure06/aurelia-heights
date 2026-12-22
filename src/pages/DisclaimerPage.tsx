import { ShieldAlert, QrCode, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PROJECT_CONFIG } from '../config/project';
import { usePageMeta } from '../hooks/usePageMeta';

export function DisclaimerPage() {
  usePageMeta(
    'Disclaimer & Legal Information',
    'MahaRERA placeholder, concept demo disclosure, and legal disclaimer for Aurelia Heights.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Compliance & Honesty"
        title="Disclaimer & Legal Information"
        subtitle="Clear disclosure of the conceptual nature of Aurelia Heights and replaceable statutory compliance placeholders."
        breadcrumb="Disclaimer & Legal"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Prominent MahaRERA Placeholder Block */}
          <div className="bg-white rounded-2xl border-2 border-[#B89B62] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#242424] text-[#B89B62] text-xs font-semibold">
                <ShieldAlert className="w-4 h-4" />
                <span>{PROJECT_CONFIG.compliance.reraNumber}</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#242424]">MahaRERA & Statutory Compliance Slot</h2>
              <p className="text-sm text-[#242424]/80 leading-relaxed">{PROJECT_CONFIG.compliance.reraNote}</p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs">
                <a
                  href={PROJECT_CONFIG.compliance.reraWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#242424] underline hover:text-[#B89B62]"
                >
                  <span>Official MahaRERA Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-[#777B65]">Approval Info Placeholder: Replace with CC / Commencement Certificate ref.</span>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-[#F7F5F0] border border-dashed border-[#B89B62] text-center space-y-2">
              <QrCode className="w-20 h-20 text-[#242424]/40" />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#242424]">
                Official QR Code Placeholder
              </p>
              <p className="text-[10px] text-[#777B65]">
                Insert verified MahaRERA QR image here prior to live launch.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-10 space-y-5 text-sm text-[#242424]/80 leading-relaxed">
            <h3 className="text-lg font-semibold text-[#242424]">General Concept Demo Disclaimer</h3>
            <p>
              All architectural renders, photographs marked “Artist’s Impression”, floor plans, dimensions, amenities,
              nearby landmark travel times, construction milestones, pricing figures, and unit availability labels on
              this website are strictly illustrative sample data.
            </p>
            <p>
              Nothing on this website constitutes an offer, invitation to offer, allotment, or legal representation.
              Before deploying a similar website for an actual real estate project, all statutory registrations,
              approved plans, and disclosures must be verified by the developer’s legal counsel.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
