import React from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { 
  Filter, 
  Sun, 
  Edit3, 
  Building, 
  Map
} from 'lucide-react';

interface MobileFloatingBarProps {
  onToggleFilterModal: () => void;
  onToggleSunlightModal: () => void;
}

export const MobileFloatingBar: React.FC<MobileFloatingBarProps> = ({
  onToggleFilterModal,
  onToggleSunlightModal,
}) => {
  const { 
    activeTab, 
    setActiveTab, 
    isEditMode, 
    toggleEditMode 
  } = useProjectStore();

  return (
    <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40">
      <div className="glass-panel p-2 rounded-2xl border border-amber-300/80 shadow-2xl flex items-center justify-around gap-1 bg-white/95 backdrop-blur-xl text-slate-800">
        
        {/* Toggle Filters */}
        <button
          onClick={onToggleFilterModal}
          className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-600 hover:text-amber-800 active:scale-95 transition-all touch-target"
        >
          <Filter className="w-5 h-5 text-amber-600 mb-0.5" />
          <span className="text-[10px] font-bold tracking-tight">Filters</span>
        </button>

        {/* Sunlight Simulation Trigger */}
        <button
          onClick={onToggleSunlightModal}
          className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-600 hover:text-amber-800 active:scale-95 transition-all touch-target"
        >
          <Sun className="w-5 h-5 text-amber-600 animate-spin-slow mb-0.5" />
          <span className="text-[10px] font-bold tracking-tight">Sunlight</span>
        </button>

        {/* View Switcher: Plots vs Towers */}
        <button
          onClick={() => setActiveTab(activeTab === 'masterplan' ? 'apartments' : 'masterplan')}
          className="flex flex-col items-center justify-center p-2 rounded-xl text-slate-600 hover:text-amber-800 active:scale-95 transition-all touch-target"
        >
          {activeTab === 'masterplan' ? (
            <Building className="w-5 h-5 text-amber-600 mb-0.5" />
          ) : (
            <Map className="w-5 h-5 text-amber-600 mb-0.5" />
          )}
          <span className="text-[10px] font-bold tracking-tight">
            {activeTab === 'masterplan' ? 'Towers' : 'Plots'}
          </span>
        </button>

        {/* Edit Mode Toggle Switch */}
        <button
          onClick={toggleEditMode}
          className={`flex flex-col items-center justify-center p-2 rounded-xl active:scale-95 transition-all touch-target ${
            isEditMode
              ? 'bg-amber-600 text-white font-bold shadow-sm'
              : 'text-slate-600 hover:text-amber-800'
          }`}
        >
          <Edit3 className={`w-5 h-5 mb-0.5 ${isEditMode ? 'text-white animate-pulse' : 'text-amber-600'}`} />
          <span className="text-[10px] font-bold tracking-tight">
            {isEditMode ? 'Editing' : 'Edit'}
          </span>
        </button>

      </div>
    </div>
  );
};
