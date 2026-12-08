import type {
  FarmLocation,
  CropField,
  Building,
  IrrigationChannel,
  EquipmentType,
} from '../types/farm';

/**
 * The redesigned Golden Prairie property is organized as a working farm
 * campus rather than a symmetrical display grid. Production fields occupy
 * the northern half, while the residence, grain handling, maintenance, and
 * equipment functions share a broad southern arrival zone.
 */
export const FARM_LOCATIONS: FarmLocation[] = [
  {
    id: 'rice-production',
    name: 'West Basin Rice Terraces',
    position: [-65, 0, -10],
    description:
      'Four irrigated rice terraces sit beside the west reservoir. Shared levees, a controlled inlet manifold, and a dedicated harvest lane keep water and machinery separated.',
    purpose: 'Water-efficient rice production in the farm’s lowest field district',
    contribution:
      'Produces approximately 1,150 metric tons of rice annually while returning tailwater to the central reservoir for reuse.',
    agriculturalInfo:
      'Laser-leveled plots are flooded to a recommended depth of 5–10 cm. Each terrace has independent inlet and drain structures, allowing the farmer to stagger planting and drain individual plots after harvest.',
    cropType: 'rice',
    color: '#2E7D32',
    highlightColor: '#7BC47F',
  },
  {
    id: 'maize-production',
    name: 'East Ridge Maize Block',
    position: [78, 0, -46],
    description:
      'Four large maize fields occupy the east ridge. A central headland, contour lanes, and a dedicated grain-cart route support precise planting, spraying, and harvest operations.',
    purpose: 'High-yield maize production for grain and local livestock feed',
    contribution:
      'Annual yield of approximately 1,500 metric tons, with wheat following maize in rotation to improve soil structure and break pest cycles.',
    agriculturalInfo:
      'GPS-guided planting maintains consistent 75 cm rows. The ridge fields are managed with reduced tillage and cover crops between maize cycles, while broad headlands prevent turns at the field edges.',
    cropType: 'maize',
    color: '#D88922',
    highlightColor: '#F5BE62',
  },
  {
    id: 'wheat-production',
    name: 'Central Prairie Wheat Fields',
    position: [0, 0, 16],
    description:
      'Six rectangular wheat fields fill the central prairie on the south side of the main irrigation canal. Two field blocks are separated by a central access lane, with shelterbelts and independent alleys protecting the plots from prairie winds.',
    purpose: 'Winter wheat production and rotational ground cover',
    contribution:
      'Produces approximately 900 metric tons of milling-quality wheat annually. Straw is collected for bedding and returned to the soil as organic matter.',
    agriculturalInfo:
      'The central block follows a rice–maize–wheat rotation. Rolling access lanes connect every plot without crossing standing crop, reducing compaction and giving teachers clear examples of planned crop sequencing.',
    cropType: 'wheat',
    color: '#C99824',
    highlightColor: '#F0CC72',
  },
  {
    id: 'irrigation-system',
    name: 'Reservoir & Irrigation Control',
    position: [-104, 0, -17],
    description:
      'A spring-fed western reservoir feeds the north production boulevard through a metered canal. Branch gates distribute water to the rice terraces, maize block, and central wheat rotation lanes.',
    purpose: 'Measured water delivery, drainage, and tailwater recovery',
    contribution:
      'Delivers 2.5 billion gallons annually. Automated gates and reusable tailwater reduce irrigation demand by roughly 30 percent.',
    agriculturalInfo:
      'The pump house meters water before it enters the canal. Open lined sections make flow visible, while narrower field laterals distribute water evenly without disrupting machinery.',
    color: '#237E9E',
    highlightColor: '#67C7E4',
  },
  {
    id: 'farmhouse-management',
    name: 'Farmstead & Management Yard',
    position: [-52, 0, 57],
    description:
      'The farmstead combines a welcoming residence, red timber barn, shaded yard, and management offices. It anchors the southern arrival zone and gives visitors a clear view of daily operations.',
    purpose: 'Administration, staff support, and the operational heart of the farm',
    contribution:
      'Coordinates field plans, maintenance, visitor access, and daily safety briefings for the full-time farm team.',
    agriculturalInfo:
      'The office includes yield-monitor displays, weather station feeds, irrigation controls, and a large planning wall used for crop rotation and classroom demonstrations.',
    color: '#8A3F35',
    highlightColor: '#C97A68',
  },
  {
    id: 'agricultural-storage',
    name: 'Grain Receiving Campus',
    position: [39, 0, 55],
    description:
      'Three galvanized silos and a covered transfer shed form a dedicated grain campus between the farmstead and machinery yard. Trucks unload on a broad apron without crossing crop traffic.',
    purpose: 'Grain receiving, drying, storage, and dispatch',
    contribution:
      'Provides flexible storage so grain can be marketed over time while maintaining quality and avoiding harvest bottlenecks.',
    agriculturalInfo:
      'The silos include level sensors, aeration fans, temperature probes, and a covered loading auger. The adjacent transfer shed protects the intake conveyor from weather.',
    color: '#697A7F',
    highlightColor: '#B0BEC5',
  },
  {
    id: 'equipment-machinery',
    name: 'Fleet Yard & Workshop',
    position: [79, 0, 59],
    description:
      'A paved fleet court keeps tractors, combines, sprayers, and implements organized on marked parking bays between the workshop and implement shed.',
    purpose: 'Fleet maintenance, attachment staging, and field readiness',
    contribution:
      'Centralized maintenance reduces downtime and allows every machine to be inspected, fueled, and prepared before entering a crop field.',
    agriculturalInfo:
      'Each machine has a marked parking bay. Wide lanes, tool storage, fuel containment, and wash-down points support safe daily operations and classroom equipment demonstrations.',
    color: '#3E4C53',
    highlightColor: '#90A4AE',
  },
];

export const CROP_FIELDS: CropField[] = [
  // West basin: four rice terraces surrounding the controlled inlet manifold.
  { id: 'rice-1', cropType: 'rice', position: [-82, 0, -31], rotation: [0, 0, 0], scale: [31, 1, 23], growthStage: 'mature', rows: 28, cols: 24 },
  { id: 'rice-2', cropType: 'rice', position: [-47, 0, -31], rotation: [0, 0, 0], scale: [31, 1, 23], growthStage: 'mature', rows: 28, cols: 24 },
  { id: 'rice-3', cropType: 'rice', position: [-82, 0, 7], rotation: [0, 0, 0], scale: [31, 1, 23], growthStage: 'growing', rows: 28, cols: 24 },
  { id: 'rice-4', cropType: 'rice', position: [-47, 0, 7], rotation: [0, 0, 0], scale: [31, 1, 23], growthStage: 'growing', rows: 28, cols: 24 },

  // Central prairie: six wheat plots south of the irrigation canal in two compact blocks.
  { id: 'wheat-1', cropType: 'wheat', position: [-17, 0, 0], rotation: [0, 0, 0], scale: [28, 1, 12], growthStage: 'mature', rows: 18, cols: 22 },
  { id: 'wheat-2', cropType: 'wheat', position: [17, 0, 0], rotation: [0, 0, 0], scale: [28, 1, 12], growthStage: 'growing', rows: 18, cols: 22 },
  { id: 'wheat-3', cropType: 'wheat', position: [-17, 0, 16], rotation: [0, 0, 0], scale: [28, 1, 12], growthStage: 'mature', rows: 18, cols: 22 },
  { id: 'wheat-4', cropType: 'wheat', position: [17, 0, 16], rotation: [0, 0, 0], scale: [28, 1, 12], growthStage: 'growing', rows: 18, cols: 22 },
  { id: 'wheat-5', cropType: 'wheat', position: [-17, 0, 32], rotation: [0, 0, 0], scale: [28, 1, 12], growthStage: 'seedling', rows: 18, cols: 22 },
  { id: 'wheat-6', cropType: 'wheat', position: [17, 0, 32], rotation: [0, 0, 0], scale: [28, 1, 12], growthStage: 'growing', rows: 18, cols: 22 },

  // East ridge: four maize fields divided by a central grain-cart headland.
  { id: 'maize-1', cropType: 'maize', position: [58, 0, -67], rotation: [0, 0, 0], scale: [34, 1, 30], growthStage: 'mature', rows: 26, cols: 22 },
  { id: 'maize-2', cropType: 'maize', position: [98, 0, -67], rotation: [0, 0, 0], scale: [28, 1, 30], growthStage: 'mature', rows: 24, cols: 20 },
  { id: 'maize-3', cropType: 'maize', position: [58, 0, -25], rotation: [0, 0, 0], scale: [34, 1, 30], growthStage: 'growing', rows: 26, cols: 22 },
  { id: 'maize-4', cropType: 'maize', position: [98, 0, -25], rotation: [0, 0, 0], scale: [28, 1, 30], growthStage: 'seedling', rows: 24, cols: 20 },
];

export const BUILDINGS: Building[] = [
  { id: 'farmhouse', type: 'farmhouse', position: [-62, 0, 58], rotation: [0, Math.PI, 0], scale: [1, 1, 1] },
  { id: 'barn', type: 'barn', position: [-34, 0, 59], rotation: [0, Math.PI, 0], scale: [1, 1, 1] },
  { id: 'grain-shed', type: 'storage', position: [8, 0, 56], rotation: [0, Math.PI, 0], scale: [0.78, 0.68, 0.72] },
  { id: 'silo-1', type: 'silo', position: [30, 0, 55], rotation: [0, 0, 0], scale: [0.9, 0.94, 0.9] },
  { id: 'silo-2', type: 'silo', position: [40, 0, 55], rotation: [0, 0, 0], scale: [0.9, 0.94, 0.9] },
  { id: 'silo-3', type: 'silo', position: [50, 0, 55], rotation: [0, 0, 0], scale: [0.9, 0.94, 0.9] },
  { id: 'water-pump-1', type: 'waterPump', position: [-107, 0, -18], rotation: [0, Math.PI / 2, 0], scale: [1, 1, 1] },
  { id: 'workshop', type: 'storage', position: [76, 0, 39], rotation: [0, -Math.PI / 2, 0], scale: [0.72, 0.72, 0.68] },
  { id: 'equipment-shed', type: 'storage', position: [76, 0, 85], rotation: [0, -Math.PI / 2, 0], scale: [0.68, 0.62, 0.66] },
];

export const IRRIGATION_CHANNELS: IrrigationChannel[] = [
  { id: 'reservoir-outlet', start: [-106, 0.18, -13], end: [-97, 0.18, -13], isActive: true, waterLevel: 1 },
  { id: 'north-production-canal', start: [-97, 0.18, -13], end: [108, 0.18, -13], isActive: true, waterLevel: 1 },
  { id: 'rice-north-header', start: [-96, 0.18, -13], end: [-31, 0.18, -13], isActive: true, waterLevel: 0.9 },
  { id: 'rice-inlet-1', start: [-82, 0.18, -13], end: [-82, 0.18, -19.5], isActive: true, waterLevel: 0.9 },
  { id: 'rice-inlet-2', start: [-47, 0.18, -13], end: [-47, 0.18, -19.5], isActive: true, waterLevel: 0.9 },
  { id: 'rice-inlet-3', start: [-82, 0.18, -13], end: [-82, 0.18, -4.5], isActive: true, waterLevel: 0.8 },
  { id: 'rice-inlet-4', start: [-47, 0.18, -13], end: [-47, 0.18, -4.5], isActive: true, waterLevel: 0.8 },
  { id: 'maize-north-header', start: [38, 0.18, -13], end: [108, 0.18, -13], isActive: false, waterLevel: 0.3 },
  { id: 'maize-inlet-1', start: [58, 0.18, -13], end: [58, 0.18, -52], isActive: false, waterLevel: 0.3 },
  { id: 'maize-inlet-2', start: [98, 0.18, -13], end: [98, 0.18, -52], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-west-header', start: [-5, 0.18, -13], end: [-5, 0.18, -8], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-east-header', start: [5, 0.18, -13], end: [5, 0.18, -8], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-south-header', start: [-5, 0.18, -8], end: [5, 0.18, -8], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-west-lateral', start: [-5, 0.18, -8], end: [-5, 0.18, 38], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-east-lateral', start: [5, 0.18, -8], end: [5, 0.18, 38], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-inlet-1', start: [-5, 0.18, 0], end: [-3, 0.18, 0], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-inlet-2', start: [5, 0.18, 0], end: [3, 0.18, 0], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-inlet-3', start: [-5, 0.18, 16], end: [-3, 0.18, 16], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-inlet-4', start: [5, 0.18, 16], end: [3, 0.18, 16], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-inlet-5', start: [-5, 0.18, 32], end: [-3, 0.18, 32], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-inlet-6', start: [5, 0.18, 32], end: [3, 0.18, 32], isActive: false, waterLevel: 0.3 },
];

export interface RoadPath {
  id: string;
  points: [number, number, number][];
  width: number;
  surface?: 'dirt' | 'gravel' | 'concrete';
}

export const ROAD_PATHS: RoadPath[] = [
  {
    id: 'southern-arrival-boulevard',
    points: [[92, 0, 118], [91, 0, 96], [82, 0, 76], [65, 0, 60], [36, 0, 49], [-12, 0, 43], [-62, 0, 43], [-108, 0, 38]],
    width: 8,
    surface: 'gravel',
  },
  {
    id: 'north-production-boulevard',
    points: [[-108, 0, -15], [-60, 0, -14], [-10, 0, -13], [50, 0, -12], [108, 0, -11]],
    width: 6.5,
    surface: 'gravel',
  },
  {
    id: 'campus-spine',
    points: [[36, 0, 49], [43, 0, 30], [46, 0, 0], [46, 0, -12]],
    width: 6,
    surface: 'concrete',
  },
  {
    id: 'rice-harvest-lane',
    points: [[-96, 0, 38], [-96, 0, 0], [-96, 0, -12]],
    width: 4.2,
    surface: 'dirt',
  },
  {
    id: 'rice-central-lane',
    points: [[-65, 0, -12], [-65, 0, 38]],
    width: 3.5,
    surface: 'dirt',
  },
  {
    id: 'maize-harvest-lane',
    points: [[38, 0, -12], [38, 0, 28], [52, 0, 43]],
    width: 4.5,
    surface: 'dirt',
  },
  {
    id: 'maize-grain-cart-lane',
    points: [[80, 0, -12], [80, 0, 34]],
    width: 3.6,
    surface: 'dirt',
  },
  {
    id: 'wheat-central-access',
    points: [[0, 0, -10], [0, 0, 39]],
    width: 3,
    surface: 'dirt',
  },
  {
    id: 'wheat-row-alley-1',
    points: [[-31, 0, 8], [31, 0, 8]],
    width: 2.5,
    surface: 'dirt',
  },
  {
    id: 'wheat-row-alley-2',
    points: [[-31, 0, 24], [31, 0, 24]],
    width: 2.5,
    surface: 'dirt',
  },
  {
    id: 'farmstead-spur',
    points: [[-62, 0, 43], [-62, 0, 50]],
    width: 4.5,
    surface: 'concrete',
  },
  {
    id: 'fleet-yard-lane',
    points: [[52, 0, 43], [72, 0, 43], [72, 0, 91]],
    width: 5,
    surface: 'concrete',
  },
];

export const PARKED_EQUIPMENT: Array<{
  id: string;
  type: EquipmentType;
  position: [number, number, number];
  rotation: [number, number, number];
}> = [
  { id: 'yard-tractor', type: 'tractor', position: [63, 0, 53], rotation: [0, Math.PI, 0] },
  { id: 'yard-combine', type: 'combine', position: [87, 0, 69], rotation: [0, Math.PI, 0] },
  { id: 'yard-grain-cart', type: 'grainCart', position: [70, 0, 63], rotation: [0, Math.PI / 2, 0] },
  { id: 'yard-sprayer', type: 'sprayer', position: [87, 0, 52], rotation: [0, Math.PI, 0] },
  { id: 'yard-planter', type: 'planter', position: [63, 0, 76], rotation: [0, Math.PI, 0] },
];

export const DEFAULT_CAMERA = {
  position: [148, 124, 164] as [number, number, number],
  target: [0, 0, 2] as [number, number, number],
};

export const CAMERA_BOOKMARKS = [
  { id: 'overview', name: '🌾 Farm Overview', position: [148, 124, 164] as [number, number, number], target: [0, 0, 2] as [number, number, number] },
  { id: 'rice', name: '🌱 West Basin Rice', position: [-118, 78, -22] as [number, number, number], target: [-65, 0, -11] as [number, number, number] },
  { id: 'corn', name: '🌽 East Ridge Maize', position: [132, 76, -38] as [number, number, number], target: [78, 0, -45] as [number, number, number] },
  { id: 'wheat', name: '🌾 Central Prairie Wheat', position: [82, 90, -72] as [number, number, number], target: [0, 0, 16] as [number, number, number] },
  { id: 'storage', name: '🏭 Grain Receiving', position: [92, 56, 92] as [number, number, number], target: [38, 0, 55] as [number, number, number] },
  { id: 'irrigation', name: '💧 Reservoir Control', position: [-137, 52, -30] as [number, number, number], target: [-101, 0, -14] as [number, number, number] },
  { id: 'equipment', name: '🚜 Fleet Yard', position: [123, 60, 92] as [number, number, number], target: [79, 0, 60] as [number, number, number] },
  { id: 'farmhouse', name: '🏡 Farmstead', position: [-116, 60, 96] as [number, number, number], target: [-48, 0, 57] as [number, number, number] },
];

export const FARM_STATS = {
  totalArea: 460,
  cropTypes: 3,
  location: 'Golden Prairie, Arkansas',
  irrigationStatus: true,
  selectedCrop: null as 'rice' | 'maize' | 'wheat' | null,
};

export const CROP_COLORS = {
  rice: {
    seedling: '#66A944',
    growing: '#3F8D3A',
    mature: '#B8A743',
    harvest: '#D6B85C',
    water: '#2D7996',
    soil: '#5A4432',
  },
  maize: {
    seedling: '#85AA46',
    growing: '#4F8C3A',
    mature: '#3F7C32',
    harvest: '#B08A31',
    stalk: '#4E873A',
    ear: '#E1B83F',
    soil: '#6B4B35',
  },
  wheat: {
    seedling: '#9AAF58',
    growing: '#7D9A45',
    mature: '#C5A64A',
    harvest: '#D6B85C',
    stalk: '#B89B58',
    head: '#E0C56A',
    soil: '#755238',
  },
};

export const GROWTH_STAGES = ['seedling', 'growing', 'mature', 'harvest'] as const;

export const TERRAIN_SIZE = 240;
export const TERRAIN_SEGMENTS = 120;
