export interface Place {
  id: string;
  name: string;
  address: string;
}

export interface RouteInfo {
  totalDistance: string;
  totalDuration: string;
  totalPlaces: number;
  optimizedOrder: string[];
}

export interface AppState {
  places: Place[];
  routeInfo: RouteInfo | null;
  isLoading: boolean;
  message: {
    text: string;
    type: 'success' | 'error' | 'loading';
  } | null;
  autocompleteResults: google.maps.places.AutocompletePrediction[];
  savedAddresses: string[];
  isLoadingAddresses: boolean;
}

export interface GoogleMapsState {
  map: google.maps.Map | null;
  directionsService: google.maps.DirectionsService | null;
  directionsRenderer: google.maps.DirectionsRenderer | null;
  placesService: google.maps.places.PlacesService | null;
  autocompleteService: google.maps.places.AutocompleteService | null;
  markers: google.maps.Marker[];
}
