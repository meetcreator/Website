import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polygon, Popup, useMap } from 'react-leaflet';
import { useProjectStore } from '../store/useProjectStore';
import { Plot } from '../types';
import { formatCurrencyINR, getStatusColor } from '../utils/formatters';
import { 
  Layers, 
  Compass, 
  Search, 
  MapPin, 
  RotateCw, 
  Sun, 
  Sparkles,
  Play,
  Pause,
  Move,
  Maximize2,
  Check,
  ChevronRight
} from 'lucide-react';

function ChangeMapView({ coords }: { coords: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(coords, 17);
  }, [coords, map]);
  return null;
}

export const MasterPlanView: React.FC = () => {
  const {
    plots,
    selectedPlotId,
    selectPlot,
    isEditMode,
    updatePlotDimensions,
    updatePlotVertex,
    sunlightHour,
    setSunlightHour,
    filters,
    setFilters,
    resetFilters
  } = useProjectStore();

  const [viewStyle, setViewStyle] = useState<'cad' | 'geospatial'>('cad');
  const [hoveredPlot, setHoveredPlot] = useState<Plot | null>(null);
  const [showTouchHint, setShowTouchHint] = useState(true);
  const [isSunPlaying, setIsSunPlaying] = useState(false);

  // Active Dragging State for Plot Vertex in Edit Mode
  const [activeDragVertex, setActiveDragVertex] = useState<{ plotId: string; vertexIdx: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Auto-play sun movement animation
  useEffect(() => {
    if (!isSunPlaying) return;
    const interval = setInterval(() => {
      setSunlightHour(sunlightHour >= 18 ? 6 : sunlightHour + 1);
    }, 1200);
    return () => clearInterval(interval);
  }, [isSunPlaying, sunlightHour, setSunlightHour]);

  // Handle vertex dragging
  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isEditMode || !activeDragVertex || !svgRef.current) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const viewBoxWidth = 1000;
    const viewBoxHeight = 620;

    const scaleX = viewBoxWidth / rect.width;
    const scaleY = viewBoxHeight / rect.height;

    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    const svgX = Math.max(20, Math.min(980, clientX * scaleX));
    const svgY = Math.max(20, Math.min(600, clientY * scaleY));

    updatePlotVertex(activeDragVertex.plotId, activeDragVertex.vertexIdx, svgX, svgY);
  };

  const handleSvgPointerUp = () => {
    setActiveDragVertex(null);
  };

  // Filtered plots
  const filteredPlots = plots.filter((plot) => {
    if (filters.status !== 'all' && plot.status !== filters.status) return false;
    if (filters.facing !== 'all' && !plot.facing.includes(filters.facing)) return false;
    if (plot.basePrice > filters.maxPrice) return false;
    if (filters.searchQuery && !plot.id.toLowerCase().includes(filters.searchQuery.toLowerCase())) return false;
    return true;
  });

  const selectedPlot = plots.find((p) => p.id === selectedPlotId) || plots[0];

  // Heliocentric solar shadow vector
  const sunAngle = ((sunlightHour - 6) / 12) * 180;
  const shadowOffsetX = Math.cos((sunAngle * Math.PI) / 180) * 14;
  const shadowOffsetY = Math.sin((sunAngle * Math.PI) / 180) * 10;
  const daylightBrightness = 0.94 + Math.sin(((sunlightHour - 6) / 12) * Math.PI) * 0.12;
  const warmTintOpacity = Math.abs(sunlightHour - 12) / 12 * 0.18; // Warmer in early morning and sunset

  return (
    <div className="w-full flex flex-col gap-4 text-slate-800">
      
      {/* Top Filter & Toolbar Bar */}
      <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-amber-200/80 shadow-sm">
        
        {/* Left: View Switcher & Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-700">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-wide">
                Interactive Master Layout
              </h2>
              {isEditMode && (
                <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-600 text-white shadow-xs">
                  Interactive Boundary Editing Active
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Sevasi-Bhayli 18.5-Acre Gated Township • 24 Bespoke Plots
            </p>
          </div>
        </div>

        {/* Center: Mode Switcher (CAD Vector vs Real Satellite/Geospatial) */}
        <div className="flex items-center bg-amber-50/80 p-1 rounded-xl border border-amber-200/80 shadow-inner">
          <button
            onClick={() => setViewStyle('cad')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all touch-target ${
              viewStyle === 'cad'
                ? 'bg-amber-600 text-white shadow-sm shadow-amber-600/30'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Architectural CAD</span>
          </button>

          <button
            onClick={() => setViewStyle('geospatial')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all touch-target ${
              viewStyle === 'geospatial'
                ? 'bg-amber-600 text-white shadow-sm shadow-amber-600/30'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Geospatial Map</span>
          </button>
        </div>

        {/* Right: Quick Status Legend & Count */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 status-glow-available" />
            <span className="text-slate-700 font-semibold hidden sm:inline">Available ({plots.filter(p => p.status === 'available').length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 status-glow-reserved" />
            <span className="text-slate-700 font-semibold hidden sm:inline">Reserved ({plots.filter(p => p.status === 'reserved').length})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 status-glow-booked" />
            <span className="text-slate-700 font-semibold hidden sm:inline">Booked ({plots.filter(p => p.status === 'booked').length})</span>
          </div>
        </div>

      </div>

      {/* Filter Options Row */}
      <div className="glass-panel-subtle p-3 rounded-xl flex flex-wrap items-center gap-3 text-xs border border-amber-200/60 shadow-sm">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[140px] max-w-xs">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search Plot (e.g. P-04)..."
            value={filters.searchQuery}
            onChange={(e) => setFilters({ searchQuery: e.target.value })}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-600 text-xs shadow-inner"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 font-medium">Status:</span>
          {(['all', 'available', 'reserved', 'booked'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilters({ status })}
              className={`px-2.5 py-1 rounded-md capitalize font-semibold transition-all ${
                filters.status === status
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Facing Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 font-medium">Facing:</span>
          {(['all', 'East', 'North', 'West'] as const).map((facing) => (
            <button
              key={facing}
              onClick={() => setFilters({ facing })}
              className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                filters.facing === facing
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
              }`}
            >
              {facing}
            </button>
          ))}
        </div>

        {/* Reset Filter Button */}
        {(filters.status !== 'all' || filters.facing !== 'all' || filters.searchQuery) && (
          <button
            onClick={resetFilters}
            className="ml-auto text-amber-700 hover:underline flex items-center gap-1 text-[11px] font-semibold"
          >
            <RotateCw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Main Map / Plan Canvas Container */}
      <div className="relative w-full h-[560px] sm:h-[640px] rounded-2xl overflow-hidden border border-amber-300/80 shadow-xl bg-[#FAF8F5]">
        
        {/* Mobile Gesture Hint Overlay */}
        {showTouchHint && (
          <div 
            onClick={() => setShowTouchHint(false)}
            className="sm:hidden absolute top-3 left-3 right-3 z-30 px-3 py-2 rounded-lg bg-white/95 border border-amber-500/40 text-amber-900 text-xs flex items-center justify-between shadow-lg backdrop-blur-md cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span className="font-medium">Pinch to zoom & two fingers to move map</span>
            </div>
            <span className="text-[10px] text-slate-500 underline">Dismiss</span>
          </div>
        )}

        {/* Floating Real-Time Sunlight & Shadow Controller Overlay */}
        <div className="absolute top-4 left-4 z-20 glass-panel p-2.5 rounded-2xl flex items-center gap-3 border border-amber-300/80 shadow-md bg-white/95">
          <button
            onClick={() => setIsSunPlaying(!isSunPlaying)}
            title={isSunPlaying ? 'Pause Solar Simulator' : 'Play Solar Simulator'}
            className="p-1.5 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-colors shadow-xs"
          >
            {isSunPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-600 animate-spin-slow" />
            <span className="text-xs font-bold text-slate-800 font-mono">
              {sunlightHour > 12 ? `${sunlightHour - 12} PM` : `${sunlightHour} AM`}
            </span>
          </div>

          <input
            type="range"
            min={6}
            max={18}
            step={1}
            value={sunlightHour}
            onChange={(e) => setSunlightHour(Number(e.target.value))}
            className="w-24 sm:w-32 h-1.5 bg-amber-200 accent-amber-600 rounded cursor-pointer"
          />

          <span className="hidden sm:inline text-[10px] text-slate-500 font-medium">
            Dynamic Shadow Tracking
          </span>
        </div>

        {/* View Mode 1: High Definition Architectural Vector CAD Plan */}
        {viewStyle === 'cad' ? (
          <div 
            className="w-full h-full relative overflow-auto p-2 sm:p-4 flex items-center justify-center transition-all duration-300"
            style={{
              filter: `brightness(${daylightBrightness})`,
              backgroundColor: `rgba(254, 243, 199, ${warmTintOpacity})`
            }}
          >
            <svg
              ref={svgRef}
              viewBox="0 0 1000 620"
              onPointerMove={handleSvgPointerMove}
              onPointerUp={handleSvgPointerUp}
              className="w-full h-full max-h-[620px] select-none"
              style={{
                filter: `drop-shadow(${shadowOffsetX}px ${shadowOffsetY}px 14px rgba(184,134,11,0.18))`
              }}
            >
              <defs>
                <linearGradient id="plotGradientAvailableLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#D1FAE5" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="plotGradientReservedLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="plotGradientBookedLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FEF2F2" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FEE2E2" stopOpacity="0.95" />
                </linearGradient>
                <pattern id="lightParchmentGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(184,134,11,0.08)" strokeWidth="1" />
                </pattern>
                <filter id="softGlow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Master Plan Canvas Base */}
              <rect x="10" y="10" width="980" height="600" rx="16" fill="#FBF9F4" stroke="rgba(184,134,11,0.35)" strokeWidth="1.5" />
              <rect x="10" y="10" width="980" height="600" rx="16" fill="url(#lightParchmentGrid)" />

              {/* Landscape Green Buffers & Trees */}
              <rect x="15" y="15" width="970" height="30" fill="rgba(16,185,129,0.08)" rx="8" />
              <text x="500" y="32" textAnchor="middle" fill="#047857" fontSize="8" fontWeight="bold" letterSpacing="3">
                PERIMETER EXCLUSIVE GREEN CANOPY & SOLAR SECURITY FENCE
              </text>

              {/* Sevasi-Bhayli Main Road Access */}
              <rect x="460" y="10" width="80" height="45" fill="#E2DDD2" stroke="rgba(184,134,11,0.5)" strokeWidth="1.5" />
              <text x="500" y="36" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="bold" letterSpacing="1">
                SEVASI MAIN GATE
              </text>

              {/* Main 40-ft Central Palm Boulevard */}
              <rect x="30" y="220" width="940" height="45" fill="#EAE5DA" rx="4" stroke="rgba(184,134,11,0.3)" strokeWidth="1" />
              <line x1="30" y1="242.5" x2="970" y2="242.5" stroke="#B8860B" strokeWidth="1.5" strokeDasharray="12,10" opacity="0.7" />
              <text x="500" y="247" textAnchor="middle" fill="#78350F" fontSize="10" fontWeight="bold" letterSpacing="4">
                40 FT ROYAL OASIS BOULEVARD
              </text>

              {/* Secondary 30-ft Road */}
              <rect x="30" y="405" width="940" height="35" fill="#ECE7DC" rx="4" stroke="rgba(184,134,11,0.25)" strokeWidth="1" />
              <line x1="30" y1="422.5" x2="970" y2="422.5" stroke="rgba(184,134,11,0.5)" strokeWidth="1" strokeDasharray="8,8" />

              {/* Central Clubhouse & Lagoon Amenity Zone */}
              <rect x="400" y="70" width="200" height="120" rx="14" fill="rgba(254,243,199,0.8)" stroke="rgba(184,134,11,0.45)" strokeWidth="1.5" />
              <circle cx="500" cy="120" r="32" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <text x="500" y="118" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="bold">
                LAGOON POOL
              </text>
              <text x="500" y="132" textAnchor="middle" fill="#92400E" fontSize="8" fontWeight="bold" letterSpacing="1">
                CLUB AURA (15,000 SQ.FT)
              </text>

              {/* Render 24 Luxury Plots */}
              {plots.map((plot) => {
                const isSelected = selectedPlotId === plot.id;
                const isHovered = hoveredPlot?.id === plot.id;
                const isMatched = filteredPlots.some((p) => p.id === plot.id);

                const statusFill = 
                  plot.status === 'available' ? 'url(#plotGradientAvailableLight)' :
                  plot.status === 'reserved' ? 'url(#plotGradientReservedLight)' :
                  'url(#plotGradientBookedLight)';

                const strokeColor = 
                  isSelected ? '#B8860B' :
                  isHovered ? '#78350F' :
                  plot.status === 'available' ? '#059669' :
                  plot.status === 'reserved' ? '#D97706' : '#DC2626';

                const points = plot.svgPoints.split(' ').map((p) => p.split(',').map(Number));
                const minX = Math.min(...points.map((pt) => pt[0]));
                const minY = Math.min(...points.map((pt) => pt[1]));
                const maxX = Math.max(...points.map((pt) => pt[0]));
                const maxY = Math.max(...points.map((pt) => pt[1]));
                const centerX = (minX + maxX) / 2;
                const centerY = (minY + maxY) / 2;

                return (
                  <g
                    key={plot.id}
                    onClick={() => selectPlot(plot.id)}
                    onMouseEnter={() => setHoveredPlot(plot)}
                    onMouseLeave={() => setHoveredPlot(null)}
                    className="cursor-pointer transition-all duration-300"
                    style={{ opacity: isMatched ? 1 : 0.25 }}
                  >
                    {/* Shadow underneath plot based on heliocentric sunlight */}
                    <polygon
                      points={plot.svgPoints}
                      fill="rgba(0,0,0,0.06)"
                      transform={`translate(${shadowOffsetX * 0.4}, ${shadowOffsetY * 0.4})`}
                    />

                    {/* Plot Polygon */}
                    <polygon
                      points={plot.svgPoints}
                      fill={statusFill}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 3.5 : isHovered ? 2.5 : 1.5}
                      className="transition-all duration-200"
                      style={{
                        filter: isSelected ? 'drop-shadow(0 4px 14px rgba(184,134,11,0.45))' : undefined,
                      }}
                    />

                    {/* Plot Interior Villa Footprint Schematic Guide */}
                    <rect
                      x={centerX - 30}
                      y={centerY - 32}
                      width="60"
                      height="24"
                      rx="3"
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth="0.8"
                      strokeDasharray="2,2"
                      opacity="0.6"
                    />

                    {/* Plot ID Badge */}
                    <rect
                      x={centerX - 24}
                      y={centerY - 10}
                      width="48"
                      height="20"
                      rx="4"
                      fill={isSelected ? '#B8860B' : '#FFFFFF'}
                      stroke={strokeColor}
                      strokeWidth="1.2"
                      style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.08))' }}
                    />
                    <text
                      x={centerX}
                      y={centerY + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#0F172A'}
                      fontSize="10"
                      fontWeight="bold"
                      fontFamily="Cinzel, serif"
                    >
                      {plot.id}
                    </text>

                    {/* Area Sq Ft */}
                    <text
                      x={centerX}
                      y={centerY + 24}
                      textAnchor="middle"
                      fill={isSelected ? '#78350F' : '#334155'}
                      fontSize="8.5"
                      fontWeight="bold"
                    >
                      {plot.areaSqFt} sq.ft
                    </text>

                    {/* Dimensions Width x Length */}
                    <text
                      x={centerX}
                      y={centerY + 36}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="7.5"
                      fontWeight="600"
                    >
                      {plot.dimensions.width}' × {plot.dimensions.length}'
                    </text>

                    {/* Facing Indicator Dot */}
                    <circle
                      cx={maxX - 8}
                      cy={minY + 8}
                      r="3.5"
                      fill={plot.status === 'available' ? '#059669' : plot.status === 'reserved' ? '#D97706' : '#DC2626'}
                    />

                    {/* Interactive Draggable Corner Coordinates in Edit Mode */}
                    {isEditMode && isSelected && (
                      <g>
                        {points.map((pt, pIdx) => (
                          <g
                            key={pIdx}
                            onPointerDown={(e) => {
                              e.stopPropagation();
                              setActiveDragVertex({ plotId: plot.id, vertexIdx: pIdx });
                            }}
                            className="cursor-move"
                          >
                            <circle
                              cx={pt[0]}
                              cy={pt[1]}
                              r="7"
                              fill="#D97706"
                              stroke="#FFFFFF"
                              strokeWidth="2.5"
                              style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
                              className="animate-pulse"
                            />
                            <text
                              x={pt[0]}
                              y={pt[1] - 10}
                              textAnchor="middle"
                              fill="#78350F"
                              fontSize="8"
                              fontWeight="bold"
                              className="pointer-events-none select-none"
                            >
                              C{pIdx + 1}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Compass Rose in Luxury Gold & Slate */}
              <g transform="translate(930, 60)">
                <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#B8860B" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.08))' }} />
                <path d="M 0 -18 L 5 0 L 0 5 L -5 0 Z" fill="#DC2626" />
                <path d="M 0 18 L 5 0 L 0 -5 L -5 0 Z" fill="#B8860B" />
                <text x="0" y="-8" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="bold">N</text>
                <text x="0" y="14" textAnchor="middle" fill="#64748B" fontSize="7">S</text>
              </g>
            </svg>
          </div>
        ) : (
          /* View Mode 2: Geospatial Real Vadodara Leaflet Map with Light CartoDB Voyager Tiles */
          <div className="w-full h-full relative">
            <MapContainer
              center={selectedPlot.center}
              zoom={17}
              scrollWheelZoom={false}
              touchZoom={true}
              dragging={true}
              className="w-full h-full z-10"
            >
              <ChangeMapView coords={selectedPlot.center} />
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                maxZoom={19}
              />

              {plots.map((plot) => {
                const isSelected = selectedPlotId === plot.id;
                const isMatched = filteredPlots.some((p) => p.id === plot.id);
                if (!isMatched) return null;

                const color = 
                  isSelected ? '#B8860B' :
                  plot.status === 'available' ? '#059669' :
                  plot.status === 'reserved' ? '#D97706' : '#DC2626';

                return (
                  <Polygon
                    key={plot.id}
                    positions={plot.coordinates}
                    pathOptions={{
                      color: color,
                      fillColor: color,
                      fillOpacity: isSelected ? 0.65 : 0.4,
                      weight: isSelected ? 3 : 1.8,
                    }}
                    eventHandlers={{
                      click: () => selectPlot(plot.id),
                    }}
                  >
                    <Popup className="luxury-popup">
                      <div className="p-1 text-slate-900">
                        <div className="font-bold text-sm text-amber-800">{plot.id} • {plot.name}</div>
                        <div className="text-xs text-slate-700 font-medium">{plot.areaSqFt} sq.ft ({plot.areaSqYd} sq.yd)</div>
                        <div className="text-xs text-slate-800 font-bold">{formatCurrencyINR(plot.basePrice)}</div>
                        <div className="text-[10px] uppercase font-bold text-emerald-700 mt-1">{plot.status}</div>
                      </div>
                    </Popup>
                  </Polygon>
                );
              })}
            </MapContainer>
          </div>
        )}

        {/* Floating Quick Tooltip for Hovered Plot in Light Mode */}
        {hoveredPlot && (
          <div className="absolute top-4 right-4 z-30 glass-panel p-3.5 rounded-xl border border-amber-300 shadow-xl max-w-xs animate-fade-in pointer-events-none bg-white/95">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-serif font-bold text-slate-900 text-sm">
                {hoveredPlot.id} • {hoveredPlot.areaSqFt} sq.ft
              </span>
              <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded ${getStatusColor(hoveredPlot.status).bg} ${getStatusColor(hoveredPlot.status).text}`}>
                {hoveredPlot.status}
              </span>
            </div>
            <div className="text-xs text-amber-800 font-bold font-mono">
              {formatCurrencyINR(hoveredPlot.basePrice)} • {hoveredPlot.facing} Facing
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Tap to view blueprints, Vastu score & full payment schedule
            </div>
          </div>
        )}

      </div>

      {/* Interactive Boundary Reshaper Widget in Edit Mode */}
      {isEditMode && selectedPlot && (
        <div className="glass-panel p-4 rounded-xl border border-amber-300 bg-white/95 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Move className="w-4 h-4 text-amber-600" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                Interactive Boundary Reshaper: {selectedPlot.id}
              </div>
              <div className="text-[11px] text-slate-500">
                Drag corner handles (C1, C2, C3, C4) on the CAD plan or use quick nudge buttons
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-600 font-medium">Frontage:</span>
            <button
              onClick={() => updatePlotDimensions(selectedPlot.id, selectedPlot.dimensions.width + 5, selectedPlot.dimensions.length)}
              className="px-2.5 py-1 rounded bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100"
            >
              +5 ft Width
            </button>
            <button
              onClick={() => updatePlotDimensions(selectedPlot.id, Math.max(20, selectedPlot.dimensions.width - 5), selectedPlot.dimensions.length)}
              className="px-2.5 py-1 rounded bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100"
            >
              -5 ft Width
            </button>

            <span className="text-xs text-slate-600 font-medium ml-2">Depth:</span>
            <button
              onClick={() => updatePlotDimensions(selectedPlot.id, selectedPlot.dimensions.width, selectedPlot.dimensions.length + 5)}
              className="px-2.5 py-1 rounded bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100"
            >
              +5 ft Depth
            </button>
            <button
              onClick={() => updatePlotDimensions(selectedPlot.id, selectedPlot.dimensions.width, Math.max(25, selectedPlot.dimensions.length - 5))}
              className="px-2.5 py-1 rounded bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100"
            >
              -5 ft Depth
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
