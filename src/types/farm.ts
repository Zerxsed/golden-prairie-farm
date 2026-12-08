export type CropType = 'rice' | 'maize' | 'wheat';

export type GrowthStage = 'seedling' | 'growing' | 'mature' | 'harvest';

export type EquipmentType = 'tractor' | 'combine' | 'grainCart' | 'sprayer' | 'planter';

export interface FarmLocation {
  id: string;
  name: string;
  position: [number, number, number];
  description: string;
  purpose: string;
  contribution: string;
  agriculturalInfo: string;
  cropType?: CropType;
  color: string;
  highlightColor: string;
}

export interface FarmStats {
  totalArea: number;
  cropTypes: number;
  location: string;
  irrigationStatus: boolean;
  selectedCrop: CropType | null;
}

export interface IrrigationChannel {
  id: string;
  start: [number, number, number];
  end: [number, number, number];
  isActive: boolean;
  waterLevel: number;
}

export interface CropField {
  id: string;
  cropType: CropType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  growthStage: GrowthStage;
  rows: number;
  cols: number;
}

export interface Building {
  id: string;
  type: 'farmhouse' | 'barn' | 'silo' | 'waterPump' | 'storage';
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
}

export type ViewMode = 'explore' | 'presentation' | 'systems' | 'calendar';

export interface PanelData {
  location: FarmLocation | null;
  isOpen: boolean;
  selectedSystem: string | null;
}