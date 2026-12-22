import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, CalendarCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/project';
import { useLanguage } from '../context/LanguageContext';

export function FloatingActions() {
  const { t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setShowTop(scrollTop > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#B89B62] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Desktop Floating WhatsApp & Back-to-Top */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.common.backToTop}
            className="w-11 h-11 rounded-full bg-white text-[#242424] border border-[#EAE8E2] shadow-md hover:border-[#B89B62] flex items-center justify-center transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry (Demo)"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#242424] text-[#F7F5F0] shadow-lg border border-[#B89B62]/40 hover:bg-[#242424]/90 transition-all"
        >
          <MessageCircle className="w-4 h-4 text-[#B89B62]" />
          <span className="text-xs font-medium tracking-wide">WhatsApp Demo</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar (Site Visit + WhatsApp — zero overlap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-md border-t border-[#EAE8E2] px-3 py-2.5 flex items-center gap-2">
        <Link
          to="/book-visit"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
        >
          <CalendarCheck className="w-4 h-4 text-[#B89B62]" />
          <span>{t.common.bookSiteVisit}</span>
        </Link>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry"
          className="flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-lg bg-white border border-[#EAE8E2] text-[#242424] text-xs font-medium"
        >
          <MessageCircle className="w-4 h-4 text-[#777B65]" />
          <span>WhatsApp</span>
        </a>
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.common.backToTop}
            className="p-2.5 rounded-lg bg-white border border-[#EAE8E2] text-[#242424]"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </>
  );
}
