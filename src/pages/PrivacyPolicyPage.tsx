import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy',
    'Privacy policy for the Aurelia Heights portfolio demonstration website explaining localStorage-only behavior.'
  );

  return (
    <div>
      <PageHeader
        eyebrow="Demo Transparency"
        title="Privacy Policy"
        subtitle="How this portfolio concept demonstration handles form inputs and browser storage."
        breadcrumb="Privacy Policy"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl border border-[#EAE8E2] p-6 sm:p-10 space-y-6 text-sm text-[#242424]/80 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-[#242424]">1. Portfolio Demonstration Scope</h2>
            <p>
              Aurelia Heights is a fictional concept website created solely for portfolio demonstration. No real
              estate project, developer entity, or commercial sales operation is represented.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-[#242424]">2. Local Browser Storage Only</h2>
            <p>
              Any information entered into the site-visit booking form, enquiry form, wishlist, comparison drawer, or
              language switcher is stored exclusively in your browser’s <code>localStorage</code>. No personal data is
              transmitted to external servers, CRMs, or third-party analytics endpoints.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-[#242424]">3. Clearing Your Demo Data</h2>
            <p>
              You may clear all stored demo entries at any time by clearing site data or localStorage in your browser
              settings.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
