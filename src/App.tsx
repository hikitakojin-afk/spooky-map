import { useState, useEffect } from 'react';
import type { Category, Location } from './data/locations';
import { SPOOKY_LOCATIONS } from './data/locations';
import Sidebar from './components/Sidebar';
import MapArea from './components/MapArea';
import SpotSubmissionForm from './components/SpotSubmissionForm';
import { useLocalStorage } from './hooks/useLocalStorage';
import { fetchOverpassRuins } from './api/overpass';
import 'leaflet/dist/leaflet.css';

function App() {
  const [activeCategories, setActiveCategories] = useState<Set<Category>>(
    new Set(['urban-legend', 'paranormal', 'haunted-house', 'ruins', 'stigmatized'])
  );

  const [loading, setLoading] = useState(true);
  const [userLocations, setUserLocations] = useLocalStorage<Location[]>('spooky_user_locations', []);
  const [overpassLocations, setOverpassLocations] = useState<Location[]>([]);
  const [isAddMode, setIsAddMode] = useState(false);
  const [submissionCoords, setSubmissionCoords] = useState<{ lat: number, lng: number } | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Fetch Overpass Ruins in background
    fetchOverpassRuins().then(data => {
      setOverpassLocations(data);
    });

    // Simulate initial loading for dramatic effect
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleCategory = (category: Category) => {
    setActiveCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const allLocations = [...SPOOKY_LOCATIONS, ...userLocations, ...overpassLocations];
  const filteredLocations = allLocations.filter(loc => activeCategories.has(loc.category));

  const handleMapClick = (lat: number, lng: number) => {
    setSubmissionCoords({ lat, lng });
  };

  const handleSubmission = (newLocation: Location) => {
    setUserLocations(prev => [...prev, newLocation]);
    setSubmissionCoords(null);
    setIsAddMode(false);
  };

  return (
    <div className="app-container">
      {loading && (
        <div className="loading-overlay">
          <div className="loading-text">畏怖の地図</div>
        </div>
      )}

      {submissionCoords && (
        <SpotSubmissionForm
          lat={submissionCoords.lat}
          lng={submissionCoords.lng}
          onSubmit={handleSubmission}
          onCancel={() => setSubmissionCoords(null)}
        />
      )}

      <button className="mobile-menu-btn" onClick={() => setIsSidebarOpen(true)}>
        ☰ メニュー
      </button>

      <Sidebar
        activeCategories={activeCategories}
        onToggleCategory={toggleCategory}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <button className={`btn-add-spot ${isAddMode ? 'active' : ''}`} onClick={() => setIsAddMode(!isAddMode)}>
        {isAddMode ? '＋ キャンセル' : '＋ 新規スポット追加'}
      </button>

      <div className="map-container">
        <MapArea locations={filteredLocations} isAddMode={isAddMode} onMapClick={handleMapClick} />
      </div>
    </div>
  );
}

export default App;
