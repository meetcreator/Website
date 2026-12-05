import React from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { 
  Building, 
  Map, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  Award
} from 'lucide-react';

interface HeroSectionProps {
  onScrollToMasterPlan: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToMasterPlan }) => {
  const { setActiveTab } = useProjectStore();

  return (
    <section className="relative min-h-[85vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden px-4 py-12 lg:py-20">
      
      {/* Background Architectural Canvas & Luxury Light Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Aura Elegance Vadodara"
          className="w-full h-full object-cover object-center opacity-30 filter scale-105 transform motion-safe:animate-pulse duration-[12000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8F6F0] via-[#F8F6F0]/85 to-[#F8F6F0]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(212,175,55,0.22),rgba(255,255,255,0))]" />
      </div>

      {/* Floating Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* RERA & Location Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-amber-500/40 text-amber-900 text-xs sm:text-sm font-semibold mb-6 shadow-md shadow-amber-900/5 backdrop-blur-md animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span className="tracking-wide">Sevasi-Bhayli Corridor, Vadodara</span>
          <span className="text-amber-300">•</span>
          <span className="text-slate-600 font-mono text-[11px] sm:text-xs">GUJRERA Registered</span>
        </div>

        {/* Grand Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
          Sovereign Living, <br />
          <span className="gold-gradient-text italic font-normal">Architectural Mastery</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-slate-700 text-sm sm:text-lg font-normal leading-relaxed mb-8 tracking-wide">
          An unprecedented 18.5-acre private sanctuary offering 24 bespoke villa bungalow plots 
          and twin signature sky towers overlooking Vadodara’s most coveted residential expanse.
        </p>

        {/* View Switcher Quick Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12 w-full max-w-xl">
          <button
            onClick={() => {
              setActiveTab('masterplan');
              onScrollToMasterPlan();
            }}
            className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 text-white font-bold text-sm tracking-wide shadow-xl shadow-amber-600/30 hover:brightness-105 active:scale-95 transition-all touch-target"
          >
            <Map className="w-4 h-4 text-white" />
            <span>24 Bungalow Plots</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setActiveTab('apartments');
              onScrollToMasterPlan();
            }}
            className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-amber-900 font-bold text-sm tracking-wide border border-amber-300/80 hover:bg-amber-50/80 shadow-md shadow-amber-900/5 active:scale-95 transition-all touch-target"
          >
            <Building className="w-4 h-4 text-amber-600" />
            <span>Towers Alpha & Beta</span>
          </button>
        </div>

        {/* Key Architectural Highlights Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 w-full max-w-4xl text-left">
          
          <div className="glass-panel p-4 rounded-xl border border-amber-200/80 hover:border-amber-400 transition-all shadow-sm">
            <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Award className="w-4 h-4" />
              <span>Gated Estate</span>
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">18.5</div>
            <div className="text-xs text-slate-500 font-medium">Pristine Land Acres</div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-amber-200/80 hover:border-amber-400 transition-all shadow-sm">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Map className="w-4 h-4" />
              <span>Plot Inventory</span>
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">24</div>
            <div className="text-xs text-slate-500 font-medium">1,800 to 4,500 sq.ft</div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-amber-200/80 hover:border-amber-400 transition-all shadow-sm">
            <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Building className="w-4 h-4" />
              <span>Sky Towers</span>
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">12</div>
            <div className="text-xs text-slate-500 font-medium">Storeys • 3 & 4 BHK</div>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-amber-200/80 hover:border-amber-400 transition-all shadow-sm">
            <div className="flex items-center gap-2 text-blue-700 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>RERA Approved</span>
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">100%</div>
            <div className="text-xs text-slate-500 font-medium">Clear Title & Compliant</div>
          </div>

        </div>
      </div>
    </section>
  );
};
