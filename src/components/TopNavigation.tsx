import { useFarmStore } from '../hooks/useFarmStore';
import type { ViewMode } from '../types/farm';
import './TopNavigation.css';

export function TopNavigation() {
  const { viewMode, setViewMode, resetCamera, toggleIrrigation, irrigationActive, stats } = useFarmStore();

  const navItems: { id: ViewMode; label: string; icon: string }[] = [
    { id: 'explore', label: 'Explore Farm', icon: '🌾' },
    { id: 'presentation', label: 'Presentation', icon: '📊' },
    { id: 'systems', label: 'Farm Systems', icon: '⚙️' },
    { id: 'calendar', label: 'Crop Calendar', icon: '📅' },
  ];

  return (
    <header className="top-navigation">
      <div className="nav-left">
        <div className="farm-logo">
          <span className="logo-icon">🌾</span>
          <div className="logo-text">
            <h1>Golden Prairie Farm</h1>
            <span className="logo-subtitle">Stuttgart, Arkansas</span>
          </div>
        </div>
      </div>

      <nav className="nav-center" role="navigation" aria-label="Main navigation">
        <ul className="nav-tabs">
          {navItems.map((item) => (
            <li key={item.id} role="presentation">
              <button
                className={`nav-tab ${viewMode === item.id ? 'active' : ''}`}
                onClick={() => setViewMode(item.id)}
                role="tab"
                aria-selected={viewMode === item.id}
              >
                <span className="tab-icon">{item.icon}</span>
                <span className="tab-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav-right">
        <div className="nav-status">
          <div className={`status-indicator ${irrigationActive ? 'active' : ''}`}>
            <span className="status-dot" />
            <span className="status-text">Irrigation</span>
          </div>
          <button
            className="nav-btn irrigation-toggle"
            onClick={toggleIrrigation}
            aria-label={irrigationActive ? 'Disable irrigation' : 'Enable irrigation'}
          >
            <span className="btn-icon">{irrigationActive ? '💧' : '💧'}</span>
            <span className="btn-text">{irrigationActive ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        <button
          className="nav-btn reset-view"
          onClick={resetCamera}
          aria-label="Reset camera view"
        >
          <span className="btn-icon">🎯</span>
          <span className="btn-text">Reset View</span>
        </button>

        <div className="nav-stats">
          <div className="stat-mini">
            <span className="stat-value">{stats.totalArea}</span>
            <span className="stat-label">ha</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-mini">
            <span className="stat-value">{stats.cropTypes}</span>
            <span className="stat-label">Crops</span>
          </div>
        </div>
      </div>
    </header>
  );
}