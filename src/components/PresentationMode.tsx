import { useFarmStore } from '../hooks/useFarmStore';
import type { ViewMode } from '../types/farm';
import { FARM_LOCATIONS } from '../constants/farmData';
import './PresentationMode.css';

export function PresentationMode() {
  const { viewMode, setViewMode, selectedLocation, openPanel, closePanel, resetCamera, irrigationActive, toggleIrrigation, growthStage, setGrowthStage } = useFarmStore();

  if (viewMode !== 'presentation') return null;

  const handleLocationSelect = (locationId: string) => {
    const location = FARM_LOCATIONS.find((l) => l.id === locationId);
    if (location) openPanel(location);
  };

  return (
    <div className="presentation-overlay">
      <div className="presentation-header">
        <div className="presentation-title">
          <span className="title-icon">🌾</span>
          <h1>Golden Prairie Farm — Presentation Mode</h1>
        </div>
        <div className="presentation-controls">
          <button className="pres-btn" onClick={toggleIrrigation} aria-label={irrigationActive ? 'Disable irrigation' : 'Enable irrigation'}>
            <span className="pres-btn-icon">{irrigationActive ? '💧' : '💧'}</span>
            <span>Irrigation: {irrigationActive ? 'ON' : 'OFF'}</span>
          </button>
          <div className="pres-divider" />
          <select
            className="pres-select"
            value={growthStage}
            onChange={(e) => setGrowthStage(e.target.value as 'seedling' | 'growing' | 'mature' | 'harvest')}
            aria-label="Crop growth stage"
          >
            <option value="seedling">🌱 Seedling</option>
            <option value="growing">🌿 Growing</option>
            <option value="mature">🌾 Mature</option>
            <option value="harvest">🚜 Harvest</option>
          </select>
          <div className="pres-divider" />
          <button className="pres-btn reset" onClick={resetCamera} aria-label="Reset camera view">
            <span className="pres-btn-icon">🎯</span>
            <span>Reset View</span>
          </button>
          <button className="pres-btn exit" onClick={() => setViewMode('explore')} aria-label="Exit presentation mode">
            <span className="pres-btn-icon">✕</span>
            <span>Exit</span>
          </button>
        </div>
      </div>

      <div className="presentation-locations">
        {FARM_LOCATIONS.map((location) => (
          <button
            key={location.id}
            className={`pres-location-btn ${selectedLocation?.id === location.id ? 'active' : ''}`}
            onClick={() => handleLocationSelect(location.id)}
            style={{ borderLeftColor: location.color }}
          >
            <span className="pres-loc-icon" style={{ backgroundColor: location.color }} />
            <span className="pres-loc-name">{location.name}</span>
            {selectedLocation?.id === location.id && <span className="pres-loc-indicator" />}
          </button>
        ))}
      </div>

      {selectedLocation && (
        <div className="presentation-info">
          <div className="pres-info-header">
            <div
              className="pres-info-color"
              style={{ backgroundColor: selectedLocation.color }}
            />
            <h2>{selectedLocation.name}</h2>
            <button className="pres-close-info" onClick={closePanel} aria-label="Close info">
              ✕
            </button>
          </div>
          <div className="pres-info-content">
            <p>{selectedLocation.description}</p>
            <div className="pres-info-meta">
              <span><strong>Purpose:</strong> {selectedLocation.purpose}</span>
              <span><strong>Contribution:</strong> {selectedLocation.contribution}</span>
            </div>
          </div>
        </div>
      )}

      <div className="presentation-hint">
        <span>💡 Click locations to explore • Use mouse to navigate 3D view • Scroll to zoom</span>
      </div>
    </div>
  );
}