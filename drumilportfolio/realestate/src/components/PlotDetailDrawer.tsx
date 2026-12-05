import React, { useState } from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { Plot, PlotStatus, FacingDirection } from '../types';
import { formatCurrencyINR, formatNumberINR, calculateEMI, getStatusColor } from '../utils/formatters';
import { 
  X, 
  CheckCircle2, 
  Compass, 
  Download, 
  PhoneCall, 
  Edit3, 
  Maximize2, 
  Sparkles, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface PlotDetailDrawerProps {
  onOpenBookingModal: (plot: Plot) => void;
}

export const PlotDetailDrawer: React.FC<PlotDetailDrawerProps> = ({ onOpenBookingModal }) => {
  const { 
    plots, 
    selectedPlotId, 
    isEditMode, 
    updatePlot, 
    updatePlotDimensions,
    isBottomSheetOpen,
    closeBottomSheet 
  } = useProjectStore();

  const [isMobileCollapsed, setIsMobileCollapsed] = useState(false);
  const [showBrochureSuccess, setShowBrochureSuccess] = useState(false);

  const plot = plots.find((p) => p.id === selectedPlotId);
  if (!plot) return null;

  const statusStyle = getStatusColor(plot.status);
  const emiPreview = calculateEMI(plot.basePrice * 0.8);

  const stampDuty = Math.round(plot.basePrice * 0.049);
  const registrationFee = Math.round(plot.basePrice * 0.01);
  const maintenanceDeposit = Math.round(plot.areaSqFt * 150);
  const totalEstimatedCost = plot.basePrice + stampDuty + registrationFee + maintenanceDeposit;

  const handleDownloadBrochure = () => {
    setShowBrochureSuccess(true);
    setTimeout(() => {
      const dossierContent = `=====================================================
AURA ELEGANCE & ESTATE — VADODARA, GUJARAT
OFFICIAL ARCHITECTURAL DOSSIER & SPECIFICATION
=====================================================
Plot Identifier: ${plot.id} — ${plot.name}
RERA Registration: PR/GJ/VADODARA/VADODARA/Others/RAA09876/121024
Location: Sevasi-Bhayli Main Road, Vadodara, Gujarat 391410

TECHNICAL SPECIFICATIONS:
- Super Built-up Area: ${plot.areaSqFt} Sq.Ft. (${plot.areaSqYd} Sq. Yards)
- Plot Dimensions: ${plot.dimensions.width} ft (Frontage) × ${plot.dimensions.length} ft (Depth)
- Facing Direction: ${plot.facing}
- Vastu Shastra Compliance Score: ${plot.vastuScore}%
- Current Inventory Status: ${plot.status.toUpperCase()}

COMMERCIAL SUMMARY:
- Base Plot Consideration: ${formatCurrencyINR(plot.basePrice)} (₹${formatNumberINR(plot.basePrice)})
- Estimated Stamp Duty (4.9%): ${formatCurrencyINR(stampDuty)}
- Registration Charges (1.0%): ${formatCurrencyINR(registrationFee)}
- Infrastructure & Sinking Corpus: ${formatCurrencyINR(maintenanceDeposit)}
- Total Estimated Land Commitment: ${formatCurrencyINR(totalEstimatedCost)}

FINANCIAL ASSISTANCE:
- Indicative 20-Year Home Loan EMI (80% Loan @ 8.5% p.a.): ${formatCurrencyINR(emiPreview.monthlyEmi)} / month

ESTATE AMENITIES:
- 15,000 sq.ft Club Aura with heated Olympic pool
- Underground cabling, 24/7 solar perimeter security
- 40-ft royal central palm-lined boulevard
- High-efficiency rainwater percolation & 100% Vastu alignment

Date Generated: ${new Date().toLocaleDateString('en-IN')}
Aura Elegance & Estate Architectural Advisory Board
=====================================================`;

      const blob = new Blob([dossierContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Aura_Elegance_Vadodara_${plot.id}_Dossier.txt`;
      link.click();
      URL.revokeObjectURL(url);
      setShowBrochureSuccess(false);
    }, 700);
  };

  // Vastu Compass Directions mapping
  const getVastuDirectionName = (facing: string) => {
    switch (facing) {
      case 'East': return 'Indra Sthana (East) — Promotes Prosperity & Vitality';
      case 'North': return 'Kubera Sthana (North) — Magnet for Wealth & Abundance';
      case 'North-East': return 'Ishanya Kona (North-East) — Divine Supreme Energy';
      case 'West': return 'Varuna Sthana (West) — Stability & Name Recognition';
      default: return 'Auspicious Aligned Orientation';
    }
  };

  return (
    <>
      {isBottomSheetOpen && (
        <div 
          onClick={closeBottomSheet}
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Drawer: Slide-over on Desktop, Swipeable Bottom Sheet on Mobile */}
      <div 
        className={`fixed z-50 transition-all duration-300 ease-in-out
          lg:top-20 lg:right-6 lg:bottom-6 lg:w-[440px] lg:rounded-3xl
          bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl
          bg-white/95 backdrop-blur-2xl border border-amber-300 shadow-2xl flex flex-col overflow-hidden text-slate-800
          ${isBottomSheetOpen ? 'translate-y-0 opacity-100' : 'translate-y-full lg:translate-y-0 lg:translate-x-full opacity-0 pointer-events-none'}
        `}
      >
        
        {/* Mobile Drag Handle */}
        <div 
          onClick={() => setIsMobileCollapsed(!isMobileCollapsed)}
          className="lg:hidden w-full py-2.5 flex items-center justify-center cursor-pointer border-b border-slate-100"
        >
          <div className="w-12 h-1.5 rounded-full bg-slate-300 hover:bg-amber-500 transition-colors" />
        </div>

        {/* Header Bar */}
        <div className="p-4 sm:p-5 border-b border-amber-100 flex items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400 flex items-center justify-center text-amber-800 font-serif font-black text-sm">
              {plot.id}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900">
                  {plot.name}
                </h3>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {plot.areaSqFt} sq.ft • {plot.areaSqYd} sq.yd
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${statusStyle.bg} ${statusStyle.text} border ${statusStyle.border}`}>
              {plot.status}
            </span>
            <button
              onClick={closeBottomSheet}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 touch-target flex items-center justify-center"
              aria-label="Close plot details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4 text-slate-700 text-xs">
          
          {/* Edit Mode Notification Banner */}
          {isEditMode && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-400 text-amber-900">
              <div className="flex items-center gap-1.5 font-bold text-xs mb-1">
                <Edit3 className="w-3.5 h-3.5 text-amber-600" />
                <span>Interactive CMS Editor Active</span>
              </div>
              <p className="text-[11px] text-amber-800">
                You can directly edit dimensions, status, and pricing. Saved automatically in LocalStorage.
              </p>
            </div>
          )}

          {/* Price & Commercial Highlight Card in Light Gold */}
          <div className="glass-panel-gold p-4 rounded-2xl border border-amber-300 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[11px] text-amber-900 uppercase tracking-widest font-bold block mb-0.5">
                Base Investment Consideration
              </span>
              {isEditMode ? (
                <div className="flex items-center gap-1">
                  <span className="text-amber-800 font-bold text-base">₹</span>
                  <input
                    type="number"
                    value={plot.basePrice}
                    onChange={(e) => updatePlot(plot.id, { basePrice: Number(e.target.value) })}
                    className="w-36 px-2 py-1 rounded bg-white border border-amber-400 text-slate-900 font-mono text-sm shadow-inner"
                  />
                </div>
              ) : (
                <div className="text-2xl sm:text-3xl font-serif font-black text-amber-900">
                  {formatCurrencyINR(plot.basePrice)}
                </div>
              )}
              <div className="text-[11px] text-slate-600 mt-1 font-medium">
                ≈ ₹{Math.round(plot.basePrice / plot.areaSqFt)} / sq.ft rate
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase text-slate-500 font-medium block">Est. Monthly EMI</span>
              <span className="text-sm sm:text-base font-bold text-slate-900 font-mono">
                {formatCurrencyINR(emiPreview.monthlyEmi)}
              </span>
              <span className="text-[10px] text-slate-500 block">@ 8.5% for 20 yrs</span>
            </div>
          </div>

          {/* 2D Live Boundary Geometry Layout Diagram */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 shadow-xs flex flex-col gap-2">
            <div className="flex items-center justify-between text-slate-900 font-bold">
              <span>2D Boundary Geometry & Survey Limits</span>
              <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
            </div>

            {/* SVG Plot Footprint Diagram */}
            <div className="w-full h-28 bg-white rounded-lg border border-slate-200 p-2 flex items-center justify-center relative">
              <svg viewBox="0 0 240 100" className="w-full h-full">
                {/* Boundary box */}
                <rect x="40" y="20" width="160" height="60" fill="#FAF8F5" stroke="#B8860B" strokeWidth="2" strokeDasharray="4,2" />
                
                {/* Dimension labels on 4 edges */}
                <text x="120" y="14" textAnchor="middle" fill="#78350F" fontSize="8" fontWeight="bold">
                  NORTH: {plot.dimensions.width} FT
                </text>
                <text x="120" y="92" textAnchor="middle" fill="#78350F" fontSize="8" fontWeight="bold">
                  SOUTH (Boulevard): {plot.dimensions.width} FT
                </text>
                <text x="16" y="52" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="bold" transform="rotate(-90 16 52)">
                  WEST: {plot.dimensions.length} FT
                </text>
                <text x="224" y="52" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="bold" transform="rotate(90 224 52)">
                  EAST: {plot.dimensions.length} FT
                </text>

                {/* Plot ID Center */}
                <circle cx="120" cy="50" r="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
                <text x="120" y="54" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="bold" fontFamily="Cinzel, serif">
                  {plot.id}
                </text>
              </svg>
            </div>
          </div>

          {/* Plot Dimensions & Area Numeric Editor */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-xs">
            {isEditMode ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-500 font-semibold uppercase">Width (ft)</label>
                  <input
                    type="number"
                    value={plot.dimensions.width}
                    onChange={(e) => updatePlotDimensions(plot.id, Number(e.target.value), plot.dimensions.length)}
                    className="w-full px-2 py-1.5 rounded bg-slate-50 border border-slate-300 text-slate-900 text-xs mt-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 font-semibold uppercase">Length (ft)</label>
                  <input
                    type="number"
                    value={plot.dimensions.length}
                    onChange={(e) => updatePlotDimensions(plot.id, plot.dimensions.width, Number(e.target.value))}
                    className="w-full px-2 py-1.5 rounded bg-slate-50 border border-slate-300 text-slate-900 text-xs mt-1"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-[10px] text-slate-500 uppercase font-medium">Frontage Width</div>
                  <div className="text-sm font-bold text-slate-900">{plot.dimensions.width} ft</div>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-[10px] text-slate-500 uppercase font-medium">Site Depth</div>
                  <div className="text-sm font-bold text-slate-900">{plot.dimensions.length} ft</div>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-[10px] text-slate-500 uppercase font-medium">Area (Sq.Yards)</div>
                  <div className="text-sm font-bold text-amber-800">{plot.areaSqYd}</div>
                </div>
              </div>
            )}
          </div>

          {/* Vastu Shastra Orientation Wheel & Rating */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-col gap-2 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-300 text-amber-700">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Vedic Vastu Shastra Orientation</div>
                  <div className="text-slate-500 text-[11px] font-medium">{plot.facing} Entrance</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold text-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>{plot.vastuScore}% Score</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100 leading-relaxed font-medium">
              {getVastuDirectionName(plot.facing)}
            </div>

            {isEditMode && (
              <div className="flex items-center gap-2 pt-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase">Change Facing:</label>
                <select
                  value={plot.facing}
                  onChange={(e) => updatePlot(plot.id, { facing: e.target.value as FacingDirection })}
                  className="px-2 py-1 rounded bg-white border border-slate-300 text-slate-900 text-xs font-medium"
                >
                  <option value="East">East</option>
                  <option value="North">North</option>
                  <option value="North-East">North-East</option>
                  <option value="West">West</option>
                  <option value="South">South</option>
                </select>
              </div>
            )}
          </div>

          {/* Status Switcher in Edit Mode */}
          {isEditMode && (
            <div className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-xs">
              <label className="text-[10px] text-slate-500 font-bold uppercase block mb-1.5">Change Inventory Status</label>
              <div className="grid grid-cols-3 gap-2">
                {(['available', 'reserved', 'booked'] as PlotStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => updatePlot(plot.id, { status: st })}
                    className={`py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                      plot.status === st
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Badges */}
          <div>
            <div className="text-[11px] text-slate-500 uppercase font-bold mb-2">Exclusive Plot Privileges</div>
            <div className="flex flex-wrap gap-1.5">
              {plot.badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-300 text-[11px] font-semibold flex items-center gap-1"
                >
                  <ShieldCheck className="w-3 h-3 text-amber-700" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Detailed Financial Breakdown */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2 text-[11px] shadow-xs">
            <div className="text-slate-900 font-bold mb-1 text-xs">Statutory Cost Estimation (Gujarat)</div>
            <div className="flex justify-between text-slate-600 font-medium">
              <span>Base Plot Consideration</span>
              <span className="font-mono text-slate-900 font-bold">{formatCurrencyINR(plot.basePrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600 font-medium">
              <span>Stamp Duty (est. 4.9%)</span>
              <span className="font-mono text-slate-900 font-bold">{formatCurrencyINR(stampDuty)}</span>
            </div>
            <div className="flex justify-between text-slate-600 font-medium">
              <span>Registration & Legal (est. 1%)</span>
              <span className="font-mono text-slate-900 font-bold">{formatCurrencyINR(registrationFee)}</span>
            </div>
            <div className="flex justify-between text-slate-600 font-medium">
              <span>Infrastructure Maintenance Corpus</span>
              <span className="font-mono text-slate-900 font-bold">{formatCurrencyINR(maintenanceDeposit)}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-amber-900 text-xs">
              <span>Total Estimated Land Commitment</span>
              <span className="font-mono">{formatCurrencyINR(totalEstimatedCost)}</span>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-white flex items-center gap-2">
          
          <button
            onClick={handleDownloadBrochure}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl bg-slate-50 text-amber-900 border border-amber-300 hover:bg-amber-50 text-xs font-bold transition-all shadow-xs touch-target"
          >
            {showBrochureSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Dossier Saved</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-amber-700" />
                <span>PDF Brochure</span>
              </>
            )}
          </button>

          <button
            onClick={() => onOpenBookingModal(plot)}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:brightness-105 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-600/25 touch-target"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Reserve Plot</span>
          </button>

        </div>

      </div>
    </>
  );
};
