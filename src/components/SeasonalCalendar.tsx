import { useMemo, useState } from 'react';
import { useFarmStore } from '../hooks/useFarmStore';
import { CROP_COLORS } from '../constants/farmData';
import type { CropType, GrowthStage } from '../types/farm';
import './SeasonalCalendar.css';

interface SeasonPeriod {
  start: number;
  end: number;
}

interface CropSeasonalData {
  planting: SeasonPeriod;
  growing: SeasonPeriod;
  mature: SeasonPeriod;
  harvest: SeasonPeriod;
  description: string;
}

// Arkansas Delta planting/harvest calendar (months 1-12)
const SEASONAL_DATA: Record<CropType, CropSeasonalData> = {
  rice: {
    planting: { start: 3, end: 5 },      // March - May
    growing: { start: 5, end: 8 },       // May - August
    mature: { start: 8, end: 9 },        // August - September
    harvest: { start: 9, end: 10 },      // September - October
    description: 'Rice is planted in spring, flooded paddies support growth through summer, harvested in early fall.',
  },
  maize: {
    planting: { start: 3, end: 4 },      // March - April
    growing: { start: 4, end: 8 },       // April - August
    mature: { start: 8, end: 9 },        // August - September
    harvest: { start: 9, end: 11 },      // September - November
    description: 'Corn planted early spring, rapid growth through summer, harvested fall through early winter.',
  },
  wheat: {
    planting: { start: 10, end: 11 },    // October - November
    growing: { start: 11, end: 5 },      // November - May (overwinters)
    mature: { start: 5, end: 6 },        // May - June
    harvest: { start: 6, end: 7 },       // June - July
    description: 'Winter wheat planted in fall, goes dormant in winter, resumes growth in spring, harvested early summer.',
  },
};

const MONTHS = [
  { num: 1, short: 'Jan', long: 'January' },
  { num: 2, short: 'Feb', long: 'February' },
  { num: 3, short: 'Mar', long: 'March' },
  { num: 4, short: 'Apr', long: 'April' },
  { num: 5, short: 'May', long: 'May' },
  { num: 6, short: 'Jun', long: 'June' },
  { num: 7, short: 'Jul', long: 'July' },
  { num: 8, short: 'Aug', long: 'August' },
  { num: 9, short: 'Sep', long: 'September' },
  { num: 10, short: 'Oct', long: 'October' },
  { num: 11, short: 'Nov', long: 'November' },
  { num: 12, short: 'Dec', long: 'December' },
];

const STAGES: { key: keyof CropSeasonalData; label: GrowthStage; icon: string }[] = [
  { key: 'planting', label: 'seedling', icon: '🌱' },
  { key: 'growing', label: 'growing', icon: '🌿' },
  { key: 'mature', label: 'mature', icon: '🌾' },
  { key: 'harvest', label: 'harvest', icon: '🚜' },
];

export function SeasonalCalendar() {
  const { cropFields, growthStage, setGrowthStage } = useFarmStore();
  const cropTypes = useMemo(
    () => Array.from(new Set(cropFields.map(f => f.cropType))) as CropType[],
    [cropFields]
  );

  const [currentMonth] = useState(() => new Date().getMonth() + 1);

  return (
    <div className="seasonal-calendar">
      <div className="calendar-header">
        <h3>📅 Arkansas Delta Crop Calendar</h3>
        <p className="calendar-subtitle">
          Typical planting & harvest windows for Stuttgart, Arkansas region
        </p>
      </div>

      <div className="calendar-grid">
        {/* Month headers */}
        <div className="calendar-row header-row">
          <div className="calendar-cell crop-label">Crop / Stage</div>
          {MONTHS.map((month) => (
            <div
              key={month.num}
              className={`calendar-cell month-header ${month.num === currentMonth ? 'current' : ''}`}
              title={month.long}
            >
              <span className="month-short">{month.short}</span>
            </div>
          ))}
        </div>

        {/* Crop rows */}
        {cropTypes.map((cropType) => (
          <CropCalendarRow
            key={cropType}
            cropType={cropType}
            currentMonth={currentMonth}
            growthStage={growthStage}
            onStageClick={setGrowthStage}
          />
        ))}

        {/* Legend row */}
        <div className="calendar-row legend-row">
          <div className="calendar-cell crop-label">Legend</div>
          <div
            className="calendar-cell legend-cell"
            style={{ gridColumn: 'span 12' }}
          >
            <div className="legend-items">
              {STAGES.map(({ label, icon }) => (
                <div key={label} className="legend-item">
                  <span className="legend-icon">{icon}</span>
                  <span className="legend-label">{label.charAt(0).toUpperCase() + label.slice(1)}</span>
                </div>
              ))}
              <div className="legend-item current-marker">
                <span className="legend-dot current"></span>
                <span className="legend-label">Current Month</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="calendar-notes">
        <h4>Agricultural Notes</h4>
        <ul>
          {cropTypes.map((cropType) => (
            <li key={cropType}>
              <strong>{cropType.charAt(0).toUpperCase() + cropType.slice(1)}:</strong>{' '}
              {SEASONAL_DATA[cropType].description}
            </li>
          ))}
          <li>
            <strong>Note:</strong> Exact timing varies by variety, weather, and field conditions.
            This calendar represents typical windows for the Arkansas Delta region.
          </li>
        </ul>
      </div>
    </div>
  );
}

function CropCalendarRow({
  cropType,
  currentMonth,
  growthStage,
  onStageClick,
}: {
  cropType: CropType;
  currentMonth: number;
  growthStage: GrowthStage;
  onStageClick: (stage: GrowthStage) => void;
}) {
  const data = SEASONAL_DATA[cropType];
  const colors = CROP_COLORS[cropType];

  return (
    <div className="calendar-row crop-row">
      <div className="calendar-cell crop-label">
        <div className="crop-name">
          <span
            className="crop-color-dot"
            style={{ backgroundColor: colors[growthStage] }}
          />
          {cropType.charAt(0).toUpperCase() + cropType.slice(1)}
        </div>
      </div>
      {STAGES.map(({ key, label, icon }) => {
        const period = data[key] as SeasonPeriod;
        // Handle wheat growing season that wraps around year-end
        const isActive = period.start <= period.end
          ? currentMonth >= period.start && currentMonth <= period.end
          : currentMonth >= period.start || currentMonth <= period.end;

        const startCol = period.start;
        const endCol = period.end >= period.start ? period.end : period.end + 12;
        const span = endCol - startCol + 1;

        return (
          <div
            key={key}
            className={`calendar-cell stage-cell ${isActive ? 'active' : ''} ${growthStage === label ? 'selected' : ''}`}
            style={{
              gridColumn: `span ${span} / span ${span}`,
              backgroundColor: `${colors[label]}20`,
              borderColor: colors[label],
            } as React.CSSProperties}
            onClick={() => onStageClick(label)}
            title={`${label.charAt(0).toUpperCase() + label.slice(1)}: ${MONTHS[period.start - 1].long} - ${MONTHS[(period.end - 1) % 12].long}`}
          >
            <span className="stage-icon">{icon}</span>
            <span className="stage-label">{label.slice(0, 3)}</span>
          </div>
        );
      })}
    </div>
  );
}
