import { TopNavigation } from './components/TopNavigation';
import { SidePanel } from './components/SidePanel';
import { FarmStats } from './components/FarmStats';
import { InfoPanel } from './components/InfoPanel';
import { PresentationMode } from './components/PresentationMode';
import { SeasonalCalendar } from './components/SeasonalCalendar';
import { FarmCanvas } from './models/FarmScene';
import { useFarmStore } from './hooks/useFarmStore';
import './App.css';

function App() {
  const { panelData, closePanel, viewMode } = useFarmStore();

  return (
    <div className="app">
      {/* 3D Canvas */}
      <div className="canvas-container">
        <FarmCanvas />
      </div>

      {/* UI Overlays */}
      <TopNavigation />

      {viewMode === 'calendar' ? (
        <div className="calendar-view">
          <SeasonalCalendar />
        </div>
      ) : (
        <>
          {viewMode !== 'presentation' && (
            <>
              <SidePanel />
              <FarmStats />
            </>
          )}
        </>
      )}

      <InfoPanel
        location={panelData.location}
        isOpen={panelData.isOpen}
        onClose={closePanel}
      />

      <PresentationMode />
    </div>
  );
}

export default App;
