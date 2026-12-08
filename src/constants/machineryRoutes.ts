import type { EquipmentType } from '../types/farm';

export interface MachineryPathPoint {
  position: [number, number, number];
  waitTime?: number;
}

export interface MachineryRoute {
  id: string;
  name: string;
  equipmentType: EquipmentType;
  path: MachineryPathPoint[];
  loop: boolean;
  speed: number;
  color: string;
}

export const MACHINERY_ROUTES: MachineryRoute[] = [
  {
    id: 'harvest-rice-to-storage',
    name: 'Rice Harvest: West Basin → Grain Receiving',
    equipmentType: 'combine',
    path: [
      { position: [-82, 0, -31], waitTime: 1800 },
      { position: [-65, 0, -31] },
      { position: [-65, 0, -13] },
      { position: [-65, 0, 38] },
      { position: [-40, 0, 43] },
      { position: [40, 0, 49] },
      { position: [40, 0, 55], waitTime: 2600 },
    ],
    loop: true,
    speed: 8,
    color: '#C85B24',
  },
  {
    id: 'harvest-maize-to-storage',
    name: 'Maize Harvest: East Ridge → Grain Receiving',
    equipmentType: 'combine',
    path: [
      { position: [58, 0, -67], waitTime: 1800 },
      { position: [80, 0, -67] },
      { position: [80, 0, -13] },
      { position: [80, 0, 34] },
      { position: [58, 0, 43] },
      { position: [50, 0, 49] },
      { position: [50, 0, 55], waitTime: 2600 },
    ],
    loop: true,
    speed: 8,
    color: '#C85B24',
  },
  {
    id: 'planting-wheat',
    name: 'Wheat Planting: Fleet Yard → Central Prairie',
    equipmentType: 'tractor',
    path: [
      { position: [63, 0, 53], waitTime: 1200 },
      { position: [52, 0, 43] },
      { position: [0, 0, 43] },
      { position: [0, 0, 32] },
      { position: [0, 0, 16] },
      { position: [-17, 0, 16], waitTime: 2200 },
      { position: [0, 0, 16] },
      { position: [0, 0, 43] },
      { position: [52, 0, 43] },
    ],
    loop: true,
    speed: 6,
    color: '#3F7F3A',
  },
  {
    id: 'spraying-maize',
    name: 'Maize Spraying: Fleet Yard → East Ridge',
    equipmentType: 'sprayer',
    path: [
      { position: [87, 0, 52], waitTime: 1200 },
      { position: [72, 0, 43] },
      { position: [46, 0, 30] },
      { position: [46, 0, -13] },
      { position: [58, 0, -13] },
      { position: [80, 0, -13] },
      { position: [80, 0, -67], waitTime: 2200 },
      { position: [58, 0, -67], waitTime: 2200 },
      { position: [58, 0, -13] },
    ],
    loop: true,
    speed: 7,
    color: '#2C7F96',
  },
  {
    id: 'grain-cart-shuttle',
    name: 'Grain Cart Shuttle: Grain Receiving → East Ridge',
    equipmentType: 'grainCart',
    path: [
      { position: [40, 0, 55], waitTime: 1800 },
      { position: [50, 0, 49] },
      { position: [80, 0, 43] },
      { position: [80, 0, -13] },
      { position: [80, 0, -67], waitTime: 2600 },
      { position: [80, 0, -13] },
      { position: [80, 0, 43] },
      { position: [50, 0, 49] },
    ],
    loop: true,
    speed: 9,
    color: '#6C4A32',
  },
];
