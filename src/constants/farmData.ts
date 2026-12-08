import type { FarmLocation, CropField, Building, IrrigationChannel } from '../types/farm';

export const FARM_LOCATIONS: FarmLocation[] = [
  {
    id: 'rice-production',
    name: 'Rice Production Area',
    position: [-40, 0, -30],
    description: 'Our rice production area spans 150 hectares of carefully leveled paddies. Stuttgart, Arkansas provides ideal conditions with its clay-rich soil that retains water perfectly for flooded rice cultivation.',
    purpose: 'Primary rice cultivation using flooded paddy system',
    contribution: 'Produces approximately 1,200 metric tons of rice annually, utilizing the region\'s natural aquifer and precision water management.',
    agriculturalInfo: 'Rice requires 5-10 cm of standing water during growing season. Our fields are laser-leveled to within 2cm accuracy for optimal water distribution. We grow medium-grain varieties suited to Arkansas climate.',
    cropType: 'rice',
    color: '#2E7D32',
    highlightColor: '#66BB6A',
  },
  {
    id: 'maize-production',
    name: 'Maize Production Area',
    position: [35, 0, -25],
    description: 'The maize fields cover 120 hectares of well-drained loamy soil. We utilize precision planting with GPS-guided equipment for optimal spacing and yield.',
    purpose: 'High-yield maize (corn) production for feed and processing',
    contribution: 'Annual yield of approximately 1,500 metric tons. Crop rotation with wheat maintains soil health and breaks pest cycles.',
    agriculturalInfo: 'Planting density: 85,000 seeds/hectare. Row spacing: 75cm. We use drought-tolerant hybrids with 110-115 day maturity. Nitrogen management via split application.',
    cropType: 'maize',
    color: '#F57F17',
    highlightColor: '#FFB74D',
  },
  {
    id: 'wheat-production',
    name: 'Wheat Production Area',
    position: [0, 0, 45],
    description: 'Our wheat fields span 180 hectares of fertile Arkansas Delta soil. Winter wheat is planted in October and harvested in June, providing excellent ground cover during winter months.',
    purpose: 'Winter wheat production for milling and export markets',
    contribution: 'Produces approximately 900 metric tons of premium soft red winter wheat annually. Straw is baled for livestock bedding and soil organic matter.',
    agriculturalInfo: 'Variety: Soft red winter wheat. Seeding rate: 120 lbs/acre. Fertilizer: 90-100 lbs N/acre split application. Harvest moisture: 13-14%. Double-crop potential with soybeans.',
    cropType: 'wheat',
    color: '#F9A825',
    highlightColor: '#FFD54F',
  },
  {
    id: 'irrigation-system',
    name: 'Irrigation System',
    position: [-15, 0, 10],
    description: 'A comprehensive irrigation network drawing from the Arkansas River aquifer. Center pivot systems, flood irrigation for rice, and precision drip lines for specialized crops.',
    purpose: 'Water delivery and management across all crop areas',
    contribution: 'Delivers 2.5 billion gallons annually. Automated scheduling reduces water use by 30% vs traditional methods. Real-time soil moisture monitoring.',
    agriculturalInfo: 'Water source: Alluvial aquifer (150-200ft depth). Pump capacity: 3,500 GPM. Center pivots: 4 units covering 300 acres. Flood gates: 12 automated structures. Tailwater recovery: 85% efficiency.',
    color: '#0277BD',
    highlightColor: '#4FC3F7',
  },
  {
    id: 'farmhouse-management',
    name: 'Farmhouse & Management',
    position: [-50, 0, 50],
    description: 'The central operations hub housing offices, meeting rooms, and living quarters. Equipped with modern precision agriculture technology including GPS guidance, yield monitoring, and farm management software.',
    purpose: 'Administrative center and strategic planning hub',
    contribution: 'Coordinates all farm operations, manages 12 full-time employees, oversees $2.5M annual budget, and maintains organic certification records for premium markets.',
    agriculturalInfo: 'Farm management software: Climate FieldView + Granular. Precision ag: RTK GPS (2cm accuracy), variable rate application, drone scouting (weekly), weather stations (3 on-site).',
    color: '#4E342E',
    highlightColor: '#8D6E63',
  },
  {
    id: 'agricultural-storage',
    name: 'Agricultural Storage',
    position: [45, 0, 35],
    description: 'State-of-the-art grain storage facility with 50,000 bushel capacity across 6 silos. Temperature and moisture monitoring with automated aeration. On-site drying capacity of 5,000 bushels/day.',
    purpose: 'Post-harvest grain storage, drying, and quality preservation',
    contribution: 'Enables market-timing for optimal pricing. Maintains grain quality for premium contracts. Reduces harvest bottleneck by 40%. Fumigation and pest management integrated.',
    agriculturalInfo: 'Silo capacity: 6 x 8,300 bushels. Aeration: 0.1 CFM/bushel. Drying: Natural air + supplemental heat (120°F max). Monitoring: OPI Blue cables (temp/moisture every 4ft). Safety: CO2 monitoring, explosion venting.',
    color: '#5D4037',
    highlightColor: '#A1887F',
  },
  {
    id: 'equipment-machinery',
    name: 'Equipment & Machinery',
    position: [20, 0, -50],
    description: 'Modern machinery fleet maintained in our 12,000 sq ft workshop. All equipment features precision agriculture technology for optimal efficiency and reduced input costs.',
    purpose: 'Planting, harvesting, and field operations',
    contribution: 'Reduces field operations time by 35% vs 10 years ago. Precision application saves 15% on fertilizer/chemicals. Telematics enable preventive maintenance scheduling.',
    agriculturalInfo: 'Tractors: 4x John Deere 8R (310-410 HP). Combine: 2x S780 (40ft header). Planter: 24-row DB90 (variable rate). Sprayer: 120ft boom (section control). Grain carts: 2x 1,000 bu. Trucks: 3x semi.',
    color: '#37474F',
    highlightColor: '#78909C',
  },
];

export const CROP_FIELDS: CropField[] = [
  // Rice fields - multiple paddies
  { id: 'rice-1', cropType: 'rice', position: [-50, 0.1, -40], rotation: [0, 0, 0], scale: [25, 1, 20], growthStage: 'mature', rows: 20, cols: 16 },
  { id: 'rice-2', cropType: 'rice', position: [-30, 0.1, -40], rotation: [0, 0, 0], scale: [25, 1, 20], growthStage: 'mature', rows: 20, cols: 16 },
  { id: 'rice-3', cropType: 'rice', position: [-50, 0.1, -15], rotation: [0, 0, 0], scale: [25, 1, 20], growthStage: 'growing', rows: 20, cols: 16 },
  { id: 'rice-4', cropType: 'rice', position: [-30, 0.1, -15], rotation: [0, 0, 0], scale: [25, 1, 20], growthStage: 'growing', rows: 20, cols: 16 },

  // Maize fields
  { id: 'maize-1', cropType: 'maize', position: [25, 0.1, -40], rotation: [0, 0, 0], scale: [30, 1, 25], growthStage: 'mature', rows: 24, cols: 20 },
  { id: 'maize-2', cropType: 'maize', position: [50, 0.1, -40], rotation: [0, 0, 0], scale: [30, 1, 25], growthStage: 'mature', rows: 24, cols: 20 },
  { id: 'maize-3', cropType: 'maize', position: [25, 0.1, -10], rotation: [0, 0, 0], scale: [30, 1, 25], growthStage: 'growing', rows: 24, cols: 20 },
  { id: 'maize-4', cropType: 'maize', position: [50, 0.1, -10], rotation: [0, 0, 0], scale: [30, 1, 25], growthStage: 'seedling', rows: 24, cols: 20 },

  // Wheat fields
  { id: 'wheat-1', cropType: 'wheat', position: [-15, 0.1, 30], rotation: [0, 0, 0], scale: [35, 1, 30], growthStage: 'mature', rows: 35, cols: 30 },
  { id: 'wheat-2', cropType: 'wheat', position: [15, 0.1, 30], rotation: [0, 0, 0], scale: [35, 1, 30], growthStage: 'mature', rows: 35, cols: 30 },
  { id: 'wheat-3', cropType: 'wheat', position: [-15, 0.1, 60], rotation: [0, 0, 0], scale: [35, 1, 30], growthStage: 'growing', rows: 35, cols: 30 },
  { id: 'wheat-4', cropType: 'wheat', position: [15, 0.1, 60], rotation: [0, 0, 0], scale: [35, 1, 30], growthStage: 'growing', rows: 35, cols: 30 },
];

export const BUILDINGS: Building[] = [
  { id: 'farmhouse', type: 'farmhouse', position: [-55, 0, 55], rotation: [0, Math.PI / 4, 0], scale: [1, 1, 1] },
  { id: 'barn', type: 'barn', position: [-55, 0, 35], rotation: [0, Math.PI / 4, 0], scale: [1.5, 1, 1.2] },
  { id: 'silo-1', type: 'silo', position: [40, 0, 30], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'silo-2', type: 'silo', position: [48, 0, 30], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'silo-3', type: 'silo', position: [56, 0, 30], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'silo-4', type: 'silo', position: [40, 0, 38], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'silo-5', type: 'silo', position: [48, 0, 38], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'silo-6', type: 'silo', position: [56, 0, 38], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'water-pump-1', type: 'waterPump', position: [-20, 0, 15], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'water-pump-2', type: 'waterPump', position: [-10, 0, 20], rotation: [0, 0, 0], scale: [1, 1, 1] },
  { id: 'storage-shed', type: 'storage', position: [25, 0, -55], rotation: [0, Math.PI / 2, 0], scale: [1.2, 1, 1] },
  { id: 'workshop', type: 'storage', position: [10, 0, -55], rotation: [0, Math.PI / 2, 0], scale: [1.5, 1, 1.2] },
];

export const IRRIGATION_CHANNELS: IrrigationChannel[] = [
  { id: 'main-canal', start: [-20, 0.2, 20], end: [-35, 0.2, -20], isActive: true, waterLevel: 1 },
  { id: 'rice-feed-1', start: [-35, 0.2, -20], end: [-50, 0.2, -30], isActive: true, waterLevel: 1 },
  { id: 'rice-feed-2', start: [-35, 0.2, -20], end: [-30, 0.2, -30], isActive: true, waterLevel: 1 },
  { id: 'rice-feed-3', start: [-35, 0.2, -20], end: [-45, 0.2, -10], isActive: true, waterLevel: 1 },
  { id: 'rice-feed-4', start: [-35, 0.2, -20], end: [-25, 0.2, -10], isActive: true, waterLevel: 1 },
  { id: 'maize-feed', start: [-10, 0.2, 15], end: [35, 0.2, -15], isActive: false, waterLevel: 0.3 },
  { id: 'wheat-feed', start: [-10, 0.2, 15], end: [0, 0.2, 45], isActive: false, waterLevel: 0.3 },
];

export const FARM_STATS = {
  totalArea: 450, // hectares
  cropTypes: 3,
  location: 'Stuttgart, Arkansas',
  irrigationStatus: true,
  selectedCrop: null as 'rice' | 'maize' | 'wheat' | null,
};

export const CROP_COLORS = {
  rice: {
    seedling: '#4CAF50',
    growing: '#2E7D32',
    mature: '#1B5E20',
    harvest: '#388E3C',
    water: '#1565C0',
    soil: '#5D4037',
  },
  maize: {
    seedling: '#8BC34A',
    growing: '#F57F17',
    mature: '#E65100',
    harvest: '#BF360C',
    stalk: '#2E7D32',
    ear: '#FFD54F',
  },
  wheat: {
    seedling: '#AED581',
    growing: '#F9A825',
    mature: '#F57F17',
    harvest: '#E65100',
    stalk: '#8D6E63',
    head: '#FFD54F',
  },
};

export const GROWTH_STAGES = ['seedling', 'growing', 'mature', 'harvest'] as const;

export const TERRAIN_SIZE = 200;
export const TERRAIN_SEGMENTS = 200;