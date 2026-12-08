import type { FarmLocation, GrowthStage, CropType } from '../types/farm';
import { FARM_LOCATIONS, GROWTH_STAGES, CROP_COLORS } from '../constants/farmData';
import { useFarmStore } from '../hooks/useFarmStore';
import './SidePanel.css';

const GROWTH_STAGE_LABELS: Record<GrowthStage, string> = {
  seedling: '🌱 Seedling',
  growing: '🌿 Growing',
  mature: '🌾 Mature',
  harvest: '🚜 Harvest',
};

const GROWTH_STAGE_DESCRIPTIONS: Record<GrowthStage, string> = {
  seedling: 'Just emerged, establishing roots',
  growing: 'Vegetative growth, building biomass',
  mature: 'Full size, ready for harvest',
  harvest: 'Dried down, being collected',
};

export function SidePanel() {
  const {
    selectedLocation,
    closePanel,
    viewMode,
    setViewMode,
    growthStage,
    setGrowthStage,
    setCropGrowthStage,
    cropFields,
  } = useFarmStore();

  if (viewMode === 'presentation') return null;

  // Get unique crop types present in fields
  const cropTypes = Array.from(new Set(cropFields.map(f => f.cropType))) as CropType[];

  return (
    <aside className="side-panel">
      <div className="panel-header">
        <h2>Farm Locations</h2>
        {selectedLocation && (
          <button className="clear-selection" onClick={closePanel}>
            Clear Selection
          </button>
        )}
      </div>

      <div className="location-list">
        {FARM_LOCATIONS.map((location) => (
          <LocationListItem
            key={location.id}
            location={location}
            isSelected={selectedLocation?.id === location.id}
          />
        ))}
      </div>

      {/* Growth Stage Control */}
      <div className="growth-stage-section">
        <h3 className="section-title">Crop Growth Stage</h3>
        <p className="section-desc">Visualize crops at different growth phases</p>

        {/* Global Growth Stage Selector */}
        <div className="growth-control">
          <label className="growth-label" htmlFor="global-growth-stage">All Crops:</label>
          <select
            id="global-growth-stage"
            className="growth-select"
            value={growthStage}
            onChange={(e) => setGrowthStage(e.target.value as GrowthStage)}
          >
            {GROWTH_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {GROWTH_STAGE_LABELS[stage]}
              </option>
            ))}
          </select>
          <p className="growth-description">{GROWTH_STAGE_DESCRIPTIONS[growthStage]}</p>
        </div>

        {/* Per-Crop-Type Controls */}
        <div className="crop-type-controls">
          {cropTypes.map((cropType) => (
            <CropTypeGrowthControl
              key={cropType}
              cropType={cropType}
              growthStage={growthStage}
              onChange={(stage) => setCropGrowthStage(cropType, stage)}
            />
          ))}
        </div>
      </div>

      <div className="panel-footer">
        <div className="quick-actions">
          <button className="quick-btn" onClick={() => setViewMode('presentation')}>
            <span>📊</span> Presentation Mode
          </button>
          <button className="quick-btn" onClick={() => setViewMode('systems')}>
            <span>⚙️</span> Farm Systems
          </button>
        </div>
      </div>
    </aside>
  );
}

function CropTypeGrowthControl({
  cropType,
  growthStage,
  onChange
}: {
  cropType: CropType;
  growthStage: GrowthStage;
  onChange: (stage: GrowthStage) => void;
}) {
  const colors = CROP_COLORS[cropType];
  const displayName = cropType.charAt(0).toUpperCase() + cropType.slice(1);

  return (
    <div className="crop-type-control">
      <div className="crop-type-header">
        <div
          className="crop-type-indicator"
          style={{ backgroundColor: colors[growthStage] }}
        />
        <span className="crop-type-name">{displayName}</span>
      </div>
      <div className="crop-stage-buttons">
        {GROWTH_STAGES.map((stage) => (
          <button
            key={stage}
            className={`stage-btn ${growthStage === stage ? 'active' : ''}`}
            onClick={() => onChange(stage)}
            title={GROWTH_STAGE_LABELS[stage]}
            style={{ backgroundColor: growthStage === stage ? colors[stage] : 'white', color: growthStage === stage ? 'white' : colors[stage], borderColor: colors[stage] }}
          >
            {stage.charAt(0).toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

function LocationListItem({ location, isSelected }: { location: FarmLocation; isSelected: boolean }) {
  const { setSelectedLocation, openPanel } = useFarmStore();

  const handleClick = () => {
    if (isSelected) {
      setSelectedLocation(null);
    } else {
      openPanel(location);
    }
  };

  return (
    <button
      className={`location-item ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
      style={{ borderLeftColor: location.color }}
    >
      <div className="item-color" style={{ backgroundColor: location.color }} />
      <div className="item-content">
        <span className="item-name">{location.name}</span>
        <span className="item-crop">
          {location.cropType
            ? `${location.cropType.charAt(0).toUpperCase() + location.cropType.slice(1)} Production`
            : 'Infrastructure'}
        </span>
      </div>
      {isSelected && <span className="item-check">✓</span>}
    </button>
  );
}