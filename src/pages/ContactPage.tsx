import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Download, Navigation } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LeadEnquiryForm } from '../components/LeadEnquiryForm';
import { BrochureModal } from '../components/BrochureModal';
import { PROJECT_CONFIG, buildWhatsAppUrl } from '../config/project';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  const [brochureOpen, setBrochureOpen] = useState(false);

  usePageMeta(
    'Contact & Downloads',
    'Demo contact details, enquiry form, brochure downloads, and illustrative directions for Aurelia Heights, Wakad, Pune.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch (Demo)"
        title="Contact & Brochure Downloads"
        subtitle="Use the fictional contact details below or submit a demo enquiry stored locally in your browser."
        breadcrumb="Contact"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details & Downloads */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-semibold text-[#242424]">Conceptual Sales Lounge</h2>
              <ul className="space-y-4 text-sm text-[#242424]/80">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B89B62] shrink-0 mt-1" />
                  <span>{PROJECT_CONFIG.location.fullAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B89B62] shrink-0" />
                  <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B89B62] shrink-0" />
                  <span className="break-all">{PROJECT_CONFIG.contact.email}</span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#B89B62]" />
                  <span>WhatsApp Demo</span>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Wakad+Pune+Maharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0] text-xs font-medium text-[#242424]"
                >
                  <Navigation className="w-4 h-4 text-[#777B65]" />
                  <span>Directions (Wakad)</span>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-semibold text-[#242424]">Download Concept Documents</h3>
              <p className="text-xs text-[#777B65]">
                Generate and download the Project Concept Brochure or Sample Cost Sheet directly in your browser.
              </p>
              <button
                type="button"
                onClick={() => setBrochureOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#B89B62] text-[#242424] text-sm font-semibold hover:bg-[#c9ad74]"
              >
                <Download className="w-4 h-4" />
                <span>Open Brochure & Downloads</span>
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-[#242424]">Send a Demo Message</h2>
              <p className="text-xs text-[#777B65] mt-1">
                Submissions are saved in localStorage for demonstration only.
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
