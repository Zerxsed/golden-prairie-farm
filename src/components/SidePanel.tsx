import type { FarmLocation } from '../types/farm';
import { FARM_LOCATIONS } from '../constants/farmData';
import { useFarmStore } from '../hooks/useFarmStore';
import './SidePanel.css';

export function SidePanel() {
  const { selectedLocation, closePanel, viewMode, setViewMode } = useFarmStore();

  if (viewMode === 'presentation') return null;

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