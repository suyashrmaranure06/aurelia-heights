import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ZoomIn, ZoomOut, RotateCcw, Download, Eye, EyeOff, Info } from 'lucide-react';
import { CONFIGURATIONS, type ConfigurationItem, type FloorPlanRoom } from '../data/configurations';
import { PageHeader } from '../components/PageHeader';
import { downloadTextOrHtmlFile, formatIndianCompact } from '../utils/formatters';
import { generateFloorPlanHtml } from '../utils/brochureGenerator';
import { usePageMeta } from '../hooks/usePageMeta';

export function FloorPlansPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = (searchParams.get('config') as ConfigurationItem['id']) || '2bhk';
  const [selectedId, setSelectedId] = useState<ConfigurationItem['id']>(
    CONFIGURATIONS.some((c) => c.id === initialId) ? initialId : '2bhk'
  );
  const [furnished, setFurnished] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<FloorPlanRoom | null>(null);

  const activeConfig = CONFIGURATIONS.find((c) => c.id === selectedId) ?? CONFIGURATIONS[1];

  usePageMeta(
    'Interactive Floor Plans',
    'Inspect clickable room dimensions, furnished/unfurnished layouts, and carpet areas for 1, 2 & 3 BHK residences.'
  );

  useEffect(() => {
    setSelectedRoom(activeConfig.rooms[0]);
  }, [activeConfig]);

  const handleSelectConfig = (id: ConfigurationItem['id']) => {
    setSelectedId(id);
    setSearchParams({ config: id });
    setZoom(1);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Interactive Floor Plan Explorer"
        title="Inspect Every Room & Proportion"
        subtitle="Select a residence configuration, click any room to inspect its dimensions, or toggle furnished staging. Illustrative conceptual diagrams — not approved architectural drawings."
        breadcrumb="Floor Plans"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#EAE8E2]">
            <div className="flex flex-wrap items-center gap-2">
              {CONFIGURATIONS.map((cfg) => (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => handleSelectConfig(cfg.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    cfg.id === activeConfig.id
                      ? 'bg-[#242424] text-[#F7F5F0]'
                      : 'bg-[#F7F5F0] text-[#242424] hover:bg-[#EAE8E2]'
                  }`}
                >
                  {cfg.title} ({cfg.carpetAreaSqFt} sq.ft.)
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFurnished((f) => !f)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#EAE8E2] bg-[#F7F5F0] text-xs font-medium text-[#242424] hover:border-[#B89B62]"
              >
                {furnished ? <Eye className="w-3.5 h-3.5 text-[#B89B62]" /> : <EyeOff className="w-3.5 h-3.5 text-[#777B65]" />}
                <span>{furnished ? 'Furnished View' : 'Unfurnished View'}</span>
              </button>

              <div className="flex items-center border border-[#EAE8E2] rounded-lg overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
                  aria-label="Zoom out floor plan"
                  className="p-2 hover:bg-[#F7F5F0]"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2.5 text-xs font-medium">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                  aria-label="Zoom in floor plan"
                  className="p-2 hover:bg-[#F7F5F0]"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="p-2 border-l border-[#EAE8E2] hover:bg-[#F7F5F0]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  downloadTextOrHtmlFile(
                    `Aurelia-Heights-${activeConfig.id.toUpperCase()}-Floor-Plan.html`,
                    generateFloorPlanHtml(activeConfig)
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
              >
                <Download className="w-3.5 h-3.5 text-[#B89B62]" />
                <span>Download Plan</span>
              </button>
            </div>
          </div>

          {/* Main Interactive Canvas + Room Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-white rounded-2xl border border-[#EAE8E2] p-4 sm:p-8 overflow-auto">
              <div
                className="mx-auto transition-transform duration-200 origin-top"
                style={{ transform: `scale(${zoom})`, maxWidth: '520px' }}
              >
                <svg
                  viewBox="0 0 500 380"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label={`Interactive floor plan for ${activeConfig.title}`}
                >
                  {/* Outer Architectural Frame */}
                  <rect x="12" y="12" width="476" height="356" rx="8" fill="#FAF9F6" stroke="#242424" strokeWidth="2.5" />

                  {activeConfig.rooms.map((room) => {
                    const isActive = selectedRoom?.id === room.id;
                    return (
                      <g
                        key={room.id}
                        onClick={() => setSelectedRoom(room)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${room.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedRoom(room);
                          }
                        }}
                      >
                        <rect
                          x={room.x}
                          y={room.y}
                          width={room.w}
                          height={room.h}
                          rx="4"
                          fill={isActive ? '#B89B62' : room.fill}
                          fillOpacity={isActive ? 0.24 : 1}
                          stroke={isActive ? '#B89B62' : '#242424'}
                          strokeWidth={isActive ? 2.5 : 1.2}
                        />

                        {/* Furnished conceptual silhouettes */}
                        {furnished && room.id === 'living' && (
                          <g opacity="0.35" stroke="#242424" fill="none" strokeWidth="1.2">
                            <rect x={room.x + 22} y={room.y + 20} width="70" height="26" rx="3" />
                            <rect x={room.x + 35} y={room.y + 56} width="44" height="20" rx="2" />
                            <circle cx={room.x + room.w - 40} cy={room.y + 45} r="18" />
                          </g>
                        )}
                        {furnished && (room.id === 'master' || room.id === 'bedroom2' || room.id === 'bedroom3') && (
                          <g opacity="0.35" stroke="#242424" fill="none" strokeWidth="1.2">
                            <rect x={room.x + 24} y={room.y + 20} width="54" height="62" rx="3" />
                            <rect x={room.x + 29} y={room.y + 24} width="20" height="10" rx="1" />
                            <rect x={room.x + 53} y={room.y + 24} width="20" height="10" rx="1" />
                          </g>
                        )}
                        {furnished && room.id === 'kitchen' && (
                          <g opacity="0.35" stroke="#242424" fill="none" strokeWidth="1.2">
                            <rect x={room.x + 8} y={room.y + 8} width={room.w - 16} height="16" rx="1" />
                          </g>
                        )}

                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 - 4}
                          textAnchor="middle"
                          className="fill-[#242424] text-[10px] font-semibold pointer-events-none"
                        >
                          {room.name}
                        </text>
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 + 10}
                          textAnchor="middle"
                          className="fill-[#777B65] text-[8.5px] pointer-events-none"
                        >
                          {room.dimensionsFt}
                        </text>
                      </g>
                    );
                  })}

                  {/* North Indicator */}
                  <g transform="translate(455, 340)">
                    <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#EAE8E2" />
                    <path d="M0 -8 L4 4 L0 1 L-4 4 Z" fill="#B89B62" />
                    <text x="0" y="12" textAnchor="middle" className="fill-[#242424] text-[7px] font-bold">
                      N
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* Room Details Panel */}
            <div className="lg:col-span-4 space-y-5">
              {selectedRoom && (
                <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#B89B62]">
                      Selected Space
                    </span>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F7F5F0] text-[#242424]">
                      ~{selectedRoom.areaSqFt} sq.ft.
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold text-[#242424]">{selectedRoom.name}</h2>
                  <p className="text-sm text-[#242424]/75 leading-relaxed">{selectedRoom.description}</p>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#EAE8E2] text-xs">
                    <div>
                      <p className="text-[#777B65]">Imperial</p>
                      <p className="font-semibold text-[#242424] mt-0.5">{selectedRoom.dimensionsFt}</p>
                    </div>
                    <div>
                      <p className="text-[#777B65]">Metric</p>
                      <p className="font-semibold text-[#242424] mt-0.5">{selectedRoom.dimensionsM}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-[#EAE8E2] p-6 space-y-3">
                <h3 className="text-sm font-semibold text-[#242424]">All Spaces in {activeConfig.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {activeConfig.rooms.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setSelectedRoom(r)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedRoom?.id === r.id
                          ? 'bg-[#242424] text-[#F7F5F0]'
                          : 'bg-[#F7F5F0] text-[#242424] hover:bg-[#EAE8E2]'
                      }`}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
                <div className="pt-3 border-t border-[#EAE8E2] flex items-center justify-between text-xs">
                  <span className="text-[#777B65]">Sample Starting Price</span>
                  <span className="font-semibold text-[#242424]">
                    {formatIndianCompact(activeConfig.startingPriceINR)}*
                  </span>
                </div>
                <Link
                  to="/book-visit"
                  className="block w-full text-center py-2.5 px-4 rounded-lg bg-[#242424] text-[#F7F5F0] text-xs font-medium"
                >
                  Schedule Site Visit for {activeConfig.id.toUpperCase()}
                </Link>
              </div>

              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#EAE8E2]/60 text-xs text-[#777B65]">
                <Info className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
                <span>
                  Conceptual interactive diagram for digital demonstration. Not an approved municipal or RERA floor plan.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
