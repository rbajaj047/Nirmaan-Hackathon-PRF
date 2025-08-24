import React from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { clearAllPlaces, setLoading, setRouteInfo, setMessage } from '../store/routePlannerSlice';
import { googleMapsService } from '../services/googleMapsService';
import PlaceInput from './PlaceInput';
import PlacesList from './PlacesList';
import RouteInfo from './RouteInfo';
import MessageArea from './MessageArea';
import SavedAddresses from './SavedAddresses';

interface SidebarProps {
  onShowMap?: () => void;
  isMobile?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ onShowMap, isMobile = false }) => {
  const dispatch = useAppDispatch();
  const { places, isLoading, routeInfo } = useAppSelector(state => state.routePlanner);

  const handleOptimizeRoute = async () => {
    if (places.length < 2) {
      dispatch(setMessage({ text: 'Please add at least 2 places', type: 'error' }));
      return;
    }

    dispatch(setLoading(true));

    try {
      const placeAddresses = places.map(place => place.address);
      const result = await googleMapsService.optimizeRoute(placeAddresses);
      
      dispatch(setRouteInfo({
        totalDistance: result.totalDistance,
        totalDuration: result.totalDuration,
        totalPlaces: places.length,
        optimizedOrder: result.optimizedOrder,
      }));
    } catch (error) {
      dispatch(setLoading(false));
      dispatch(setMessage({ 
        text: error instanceof Error ? error.message : 'Failed to calculate route', 
        type: 'error' 
      }));
    }
  };

  const handleClearAll = () => {
    dispatch(clearAllPlaces());
    googleMapsService.clearRoute();
  };

  const getOptimizeButtonText = () => {
    if (places.length >= 2) {
      return `🚀 Optimize Route (${places.length} places)`;
    }
    return '🚀 Find Optimal Route (Add 2+ places)';
  };

  return (
    <div className="sidebar">
      <div className="header">
        <h1>🗺️ Route Optimizer</h1>
        <p>Find optimal routes between addresses in India</p>
      </div>
      
      <div className="controls">
        <div className="controls-content">
          <SavedAddresses />
          
          <PlaceInput />
          
          <PlacesList />
          
          <RouteInfo />
          
          {/* Mobile Show on Map Button - positioned below RouteInfo and above action buttons */}
          {isMobile && routeInfo && onShowMap && (
            <button 
              className="btn btn-primary mobile-show-map-btn"
              onClick={onShowMap}
            >
              🗺️ Show on Map
            </button>
          )}
        </div>
        
        <div className="controls-actions">
          <button 
            className="btn btn-success"
            onClick={handleOptimizeRoute}
            disabled={places.length < 2 || isLoading}
          >
            {getOptimizeButtonText()}
          </button>
          
          <button 
            className="btn btn-clear"
            onClick={handleClearAll}
          >
            🗑️ Clear All Addresses
          </button>
          
          <MessageArea />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
