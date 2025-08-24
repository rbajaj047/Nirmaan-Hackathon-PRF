import React from 'react';
import { useAppSelector } from '../hooks/redux';

const RouteInfo: React.FC = () => {
  const { routeInfo, places } = useAppSelector(state => state.routePlanner);

  if (!routeInfo) {
    return null;
  }

  return (
    <div className="route-info">
      <div className="route-header">
        <div className="route-icon">🗺️</div>
        <h3>Route Summary</h3>
      </div>
      
      <div className="route-stats">
        <div className="stat">
          <div className="stat-icon">📏</div>
          <div className="stat-content">
            <div className="stat-value">{routeInfo.totalDistance}</div>
            <div className="stat-label">Distance</div>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <div className="stat-value">{routeInfo.totalDuration}</div>
            <div className="stat-label">Duration</div>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">📍</div>
          <div className="stat-content">
            <div className="stat-value">{places.length}</div>
            <div className="stat-label">Stops</div>
          </div>
        </div>
      </div>

      <div className="route-path">
        <div className="route-path-header">
          <span className="route-path-icon">🛣️</span>
          <span className="route-path-title">Optimized Route</span>
        </div>
        
        <div className="route-stops">
          {routeInfo.optimizedOrder.map((place, index) => (
            <div key={index} className="route-stop">
              <div className="stop-indicator">
                <div className="stop-number">{index + 1}</div>
                {index < routeInfo.optimizedOrder.length - 1 && (
                  <div className="stop-connector"></div>
                )}
              </div>
              <div className="stop-content">
                <div className="stop-label">
                  {index === 0 ? '🚀 Start' : 
                   index === routeInfo.optimizedOrder.length - 1 ? '🏁 End' : 
                   `🛑 Stop ${index}`}
                </div>
                <div className="stop-address">{place}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RouteInfo;
