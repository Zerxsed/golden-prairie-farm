import { useFarmStore } from '../hooks/useFarmStore';
import { CROP_COLORS } from '../constants/farmData';
import './FarmStats.css';

export function FarmStats() {
  const { stats, selectedLocation, growthStage, irrigationActive } = useFarmStore();

  const cropInfo = selectedLocation?.cropType
    ? {
        name: selectedLocation.cropType.charAt(0).toUpperCase() + selectedLocation.cropType.slice(1),
        color: CROP_COLORS[selectedLocation.cropType][growthStage],
      }
    : null;

  return (
    <aside className="farm-stats-panel">
      <div className="stats-header">
        <h2>Farm Statistics</h2>
        <span className="stats-badge">Live Data</span>
      </div>

      <div className="stats-grid">
        <StatCard
          icon="🌾"
          label="Total Farm Area"
          value={`${stats.totalArea.toLocaleString()} ha`}
          subValue={`${(stats.totalArea * 2.471).toLocaleString()} acres`}
        />

        <StatCard
          icon="🌱"
          label="Crop Types"
          value={stats.cropTypes}
          subValue="Rice, Maize, Wheat"
        />

        <StatCard
          icon="📍"
          label="Location"
          value="Stuttgart, AR"
          subValue="Arkansas Delta Region"
        />

        <StatCard
          icon={irrigationActive ? '💧' : '💧'}
          label="Irrigation Status"
          value={irrigationActive ? 'Active' : 'Inactive'}
          subValue={irrigationActive ? '3,500 GPM Capacity' : 'Click to Activate'}
          accent={irrigationActive}
        />
      </div>

      {cropInfo && (
        <div className="selected-crop-info">
          <h3>Selected Crop</h3>
          <div className="crop-info-card">
            <div
              className="crop-color-bar"
              style={{ backgroundColor: cropInfo.color }}
            />
            <div className="crop-details">
              <span className="crop-name">{cropInfo.name}</span>
              <span className="crop-stage">
                Stage: {growthStage.charAt(0).toUpperCase() + growthStage.slice(1)}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="crop-summary">
        <h3>Crop Areas</h3>
        <div className="crop-bars">
          <CropBar
            name="Rice"
            color={CROP_COLORS.rice.mature}
            percentage={33}
            area={150}
          />
          <CropBar
            name="Maize"
            color={CROP_COLORS.maize.mature}
            percentage={27}
            area={120}
          />
          <CropBar
            name="Wheat"
            color={CROP_COLORS.wheat.mature}
            percentage={40}
            area={180}
          />
        </div>
      </div>
    </aside>
  );
}

function StatCard({
  icon,
  label,
  value,
  subValue,
  accent = false,
}: {
  icon: string;
  label: string;
  value: string | number;
  subValue: string;
  accent?: boolean;
}) {
  return (
    <div className={`stat-card ${accent ? 'accent' : ''}`}>
      <span className="stat-icon">{icon}</span>
      <div className="stat-content">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
        <span className="stat-subvalue">{subValue}</span>
      </div>
    </div>
  );
}

function CropBar({
  name,
  color,
  percentage,
  area,
}: {
  name: string;
  color: string;
  percentage: number;
  area: number;
}) {
  return (
    <div className="crop-bar">
      <div className="crop-bar-header">
        <span className="crop-bar-name">{name}</span>
        <span className="crop-bar-area">{area} ha</span>
      </div>
      <div className="crop-bar-track">
        <div
          className="crop-bar-fill"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}