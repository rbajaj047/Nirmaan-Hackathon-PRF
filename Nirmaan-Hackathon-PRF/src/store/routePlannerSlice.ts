import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Place, RouteInfo, AppState } from '../types';

const initialState: AppState = {
  places: [],
  routeInfo: null,
  isLoading: false,
  message: null,
  autocompleteResults: [],
  savedAddresses: [],
  isLoadingAddresses: false,
};

const routePlannerSlice = createSlice({
  name: 'routePlanner',
  initialState,
  reducers: {
    addPlace: (state, action: PayloadAction<Place>) => {
      if (state.places.length >= 10) {
        state.message = {
          text: 'Maximum 10 places allowed',
          type: 'error',
        };
        return;
      }
      
      const exists = state.places.some(place => place.address === action.payload.address);
      if (exists) {
        state.message = {
          text: 'This place is already added',
          type: 'error',
        };
        return;
      }
      
      state.places.push(action.payload);
      // Remove success message for adding places
    },
    
    removePlace: (state, action: PayloadAction<string>) => {
      const index = state.places.findIndex(place => place.id === action.payload);
      if (index !== -1) {
        state.places.splice(index, 1);
        // Remove success message for removing places
        
        if (state.places.length === 0) {
          state.routeInfo = null;
        }
      }
    },
    
    clearAllPlaces: (state) => {
      state.places = [];
      state.routeInfo = null;
      // Remove success message for clearing places
    },
    
    setRouteInfo: (state, action: PayloadAction<RouteInfo>) => {
      state.routeInfo = action.payload;
      state.isLoading = false;
      // Remove success message for route optimization
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
      if (action.payload) {
        state.message = {
          text: 'Calculating optimal route...',
          type: 'loading',
        };
      }
    },
    
    setMessage: (state, action: PayloadAction<{ text: string; type: 'success' | 'error' | 'loading' } | null>) => {
      state.message = action.payload;
    },
    
    clearMessage: (state) => {
      state.message = null;
    },
    
    setAutocompleteResults: (state, action: PayloadAction<google.maps.places.AutocompletePrediction[]>) => {
      state.autocompleteResults = action.payload;
    },
    
    clearAutocompleteResults: (state) => {
      state.autocompleteResults = [];
    },
    
    setSavedAddresses: (state, action: PayloadAction<string[]>) => {
      state.savedAddresses = action.payload;
      state.isLoadingAddresses = false;
    },
    
    setLoadingAddresses: (state, action: PayloadAction<boolean>) => {
      state.isLoadingAddresses = action.payload;
    },
    
    addSavedAddressToPlaces: (state, action: PayloadAction<string>) => {
      if (state.places.length >= 10) {
        state.message = {
          text: 'Maximum 10 places allowed',
          type: 'error',
        };
        return;
      }
      
      const address = action.payload;
      const exists = state.places.some(place => place.address === address);
      if (exists) {
        state.message = {
          text: 'This address is already added to your route',
          type: 'error',
        };
        return;
      }
      
      // Parse address to get a readable name
      const addressParts = address.split(',');
      const name = addressParts[0].trim();
      
      const newPlace: Place = {
        id: Date.now().toString(),
        name: name,
        address: address,
      };
      
      state.places.push(newPlace);
      state.message = {
        text: 'Address added to route',
        type: 'success',
      };
    },
  },
});

export const {
  addPlace,
  removePlace,
  clearAllPlaces,
  setRouteInfo,
  setLoading,
  setMessage,
  clearMessage,
  setAutocompleteResults,
  clearAutocompleteResults,
  setSavedAddresses,
  setLoadingAddresses,
  addSavedAddressToPlaces,
} = routePlannerSlice.actions;

export default routePlannerSlice.reducer;
