import { GoogleMapsState } from '../types';

class GoogleMapsService {
  private state: GoogleMapsState = {
    map: null,
    directionsService: null,
    directionsRenderer: null,
    placesService: null,
    autocompleteService: null,
    markers: [],
  };

  initializeMap(mapElement: HTMLElement): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!window.google) {
        reject(new Error('Google Maps API not loaded'));
        return;
      }

      try {
        // Only initialize if not already initialized or if map element changed
        if (!this.state.map || this.state.map.getDiv() !== mapElement) {
          // Initialize map centered on India
          this.state.map = new google.maps.Map(mapElement, {
            zoom: 5,
            center: { lat: 20.5937, lng: 78.9629 }, // Center of India
            mapTypeControl: true,
            streetViewControl: false,
            fullscreenControl: true,
          });

          // Initialize services
          this.state.directionsService = new google.maps.DirectionsService();
          this.state.directionsRenderer = new google.maps.DirectionsRenderer({
            draggable: true,
            panel: null,
          });
          this.state.directionsRenderer.setMap(this.state.map);

          // Initialize Places services if available
          if (typeof google.maps.places !== 'undefined') {
            this.state.placesService = new google.maps.places.PlacesService(this.state.map);
            this.state.autocompleteService = new google.maps.places.AutocompleteService();
          }
        } else {
          // If map exists but container changed, just update the container
          if (this.state.directionsRenderer) {
            this.state.directionsRenderer.setMap(this.state.map);
          }
        }

        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  getAutocompleteResults(query: string): Promise<google.maps.places.AutocompletePrediction[]> {
    return new Promise((resolve, reject) => {
      if (!this.state.autocompleteService) {
        reject(new Error('Autocomplete service not available'));
        return;
      }

      if (query.length < 2) {
        resolve([]);
        return;
      }

      const request = {
        input: query,
        componentRestrictions: { country: 'IN' }, // Restrict to India
        types: ['establishment', 'geocode'],
      };

      this.state.autocompleteService.getPlacePredictions(request, (predictions, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
          resolve(predictions);
        } else {
          resolve([]);
        }
      });
    });
  }

  optimizeRoute(places: string[]): Promise<{
    totalDistance: string;
    totalDuration: string;
    optimizedOrder: string[];
  }> {
    return new Promise((resolve, reject) => {
      if (!this.state.directionsService || !this.state.directionsRenderer) {
        reject(new Error('Directions service not available'));
        return;
      }

      if (places.length < 2) {
        reject(new Error('At least 2 places required'));
        return;
      }

      const origin = places[0];
      const destination = places[places.length - 1];
      const waypoints = places.slice(1, -1).map(place => ({
        location: place,
        stopover: true,
      }));

      const request: google.maps.DirectionsRequest = {
        origin: origin,
        destination: destination,
        waypoints: waypoints,
        optimizeWaypoints: true,
        travelMode: google.maps.TravelMode.DRIVING,
        unitSystem: google.maps.UnitSystem.METRIC,
        region: 'IN',
      };

      this.state.directionsService.route(request, (response, status) => {
        if (status === 'OK' && response) {
          this.state.directionsRenderer!.setDirections(response);
          
          const route = response.routes[0];
          const legs = route.legs;
          
          let totalDistance = 0;
          let totalDuration = 0;
          
          legs.forEach(segment => {
            totalDistance += segment.distance!.value;
            totalDuration += segment.duration!.value;
          });

          // Convert to readable format
          const distanceKm = (totalDistance / 1000).toFixed(1);
          const durationHours = Math.floor(totalDuration / 3600);
          const durationMinutes = Math.floor((totalDuration % 3600) / 60);
          
          // Get optimized order
          const waypointOrder = route.waypoint_order || [];
          const optimizedOrder = [places[0]]; // Start with origin
          
          // Add waypoints in optimized order
          waypointOrder.forEach(index => {
            optimizedOrder.push(places[index + 1]); // +1 because waypoints exclude origin
          });
          
          // Add destination (always add if we have more than 1 place)
          if (places.length > 1) {
            optimizedOrder.push(places[places.length - 1]);
          }

          resolve({
            totalDistance: `${distanceKm} km`,
            totalDuration: `${durationHours}h ${durationMinutes}m`,
            optimizedOrder,
          });
        } else {
          let errorMessage = 'Failed to calculate route';
          switch(status) {
            case 'NOT_FOUND':
              errorMessage = 'One or more locations could not be found';
              break;
            case 'ZERO_RESULTS':
              errorMessage = 'No route could be found between the locations';
              break;
            case 'MAX_WAYPOINTS_EXCEEDED':
              errorMessage = 'Too many waypoints (max 8 allowed)';
              break;
            case 'OVER_QUERY_LIMIT':
              errorMessage = 'API quota exceeded. Please try again later';
              break;
            default:
              errorMessage = `Route calculation failed: ${status}`;
          }
          reject(new Error(errorMessage));
        }
      });
    });
  }

  clearRoute(): void {
    if (this.state.directionsRenderer) {
      this.state.directionsRenderer.setDirections({
        routes: [],
        request: {} as google.maps.DirectionsRequest
      } as google.maps.DirectionsResult);
    }
    this.clearMarkers();
  }

  clearMarkers(): void {
    this.state.markers.forEach(marker => marker.setMap(null));
    this.state.markers = [];
  }

  isInitialized(): boolean {
    return this.state.map !== null;
  }

  getMap(): google.maps.Map | null {
    return this.state.map;
  }
}

export const googleMapsService = new GoogleMapsService();
