import React, { useState } from 'react';
import { useProjectStore, type ActiveTab } from '../store/useProjectStore';
import { 
  Building2, 
  MapPin, 
  Edit3, 
  Download, 
  Compass, 
  Calculator, 
  Clock, 
  Menu, 
  X,
  PhoneCall
} from 'lucide-react';

interface NavbarProps {
  onOpenBlueprintModal: () => void;
  onOpenContactModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBlueprintModal, onOpenContactModal }) => {
  const { 
    metadata, 
    activeTab, 
    setActiveTab, 
    isEditMode, 
    toggleEditMode 
  } = useProjectStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { tab: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'masterplan', label: 'Master Plan', icon: <MapPin className="w-4 h-4" /> },
    { tab: 'apartments', label: 'Sky Residences', icon: <Building2 className="w-4 h-4" /> },
    { tab: 'calculator', label: 'EMI & Milestones', icon: <Calculator className="w-4 h-4" /> },
    { tab: 'timeline', label: 'Progress Log', icon: <Clock className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-amber-600/20 px-4 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand & Project Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 p-0.5 shadow-md shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#FFFFFF] rounded-[9px] flex items-center justify-center text-amber-700 font-serif font-black text-xl tracking-tighter">
              AE
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg md:text-xl font-bold tracking-wider gold-gradient-text uppercase">
                {metadata.name}
              </span>
              <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] uppercase font-semibold tracking-wider rounded bg-amber-500/15 text-amber-800 border border-amber-600/30">
                Vadodara
              </span>
            </div>
            <p className="text-[11px] text-slate-500 tracking-wide hidden md:block">
              Sevasi-Bhayli Main Road • RERA: {metadata.reraNumber.slice(0, 15)}...
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-amber-50/80 p-1 rounded-xl border border-amber-200/60 shadow-inner">
          {navItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => setActiveTab(item.tab)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 touch-target ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-sm shadow-amber-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls & CMS Mode Switch */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Edit Mode Toggle Switch */}
          <button
            onClick={toggleEditMode}
            title={isEditMode ? "Exit CMS Authoring Mode" : "Enter Interactive CMS Authoring Mode"}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide border transition-all duration-300 touch-target ${
              isEditMode 
                ? 'bg-amber-600 text-white border-amber-700 shadow-md shadow-amber-600/30'
                : 'bg-white text-amber-800 border-amber-300 hover:border-amber-500 shadow-sm'
            }`}
          >
            <Edit3 className={`w-3.5 h-3.5 ${isEditMode ? 'animate-pulse text-white' : 'text-amber-600'}`} />
            <span className="hidden sm:inline">{isEditMode ? 'Edit Mode ON' : 'Edit Mode'}</span>
            <span className="sm:hidden">{isEditMode ? 'ON' : 'Edit'}</span>
          </button>

          {/* Blueprint Manager Button */}
          <button
            onClick={onOpenBlueprintModal}
            title="Import, Export & Reset Blueprint Data"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white text-slate-700 hover:text-slate-900 border border-amber-200/80 hover:border-amber-400 text-xs font-semibold transition-all shadow-sm touch-target"
          >
            <Download className="w-3.5 h-3.5 text-amber-600" />
            <span>Blueprint</span>
          </button>

          {/* Schedule Tour CTA */}
          <button
            onClick={onOpenContactModal}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 hover:brightness-105 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md shadow-amber-600/25 touch-target"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Enquire</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white border border-amber-200 text-slate-700 touch-target shadow-sm"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-amber-200/60 flex flex-col gap-1.5 animate-in slide-in-from-top-3 duration-200">
          {navItems.map((item) => (
            <button
              key={item.tab}
              onClick={() => {
                setActiveTab(item.tab);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold tracking-wide w-full text-left touch-target ${
                activeTab === item.tab
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-amber-50'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}

          <div className="pt-2 border-t border-amber-100 flex gap-2">
            <button
              onClick={() => {
                onOpenBlueprintModal();
                setMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-white text-amber-800 border border-amber-300 text-xs font-bold shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Blueprint Data</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
