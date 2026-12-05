import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Plot, ApartmentUnit, Hotspot, ProjectMetadata, ConstructionMilestone, PlotStatus } from '../types';
import { INITIAL_METADATA, INITIAL_PLOTS, INITIAL_APARTMENTS, INITIAL_TIMELINE } from '../data/initialData';

export type ActiveTab = 'masterplan' | 'apartments' | 'calculator' | 'timeline';

interface FilterState {
  status: PlotStatus | 'all';
  maxPrice: number;
  facing: string | 'all';
  searchQuery: string;
}

interface ProjectState {
  metadata: ProjectMetadata;
  plots: Plot[];
  apartments: ApartmentUnit[];
  timeline: ConstructionMilestone[];
  
  // UI & View State
  activeTab: ActiveTab;
  isEditMode: boolean;
  selectedPlotId: string | null;
  selectedUnitId: string | null;
  selectedHotspotId: string | null;
  isBottomSheetOpen: boolean;
  
  // Advanced Visual Controls
  sunlightHour: number; // 6 to 18
  filters: FilterState;
  
  // Actions
  setActiveTab: (tab: ActiveTab) => void;
  toggleEditMode: () => void;
  setEditMode: (enabled: boolean) => void;
  selectPlot: (plotId: string | null) => void;
  selectUnit: (unitId: string | null) => void;
  selectHotspot: (hotspotId: string | null) => void;
  closeBottomSheet: () => void;
  setSunlightHour: (hour: number) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  
  // CMS & Authoring Actions
  updatePlot: (plotId: string, updates: Partial<Plot>) => void;
  updatePlotDimensions: (plotId: string, width: number, length: number) => void;
  updatePlotCoordinates: (plotId: string, coordinates: [number, number][]) => void;
  updatePlotVertex: (plotId: string, vertexIndex: number, newX: number, newY: number) => void;
  updateUnit: (unitId: string, updates: Partial<ApartmentUnit>) => void;
  
  // Hotspot Builder
  addHotspotToUnit: (unitId: string, hotspot: Omit<Hotspot, 'id'>) => void;
  updateHotspot: (unitId: string, hotspotId: string, updates: Partial<Hotspot>) => void;
  deleteHotspot: (unitId: string, hotspotId: string) => void;
  
  // Blueprint Management
  exportBlueprint: () => string;
  importBlueprint: (jsonData: string) => boolean;
  resetToDefaultBlueprint: () => void;
}

const DEFAULT_FILTERS: FilterState = {
  status: 'all',
  maxPrice: 40000000,
  facing: 'all',
  searchQuery: '',
};

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      metadata: INITIAL_METADATA,
      plots: INITIAL_PLOTS,
      apartments: INITIAL_APARTMENTS,
      timeline: INITIAL_TIMELINE,

      activeTab: 'masterplan',
      isEditMode: false,
      selectedPlotId: 'P-01',
      selectedUnitId: 'ALPHA-701',
      selectedHotspotId: 'hs-1',
      isBottomSheetOpen: false,
      sunlightHour: 11,
      filters: DEFAULT_FILTERS,

      setActiveTab: (tab) => set({ activeTab: tab }),
      toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
      setEditMode: (enabled) => set({ isEditMode: enabled }),
      
      selectPlot: (plotId) => set({
        selectedPlotId: plotId,
        isBottomSheetOpen: !!plotId,
      }),

      selectUnit: (unitId) => set({
        selectedUnitId: unitId,
        isBottomSheetOpen: !!unitId,
      }),

      selectHotspot: (hotspotId) => set({ selectedHotspotId: hotspotId }),
      closeBottomSheet: () => set({ isBottomSheetOpen: false }),

      setSunlightHour: (hour) => set({ sunlightHour: hour }),
      
      setFilters: (newFilters) => set((state) => ({
        filters: { ...state.filters, ...newFilters }
      })),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      // Update Plot Details
      updatePlot: (plotId, updates) => set((state) => {
        const newPlots = state.plots.map((p) => {
          if (p.id !== plotId) return p;
          const merged = { ...p, ...updates };
          if (updates.dimensions) {
            const areaSqFt = updates.dimensions.width * updates.dimensions.length;
            merged.areaSqFt = areaSqFt;
            merged.areaSqYd = Math.round(areaSqFt / 9);
          }
          return merged;
        });
        return { plots: newPlots };
      }),

      updatePlotDimensions: (plotId, width, length) => set((state) => {
        const areaSqFt = width * length;
        const newPlots = state.plots.map((p) => {
          if (p.id !== plotId) return p;
          return {
            ...p,
            dimensions: { ...p.dimensions, width, length },
            areaSqFt,
            areaSqYd: Math.round(areaSqFt / 9),
            basePrice: areaSqFt * 7400,
          };
        });
        return { plots: newPlots };
      }),

      updatePlotCoordinates: (plotId, coordinates) => set((state) => {
        const newPlots = state.plots.map((p) => (p.id === plotId ? { ...p, coordinates } : p));
        return { plots: newPlots };
      }),

      // Update specific corner vertex of the SVG boundary polygon in Edit Mode
      updatePlotVertex: (plotId, vertexIndex, newX, newY) => set((state) => {
        const newPlots = state.plots.map((p) => {
          if (p.id !== plotId) return p;
          const points = p.svgPoints.split(' ').map((pt) => pt.split(',').map(Number));
          if (points[vertexIndex]) {
            points[vertexIndex] = [Math.round(newX), Math.round(newY)];
          }
          const newSvgPoints = points.map((pt) => `${pt[0]},${pt[1]}`).join(' ');

          // Recompute rough width & length from points bounding box
          const xs = points.map((pt) => pt[0]);
          const ys = points.map((pt) => pt[1]);
          const wPx = Math.max(...xs) - Math.min(...xs);
          const hPx = Math.max(...ys) - Math.min(...ys);
          // Scale ~ 1px ≈ 0.5 ft
          const width = Math.max(20, Math.round(wPx * 0.5));
          const length = Math.max(30, Math.round(hPx * 0.5));
          const areaSqFt = width * length;

          return {
            ...p,
            svgPoints: newSvgPoints,
            dimensions: { ...p.dimensions, width, length },
            areaSqFt,
            areaSqYd: Math.round(areaSqFt / 9),
            basePrice: areaSqFt * 7400,
          };
        });
        return { plots: newPlots };
      }),

      updateUnit: (unitId, updates) => set((state) => {
        const newApartments = state.apartments.map((u) => (u.id === unitId ? { ...u, ...updates } : u));
        return { apartments: newApartments };
      }),

      addHotspotToUnit: (unitId, hotspotData) => set((state) => {
        const newHotspot: Hotspot = {
          ...hotspotData,
          id: `hs-${Date.now()}`,
        };
        const newApartments = state.apartments.map((u) => {
          if (u.id !== unitId) return u;
          return {
            ...u,
            hotspots: [...u.hotspots, newHotspot],
          };
        });
        return { apartments: newApartments, selectedHotspotId: newHotspot.id };
      }),

      updateHotspot: (unitId, hotspotId, updates) => set((state) => {
        const newApartments = state.apartments.map((u) => {
          if (u.id !== unitId) return u;
          return {
            ...u,
            hotspots: u.hotspots.map((h) => (h.id === hotspotId ? { ...h, ...updates } : h)),
          };
        });
        return { apartments: newApartments };
      }),

      deleteHotspot: (unitId, hotspotId) => set((state) => {
        const newApartments = state.apartments.map((u) => {
          if (u.id !== unitId) return u;
          return {
            ...u,
            hotspots: u.hotspots.filter((h) => h.id !== hotspotId),
          };
        });
        return {
          apartments: newApartments,
          selectedHotspotId: state.selectedHotspotId === hotspotId ? null : state.selectedHotspotId,
        };
      }),

      exportBlueprint: () => {
        const state = get();
        const exportData = {
          metadata: state.metadata,
          plots: state.plots,
          apartments: state.apartments,
          timeline: state.timeline,
          exportedAt: new Date().toISOString(),
          version: '2.0.0-vadodara-luxury-light',
        };
        return JSON.stringify(exportData, null, 2);
      },

      importBlueprint: (jsonData: string) => {
        try {
          const parsed = JSON.parse(jsonData);
          if (parsed && Array.isArray(parsed.plots) && Array.isArray(parsed.apartments)) {
            set({
              metadata: parsed.metadata || INITIAL_METADATA,
              plots: parsed.plots,
              apartments: parsed.apartments,
              timeline: parsed.timeline || INITIAL_TIMELINE,
            });
            return true;
          }
          return false;
        } catch (e) {
          console.error('Failed to parse blueprint JSON:', e);
          return false;
        }
      },

      resetToDefaultBlueprint: () => {
        set({
          metadata: INITIAL_METADATA,
          plots: INITIAL_PLOTS,
          apartments: INITIAL_APARTMENTS,
          timeline: INITIAL_TIMELINE,
          selectedPlotId: 'P-01',
          selectedUnitId: 'ALPHA-701',
          selectedHotspotId: 'hs-1',
          filters: DEFAULT_FILTERS,
        });
      },
    }),
    {
      name: 'aura-elegance-estate-vadodara-storage-v3',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
