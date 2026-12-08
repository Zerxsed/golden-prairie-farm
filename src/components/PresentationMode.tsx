import { useCallback, useEffect } from 'react';
import { useFarmStore } from '../hooks/useFarmStore';
import { CAMERA_BOOKMARKS, FARM_LOCATIONS } from '../constants/farmData';
import { MACHINERY_ROUTES } from '../constants/machineryRoutes';
import './PresentationMode.css';

type CameraBookmark = (typeof CAMERA_BOOKMARKS)[number];

export function PresentationMode() {
  const {
    viewMode,
    setViewMode,
    selectedLocation,
    openPanel,
    closePanel,
    resetCamera,
    irrigationActive,
    toggleIrrigation,
    growthStage,
    setGrowthStage,
    isAnimating,
    setIsAnimating,
    setCameraState,
  } = useFarmStore();

  const handleLocationSelect = (locationId: string) => {
    const location = FARM_LOCATIONS.find((l) => l.id === locationId);
    if (location) openPanel(location);
  };

  const navigateToBookmark = useCallback((bookmark: CameraBookmark) => {
    setCameraState({ position: bookmark.position, target: bookmark.target });
  }, [setCameraState]);

  // Keyboard shortcuts for presentation mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle keys when in presentation mode and not typing in input
      if (viewMode !== 'presentation') return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return;

      // Number keys 1-8 for camera bookmarks
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= CAMERA_BOOKMARKS.length) {
        e.preventDefault();
        navigateToBookmark(CAMERA_BOOKMARKS[num - 1]);
        return;
      }

      // Space to toggle machinery animation
      if (e.key === ' ' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setIsAnimating(!isAnimating);
        return;
      }

      // I for irrigation toggle
      if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        toggleIrrigation();
        return;
      }

      // R for reset camera
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        resetCamera();
        return;
      }

      // G for growth stage cycle
      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        const stages: ('seedling' | 'growing' | 'mature' | 'harvest')[] = ['seedling', 'growing', 'mature', 'harvest'];
        const currentIndex = stages.indexOf(growthStage);
        const nextIndex = (currentIndex + 1) % stages.length;
        setGrowthStage(stages[nextIndex]);
        return;
      }

      // Escape to exit presentation mode
      if (e.key === 'Escape') {
        e.preventDefault();
        setViewMode('explore');
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, growthStage, isAnimating, setIsAnimating, toggleIrrigation, resetCamera, setGrowthStage, setViewMode, navigateToBookmark]);

  if (viewMode !== 'presentation') return null;

  return (
    <div className="presentation-overlay">
      <div className="presentation-header">
        <div className="presentation-title">
          <span className="title-icon">🌾</span>
          <h1>Golden Prairie Farm — Presentation Mode</h1>
        </div>
        <div className="presentation-controls">
          <button
            className={`pres-btn ${isAnimating ? 'active' : ''}`}
            onClick={() => setIsAnimating(!isAnimating)}
            aria-label={isAnimating ? 'Stop machinery demo' : 'Start machinery demo'}
          >
            <span className="pres-btn-icon">🚜</span>
            <span>Machinery: {isAnimating ? 'Running' : 'Start'}</span>
          </button>
          <div className="pres-divider" />
          <button
            className="pres-btn"
            onClick={toggleIrrigation}
            aria-label={irrigationActive ? 'Disable irrigation' : 'Enable irrigation'}
          >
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

      {/* Camera Bookmarks */}
      <div className="presentation-bookmarks">
        <span className="bookmarks-label">Camera Views:</span>
        {CAMERA_BOOKMARKS.map((bookmark) => (
          <button
            key={bookmark.id}
            className="pres-bookmark-btn"
            onClick={() => navigateToBookmark(bookmark)}
            title={bookmark.name}
          >
            {bookmark.name}
          </button>
        ))}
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

      {/* Machinery Demo Routes */}
      {isAnimating && (
        <div className="presentation-machinery">
          <span className="machinery-label">Active Demos:</span>
          {MACHINERY_ROUTES.map((route) => (
            <span key={route.id} className="machinery-badge" style={{ borderColor: route.color }}>
              {route.name}
            </span>
          ))}
        </div>
      )}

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
        <span>💡 Click locations to explore • Use camera bookmarks for quick navigation • Scroll to zoom • Press 1-8 for bookmarks</span>
      </div>
    </div>
  );
}
