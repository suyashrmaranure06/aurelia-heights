import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { CONFIGURATIONS } from '../data/configurations';
import { AMENITIES } from '../data/amenities';
import { useLanguage } from '../context/LanguageContext';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const PAGE_INDEX = [
  { title: 'Home', path: '/', category: 'Page', keywords: 'hero highlights overview' },
  { title: 'Project Overview', path: '/overview', category: 'Page', keywords: 'architecture philosophy wakad pune' },
  { title: 'Residences & Configurations', path: '/configurations', category: 'Page', keywords: '1 bhk 2 bhk 3 bhk apartments' },
  { title: 'Interactive Floor Plans', path: '/floor-plans', category: 'Page', keywords: 'rooms dimensions svg plan' },
  { title: '360° Virtual Tour', path: '/virtual-tour', category: 'Page', keywords: 'panorama tour vr living bedroom' },
  { title: 'Amenities & Lifestyle', path: '/amenities', category: 'Page', keywords: 'pool gym garden clubhouse security' },
  { title: 'Location & Connectivity', path: '/location', category: 'Page', keywords: 'wakad hinjewadi schools hospitals metro' },
  { title: 'Gallery', path: '/gallery', category: 'Page', keywords: 'photos renders lightbox interiors' },
  { title: 'Construction Progress', path: '/construction', category: 'Page', keywords: 'timeline milestones foundation structure' },
  { title: 'Price, Payment Plan & EMI', path: '/pricing', category: 'Page', keywords: 'cost sheet emi calculator unit explorer' },
  { title: 'About the Developer', path: '/developer', category: 'Page', keywords: 'aurelia urban spaces concept' },
  { title: 'Book a Site Visit', path: '/book-visit', category: 'Page', keywords: 'schedule appointment form' },
  { title: 'FAQs', path: '/faqs', category: 'Page', keywords: 'questions answers rera demo' },
  { title: 'Contact & Brochure Downloads', path: '/contact', category: 'Page', keywords: 'phone email whatsapp brochure' },
  { title: 'Privacy Policy', path: '/privacy-policy', category: 'Legal', keywords: 'localStorage data policy' },
  { title: 'Disclaimer & Legal Information', path: '/disclaimer', category: 'Legal', keywords: 'maharera placeholder compliance' },
];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = [
      ...PAGE_INDEX.map((p) => ({ title: p.title, subtitle: p.category, path: p.path, search: `${p.title} ${p.keywords}`.toLowerCase() })),
      ...CONFIGURATIONS.map((c) => ({
        title: c.title,
        subtitle: `${c.carpetAreaSqFt} sq.ft. Carpet`,
        path: `/configurations/${c.slug}`,
        search: `${c.title} ${c.subtitle}`.toLowerCase(),
      })),
      ...AMENITIES.map((a) => ({
        title: a.title,
        subtitle: a.category,
        path: '/amenities',
        search: `${a.title} ${a.category} ${a.description}`.toLowerCase(),
      })),
    ];

    if (!q) return items.slice(0, 8);
    return items.filter((item) => item.search.includes(q)).slice(0, 10);
  }, [query]);

  if (!open) return null;

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#242424]/50 backdrop-blur-sm flex items-start justify-center pt-16 px-4" role="dialog" aria-modal="true" aria-label="Search Aurelia Heights">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#EAE8E2] overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EAE8E2]">
          <Search className="w-5 h-5 text-[#B89B62] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            autoFocus
            className="w-full text-sm text-[#242424] placeholder:text-[#777B65] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg hover:bg-[#F7F5F0] text-[#242424]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto divide-y divide-[#EAE8E2]/60">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#777B65]">
              No matching pages, configurations, or amenities found for "{query}".
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.path}-${idx}`}
                type="button"
                onClick={() => handleSelect(item.path)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#F7F5F0] transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-[#242424]">{item.title}</p>
                  <p className="text-xs text-[#777B65]">{item.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#B89B62]" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
