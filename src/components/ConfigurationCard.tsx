import { Link } from 'react-router-dom';
import { BedDouble, Bath, Maximize2, Heart, Scale, ArrowRight } from 'lucide-react';
import type { ConfigurationItem } from '../data/configurations';
import { formatIndianCompact } from '../utils/formatters';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';

interface ConfigurationCardProps {
  config: ConfigurationItem;
}

export function ConfigurationCard({ config }: ConfigurationCardProps) {
  const { isSaved, toggleSave, isCompared, toggleCompare } = useWishlist();
  const { t } = useLanguage();
  const saved = isSaved(config.id);
  const compared = isCompared(config.id);

  return (
    <article className="bg-white rounded-2xl border border-[#EAE8E2] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE8E2]">
        <img
          src={config.image}
          alt={`${config.title} interior concept`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#242424]/85 text-[#F7F5F0] text-[11px] font-medium backdrop-blur-sm">
          Artist’s Impression • Demo
        </span>
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleSave(config.id)}
            aria-label={saved ? 'Remove from saved' : 'Save residence'}
            className={`p-2 rounded-full backdrop-blur-sm border transition-colors ${
              saved
                ? 'bg-[#B89B62] text-white border-[#B89B62]'
                : 'bg-white/90 text-[#242424] border-white/50 hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(config.id)}
            aria-label={compared ? 'Remove from compare' : 'Add to compare'}
            className={`p-2 rounded-full backdrop-blur-sm border transition-colors ${
              compared
                ? 'bg-[#242424] text-[#B89B62] border-[#242424]'
                : 'bg-white/90 text-[#242424] border-white/50 hover:bg-white'
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-xl font-semibold text-[#242424]">{config.title}</h3>
              <p className="text-xs text-[#777B65] mt-1 leading-relaxed">{config.subtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#EAE8E2] text-xs">
            <div className="flex items-center gap-1.5 text-[#242424]">
              <Maximize2 className="w-3.5 h-3.5 text-[#B89B62] shrink-0" />
              <span>{config.carpetAreaSqFt} sq.ft.</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#242424]">
              <BedDouble className="w-3.5 h-3.5 text-[#B89B62] shrink-0" />
              <span>{config.bedrooms} Bed</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#242424]">
              <Bath className="w-3.5 h-3.5 text-[#B89B62] shrink-0" />
              <span>{config.bathrooms} Bath</span>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#777B65]">{t.common.startingFrom}</p>
            <p className="text-xl font-semibold text-[#242424] mt-0.5">
              {formatIndianCompact(config.startingPriceINR)}{' '}
              <span className="text-xs font-normal text-[#777B65]">(Illustrative)</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Link
            to={`/configurations/${config.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium hover:bg-[#242424]/90 transition-colors"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B89B62]" />
          </Link>
          <Link
            to={`/floor-plans?config=${config.id}`}
            className="py-2.5 px-3.5 rounded-lg border border-[#EAE8E2] text-xs font-medium text-[#242424] hover:border-[#B89B62] transition-colors"
          >
            Floor Plan
          </Link>
        </div>
      </div>
    </article>
  );
}
