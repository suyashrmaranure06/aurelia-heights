import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldAlert } from 'lucide-react';
import { PROJECT_CONFIG } from '../config/project';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#242424] text-[#F7F5F0] pt-16 pb-24 md:pb-12 border-t border-[#B89B62]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Concept Note */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#B89B62]/15 border border-[#B89B62]/40 flex items-center justify-center">
                <span className="text-[#B89B62] font-semibold">AH</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{PROJECT_CONFIG.name}</h3>
                <p className="text-xs text-[#B89B62] uppercase tracking-widest">Wakad, Pune</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              {PROJECT_CONFIG.developer.philosophy}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 border border-[#B89B62]/30 text-xs text-[#B89B62]">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>{PROJECT_CONFIG.demoLabel}</span>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B89B62] mb-4">Project</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/overview" className="hover:text-white transition-colors">{t.nav.overview}</Link></li>
              <li><Link to="/configurations" className="hover:text-white transition-colors">{t.nav.configurations}</Link></li>
              <li><Link to="/floor-plans" className="hover:text-white transition-colors">{t.nav.floorPlans}</Link></li>
              <li><Link to="/virtual-tour" className="hover:text-white transition-colors">{t.nav.virtualTour}</Link></li>
              <li><Link to="/amenities" className="hover:text-white transition-colors">{t.nav.amenities}</Link></li>
              <li><Link to="/location" className="hover:text-white transition-colors">{t.nav.location}</Link></li>
            </ul>
          </div>

          {/* Information Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B89B62] mb-4">Information</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/gallery" className="hover:text-white transition-colors">{t.nav.gallery}</Link></li>
              <li><Link to="/construction" className="hover:text-white transition-colors">{t.nav.construction}</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">{t.nav.pricing}</Link></li>
              <li><Link to="/developer" className="hover:text-white transition-colors">{t.nav.developer}</Link></li>
              <li><Link to="/book-visit" className="hover:text-white transition-colors">{t.nav.bookVisit}</Link></li>
              <li><Link to="/faqs" className="hover:text-white transition-colors">{t.nav.faqs}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Contact & Compliance */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B89B62]">Demo Contact</h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
                <span>{PROJECT_CONFIG.location.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B89B62] shrink-0" />
                <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B89B62] shrink-0" />
                <span className="break-all">{PROJECT_CONFIG.contact.email}</span>
              </li>
            </ul>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs space-y-1">
              <p className="font-semibold text-[#B89B62]">MahaRERA Placeholder</p>
              <p className="text-white/70">{PROJECT_CONFIG.compliance.reraNumber}</p>
              <Link to="/disclaimer" className="inline-block text-[#B89B62] underline hover:text-white mt-1">
                View Compliance & Legal Info
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {PROJECT_CONFIG.name} Concept Portfolio Demo. All sample data is fictional.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer & Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
