import { useState, useRef, type PointerEvent } from 'react';
import {
  Compass,
  Maximize2,
  Minimize2,
  MoveHorizontal,
  Smartphone,
  Info,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PROJECT_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

interface TourStop {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  hotspots: Array<{ targetId: string; label: string; yawDeg: number }>;
  miniMapPos: { x: number; y: number };
}

const TOUR_STOPS: TourStop[] = [
  {
    id: 'living',
    label: 'Living Room',
    subtitle: 'Open-plan living & dining with balcony glazing',
    image: PROJECT_IMAGES.livingRoom,
    hotspots: [
      { targetId: 'balcony', label: 'Step to Balcony', yawDeg: 40 },
      { targetId: 'kitchen', label: 'View Kitchen', yawDeg: -45 },
      { targetId: 'master', label: 'Master Bedroom', yawDeg: 110 },
    ],
    miniMapPos: { x: 42, y: 48 },
  },
  {
    id: 'master',
    label: 'Master Bedroom',
    subtitle: 'Calm ivory & oak suite with corner windows',
    image: PROJECT_IMAGES.masterBedroom,
    hotspots: [
      { targetId: 'living', label: 'Back to Living', yawDeg: -35 },
      { targetId: 'second', label: 'Second Bedroom', yawDeg: 55 },
    ],
    miniMapPos: { x: 74, y: 34 },
  },
  {
    id: 'second',
    label: 'Second Bedroom',
    subtitle: 'Versatile family / guest bedroom suite',
    image: PROJECT_IMAGES.masterBedroom,
    hotspots: [
      { targetId: 'living', label: 'Living Room', yawDeg: -50 },
      { targetId: 'master', label: 'Master Bedroom', yawDeg: 35 },
    ],
    miniMapPos: { x: 74, y: 68 },
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    subtitle: 'Quartz counter & concealed utility zone',
    image: PROJECT_IMAGES.kitchen,
    hotspots: [{ targetId: 'living', label: 'Living & Dining', yawDeg: 30 }],
    miniMapPos: { x: 20, y: 38 },
  },
  {
    id: 'balcony',
    label: 'Balcony',
    subtitle: 'Private sit-out deck overlooking West Pune',
    image: PROJECT_IMAGES.balconyView,
    hotspots: [
      { targetId: 'living', label: 'Enter Living Room', yawDeg: -25 },
      { targetId: 'podium', label: 'Down to Podium Garden', yawDeg: 60 },
    ],
    miniMapPos: { x: 42, y: 80 },
  },
  {
    id: 'podium',
    label: 'Podium Garden',
    subtitle: 'Vehicle-free landscaped courtyard & water court',
    image: PROJECT_IMAGES.podiumGarden,
    hotspots: [{ targetId: 'living', label: 'Return to Residence', yawDeg: 0 }],
    miniMapPos: { x: 18, y: 78 },
  },
];

export function VirtualTourPage() {
  const [viewerOpened, setViewerOpened] = useState(false);
  const [activeStopId, setActiveStopId] = useState('living');
  const [yaw, setYaw] = useState(0); // -180 to 180
  const [pitch, setPitch] = useState(0); // -25 to 25
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [gyroEnabled, setGyroEnabled] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  usePageMeta(
    '360° Virtual Tour',
    'Interactive multi-room virtual tour across Living Room, Master Bedroom, Second Bedroom, Kitchen, Balcony, and Podium Garden.'
  );

  const currentStop = TOUR_STOPS.find((s) => s.id === activeStopId) ?? TOUR_STOPS[0];

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, yaw, pitch };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextYaw = Math.max(-180, Math.min(180, dragStartRef.current.yaw - dx * 0.25));
    const nextPitch = Math.max(-20, Math.min(20, dragStartRef.current.pitch + dy * 0.15));
    setYaw(nextYaw);
    setPitch(nextPitch);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const toggleGyro = () => {
    setGyroEnabled((prev) => !prev);
  };

  const switchStop = (id: string) => {
    setActiveStopId(id);
    setYaw(0);
    setPitch(0);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Immersive Spatial Preview"
        title="Multi-Room 360° Virtual Tour"
        subtitle="Explore key spaces across Aurelia Heights. Loaded on demand to preserve mobile performance."
        breadcrumb="360° Virtual Tour"
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Honest Technical Disclosure */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#B89B62]/40 text-xs text-[#242424]/80">
            <Info className="w-4 h-4 text-[#B89B62] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#242424]">Equirectangular Panorama Placeholder Notice:</strong> Real 360°
              spherical tours require 2:1 equirectangular panorama renders. This concept demo provides an interactive
              pan-and-hotspot preview using architectural renders and documents exact drop-in integration for Pannellum /
              Marzipano when equirectangular assets are supplied.
            </div>
          </div>

          {!viewerOpened ? (
            <div className="relative rounded-3xl overflow-hidden bg-[#242424] border border-[#EAE8E2] min-h-[440px] flex items-center justify-center text-center p-8">
              <img
                src={PROJECT_IMAGES.livingRoom}
                alt="360 virtual tour cover"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 max-w-lg space-y-5 text-white">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#B89B62]/20 border border-[#B89B62] flex items-center justify-center">
                  <Compass className="w-7 h-7 text-[#B89B62]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold">Launch Interactive Room Tour</h2>
                <p className="text-sm text-white/80">
                  Drag to pan across 6 curated spaces, click room hotspots, or use the mini floor plan switcher.
                </p>
                <button
                  type="button"
                  onClick={() => setViewerOpened(true)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#B89B62] text-[#242424] text-sm font-semibold hover:bg-[#c9ad74] transition-colors"
                >
                  <span>Start Virtual Tour</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Viewer Viewport */}
              <div
                ref={containerRef}
                className="lg:col-span-9 relative rounded-2xl overflow-hidden bg-[#242424] border border-[#EAE8E2] h-[440px] sm:h-[540px] select-none touch-none"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
              >
                {/* Wide Panoramic Surface */}
                <div
                  className="absolute inset-0 transition-transform duration-75 ease-out"
                  style={{
                    transform: `scale(1.35) translate(${-yaw * 0.14}%, ${pitch * 0.35}%)`,
                  }}
                >
                  <img
                    src={currentStop.image}
                    alt={`${currentStop.label} panoramic preview`}
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                  />
                </div>

                {/* Top Room Label & Controls */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-3 pointer-events-none">
                  <div className="px-3.5 py-2 rounded-xl bg-[#242424]/80 backdrop-blur-md text-white pointer-events-auto">
                    <p className="text-xs font-semibold text-[#B89B62]">{currentStop.label}</p>
                    <p className="text-[11px] text-white/75">{currentStop.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-2 pointer-events-auto">
                    <button
                      type="button"
                      onClick={toggleGyro}
                      aria-label="Toggle gyroscope mode"
                      className={`px-3 py-2 rounded-lg text-xs font-medium backdrop-blur-md border flex items-center gap-1.5 ${
                        gyroEnabled
                          ? 'bg-[#B89B62] text-[#242424] border-[#B89B62]'
                          : 'bg-[#242424]/80 text-white border-white/20'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{gyroEnabled ? 'Gyro Active' : 'Gyro'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label="Toggle fullscreen"
                      className="p-2 rounded-lg bg-[#242424]/80 text-white border border-white/20 backdrop-blur-md"
                    >
                      {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Interactive Room Hotspots */}
                <div className="absolute inset-x-0 bottom-16 flex flex-wrap items-center justify-center gap-2.5 px-4 pointer-events-none">
                  {currentStop.hotspots.map((hs) => (
                    <button
                      key={hs.targetId}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        switchStop(hs.targetId);
                      }}
                      className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 text-[#242424] text-xs font-semibold shadow-lg hover:bg-[#B89B62] transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#B89B62]" />
                      <span>{hs.label}</span>
                    </button>
                  ))}
                </div>

                {/* Bottom Pan Hint */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#242424]/75 text-white/80 text-[11px] flex items-center gap-1.5 pointer-events-none">
                  <MoveHorizontal className="w-3.5 h-3.5 text-[#B89B62]" />
                  <span>Drag to look around • Yaw {Math.round(yaw)}°</span>
                </div>
              </div>

              {/* Room Navigation & Mini Floor Plan Panel */}
              <div className="lg:col-span-3 space-y-4">
                <div className="bg-white rounded-2xl border border-[#EAE8E2] p-4 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#777B65]">
                    Tour Locations
                  </h3>
                  <div className="space-y-1.5">
                    {TOUR_STOPS.map((stop) => (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => switchStop(stop.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                          stop.id === currentStop.id
                            ? 'bg-[#242424] text-[#F7F5F0]'
                            : 'bg-[#F7F5F0] text-[#242424] hover:bg-[#EAE8E2]'
                        }`}
                      >
                        <span>{stop.label}</span>
                        {stop.id === currentStop.id && <span className="w-1.5 h-1.5 rounded-full bg-[#B89B62]" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mini Floor Plan Locator */}
                <div className="bg-white rounded-2xl border border-[#EAE8E2] p-4 space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#777B65]">
                    Mini Floor Plan Locator
                  </h3>
                  <div className="relative aspect-[4/3] rounded-xl bg-[#F7F5F0] border border-[#EAE8E2] overflow-hidden">
                    <div className="absolute inset-3 border border-dashed border-[#777B65]/40 rounded-lg" />
                    {TOUR_STOPS.map((stop) => (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => switchStop(stop.id)}
                        title={stop.label}
                        aria-label={`Jump to ${stop.label}`}
                        style={{ left: `${stop.miniMapPos.x}%`, top: `${stop.miniMapPos.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 transition-transform ${
                          stop.id === currentStop.id
                            ? 'bg-[#B89B62] border-[#242424] scale-125 z-10'
                            : 'bg-white border-[#777B65] hover:scale-110'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
