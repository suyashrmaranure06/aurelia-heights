import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageHeader({ eyebrow, title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-[#EAE8E2]/55 border-b border-[#EAE8E2] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#777B65]">
          <Link to="/" className="hover:text-[#242424] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#242424] font-medium">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B89B62]">{eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#242424] leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#242424]/75 leading-relaxed">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
