import React, { useState, useRef } from 'react';
import { useProjectStore } from './store/useProjectStore';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MasterPlanView } from './components/MasterPlanView';
import { PlotDetailDrawer } from './components/PlotDetailDrawer';
import { ApartmentsView } from './components/ApartmentsView';
import { PaymentCalculator } from './components/PaymentCalculator';
import { SunlightSimulator } from './components/SunlightSimulator';
import { ConstructionTimeline } from './components/ConstructionTimeline';
import { BlueprintManagerModal } from './components/BlueprintManagerModal';
import { BookingModal } from './components/BookingModal';
import { MobileFloatingBar } from './components/MobileFloatingBar';
import { Plot } from './types';
import { 
  Building2, 
  MapPin, 
  PhoneCall, 
  Mail, 
  Compass, 
  X
} from 'lucide-react';

export function App() {
  const { 
    metadata, 
    activeTab, 
    setActiveTab, 
    selectedPlotId, 
    plots,
    filters,
    setFilters,
    resetFilters
  } = useProjectStore();

  const [isBlueprintModalOpen, setIsBlueprintModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedBookingPlot, setSelectedBookingPlot] = useState<Plot | null>(null);
  
  // Mobile popups triggered by floating control bar
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobileSunlightOpen, setIsMobileSunlightOpen] = useState(false);

  const masterPlanRef = useRef<HTMLDivElement>(null);

  const scrollToMasterPlan = () => {
    masterPlanRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenBooking = (plot?: Plot) => {
    setSelectedBookingPlot(plot || plots.find((p) => p.id === selectedPlotId) || null);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-slate-800 flex flex-col font-sans selection:bg-amber-500/25 selection:text-amber-950">
      
      {/* Top Navbar */}
      <Navbar
        onOpenBlueprintModal={() => setIsBlueprintModalOpen(true)}
        onOpenContactModal={() => handleOpenBooking()}
      />

      {/* Hero Showcase */}
      <HeroSection onScrollToMasterPlan={scrollToMasterPlan} />

      {/* Main Content Sections */}
      <main ref={masterPlanRef} className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
        
        {/* Navigation Tabs Bar */}
        <div className="flex items-center justify-between border-b border-amber-200/80 pb-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            <button
              onClick={() => setActiveTab('masterplan')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap touch-target flex items-center gap-2 ${
                activeTab === 'masterplan'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-600/25'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-amber-300 shadow-xs'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Bespoke Bungalow Plots (24)</span>
            </button>

            <button
              onClick={() => setActiveTab('apartments')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap touch-target flex items-center gap-2 ${
                activeTab === 'apartments'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-600/25'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-amber-300 shadow-xs'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Sky Towers Alpha & Beta</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap touch-target flex items-center gap-2 ${
                activeTab === 'calculator'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-600/25'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-amber-300 shadow-xs'
              }`}
            >
              <span>EMI & Milestones</span>
            </button>

            <button
              onClick={() => setActiveTab('timeline')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all whitespace-nowrap touch-target flex items-center gap-2 ${
                activeTab === 'timeline'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-md shadow-amber-600/25'
                  : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-amber-300 shadow-xs'
              }`}
            >
              <span>Progress Log</span>
            </button>
          </div>
        </div>

        {/* Section View Routing */}
        {activeTab === 'masterplan' && (
          <div className="flex flex-col gap-10 animate-in fade-in duration-300">
            <MasterPlanView />
            <SunlightSimulator />
          </div>
        )}

        {activeTab === 'apartments' && (
          <div className="animate-in fade-in duration-300">
            <ApartmentsView />
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="animate-in fade-in duration-300">
            <PaymentCalculator />
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="animate-in fade-in duration-300">
            <ConstructionTimeline />
          </div>
        )}

      </main>

      {/* Slide-out Drawer / Mobile Bottom Sheet for Plot Details */}
      <PlotDetailDrawer onOpenBookingModal={(plot) => handleOpenBooking(plot)} />

      {/* Blueprint Manager Modal (Import / Export / Reset) */}
      <BlueprintManagerModal
        isOpen={isBlueprintModalOpen}
        onClose={() => setIsBlueprintModalOpen(false)}
      />

      {/* Booking / Private Tour Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        plot={selectedBookingPlot}
      />

      {/* Mobile Floating Sticky Bar */}
      <MobileFloatingBar
        onToggleFilterModal={() => setIsMobileFilterOpen(true)}
        onToggleSunlightModal={() => setIsMobileSunlightOpen(true)}
      />

      {/* Mobile Filter Modal Sheet */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 text-slate-800">
          <div className="w-full max-w-md bg-white p-5 rounded-2xl border border-amber-300 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900 text-sm">Filter Plots</span>
              <button onClick={() => setIsMobileFilterOpen(false)} className="text-slate-400 hover:text-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Status</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['all', 'available', 'reserved', 'booked'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilters({ status: st })}
                    className={`py-1.5 rounded-lg text-xs capitalize font-bold ${
                      filters.status === st ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-500 font-bold block mb-1">Facing</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['all', 'East', 'North', 'West'] as const).map((fc) => (
                  <button
                    key={fc}
                    onClick={() => setFilters({ facing: fc })}
                    className={`py-1.5 rounded-lg text-xs font-bold ${
                      filters.facing === fc ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {fc}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  resetFilters();
                  setIsMobileFilterOpen(false);
                }}
                className="flex-1 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2 rounded-xl bg-amber-600 text-white font-bold text-xs shadow-xs"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sunlight Modal */}
      {isMobileSunlightOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 text-slate-800">
          <div className="w-full max-w-lg bg-white p-5 rounded-2xl border border-amber-300 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900 text-sm">Sunlight & Vastu Simulator</span>
              <button onClick={() => setIsMobileSunlightOpen(false)} className="text-slate-400 hover:text-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <SunlightSimulator />
          </div>
        </div>
      )}

      {/* Luxury Real Estate Footer in Light Mode */}
      <footer className="mt-20 border-t border-amber-300/60 bg-white py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-600 text-white font-serif font-black flex items-center justify-center text-sm shadow-xs">
                AE
              </div>
              <span className="font-serif font-bold text-slate-900 text-base gold-gradient-text uppercase">
                {metadata.name}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600 font-medium">
              A private sovereign enclave crafted for discerning families. Seamlessly integrating ancient Vastu Shastra principles with modern cantilever architecture.
            </p>
            <div className="text-[10px] text-amber-800 font-mono font-bold">
              GUJRERA: {metadata.reraNumber}
            </div>
          </div>

          {/* Location & Experience Centre */}
          <div className="flex flex-col gap-2">
            <span className="text-slate-900 font-bold uppercase tracking-wider text-xs">Site Experience Gallery</span>
            <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
              {metadata.location},<br />
              Sevasi-Bhayli Main Road,<br />
              Vadodara, Gujarat {metadata.pincode}
            </p>
            <div className="text-[11px] text-slate-500 font-medium mt-1">
              Adjacent to Vasna-Bhayli Green Canal
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-col gap-2">
            <span className="text-slate-900 font-bold uppercase tracking-wider text-xs">Development Dossier</span>
            <div className="text-[11px] space-y-1 font-medium text-slate-600">
              <div>Site Area: <strong className="text-slate-900">18.5 Acres</strong></div>
              <div>Bespoke Plots: <strong className="text-slate-900">24 Private Sanctuaries</strong></div>
              <div>Towers: <strong className="text-slate-900">Alpha & Beta (12 Storeys)</strong></div>
              <div>Target Handover: <strong className="text-slate-900">{metadata.handoverDate}</strong></div>
            </div>
          </div>

          {/* Contact Advisory */}
          <div className="flex flex-col gap-3">
            <span className="text-slate-900 font-bold uppercase tracking-wider text-xs">Private Wealth Desk</span>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <PhoneCall className="w-3.5 h-3.5 text-amber-700" />
                <span>+91 (0265) 289-AURA / +91 98790 00000</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Mail className="w-3.5 h-3.5 text-amber-700" />
                <span>concierge@auraelegance.in</span>
              </div>
            </div>

            <button
              onClick={() => handleOpenBooking()}
              className="mt-2 py-2 px-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold hover:bg-amber-100 text-center shadow-xs transition-colors"
            >
              Request Confidential Presentation
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} {metadata.name}. All Architectural Renderings & Blueprint Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>RERA Registered Project</span>
            <span>Sevasi-Bhayli Zone III Seismic Compliant</span>
            <span>Indian Green Building Council (IGBC) Platinum Pre-Certified</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
