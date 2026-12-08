import { create } from 'zustand';
import type { FarmLocation, CropField, Building, IrrigationChannel, GrowthStage, ViewMode, CameraState, PanelData, CropType } from '../types/farm';
import {
  DEFAULT_CAMERA,
  FARM_LOCATIONS,
  CROP_FIELDS,
  BUILDINGS,
  IRRIGATION_CHANNELS,
  FARM_STATS,
} from '../constants/farmData';

// Read initial view mode from URL
function getInitialViewMode(): ViewMode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    if (mode === 'presentation' || mode === 'systems' || mode === 'explore') {
      return mode;
    }
  }
  return 'explore';
}

interface FarmStore {
  // Locations
  locations: FarmLocation[];
  selectedLocation: FarmLocation | null;
  setSelectedLocation: (location: FarmLocation | null) => void;
  highlightLocation: (locationId: string | null) => void;

  // Crop Fields
  cropFields: CropField[];
  growthStage: GrowthStage;
  setGrowthStage: (stage: GrowthStage) => void;
  setCropGrowthStage: (cropType: CropType, stage: GrowthStage) => void;

  // Buildings
  buildings: Building[];

  // Irrigation
  irrigationChannels: IrrigationChannel[];
  irrigationActive: boolean;
  toggleIrrigation: () => void;
  setIrrigationChannelActive: (id: string, active: boolean) => void;

  // Camera & View
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  cameraState: CameraState;
  setCameraState: (state: Partial<CameraState>) => void;
  resetCamera: () => void;

  // Panel
  panelData: PanelData;
  openPanel: (location: FarmLocation) => void;
  closePanel: () => void;
  setSelectedSystem: (system: string | null) => void;

  // Stats
  stats: typeof FARM_STATS;
  updateStats: (updates: Partial<typeof FARM_STATS>) => void;

  // Animation
  isAnimating: boolean;
  setIsAnimating: (animating: boolean) => void;
}

const DEFAULT_CAMERA_STATE: CameraState = {
  position: [...DEFAULT_CAMERA.position],
  target: [...DEFAULT_CAMERA.target],
  zoom: 1,
};

export const useFarmStore = create<FarmStore>((set) => ({
  // Locations
  locations: FARM_LOCATIONS,
  selectedLocation: null,
  setSelectedLocation: (location) => set({ selectedLocation: location }),
  highlightLocation: (locationId) =>
    set((state) => ({
      locations: state.locations.map((loc) =>
        loc.id === locationId ? { ...loc, isHighlighted: true } : { ...loc, isHighlighted: false }
      ),
    })),

  // Crop Fields
  cropFields: CROP_FIELDS,
  growthStage: 'mature',
  setGrowthStage: (stage) =>
    set((state) => ({
      growthStage: stage,
      cropFields: state.cropFields.map((field) => ({ ...field, growthStage: stage })),
    })),
  setCropGrowthStage: (cropType, stage) =>
    set((state) => ({
      cropFields: state.cropFields.map((field) =>
        field.cropType === cropType ? { ...field, growthStage: stage } : field
      ),
    })),

  // Buildings
  buildings: BUILDINGS,

  // Irrigation
  irrigationChannels: IRRIGATION_CHANNELS,
  irrigationActive: true,
  toggleIrrigation: () =>
    set((state) => ({
      irrigationActive: !state.irrigationActive,
      irrigationChannels: state.irrigationChannels.map((ch) => ({
        ...ch,
        isActive: !state.irrigationActive,
        waterLevel: !state.irrigationActive ? 1 : 0,
      })),
      stats: { ...state.stats, irrigationStatus: !state.irrigationActive },
    })),
  setIrrigationChannelActive: (id, active) =>
    set((state) => ({
      irrigationChannels: state.irrigationChannels.map((ch) =>
        ch.id === id ? { ...ch, isActive: active, waterLevel: active ? 1 : 0 } : ch
      ),
    })),

  // Camera & View
  viewMode: getInitialViewMode(),
  setViewMode: (mode) => {
    set({ viewMode: mode });
    // Update URL without reload
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', mode);
      window.history.replaceState({}, '', url);
    }
  },
  cameraState: DEFAULT_CAMERA_STATE,
  setCameraState: (stateUpdate) =>
    set((state) => ({
      cameraState: { ...state.cameraState, ...stateUpdate },
    })),
  resetCamera: () =>
    set({
      cameraState: {
        ...DEFAULT_CAMERA_STATE,
        position: [...DEFAULT_CAMERA_STATE.position],
        target: [...DEFAULT_CAMERA_STATE.target],
      },
    }),

  // Panel
  panelData: { location: null, isOpen: false, selectedSystem: null },
  openPanel: (location) =>
    set({
      panelData: { location, isOpen: true, selectedSystem: null },
      selectedLocation: location,
    }),
  closePanel: () =>
    set({
      panelData: { location: null, isOpen: false, selectedSystem: null },
      selectedLocation: null,
    }),
  setSelectedSystem: (system) =>
    set((state) => ({
      panelData: { ...state.panelData, selectedSystem: system },
    })),

  // Stats
  stats: FARM_STATS,
  updateStats: (updates) =>
    set((state) => ({
      stats: { ...state.stats, ...updates },
    })),

  // Animation
  isAnimating: false,
  setIsAnimating: (animating) => set({ isAnimating: animating }),
}));
