import { Link } from 'react-router-dom';
import { X, Trash2, ArrowRight, Heart } from 'lucide-react';
import { CONFIGURATIONS } from '../data/configurations';
import { useWishlist } from '../context/WishlistContext';
import { formatIndianCompact } from '../utils/formatters';

interface CompareDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CompareDrawer({ open, onClose }: CompareDrawerProps) {
  const { savedIds, toggleSave, compareIds, toggleCompare, clearCompare } = useWishlist();

  if (!open) return null;

  const savedConfigs = CONFIGURATIONS.filter((c) => savedIds.includes(c.id));
  const comparedConfigs = CONFIGURATIONS.filter((c) => compareIds.includes(c.id));

  return (
    <div className="fixed inset-0 z-50 bg-[#242424]/50 backdrop-blur-sm flex justify-end" role="dialog" aria-modal="true" aria-label="Saved and Compare Residences">
      <div className="w-full max-w-lg bg-[#F7F5F0] h-full shadow-2xl border-l border-[#EAE8E2] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#EAE8E2]">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#B89B62]" />
            <h2 className="text-base font-semibold text-[#242424]">Saved & Compare</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close drawer" className="p-1.5 rounded-lg hover:bg-[#F7F5F0]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Saved Wishlist */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#777B65] mb-3">
              Saved Residences ({savedConfigs.length})
            </h3>
            {savedConfigs.length === 0 ? (
              <div className="p-5 rounded-xl bg-white border border-[#EAE8E2] text-sm text-[#777B65]">
                You haven’t saved any residences yet. Tap “Save Residence” on any 1, 2, or 3 BHK card.
              </div>
            ) : (
              <div className="space-y-3">
                {savedConfigs.map((cfg) => (
                  <div key={cfg.id} className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#EAE8E2]">
                    <div>
                      <p className="font-semibold text-sm text-[#242424]">{cfg.title}</p>
                      <p className="text-xs text-[#777B65]">
                        {cfg.carpetAreaSqFt} sq.ft. • {formatIndianCompact(cfg.startingPriceINR)} (Illustrative)
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/configurations/${cfg.slug}`}
                        onClick={onClose}
                        className="text-xs font-medium text-[#242424] underline"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSave(cfg.id)}
                        aria-label={`Remove ${cfg.title} from saved`}
                        className="p-1.5 text-[#777B65] hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Side-by-side Comparison */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#777B65]">
                Configuration Comparison ({comparedConfigs.length}/3)
              </h3>
              {comparedConfigs.length > 0 && (
                <button type="button" onClick={clearCompare} className="text-xs text-[#777B65] underline hover:text-[#242424]">
                  Clear
                </button>
              )}
            </div>

            {comparedConfigs.length === 0 ? (
              <div className="p-5 rounded-xl bg-white border border-[#EAE8E2] text-sm text-[#777B65] space-y-3">
                <p>Select configurations to compare carpet area, balconies, and illustrative pricing side-by-side.</p>
                <div className="flex flex-wrap gap-2">
                  {CONFIGURATIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCompare(c.id)}
                      className="px-3 py-1.5 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0] text-xs font-medium hover:border-[#B89B62]"
                    >
                      + {c.title}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-[#EAE8E2] overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#F7F5F0] border-b border-[#EAE8E2]">
                    <tr>
                      <th className="p-3 font-medium text-[#777B65]">Metric</th>
                      {comparedConfigs.map((c) => (
                        <th key={c.id} className="p-3 font-semibold text-[#242424]">
                          {c.id.toUpperCase()}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE8E2]">
                    <tr>
                      <td className="p-3 text-[#777B65]">Carpet Area</td>
                      {comparedConfigs.map((c) => (
                        <td key={c.id} className="p-3 font-medium">{c.carpetAreaSqFt} sq.ft.</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-[#777B65]">Balcony</td>
                      {comparedConfigs.map((c) => (
                        <td key={c.id} className="p-3">{c.balconyAreaSqFt} sq.ft.</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-[#777B65]">Bed / Bath</td>
                      {comparedConfigs.map((c) => (
                        <td key={c.id} className="p-3">{c.bedrooms}B / {c.bathrooms}T</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 text-[#777B65]">Sample Price</td>
                      {comparedConfigs.map((c) => (
                        <td key={c.id} className="p-3 font-semibold text-[#242424]">
                          {formatIndianCompact(c.startingPriceINR)}*
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <div className="p-4 bg-white border-t border-[#EAE8E2]">
          <Link
            to="/configurations"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#242424] text-[#F7F5F0] text-sm font-medium"
          >
            <span>Explore All Configurations</span>
            <ArrowRight className="w-4 h-4 text-[#B89B62]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
