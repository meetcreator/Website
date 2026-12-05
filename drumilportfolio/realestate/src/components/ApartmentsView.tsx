import React, { useState, useRef, useEffect } from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { Hotspot } from '../types';
import { formatCurrencyINR, getStatusColor } from '../utils/formatters';
import { 
  Building, 
  Layers, 
  Trash2, 
  Sparkles, 
  CheckCircle2, 
  X, 
  Rotate3d, 
  Edit3, 
  Video,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Compass,
  Eye,
  ShieldCheck,
  Ruler,
  ArrowUpRight
} from 'lucide-react';

export const ApartmentsView: React.FC = () => {
  const {
    apartments,
    selectedUnitId,
    selectUnit,
    selectedHotspotId,
    selectHotspot,
    isEditMode,
    addHotspotToUnit,
    updateHotspot,
    deleteHotspot,
  } = useProjectStore();

  const [selectedTower, setSelectedTower] = useState<'Alpha' | 'Beta'>('Alpha');
  const [bhkFilter, setBhkFilter] = useState<'all' | '3 BHK' | '4 BHK' | 'Sky Villa'>('all');
  const [view360Modal, setView360Modal] = useState<boolean>(false);

  // Active scene & drag state for 360 viewer
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [panX, setPanX] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const isDragging360 = useRef(false);
  const startXRef = useRef(0);

  // Filter units for selected tower & BHK
  const towerUnits = apartments
    .filter((u) => u.tower === selectedTower)
    .filter((u) => (bhkFilter === 'all' ? true : u.type.includes(bhkFilter)));

  const currentUnit = apartments.find((u) => u.id === selectedUnitId) || towerUnits[0] || apartments[0];

  // Ensure selectedHotspotId belongs to currentUnit
  const activeHotspot = 
    currentUnit.hotspots.find((h) => h.id === selectedHotspotId) || 
    currentUnit.hotspots[0];

  useEffect(() => {
    if (currentUnit && (!selectedHotspotId || !currentUnit.hotspots.some(h => h.id === selectedHotspotId))) {
      if (currentUnit.hotspots.length > 0) {
        selectHotspot(currentUnit.hotspots[0].id);
      }
    }
  }, [currentUnit, selectedHotspotId, selectHotspot]);

  // Hotspot Builder Form state in Edit Mode
  const [newHotspotTitle, setNewHotspotTitle] = useState('');
  const [newHotspotDimensions, setNewHotspotDimensions] = useState('20 ft × 15 ft');
  const [newHotspotSpecs, setNewHotspotSpecs] = useState('Italian Marble, Acoustic Glazing');
  const [clickCoords, setClickCoords] = useState<{ x: number; y: number } | null>(null);

  // Handle floor plan click in Edit Mode
  const handleFloorPlanClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEditMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setClickCoords({ x, y });
  };

  const handleSaveNewHotspot = () => {
    if (!clickCoords || !newHotspotTitle) return;
    addHotspotToUnit(currentUnit.id, {
      title: newHotspotTitle,
      roomType: 'Custom Room',
      x: clickCoords.x,
      y: clickCoords.y,
      dimensions: newHotspotDimensions,
      specs: newHotspotSpecs.split(',').map((s) => s.trim()),
      renderUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    });
    setClickCoords(null);
    setNewHotspotTitle('');
  };

  // 360 viewer drag handlers
  const handlePointerDown360 = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging360.current = true;
    startXRef.current = e.clientX - panX;
  };

  const handlePointerMove360 = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging360.current) return;
    const newPan = e.clientX - startXRef.current;
    setPanX(newPan % 1200);
  };

  const handlePointerUp360 = () => {
    isDragging360.current = false;
  };

  // Unit-specific 360 scenes
  const scenes = currentUnit.hotspots.map((h) => ({
    title: h.title,
    url: h.renderUrl,
  }));

  const activeScene = scenes[currentSceneIdx] || scenes[0];

  return (
    <div className="w-full flex flex-col gap-6 text-slate-800">
      
      {/* Top Header & Tower Switcher */}
      <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-amber-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-700">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-wide">
                Twin Sky Towers: Alpha & Beta
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-emerald-50 text-emerald-700 border border-emerald-300">
                12 Storeys
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Select unit to view tailored 3D schematics, interactive room hotspots & 360° virtual walkthrough
            </p>
          </div>
        </div>

        {/* Tower Selector Switch */}
        <div className="flex items-center bg-amber-50/80 p-1 rounded-xl border border-amber-200/80 shadow-inner">
          <button
            onClick={() => setSelectedTower('Alpha')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all touch-target ${
              selectedTower === 'Alpha'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Tower Alpha (East Facing)</span>
          </button>

          <button
            onClick={() => setSelectedTower('Beta')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all touch-target ${
              selectedTower === 'Beta'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Tower Beta (North Facing)</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Stacking Diagram on Left, Floor Plan & Hotspots on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: 3D-styled Vertical Tower Stacking Diagram (Floors 12 to 1) */}
        <div className="lg:col-span-4 glass-panel p-4 sm:p-5 rounded-2xl flex flex-col gap-3 border border-amber-200/80 shadow-sm">
          
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold uppercase text-slate-700 tracking-wider">
              {selectedTower} Elevation Stacking
            </span>
            {/* BHK Filter */}
            <div className="flex items-center gap-1">
              {(['all', '3 BHK', '4 BHK', 'Sky Villa'] as const).map((bhk) => (
                <button
                  key={bhk}
                  onClick={() => setBhkFilter(bhk)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                    bhkFilter === bhk ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {bhk}
                </button>
              ))}
            </div>
          </div>

          {/* Tower Top Crown Roof Terrace Graphic */}
          <div className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-amber-100 via-amber-200/80 to-amber-100 border border-amber-300 text-center text-[11px] text-amber-900 font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Sky Lounge & Helipad Deck</span>
          </div>

          {/* Floor Rows list (12 down to 1) */}
          <div className="flex flex-col gap-1.5 max-h-[520px] overflow-y-auto pr-1">
            {towerUnits
              .slice()
              .sort((a, b) => b.floor - a.floor)
              .map((unit) => {
                const isSelected = unit.id === currentUnit.id;
                const statusStyle = getStatusColor(unit.status);

                return (
                  <button
                    key={unit.id}
                    onClick={() => selectUnit(unit.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200 text-left touch-target ${
                      isSelected
                        ? 'bg-amber-50 border-amber-500 shadow-md shadow-amber-900/10 translate-x-1.5'
                        : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-slate-50/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-serif font-bold ${
                        isSelected ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {unit.floor}F
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <span>Unit {unit.unitNumber}</span>
                          <span className="text-amber-800 font-normal font-sans text-[11px]">({unit.type})</span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">
                          {unit.areaSqFt} sq.ft • {unit.facing}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono text-xs font-bold text-amber-900">
                        {formatCurrencyINR(unit.price)}
                      </div>
                      <span className={`inline-block px-1.5 py-0.2 text-[9px] font-bold uppercase rounded ${statusStyle.bg} ${statusStyle.text}`}>
                        {unit.status}
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>

          {/* Ground Lobby */}
          <div className="w-full py-2 px-3 rounded-lg bg-slate-50 border border-slate-200 text-center text-[10px] text-slate-500 font-semibold uppercase tracking-widest">
            Double-Height Grand Reception & Valet Concierge
          </div>

        </div>

        {/* Right: Selected Apartment Floor Plan, Hotspots & 360 Walkthrough */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          
          {/* Unit Summary Banner */}
          <div className="glass-panel p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-amber-200/80 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl font-bold text-slate-900">
                  Tower {currentUnit.tower} • Floor {currentUnit.floor} (Unit {currentUnit.unitNumber})
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-50 text-amber-900 border border-amber-300">
                  {currentUnit.type}
                </span>
              </div>
              <div className="text-xs text-slate-600 mt-1 flex flex-wrap items-center gap-3 font-medium">
                <span>Super Built-up: <strong className="text-slate-900">{currentUnit.areaSqFt} sq.ft</strong></span>
                <span>Carpet Area: <strong className="text-slate-900">{currentUnit.carpetAreaSqFt} sq.ft</strong></span>
                <span>Ceiling: <strong className="text-slate-900">{currentUnit.specs.ceilingHeightFt} ft</strong></span>
                <span>Vastu: <strong className="text-emerald-700">{currentUnit.vastuScore}%</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] uppercase text-slate-500 font-semibold block">Total Consideration</span>
                <span className="text-xl font-bold text-amber-900 font-mono">
                  {formatCurrencyINR(currentUnit.price)}
                </span>
              </div>

              <button
                onClick={() => {
                  setCurrentSceneIdx(0);
                  setPanX(0);
                  setView360Modal(true);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-sky-600/20 hover:brightness-105 active:scale-95 transition-all touch-target"
              >
                <Video className="w-3.5 h-3.5" />
                <span>360° Tour</span>
              </button>
            </div>
          </div>

          {/* Interactive Floor Plan Schematic Canvas */}
          <div className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-col gap-4 border border-amber-200/80 shadow-sm">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-800 font-bold uppercase tracking-wider">
                <Layers className="w-4 h-4 text-amber-600" />
                <span>
                  {currentUnit.type} Architectural Schematic & Room Hotspots
                </span>
              </div>
              {isEditMode ? (
                <span className="text-[11px] text-amber-800 font-semibold animate-pulse flex items-center gap-1">
                  <Edit3 className="w-3 h-3" />
                  <span>Click anywhere on plan to drop a new hotspot</span>
                </span>
              ) : (
                <span className="text-[11px] text-slate-500 font-medium">
                  Click any room or hotspot pin to inspect specifications & 3D render
                </span>
              )}
            </div>

            {/* Quick Room Jumper Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-[10px] font-bold uppercase text-slate-400 shrink-0 mr-1 flex items-center gap-1">
                <Compass className="w-3 h-3 text-amber-600" />
                <span>Room Hotspots:</span>
              </span>
              {currentUnit.hotspots.map((hs, idx) => {
                const isSelected = activeHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    onClick={() => selectHotspot(hs.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 touch-target ${
                      isSelected
                        ? 'bg-amber-600 text-white shadow-sm shadow-amber-900/10 font-bold'
                        : 'bg-white/90 hover:bg-amber-50 text-slate-700 border border-slate-200'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono font-bold ${
                      isSelected ? 'bg-white text-amber-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{hs.title.split(' ')[0]} {hs.title.split(' ')[1] || ''}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Floor Plan SVG Layout specifically adapted for selected unit */}
            <div 
              onClick={handleFloorPlanClick}
              className="relative w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden bg-[#FAF7F2] border border-amber-300/80 flex items-center justify-center cursor-crosshair group shadow-inner select-none"
            >
              <div className="absolute inset-0 bg-[#FBF9F5] flex items-center justify-center">
                
                {/* 1. If 3 BHK Royal: Render 3 BHK Architectural CAD Blueprint */}
                {currentUnit.type === '3 BHK Royal' && (
                  <svg viewBox="0 0 840 520" className="w-full h-full p-2 sm:p-4">
                    <defs>
                      {/* Architectural CAD Grid */}
                      <pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="0.75" fill="#CBD5E1" opacity="0.45" />
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.5" opacity="0.3" />
                      </pattern>

                      {/* Parquet Herringbone for Master and Bedrooms */}
                      <pattern id="parquetPattern" width="24" height="16" patternUnits="userSpaceOnUse">
                        <rect width="24" height="16" fill="#FAF5EF" />
                        <path d="M 0 8 L 12 0 L 24 8 L 12 16 Z" fill="none" stroke="#E2D1C1" strokeWidth="0.75" />
                        <path d="M 0 0 L 12 8 L 0 16" fill="none" stroke="#E2D1C1" strokeWidth="0.75" />
                      </pattern>

                      {/* Calacatta Marble Grid for Grand Salon */}
                      <pattern id="marbleTilePattern" width="36" height="36" patternUnits="userSpaceOnUse">
                        <rect width="36" height="36" fill="#FCFAF7" />
                        <path d="M 0 0 L 36 0 36 36 0 36 Z" fill="none" stroke="#ECE7DF" strokeWidth="0.8" />
                        <path d="M 4 32 Q 18 14 32 4" fill="none" stroke="#E5DEC9" strokeWidth="0.5" opacity="0.4" />
                      </pattern>

                      {/* Slatted Teak Timber Decking for Balcony */}
                      <pattern id="timberDeckPattern" width="48" height="10" patternUnits="userSpaceOnUse">
                        <rect width="48" height="10" fill="#FEF3C7" />
                        <line x1="0" y1="10" x2="48" y2="10" stroke="#D97706" strokeWidth="0.9" opacity="0.55" />
                        <line x1="24" y1="0" x2="24" y2="10" stroke="#D97706" strokeWidth="0.7" opacity="0.35" />
                      </pattern>

                      {/* Ceramic Quartz Tile for Kitchen */}
                      <pattern id="kitchenTilePattern" width="18" height="18" patternUnits="userSpaceOnUse">
                        <rect width="18" height="18" fill="#F8FAFC" />
                        <rect width="18" height="18" fill="none" stroke="#E2E8F0" strokeWidth="0.75" />
                      </pattern>

                      {/* Structural Wall Diagonal Crosshatch */}
                      <pattern id="wallConcreteHatch" width="8" height="8" patternUnits="userSpaceOnUse">
                        <rect width="8" height="8" fill="#334155" />
                        <path d="M 0 8 L 8 0" stroke="#475569" strokeWidth="1" />
                      </pattern>

                      {/* Active Room Glow Filter */}
                      <filter id="goldRoomGlow3" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="2" stdDeviation="5" floodColor="#B45309" floodOpacity="0.3" />
                      </filter>
                    </defs>

                    {/* Canvas Background Grid */}
                    <rect x="0" y="0" width="840" height="520" fill="url(#cadGrid)" />

                    {/* Outer Structural Cavity Walls */}
                    <rect x="36" y="26" width="768" height="468" rx="6" fill="url(#wallConcreteHatch)" stroke="#0F172A" strokeWidth="5" />
                    
                    {/* Interior Carve-out Boundary */}
                    <rect x="44" y="34" width="752" height="452" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />

                    {/* 1. Grand Living & Dining Salon */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('3bhk-living'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="44" y="150" width="436" height="326" 
                        fill={activeHotspot?.id === '3bhk-living' ? 'rgba(254, 243, 199, 0.95)' : 'url(#marbleTilePattern)'} 
                        stroke={activeHotspot?.id === '3bhk-living' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '3bhk-living' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '3bhk-living' ? 'url(#goldRoomGlow3)' : undefined}
                      />

                      {/* Architectural Sectional Sofa */}
                      <g opacity="0.85">
                        <path d="M 70 230 L 70 330 L 190 330 L 190 290 L 110 290 L 110 230 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1.2" rx="4" />
                        {/* Throw Pillows */}
                        <rect x="73" y="235" width="30" height="16" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="73" y="260" width="30" height="16" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="155" y="295" width="28" height="16" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                        {/* Designer Coffee Table */}
                        <rect x="125" y="240" width="55" height="40" rx="6" fill="#F1F5F9" stroke="#64748B" strokeWidth="1" />
                        <circle cx="152" cy="260" r="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.5" />
                        {/* Media Console */}
                        <rect x="68" y="165" width="130" height="16" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
                        <line x1="85" y1="173" x2="180" y2="173" stroke="#0F172A" strokeWidth="2" />
                      </g>

                      {/* 6-Seater Grand Dining Banquet */}
                      <g opacity="0.85">
                        <rect x="290" y="240" width="120" height="65" rx="5" fill="#FAF5EF" stroke="#475569" strokeWidth="1.2" />
                        {/* Dining Chairs */}
                        <rect x="305" y="222" width="24" height="14" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="340" y="222" width="24" height="14" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="375" y="222" width="24" height="14" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="305" y="309" width="24" height="14" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="340" y="309" width="24" height="14" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="375" y="309" width="24" height="14" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                      </g>

                      {/* Sliding Door Track to Balcony */}
                      <line x1="220" y1="476" x2="380" y2="476" stroke="#0284C7" strokeWidth="3" />
                      <line x1="220" y1="473" x2="380" y2="473" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4,2" />

                      {/* Room Label */}
                      <text x="260" y="360" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800" letterSpacing="0.05em">GRAND LIVING & DINING SALON</text>
                      <text x="260" y="378" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">24' - 0" × 16' - 0" (11.5 FT CEILING)</text>
                    </g>

                    {/* 2. Master Imperial Suite */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('3bhk-master'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="480" y="34" width="316" height="236" 
                        fill={activeHotspot?.id === '3bhk-master' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPattern)'} 
                        stroke={activeHotspot?.id === '3bhk-master' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '3bhk-master' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '3bhk-master' ? 'url(#goldRoomGlow3)' : undefined}
                      />

                      {/* King-Size Bed Linework */}
                      <g opacity="0.9">
                        {/* Headboard */}
                        <rect x="560" y="50" width="130" height="14" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1" />
                        {/* Bed Base */}
                        <rect x="565" y="64" width="120" height="120" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        {/* Dual Pillows */}
                        <rect x="575" y="68" width="45" height="24" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="630" y="68" width="45" height="24" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        {/* Folded Duvet Runner */}
                        <rect x="565" y="130" width="120" height="54" rx="2" fill="#FAF5EF" stroke="#CBD5E1" strokeWidth="0.8" />
                        {/* Nightstands */}
                        <rect x="532" y="52" width="24" height="24" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <circle cx="544" cy="64" r="5" fill="#FDE68A" stroke="#B45309" strokeWidth="0.6" />
                        <rect x="689" y="52" width="24" height="24" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <circle cx="701" cy="64" r="5" fill="#FDE68A" stroke="#B45309" strokeWidth="0.6" />
                      </g>

                      {/* Walk-in Dressing Wardrobe Partition */}
                      <g opacity="0.85">
                        <line x1="500" y1="180" x2="550" y2="180" stroke="#475569" strokeWidth="2" />
                        <rect x="500" y="185" width="60" height="45" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="0.8" />
                        <line x1="510" y1="195" x2="550" y2="195" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="3,2" />
                        <line x1="510" y1="205" x2="550" y2="205" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="3,2" />
                        <line x1="510" y1="215" x2="550" y2="215" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="3,2" />
                      </g>

                      {/* Door Swing Arc */}
                      <path d="M 480 230 A 35 35 0 0 1 515 265" fill="none" stroke="#64748B" strokeWidth="1" strokeDasharray="3,2" />
                      <line x1="480" y1="230" x2="480" y2="265" stroke="#1E293B" strokeWidth="2" />

                      {/* Label */}
                      <text x="645" y="210" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800" letterSpacing="0.05em">MASTER IMPERIAL SUITE</text>
                      <text x="645" y="228" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">18' - 0" × 15' - 0"</text>
                    </g>

                    {/* 3. Junior Bedroom Suite */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('3bhk-bed2'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="480" y="270" width="316" height="206" 
                        fill={activeHotspot?.id === '3bhk-bed2' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPattern)'} 
                        stroke={activeHotspot?.id === '3bhk-bed2' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '3bhk-bed2' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '3bhk-bed2' ? 'url(#goldRoomGlow3)' : undefined}
                      />

                      {/* Queen Bed CAD */}
                      <g opacity="0.9">
                        <rect x="580" y="285" width="105" height="110" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        <rect x="588" y="290" width="40" height="20" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="637" y="290" width="40" height="20" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="555" y="290" width="20" height="20" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="690" y="290" width="20" height="20" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        {/* Study Desk against window */}
                        <rect x="500" y="420" width="75" height="35" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
                        <rect x="525" y="438" width="25" height="20" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                        {/* Wardrobe */}
                        <rect x="735" y="320" width="45" height="110" rx="2" fill="#F1F5F9" stroke="#64748B" strokeWidth="1" />
                        <line x1="757" y1="320" x2="757" y2="430" stroke="#CBD5E1" strokeWidth="1" />
                      </g>

                      {/* Label */}
                      <text x="640" y="430" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800" letterSpacing="0.05em">JUNIOR BEDROOM SUITE</text>
                      <text x="640" y="448" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">15' - 0" × 13' - 0"</text>
                    </g>

                    {/* 4. Guest Sanctuary / Zen Bedroom 3 */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('3bhk-bed3'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="44" y="34" width="220" height="116" 
                        fill={activeHotspot?.id === '3bhk-bed3' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPattern)'} 
                        stroke={activeHotspot?.id === '3bhk-bed3' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '3bhk-bed3' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '3bhk-bed3' ? 'url(#goldRoomGlow3)' : undefined}
                      />
                      {/* Bed Linework */}
                      <rect x="60" y="44" width="85" height="75" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1" opacity="0.85" />
                      <rect x="65" y="48" width="32" height="15" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" opacity="0.85" />
                      <rect x="105" y="48" width="32" height="15" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" opacity="0.85" />
                      <rect x="155" y="44" width="35" height="60" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" opacity="0.85" />

                      <text x="154" y="115" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">BEDROOM 3 / GUEST</text>
                      <text x="154" y="132" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">14' - 0" × 12' - 0"</text>
                    </g>

                    {/* 5. Gourmet Modular Kitchen */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('3bhk-kitchen'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="264" y="34" width="216" height="116" 
                        fill={activeHotspot?.id === '3bhk-kitchen' ? 'rgba(254, 243, 199, 0.95)' : 'url(#kitchenTilePattern)'} 
                        stroke={activeHotspot?.id === '3bhk-kitchen' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '3bhk-kitchen' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '3bhk-kitchen' ? 'url(#goldRoomGlow3)' : undefined}
                      />
                      {/* L-shaped Counter & Induction Cooktop */}
                      <g opacity="0.85">
                        <path d="M 270 42 L 460 42 L 460 70 L 305 70 L 305 135 L 270 135 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
                        {/* Induction Burner Rings */}
                        <circle cx="340" cy="56" r="8" fill="none" stroke="#0F172A" strokeWidth="1.2" />
                        <circle cx="370" cy="56" r="8" fill="none" stroke="#0F172A" strokeWidth="1.2" />
                        {/* Undermount Double Sink */}
                        <rect x="405" y="48" width="18" height="16" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="426" y="48" width="18" height="16" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                      </g>

                      <text x="372" y="115" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">MODULAR KITCHEN</text>
                      <text x="372" y="132" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">14' - 0" × 11' - 0"</text>
                    </g>

                    {/* 6. Landscape Sunset Sky Balcony */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('3bhk-deck'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="200" y="468" width="260" height="28" 
                        fill={activeHotspot?.id === '3bhk-deck' ? 'rgba(254, 243, 199, 0.95)' : 'url(#timberDeckPattern)'} 
                        stroke="#B8860B" strokeWidth="1.5" 
                      />
                      {/* Glass Balustrade */}
                      <line x1="200" y1="494" x2="460" y2="494" stroke="#0284C7" strokeWidth="2.5" />
                      {/* Planters */}
                      <circle cx="215" cy="482" r="5" fill="#16A34A" opacity="0.8" />
                      <circle cx="445" cy="482" r="5" fill="#16A34A" opacity="0.8" />
                      <text x="330" y="486" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="800">SUNSET SKY BALCONY (18' × 6')</text>
                    </g>

                    {/* Structural Columns (Piers) */}
                    <g fill="#0F172A">
                      <rect x="36" y="26" width="12" height="12" />
                      <rect x="258" y="26" width="12" height="12" />
                      <rect x="474" y="26" width="12" height="12" />
                      <rect x="792" y="26" width="12" height="12" />
                      <rect x="36" y="144" width="12" height="12" />
                      <rect x="474" y="144" width="12" height="12" />
                      <rect x="792" y="144" width="12" height="12" />
                      <rect x="36" y="482" width="12" height="12" />
                      <rect x="474" y="482" width="12" height="12" />
                      <rect x="792" y="482" width="12" height="12" />
                    </g>

                    {/* North Compass Rose */}
                    <g transform="translate(760, 48)">
                      <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#B8860B" strokeWidth="1" opacity="0.9" />
                      <polygon points="0,-12 4,-2 0,0" fill="#B8860B" />
                      <polygon points="0,-12 -4,-2 0,0" fill="#0F172A" />
                      <polygon points="0,12 4,2 0,0" fill="#CBD5E1" />
                      <polygon points="0,12 -4,2 0,0" fill="#94A3B8" />
                      <text x="0" y="-14" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="900">N</text>
                    </g>

                    {/* Blueprint Title Block */}
                    <g transform="translate(620, 480)" opacity="0.85">
                      <rect x="0" y="0" width="170" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                      <text x="85" y="11" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="800">AURA ELEGANCE • SHEET A-301</text>
                      <text x="85" y="20" textAnchor="middle" fill="#64748B" fontSize="7" fontWeight="600">RERA APPROVED • SCALE 1:50 METRIC</text>
                    </g>
                  </svg>
                )}

                {/* 2. If 4 BHK Imperial: Render 4 BHK Architectural CAD Blueprint */}
                {currentUnit.type === '4 BHK Imperial' && (
                  <svg viewBox="0 0 840 520" className="w-full h-full p-2 sm:p-4">
                    <defs>
                      <pattern id="cadGrid4" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="0.75" fill="#CBD5E1" opacity="0.45" />
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.5" opacity="0.3" />
                      </pattern>
                      <pattern id="parquetPattern4" width="24" height="16" patternUnits="userSpaceOnUse">
                        <rect width="24" height="16" fill="#FAF5EF" />
                        <path d="M 0 8 L 12 0 L 24 8 L 12 16 Z" fill="none" stroke="#E2D1C1" strokeWidth="0.75" />
                        <path d="M 0 0 L 12 8 L 0 16" fill="none" stroke="#E2D1C1" strokeWidth="0.75" />
                      </pattern>
                      <pattern id="marbleTilePattern4" width="36" height="36" patternUnits="userSpaceOnUse">
                        <rect width="36" height="36" fill="#FCFAF7" />
                        <path d="M 0 0 L 36 0 36 36 0 36 Z" fill="none" stroke="#ECE7DF" strokeWidth="0.8" />
                        <path d="M 4 32 Q 18 14 32 4" fill="none" stroke="#E5DEC9" strokeWidth="0.5" opacity="0.4" />
                      </pattern>
                      <pattern id="timberDeckPattern4" width="48" height="10" patternUnits="userSpaceOnUse">
                        <rect width="48" height="10" fill="#FEF3C7" />
                        <line x1="0" y1="10" x2="48" y2="10" stroke="#D97706" strokeWidth="0.9" opacity="0.55" />
                      </pattern>
                      <pattern id="kitchenTilePattern4" width="18" height="18" patternUnits="userSpaceOnUse">
                        <rect width="18" height="18" fill="#F8FAFC" />
                        <rect width="18" height="18" fill="none" stroke="#E2E8F0" strokeWidth="0.75" />
                      </pattern>
                      <pattern id="wallConcreteHatch4" width="8" height="8" patternUnits="userSpaceOnUse">
                        <rect width="8" height="8" fill="#334155" />
                        <path d="M 0 8 L 8 0" stroke="#475569" strokeWidth="1" />
                      </pattern>
                      <filter id="goldRoomGlow4" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="2" stdDeviation="5" floodColor="#B45309" floodOpacity="0.3" />
                      </filter>
                    </defs>

                    <rect x="0" y="0" width="840" height="520" fill="url(#cadGrid4)" />
                    <rect x="36" y="26" width="768" height="468" rx="6" fill="url(#wallConcreteHatch4)" stroke="#0F172A" strokeWidth="5" />
                    <rect x="44" y="34" width="752" height="452" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />

                    {/* 1. Grand Imperial Salon & Dining */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-salon'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="240" y="140" width="315" height="336" 
                        fill={activeHotspot?.id === '4bhk-salon' ? 'rgba(254, 243, 199, 0.95)' : 'url(#marbleTilePattern4)'} 
                        stroke={activeHotspot?.id === '4bhk-salon' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '4bhk-salon' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '4bhk-salon' ? 'url(#goldRoomGlow4)' : undefined}
                      />
                      {/* U-Shaped Luxury Sectional */}
                      <g opacity="0.85">
                        <path d="M 270 240 L 270 330 L 400 330 L 400 290 L 310 290 L 310 240 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1.2" rx="4" />
                        <rect x="330" y="245" width="50" height="35" rx="6" fill="#FAF5EF" stroke="#64748B" strokeWidth="1" />
                        {/* 2 Armchairs */}
                        <rect x="420" y="250" width="28" height="28" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="420" y="290" width="28" height="28" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        {/* 8-Seat Banquet Table */}
                        <rect x="290" y="155" width="140" height="55" rx="4" fill="#FAF5EF" stroke="#475569" strokeWidth="1.2" />
                        <rect x="305" y="142" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="335" y="142" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="365" y="142" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="395" y="142" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="305" y="213" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="335" y="213" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="365" y="213" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                        <rect x="395" y="213" width="22" height="10" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.6" />
                      </g>
                      <text x="395" y="375" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">GRAND IMPERIAL SALON</text>
                      <text x="395" y="393" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">30' - 0" × 20' - 0" (12 FT CEILING)</text>
                    </g>

                    {/* 2. Presidential Master Suite */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-master'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="555" y="34" width="241" height="226" 
                        fill={activeHotspot?.id === '4bhk-master' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPattern4)'} 
                        stroke={activeHotspot?.id === '4bhk-master' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '4bhk-master' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '4bhk-master' ? 'url(#goldRoomGlow4)' : undefined}
                      />
                      {/* Super-King Bed CAD */}
                      <g opacity="0.9">
                        <rect x="625" y="48" width="125" height="14" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1" />
                        <rect x="630" y="62" width="115" height="110" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        <rect x="640" y="66" width="40" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="695" y="66" width="40" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        {/* Nightstands */}
                        <rect x="600" y="52" width="22" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="748" y="52" width="22" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        {/* Sitting Loveseat */}
                        <rect x="568" y="160" width="50" height="25" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                      </g>
                      <text x="675" y="205" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">PRESIDENTIAL MASTER</text>
                      <text x="675" y="222" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">24' - 0" × 18' - 0"</text>
                    </g>

                    {/* 3. Junior Master Suite */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-junior'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="555" y="260" width="241" height="216" 
                        fill={activeHotspot?.id === '4bhk-junior' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPattern4)'} 
                        stroke={activeHotspot?.id === '4bhk-junior' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '4bhk-junior' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '4bhk-junior' ? 'url(#goldRoomGlow4)' : undefined}
                      />
                      <g opacity="0.9">
                        <rect x="640" y="275" width="95" height="100" rx="3" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        <rect x="648" y="280" width="35" height="18" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="692" y="280" width="35" height="18" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="568" y="420" width="70" height="32" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
                      </g>
                      <text x="675" y="420" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">JUNIOR MASTER SUITE</text>
                      <text x="675" y="438" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">18' - 0" × 14' - 0"</text>
                    </g>

                    {/* 4. Executive Study / Bedroom 4 */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-study'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="44" y="260" width="196" height="216" 
                        fill={activeHotspot?.id === '4bhk-study' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPattern4)'} 
                        stroke={activeHotspot?.id === '4bhk-study' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '4bhk-study' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '4bhk-study' ? 'url(#goldRoomGlow4)' : undefined}
                      />
                      {/* Executive L-Desk */}
                      <g opacity="0.85">
                        <path d="M 60 280 L 140 280 L 140 315 L 95 315 L 95 365 L 60 365 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
                        {/* Executive Chair */}
                        <circle cx="115" cy="335" r="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.8" />
                        {/* Bookshelves */}
                        <rect x="185" y="275" width="45" height="120" rx="2" fill="#F1F5F9" stroke="#64748B" strokeWidth="1" />
                        <line x1="185" y1="305" x2="230" y2="305" stroke="#CBD5E1" strokeWidth="1" />
                        <line x1="185" y1="335" x2="230" y2="335" stroke="#CBD5E1" strokeWidth="1" />
                        <line x1="185" y1="365" x2="230" y2="365" stroke="#CBD5E1" strokeWidth="1" />
                      </g>
                      <text x="142" y="420" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">EXECUTIVE STUDY / BED 4</text>
                      <text x="142" y="438" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">16' - 0" × 13' - 0"</text>
                    </g>

                    {/* 5. Chef's Show Kitchen */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-kitchen'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="240" y="34" width="315" height="106" 
                        fill={activeHotspot?.id === '4bhk-kitchen' ? 'rgba(254, 243, 199, 0.95)' : 'url(#kitchenTilePattern4)'} 
                        stroke={activeHotspot?.id === '4bhk-kitchen' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '4bhk-kitchen' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '4bhk-kitchen' ? 'url(#goldRoomGlow4)' : undefined}
                      />
                      {/* Central Waterfall Quartz Island */}
                      <g opacity="0.85">
                        <rect x="310" y="55" width="140" height="42" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        {/* 3 Stools */}
                        <circle cx="335" cy="106" r="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <circle cx="380" cy="106" r="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <circle cx="425" cy="106" r="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        {/* Cooktop Rings */}
                        <circle cx="345" cy="72" r="7" fill="none" stroke="#0F172A" strokeWidth="1.2" />
                        <circle cx="370" cy="72" r="7" fill="none" stroke="#0F172A" strokeWidth="1.2" />
                      </g>
                      <text x="395" y="48" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">CHEF'S ISLAND KITCHEN & PANTRY</text>
                    </g>

                    {/* 6. Master Spa Sanctuary */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-spa'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="44" y="34" width="196" height="226" 
                        fill={activeHotspot?.id === '4bhk-spa' ? 'rgba(254, 243, 199, 0.95)' : 'url(#marbleTilePattern4)'} 
                        stroke={activeHotspot?.id === '4bhk-spa' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === '4bhk-spa' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === '4bhk-spa' ? 'url(#goldRoomGlow4)' : undefined}
                      />
                      {/* Freestanding Soaking Bathtub */}
                      <g opacity="0.85">
                        <ellipse cx="105" cy="80" rx="35" ry="20" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
                        <ellipse cx="105" cy="80" rx="28" ry="14" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="0.8" />
                        {/* Dual Vanity Counter */}
                        <rect x="55" y="160" width="110" height="32" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
                        <ellipse cx="80" cy="176" rx="14" ry="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.8" />
                        <ellipse cx="130" cy="176" rx="14" ry="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="0.8" />
                        {/* Walk-in Shower Enclosure */}
                        <rect x="175" y="45" width="55" height="55" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1" strokeDasharray="3,2" />
                        <circle cx="202" cy="72" r="6" fill="none" stroke="#16A34A" strokeWidth="1" />
                      </g>
                      <text x="142" y="225" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">MASTER SPA SANCTUARY</text>
                      <text x="142" y="242" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">16' - 0" × 11' - 0"</text>
                    </g>

                    {/* 7. Wraparound Sky Deck */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('4bhk-deck'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="240" y="468" width="315" height="28" 
                        fill={activeHotspot?.id === '4bhk-deck' ? 'rgba(254, 243, 199, 0.95)' : 'url(#timberDeckPattern4)'} 
                        stroke="#B8860B" strokeWidth="1.5" 
                      />
                      <line x1="240" y1="494" x2="555" y2="494" stroke="#0284C7" strokeWidth="2.5" />
                      <text x="395" y="486" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="800">WRAPAROUND SKY DECK (26' × 8')</text>
                    </g>

                    {/* Columns */}
                    <g fill="#0F172A">
                      <rect x="36" y="26" width="12" height="12" />
                      <rect x="234" y="26" width="12" height="12" />
                      <rect x="549" y="26" width="12" height="12" />
                      <rect x="792" y="26" width="12" height="12" />
                      <rect x="36" y="482" width="12" height="12" />
                      <rect x="234" y="482" width="12" height="12" />
                      <rect x="549" y="482" width="12" height="12" />
                      <rect x="792" y="482" width="12" height="12" />
                    </g>

                    {/* Compass */}
                    <g transform="translate(760, 48)">
                      <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#B8860B" strokeWidth="1" opacity="0.9" />
                      <polygon points="0,-12 4,-2 0,0" fill="#B8860B" />
                      <polygon points="0,-12 -4,-2 0,0" fill="#0F172A" />
                      <text x="0" y="-14" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="900">N</text>
                    </g>

                    <g transform="translate(620, 480)" opacity="0.85">
                      <rect x="0" y="0" width="170" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                      <text x="85" y="11" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="800">AURA ELEGANCE • SHEET A-401</text>
                      <text x="85" y="20" textAnchor="middle" fill="#64748B" fontSize="7" fontWeight="600">4 BHK IMPERIAL RESIDENCE</text>
                    </g>
                  </svg>
                )}

                {/* 3. If Sky Villa Penthouse: Render Grand Penthouse Blueprint with Heated Plunge Pool & Atrium */}
                {currentUnit.type === 'Sky Villa Penthouse' && (
                  <svg viewBox="0 0 840 520" className="w-full h-full p-2 sm:p-4">
                    <defs>
                      <pattern id="cadGridP" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="0.75" fill="#CBD5E1" opacity="0.45" />
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.5" opacity="0.3" />
                      </pattern>
                      <pattern id="parquetPatternP" width="24" height="16" patternUnits="userSpaceOnUse">
                        <rect width="24" height="16" fill="#FAF5EF" />
                        <path d="M 0 8 L 12 0 L 24 8 L 12 16 Z" fill="none" stroke="#E2D1C1" strokeWidth="0.75" />
                      </pattern>
                      <pattern id="marbleTilePatternP" width="36" height="36" patternUnits="userSpaceOnUse">
                        <rect width="36" height="36" fill="#FCFAF7" />
                        <path d="M 0 0 L 36 0 36 36 0 36 Z" fill="none" stroke="#ECE7DF" strokeWidth="0.8" />
                      </pattern>
                      <pattern id="azurePoolPattern" width="30" height="15" patternUnits="userSpaceOnUse">
                        <rect width="30" height="15" fill="#38BDF8" />
                        <path d="M 0 8 Q 7.5 4 15 8 T 30 8" fill="none" stroke="#0284C7" strokeWidth="1" opacity="0.7" />
                      </pattern>
                      <pattern id="travertineStone" width="30" height="20" patternUnits="userSpaceOnUse">
                        <rect width="30" height="20" fill="#FEF3C7" />
                        <rect width="30" height="20" fill="none" stroke="#FDE68A" strokeWidth="0.8" />
                      </pattern>
                      <pattern id="wallConcreteHatchP" width="8" height="8" patternUnits="userSpaceOnUse">
                        <rect width="8" height="8" fill="#334155" />
                        <path d="M 0 8 L 8 0" stroke="#475569" strokeWidth="1" />
                      </pattern>
                      <filter id="goldRoomGlowP" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#B45309" floodOpacity="0.35" />
                      </filter>
                    </defs>

                    <rect x="0" y="0" width="840" height="520" fill="url(#cadGridP)" />
                    <rect x="36" y="26" width="768" height="468" rx="6" fill="url(#wallConcreteHatchP)" stroke="#0F172A" strokeWidth="6" />
                    <rect x="44" y="34" width="752" height="452" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />

                    {/* 1. Double-Height Cathedral Atrium */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('pent-atrium'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="200" y="140" width="355" height="336" 
                        fill={activeHotspot?.id === 'pent-atrium' ? 'rgba(254, 243, 199, 0.95)' : 'url(#marbleTilePatternP)'} 
                        stroke={activeHotspot?.id === 'pent-atrium' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === 'pent-atrium' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === 'pent-atrium' ? 'url(#goldRoomGlowP)' : undefined}
                      />
                      {/* Curved Architectural Floating Staircase */}
                      <g opacity="0.85">
                        <path d="M 215 155 Q 260 155 270 215" fill="none" stroke="#0F172A" strokeWidth="18" strokeDasharray="3,2" />
                        <text x="235" y="175" fill="#FFFFFF" fontSize="7" fontWeight="bold">UP ⬆</text>
                        {/* Curved Bespoke Sofa */}
                        <path d="M 260 270 Q 360 230 430 300 L 415 325 Q 360 265 275 300 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1.2" />
                        <ellipse cx="350" cy="305" rx="35" ry="20" fill="#FAF5EF" stroke="#64748B" strokeWidth="1" />
                        {/* 10-Seater Grand Banquet */}
                        <rect x="250" y="360" width="160" height="60" rx="6" fill="#FAF5EF" stroke="#475569" strokeWidth="1.2" />
                      </g>
                      <text x="375" y="445" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="900">DOUBLE-HEIGHT CATHEDRAL ATRIUM</text>
                      <text x="375" y="462" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">38' - 0" × 24' - 0" (18 FT ATRIUM CEILING)</text>
                    </g>

                    {/* 2. Heated Sky Plunge Pool & Sun Terrace */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('pent-pool'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="555" y="240" width="241" height="236" 
                        fill={activeHotspot?.id === 'pent-pool' ? '#BAE6FD' : 'url(#travertineStone)'} 
                        stroke="#0284C7" strokeWidth="2" 
                        filter={activeHotspot?.id === 'pent-pool' ? 'url(#goldRoomGlowP)' : undefined}
                      />
                      {/* Shimmering Azure Plunge Pool */}
                      <g>
                        <rect x="585" y="310" width="185" height="110" rx="12" fill="url(#azurePoolPattern)" stroke="#0369A1" strokeWidth="2.5" />
                        {/* Submerged Steps & Ladder */}
                        <rect x="588" y="315" width="25" height="100" rx="4" fill="#E0F2FE" opacity="0.6" stroke="#0284C7" strokeWidth="1" />
                        <line x1="596" y1="315" x2="596" y2="415" stroke="#0284C7" strokeWidth="1" />
                        <line x1="604" y1="315" x2="604" y2="415" stroke="#0284C7" strokeWidth="1" />
                        {/* Stainless Pool Access Ladder */}
                        <line x1="755" y1="325" x2="755" y2="345" stroke="#0F172A" strokeWidth="2.5" />
                        <line x1="755" y1="330" x2="762" y2="330" stroke="#0F172A" strokeWidth="2" />
                        <line x1="755" y1="340" x2="762" y2="340" stroke="#0F172A" strokeWidth="2" />
                        <text x="680" y="370" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900" filter="drop-shadow(0px 1px 2px rgba(0,0,0,0.4))">HEATED SKY PLUNGE POOL</text>
                      </g>
                      {/* Sun Loungers */}
                      <g opacity="0.85">
                        <rect x="600" y="255" width="45" height="20" rx="3" fill="#D97706" opacity="0.7" stroke="#78350F" strokeWidth="0.8" />
                        <rect x="660" y="255" width="45" height="20" rx="3" fill="#D97706" opacity="0.7" stroke="#78350F" strokeWidth="0.8" />
                      </g>
                      <text x="675" y="295" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="800">SUN TERRACE & CABANA</text>
                    </g>

                    {/* 3. Sovereign Presidential Master Wing */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('pent-master'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="555" y="34" width="241" height="206" 
                        fill={activeHotspot?.id === 'pent-master' ? 'rgba(254, 243, 199, 0.95)' : 'url(#parquetPatternP)'} 
                        stroke={activeHotspot?.id === 'pent-master' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === 'pent-master' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === 'pent-master' ? 'url(#goldRoomGlowP)' : undefined}
                      />
                      <g opacity="0.9">
                        <rect x="630" y="48" width="125" height="14" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="1" />
                        <rect x="635" y="62" width="115" height="105" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        <rect x="645" y="66" width="40" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="700" y="66" width="40" height="22" rx="2" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                        <rect x="568" y="150" width="55" height="25" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.8" />
                      </g>
                      <text x="675" y="190" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">PRESIDENTIAL MASTER WING</text>
                      <text x="675" y="208" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">28' - 0" × 20' - 0"</text>
                    </g>

                    {/* 4. Private Dolby Atmos Cinema */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('pent-cinema'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="44" y="240" width="156" height="236" 
                        fill={activeHotspot?.id === 'pent-cinema' ? 'rgba(254, 243, 199, 0.95)' : '#0F172A'} 
                        stroke={activeHotspot?.id === 'pent-cinema' ? '#B45309' : '#334155'} 
                        strokeWidth={activeHotspot?.id === 'pent-cinema' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === 'pent-cinema' ? 'url(#goldRoomGlowP)' : undefined}
                      />
                      {/* Curved 150-inch Cinema Screen */}
                      <path d="M 55 255 Q 120 270 185 255" fill="none" stroke="#38BDF8" strokeWidth="4" />
                      {/* Tiered Cinema Recliners */}
                      <g opacity="0.9">
                        <rect x="65" y="300" width="35" height="28" rx="4" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
                        <rect x="110" y="300" width="35" height="28" rx="4" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
                        <rect x="65" y="345" width="35" height="28" rx="4" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
                        <rect x="110" y="345" width="35" height="28" rx="4" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
                      </g>
                      <text x="122" y="415" textAnchor="middle" fill={activeHotspot?.id === 'pent-cinema' ? '#0F172A' : '#F8FAFC'} fontSize="11" fontWeight="800">DOLBY ATMOS CINEMA</text>
                      <text x="122" y="432" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">20' - 0" × 16' - 0"</text>
                    </g>

                    {/* 5. Show Kitchen & Wine Cellar */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('pent-kitchen'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="200" y="34" width="355" height="106" 
                        fill={activeHotspot?.id === 'pent-kitchen' ? 'rgba(254, 243, 199, 0.95)' : 'url(#marbleTilePatternP)'} 
                        stroke={activeHotspot?.id === 'pent-kitchen' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === 'pent-kitchen' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === 'pent-kitchen' ? 'url(#goldRoomGlowP)' : undefined}
                      />
                      {/* Waterfall Island & Sommelier Cellar */}
                      <g opacity="0.85">
                        <rect x="250" y="55" width="160" height="40" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.2" />
                        <rect x="440" y="42" width="95" height="55" rx="3" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3,2" />
                        <text x="487" y="72" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="bold">WINE CELLAR 🍷</text>
                      </g>
                      <text x="350" y="48" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">SHOW KITCHEN & SOMMELIER WINE CELLAR</text>
                    </g>

                    {/* 6. Royal Spa & Sauna */}
                    <g 
                      onClick={(e) => { e.stopPropagation(); selectHotspot('pent-spa'); }}
                      className="cursor-pointer group/room transition-all"
                    >
                      <rect 
                        x="44" y="34" width="156" height="206" 
                        fill={activeHotspot?.id === 'pent-spa' ? 'rgba(254, 243, 199, 0.95)' : 'url(#marbleTilePatternP)'} 
                        stroke={activeHotspot?.id === 'pent-spa' ? '#B45309' : '#CBD5E1'} 
                        strokeWidth={activeHotspot?.id === 'pent-spa' ? 2.5 : 1.5}
                        filter={activeHotspot?.id === 'pent-spa' ? 'url(#goldRoomGlowP)' : undefined}
                      />
                      {/* Finnish Cedar Sauna & Jacuzzi */}
                      <g opacity="0.85">
                        <rect x="52" y="44" width="65" height="65" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
                        <line x1="52" y1="58" x2="117" y2="58" stroke="#D97706" strokeWidth="0.8" />
                        <line x1="52" y1="72" x2="117" y2="72" stroke="#D97706" strokeWidth="0.8" />
                        <line x1="52" y1="86" x2="117" y2="86" stroke="#D97706" strokeWidth="0.8" />
                        {/* Jacuzzi Whirlpool */}
                        <circle cx="155" cy="80" r="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
                        <circle cx="155" cy="80" r="16" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,2" />
                      </g>
                      <text x="122" y="175" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">ROYAL SPA & SAUNA</text>
                      <text x="122" y="192" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="700">20' - 0" × 14' - 0"</text>
                    </g>

                    <g fill="#0F172A">
                      <rect x="36" y="26" width="14" height="14" />
                      <rect x="194" y="26" width="14" height="14" />
                      <rect x="549" y="26" width="14" height="14" />
                      <rect x="790" y="26" width="14" height="14" />
                      <rect x="36" y="480" width="14" height="14" />
                      <rect x="194" y="480" width="14" height="14" />
                      <rect x="549" y="480" width="14" height="14" />
                      <rect x="790" y="480" width="14" height="14" />
                    </g>

                    <g transform="translate(760, 48)">
                      <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#B8860B" strokeWidth="1" opacity="0.9" />
                      <polygon points="0,-12 4,-2 0,0" fill="#B8860B" />
                      <polygon points="0,-12 -4,-2 0,0" fill="#0F172A" />
                      <text x="0" y="-14" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="900">N</text>
                    </g>

                    <g transform="translate(620, 480)" opacity="0.85">
                      <rect x="0" y="0" width="170" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                      <text x="85" y="11" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="800">AURA SKY VILLA • SHEET A-P01</text>
                      <text x="85" y="20" textAnchor="middle" fill="#64748B" fontSize="7" fontWeight="600">PENTHOUSE SUITE WITH POOL</text>
                    </g>
                  </svg>
                )}

              </div>

              {/* Render Room Hotspots pins with jewel-like luxury glass badges */}
              {currentUnit.hotspots.map((hs, idx) => {
                const isSelected = activeHotspot?.id === hs.id;
                return (
                  <div
                    key={hs.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectHotspot(hs.id);
                    }}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group/pin"
                  >
                    {/* Pulsing Target Ring for Active Selection */}
                    {isSelected && (
                      <div className="absolute -inset-2.5 rounded-full border-2 border-amber-500 animate-ping opacity-60 pointer-events-none" />
                    )}

                    {/* Jewel-Badge Pin */}
                    <div className={`relative px-2 py-1 rounded-full flex items-center gap-1.5 transition-all duration-300 shadow-md ${
                      isSelected 
                        ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white scale-110 shadow-amber-900/30 ring-2 ring-white ring-offset-2 ring-offset-amber-500' 
                        : 'bg-white/95 text-slate-800 border border-amber-400 hover:border-amber-600 hover:scale-105 hover:bg-amber-50'
                    }`}>
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                        isSelected ? 'bg-white text-amber-800' : 'bg-amber-100 text-amber-900'
                      }`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-bold tracking-tight whitespace-nowrap hidden sm:inline">
                        {hs.title.split(' ')[0]}
                      </span>
                      <Video className={`w-3 h-3 ${isSelected ? 'text-amber-200 animate-pulse' : 'text-amber-600'}`} />
                    </div>

                    {/* Refined Tooltip on Pin Hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/pin:flex flex-col items-center pointer-events-none whitespace-nowrap z-30 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-3 py-1.5 rounded-xl bg-slate-900/95 backdrop-blur-md text-white text-[11px] shadow-2xl border border-amber-400/50 flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          <span className="font-serif font-bold text-amber-200">{hs.title}</span>
                        </div>
                        <span className="text-[10px] text-slate-300 font-mono">{hs.dimensions}</span>
                      </div>
                      <div className="w-2 h-2 rotate-45 bg-slate-900/95 -mt-1 border-r border-b border-amber-400/50" />
                    </div>
                  </div>
                );
              })}

              {/* Click position marker in Edit Mode */}
              {isEditMode && clickCoords && (
                <div 
                  style={{ left: `${clickCoords.x}%`, top: `${clickCoords.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white animate-bounce shadow-lg ring-2 ring-white"
                >
                  <span className="font-bold text-xs">+</span>
                </div>
              )}
            </div>

            {/* Hotspot Builder Form (Shown when user clicks plan in Edit Mode) */}
            {isEditMode && clickCoords && (
              <div className="p-4 rounded-xl bg-white border border-amber-400 flex flex-col gap-3 shadow-lg animate-in fade-in duration-200">
                <div className="flex items-center justify-between text-amber-900 font-bold text-xs">
                  <span>Add New Hotspot at Coordinates ({clickCoords.x}%, {clickCoords.y}%)</span>
                  <button onClick={() => setClickCoords(null)} className="text-slate-400 hover:text-slate-800">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold uppercase">Room Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Private Home Cinema"
                      value={newHotspotTitle}
                      onChange={(e) => setNewHotspotTitle(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-slate-50 border border-slate-300 text-slate-900 text-xs mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold uppercase">Dimensions</label>
                    <input
                      type="text"
                      placeholder="e.g. 18 ft × 14 ft"
                      value={newHotspotDimensions}
                      onChange={(e) => setNewHotspotDimensions(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-slate-50 border border-slate-300 text-slate-900 text-xs mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-semibold uppercase">Specs (comma separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Acoustic Foam, 4K Laser"
                      value={newHotspotSpecs}
                      onChange={(e) => setNewHotspotSpecs(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-slate-50 border border-slate-300 text-slate-900 text-xs mt-1"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setClickCoords(null)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveNewHotspot}
                    className="px-4 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs shadow-xs"
                  >
                    Place Hotspot
                  </button>
                </div>
              </div>
            )}

            {/* Selected Hotspot Details Card — Magazine Quality Architectural Dossier */}
            {activeHotspot && (
              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-amber-200/90 grid grid-cols-1 md:grid-cols-12 gap-5 items-center shadow-md bg-gradient-to-br from-white via-[#FAF8F5] to-amber-50/40">
                
                {/* 3D Architectural Render Preview with Launch Tour Overlay */}
                <div 
                  onClick={() => {
                    const sceneIdx = scenes.findIndex(s => s.title === activeHotspot.title);
                    if (sceneIdx !== -1) setCurrentSceneIdx(sceneIdx);
                    setView360Modal(true);
                  }}
                  className="md:col-span-5 relative h-52 sm:h-56 rounded-2xl overflow-hidden border border-amber-200 group shadow-md cursor-pointer"
                >
                  <img
                    src={activeHotspot.renderUrl}
                    alt={activeHotspot.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle Gradient Shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/20" />

                  {/* Top Badge */}
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[10px] font-bold text-amber-900 uppercase shadow-sm border border-amber-200 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    <span>3D Architectural Specification</span>
                  </div>

                  {/* Bottom Hover CTA */}
                  <div className="absolute bottom-2.5 inset-x-2.5 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-between text-xs font-bold text-slate-900 border border-white/40 shadow-lg group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <span className="flex items-center gap-1.5 text-[11px]">
                      <Video className="w-3.5 h-3.5" />
                      <span>Launch 360° Virtual Walkthrough</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Hotspot Spec Details & Material Finishes */}
                <div className="md:col-span-7 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-amber-100 text-amber-900 border border-amber-300">
                          {activeHotspot.roomType}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          Selected Room Detail
                        </span>
                      </div>
                      <h4 className="font-serif text-xl font-bold text-slate-900 mt-0.5 tracking-wide">
                        {activeHotspot.title}
                      </h4>
                    </div>

                    {isEditMode && (
                      <button
                        onClick={() => deleteHotspot(currentUnit.id, activeHotspot.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs flex items-center gap-1 border border-rose-200"
                        title="Delete Hotspot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  {/* Dimensions Metric & Imperial */}
                  <div className="flex items-center gap-2 py-1 px-2.5 rounded-lg bg-amber-50/80 border border-amber-200/80 w-fit">
                    <Ruler className="w-3.5 h-3.5 text-amber-700" />
                    <span className="text-xs text-amber-950 font-bold font-mono">
                      Dimensions: {activeHotspot.dimensions}
                    </span>
                  </div>

                  {/* Bullet Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                    {activeHotspot.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-1.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Luxury Material Finishes Chips */}
                  <div className="mt-1 pt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Palette:</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] text-slate-700 font-semibold shadow-2xs">
                      ✨ Italian Marble
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] text-slate-700 font-semibold shadow-2xs">
                      🪵 Belgian Oak Parquet
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] text-slate-700 font-semibold shadow-2xs">
                      🪟 Acoustic Double Glaze
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] text-slate-700 font-semibold shadow-2xs">
                      💡 Lutron Smart Scenes
                    </span>
                  </div>

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* Truly Interactive 360-Degree Virtual Walkthrough Modal */}
      {view360Modal && (
        <div className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl border border-amber-300 overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <Rotate3d className="w-5 h-5 text-amber-600 animate-spin-slow" />
                <h3 className="font-serif font-bold text-slate-900 text-base">
                  360° Interactive Spatial Walkthrough — Unit {currentUnit.unitNumber} ({activeScene?.title})
                </h3>
              </div>
              <button
                onClick={() => setView360Modal(false)}
                className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Room Scene Switcher */}
            <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2 text-xs">
              {scenes.map((sc, sIdx) => (
                <button
                  key={sIdx}
                  onClick={() => {
                    setCurrentSceneIdx(sIdx);
                    setPanX(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    currentSceneIdx === sIdx
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {sc.title}
                </button>
              ))}
            </div>

            {/* Pannable 360 Viewport */}
            <div 
              onPointerDown={handlePointerDown360}
              onPointerMove={handlePointerMove360}
              onPointerUp={handlePointerUp360}
              className="relative w-full h-[460px] overflow-hidden bg-black flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            >
              <div
                style={{
                  transform: `translateX(${panX}px) scale(${zoomLevel})`,
                  transition: isDragging360.current ? 'none' : 'transform 0.2s ease-out'
                }}
                className="w-[1800px] h-full flex shrink-0"
              >
                <img
                  src={activeScene?.url}
                  alt={activeScene?.title}
                  className="w-[900px] h-full object-cover pointer-events-none"
                />
                <img
                  src={activeScene?.url}
                  alt={activeScene?.title}
                  className="w-[900px] h-full object-cover pointer-events-none"
                />
              </div>

              {/* Viewport Zoom Controls */}
              <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
                <button
                  onClick={() => setZoomLevel((z) => Math.min(2, z + 0.25))}
                  className="p-2 rounded-lg bg-black/60 text-white hover:bg-black/80 backdrop-blur-md shadow-md"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoomLevel((z) => Math.max(1, z - 0.25))}
                  className="p-2 rounded-lg bg-black/60 text-white hover:bg-black/80 backdrop-blur-md shadow-md"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Instructions */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200 glass-panel p-3 rounded-xl bg-black/70 backdrop-blur-md">
                <span>Hold & drag horizontally to rotate panorama</span>
                <span className="text-amber-300 font-bold">Ultra-HD 4K Spatial Interior</span>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
