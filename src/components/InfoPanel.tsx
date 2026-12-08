import type { FarmLocation } from '../types/farm';
import { useFarmStore } from '../hooks/useFarmStore';
import { CROP_COLORS, GROWTH_STAGES } from '../constants/farmData';
import './InfoPanel.css';

interface InfoPanelProps {
  location: FarmLocation | null;
  isOpen: boolean;
  onClose: () => void;
}

export function InfoPanel({ location, isOpen, onClose }: InfoPanelProps) {
  const { growthStage, setGrowthStage, irrigationActive, toggleIrrigation, stats } = useFarmStore();

  if (!isOpen || !location) return null;

  const cropType = location.cropType;
  const colors = cropType ? CROP_COLORS[cropType] : null;

  return (
    <div className={`info-panel ${isOpen ? 'open' : ''}`}>
      <div className="panel-header">
        <div className="panel-title-section">
          <div
            className="location-color-indicator"
            style={{ backgroundColor: location.color }}
          />
          <h2 className="panel-title">{location.name}</h2>
        </div>
        <button className="panel-close" onClick={onClose} aria-label="Close panel">
          ×
        </button>
      </div>

      <div className="panel-content">
        <section className="panel-section">
          <h3>Description</h3>
          <p>{location.description}</p>
        </section>

        <section className="panel-section">
          <h3>Purpose</h3>
          <p>{location.purpose}</p>
        </section>

        <section className="panel-section">
          <h3>Contribution to Farm</h3>
          <p>{location.contribution}</p>
        </section>

        <section className="panel-section">
          <h3>Agricultural Information</h3>
          <p>{location.agriculturalInfo}</p>
        </section>

        {cropType && (
          <section className="panel-section crop-controls">
            <h3>Crop Growth Stage</h3>
            <div className="growth-stage-selector">
              {GROWTH_STAGES.map((stage) => (
                <button
                  key={stage}
                  className={`stage-btn ${growthStage === stage ? 'active' : ''}`}
                  onClick={() => setGrowthStage(stage)}
                  style={{
                    borderColor: colors?.[stage as keyof typeof colors] || location.color,
                    color: colors?.[stage as keyof typeof colors] || location.color,
                  }}
                >
                  {stage.charAt(0).toUpperCase() + stage.slice(1)}
                </button>
              ))}
            </div>
            <div className="stage-indicator">
              Current: <strong>{growthStage.charAt(0).toUpperCase() + growthStage.slice(1)}</strong>
            </div>
          </section>
        )}

        {location.id === 'irrigation-system' && (
          <section className="panel-section irrigation-controls">
            <h3>Irrigation Control</h3>
            <div className="irrigation-toggle">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={irrigationActive}
                  onChange={toggleIrrigation}
                />
                <span className="toggle-slider" />
              </label>
              <span className="toggle-label">
                {irrigationActive ? 'Irrigation Active' : 'Irrigation Inactive'}
              </span>
            </div>
            <div className="irrigation-status">
              <div className="status-item">
                <span className="status-label">Water Source:</span>
                <span className="status-value">Alluvial Aquifer</span>
              </div>
              <div className="status-item">
                <span className="status-label">Pump Capacity:</span>
                <span className="status-value">3,500 GPM</span>
              </div>
              <div className="status-item">
                <span className="status-label">Center Pivots:</span>
                <span className="status-value">4 Units</span>
              </div>
              <div className="status-item">
                <span className="status-label">Efficiency:</span>
                <span className="status-value">85% Recovery</span>
              </div>
            </div>
          </section>
        )}

        {location.id === 'farmhouse-management' && (
          <section className="panel-section tech-controls">
            <h3>Precision Agriculture Technology</h3>
            <div className="tech-grid">
              <div className="tech-item">
                <span className="tech-icon">📍</span>
                <div>
                  <strong>RTK GPS</strong>
                  <br />
                  <small>2cm Accuracy</small>
                </div>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🚁</span>
                <div>
                  <strong>Drone Scouting</strong>
                  <br />
                  <small>Weekly Flights</small>
                </div>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🌤️</span>
                <div>
                  <strong>Weather Stations</strong>
                  <br />
                  <small>3 On-Site</small>
                </div>
              </div>
              <div className="tech-item">
                <span className="tech-icon">📊</span>
                <div>
                  <strong>Variable Rate</strong>
                  <br />
                  <small>Application</small>
                </div>
              </div>
            </div>
          </section>
        )}

        {location.id === 'agricultural-storage' && (
          <section className="panel-section storage-stats">
            <h3>Storage Capacity</h3>
            <div className="storage-grid">
              <div className="storage-item">
                <span className="storage-value">50,000</span>
                <span className="storage-label">Bushels Total</span>
              </div>
              <div className="storage-item">
                <span className="storage-value">6</span>
                <span className="storage-label">Silos</span>
              </div>
              <div className="storage-item">
                <span className="storage-value">5,000</span>
                <span className="storage-label">Bu/Day Drying</span>
              </div>
              <div className="storage-item">
                <span className="storage-value">85%</span>
                <span className="storage-label">Aeration Efficiency</span>
              </div>
            </div>
          </section>
        )}

        {location.id === 'equipment-machinery' && (
          <section className="panel-section equipment-list">
            <h3>Machinery Fleet</h3>
            <ul>
              <li>4× John Deere 8R Tractors (310-410 HP)</li>
              <li>2× S780 Combines (40ft Header)</li>
              <li>24-row DB90 Planter (Variable Rate)</li>
              <li>120ft Boom Sprayer (Section Control)</li>
              <li>2× 1,000 bu Grain Carts</li>
              <li>3× Semi Trucks</li>
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}