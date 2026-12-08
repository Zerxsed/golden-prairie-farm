import { Canvas } from '@react-three/fiber';
import { TopNavigation } from './components/TopNavigation';
import { SidePanel } from './components/SidePanel';
import { FarmStats } from './components/FarmStats';
import { InfoPanel } from './components/InfoPanel';
import { PresentationMode } from './components/PresentationMode';
import { FarmScene } from './models/FarmScene';
import { useFarmStore } from './hooks/useFarmStore';
import './App.css';

function App() {
  const { panelData, closePanel, viewMode } = useFarmStore();

  return (
    <div className="app">
      {/* 3D Canvas */}
      <div className="canvas-container">
        <Canvas
          camera={{
            position: [0, 80, 100],
            fov: 50,
            near: 0.1,
            far: 500,
          }}
          shadows={true}
          gl={{
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: 'high-performance',
          }}
          onCreated={(state) => {
            state.gl.setClearColor('#87CEEB', 1);
            state.gl.shadowMap.enabled = true;
            state.gl.shadowMap.type = 2; // PCFSoftShadowMap
            state.gl.toneMapping = 1; // ACESFilmicToneMapping
            state.gl.toneMappingExposure = 1.1;
          }}
        >
          <FarmScene />
        </Canvas>
      </div>

      {/* UI Overlays */}
      <TopNavigation />

      {viewMode !== 'presentation' && (
        <>
          <SidePanel />
          <FarmStats />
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