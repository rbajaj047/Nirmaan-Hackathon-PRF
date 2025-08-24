import React, { useEffect, useRef } from 'react';
import { useAppSelector } from '../hooks/redux';
import { googleMapsService } from '../services/googleMapsService';

interface MapProps {
  onMapReady?: () => void;
}

const Map: React.FC<MapProps> = ({ onMapReady }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const { places, routeInfo } = useAppSelector(state => state.routePlanner);

  useEffect(() => {
    const initializeMap = async () => {
      if (mapRef.current) {
        try {
          // Initialize the map - service will handle re-initialization logic
          await googleMapsService.initializeMap(mapRef.current);
          onMapReady?.();
          
          // If we have route info and places, restore the route after map initialization
          if (routeInfo && places.length >= 2) {
            setTimeout(async () => {
              try {
                const placeAddresses = places.map(place => place.address);
                await googleMapsService.optimizeRoute(placeAddresses);
                console.log('Route restored on map');
              } catch (error) {
                console.error('Failed to restore route on map:', error);
              }
            }, 300);
          }
          
          // Trigger a resize event to ensure the map renders correctly
          setTimeout(() => {
            if (window.google && window.google.maps) {
              const map = googleMapsService.getMap();
              if (map) {
                window.google.maps.event.trigger(map, 'resize');
              }
            }
          }, 500);
        } catch (error) {
          console.error('Failed to initialize map:', error);
        }
      }
    };

    // Wait for Google Maps API to load
    const checkGoogleMaps = () => {
      if (window.google && window.google.maps) {
        initializeMap();
      } else {
        setTimeout(checkGoogleMaps, 100);
      }
    };

    checkGoogleMaps();
  }, [onMapReady, places, routeInfo]);

  return <div id="map" ref={mapRef} style={{ flex: 1, height: '100%' }} />;
};

export default Map;
