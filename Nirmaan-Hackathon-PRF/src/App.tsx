import React, { useState, useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Sidebar from './components/Sidebar';
import Map from './components/Map';
import './App.css';

const App: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [showMapOnMobile, setShowMapOnMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleShowMap = () => {
    setShowMapOnMobile(true);
  };

  const handleBackToHome = () => {
    setShowMapOnMobile(false);
  };

  return (
    <Provider store={store}>
      <div className={`container ${isMobile ? 'mobile-view' : ''}`}>
        {isMobile ? (
          // Mobile View
          <>
            {!showMapOnMobile ? (
              // Show Sidebar with "Show on Map" button
              <div className="mobile-sidebar">
                <Sidebar onShowMap={handleShowMap} isMobile={true} />
              </div>
            ) : (
              // Show Full-screen Map with Back button
              <div className="mobile-map-container">
                <div className="mobile-map-header">
                  <button 
                    className="back-button"
                    onClick={handleBackToHome}
                    title="Back to addresses"
                  >
                    ← Back
                  </button>
                  <h2>Route Map</h2>
                </div>
                <div className="mobile-map">
                  <Map />
                </div>
              </div>
            )}
          </>
        ) : (
          // Desktop View
          <>
            <Sidebar />
            <Map />
          </>
        )}
      </div>
    </Provider>
  );
};

export default App;
