import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Search, Heart, ChevronDown, Globe, ArrowUpRight } from 'lucide-react';
import { PROJECT_CONFIG } from '../config/project';
import { useLanguage, type Language } from '../context/LanguageContext';
import { useWishlist } from '../context/WishlistContext';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenCompare: () => void;
}

export function Navbar({ onOpenSearch, onOpenCompare }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const { savedIds, compareIds } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const primaryLinks = [
    { to: '/', label: t.nav.home },
    { to: '/overview', label: t.nav.overview },
    { to: '/configurations', label: t.nav.configurations },
    { to: '/floor-plans', label: t.nav.floorPlans },
    { to: '/virtual-tour', label: t.nav.virtualTour },
    { to: '/amenities', label: t.nav.amenities },
    { to: '/pricing', label: t.nav.pricing },
  ];

  const secondaryLinks = [
    { to: '/location', label: t.nav.location },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/construction', label: t.nav.construction },
    { to: '/developer', label: t.nav.developer },
    { to: '/faqs', label: t.nav.faqs },
    { to: '/contact', label: t.nav.contact },
    { to: '/disclaimer', label: 'Disclaimer & Legal' },
  ];

  const langOptions: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'mr', label: 'मराठी' },
  ];

  const badgeCount = savedIds.length + compareIds.length;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#EAE8E2]">
      {/* Concept Demo Disclosure Strip */}
      <div className="bg-[#242424] text-[#F7F5F0] text-[11px] sm:text-xs py-1.5 px-4 text-center tracking-wide">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B89B62] mr-2 align-middle" />
        <span>{t.common.demoBanner}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="Aurelia Heights Home">
            <div className="w-9 h-9 rounded-lg bg-[#242424] flex items-center justify-center border border-[#B89B62]/40 transition-transform group-hover:scale-105">
              <span className="text-[#B89B62] font-semibold text-base tracking-tight">AH</span>
            </div>
            <div className="leading-tight">
              <span className="block font-semibold text-base sm:text-lg tracking-tight text-[#242424]">
                {PROJECT_CONFIG.name}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#777B65]">
                Wakad • Pune
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-2.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#242424] bg-[#EAE8E2]/80'
                      : 'text-[#242424]/75 hover:text-[#242424] hover:bg-[#EAE8E2]/40'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Explore Dropdown */}
            <div className="relative" ref={exploreRef}>
              <button
                type="button"
                onClick={() => setExploreOpen((prev) => !prev)}
                aria-expanded={exploreOpen}
                className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-[#242424]/75 hover:text-[#242424] hover:bg-[#EAE8E2]/40 transition-colors"
              >
                <span>{t.nav.more}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${exploreOpen ? 'rotate-180' : ''}`} />
              </button>
              {exploreOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-lg border border-[#EAE8E2] py-2 z-50">
                  {secondaryLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm transition-colors ${
                          isActive ? 'bg-[#F7F5F0] text-[#242424] font-medium' : 'text-[#242424]/80 hover:bg-[#F7F5F0]'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Utilities */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search website"
              className="p-2 rounded-lg text-[#242424]/80 hover:text-[#242424] hover:bg-[#EAE8E2]/60 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCompare}
              aria-label="Saved and compare residences"
              className="relative p-2 rounded-lg text-[#242424]/80 hover:text-[#242424] hover:bg-[#EAE8E2]/60 transition-colors"
            >
              <Heart className="w-4 h-4" />
              {badgeCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B89B62] text-white text-[10px] font-semibold flex items-center justify-center">
                  {badgeCount}
                </span>
              )}
            </button>

            {/* Language Switcher */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Select Language"
                aria-expanded={langOpen}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#EAE8E2] bg-white/80 text-xs font-medium text-[#242424] hover:border-[#B89B62] transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#B89B62]" />
                <span className="uppercase">{lang}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 rounded-xl bg-white shadow-lg border border-[#EAE8E2] py-1.5 z-50">
                  {langOptions.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors ${
                        lang === opt.code ? 'bg-[#F7F5F0] font-semibold text-[#242424]' : 'text-[#242424]/80 hover:bg-[#F7F5F0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/book-visit"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium whitespace-nowrap hover:bg-[#242424]/90 transition-colors"
            >
              <span>{t.nav.bookVisit}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B89B62]" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-lg text-[#242424] hover:bg-[#EAE8E2]/60 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F7F5F0] border-t border-[#EAE8E2] max-h-[80vh] overflow-y-auto">
          <nav className="px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1" aria-label="Mobile Navigation">
            {[...primaryLinks, ...secondaryLinks, { to: '/book-visit', label: t.nav.bookVisit }, { to: '/privacy-policy', label: 'Privacy Policy' }].map(
              (item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'bg-[#242424] text-[#F7F5F0]' : 'text-[#242424] hover:bg-[#EAE8E2]/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
