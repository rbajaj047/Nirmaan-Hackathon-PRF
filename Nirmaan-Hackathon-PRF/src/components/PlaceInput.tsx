import React, { useState, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { addPlace, setAutocompleteResults, clearAutocompleteResults, setMessage } from '../store/routePlannerSlice';
import { googleMapsService } from '../services/googleMapsService';
import { Place } from '../types';

const PlaceInput: React.FC = () => {
  const dispatch = useAppDispatch();
  const { autocompleteResults } = useAppSelector(state => state.routePlanner);
  const [inputValue, setInputValue] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleAutocomplete = async () => {
      if (inputValue.trim().length < 2) {
        dispatch(clearAutocompleteResults());
        setShowDropdown(false);
        return;
      }

      try {
        const results = await googleMapsService.getAutocompleteResults(inputValue.trim());
        dispatch(setAutocompleteResults(results));
        setShowDropdown(results.length > 0);
      } catch (error) {
        console.error('Autocomplete error:', error);
        dispatch(clearAutocompleteResults());
        setShowDropdown(false);
      }
    };

    const timeoutId = setTimeout(handleAutocomplete, 300);
    return () => clearTimeout(timeoutId);
  }, [inputValue, dispatch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddPlace();
    }
  };

  const handleAddPlace = () => {
    const placeName = inputValue.trim();
    
    if (!placeName) {
      dispatch(setMessage({ text: 'Please enter a place name', type: 'error' }));
      return;
    }

    const newPlace: Place = {
      id: Date.now().toString(),
      name: placeName.split(',')[0] || placeName, // Use first part as name
      address: placeName,
    };

    dispatch(addPlace(newPlace));
    setInputValue('');
    setShowDropdown(false);
    dispatch(clearAutocompleteResults());
  };

  const handleSelectPrediction = (prediction: google.maps.places.AutocompletePrediction) => {
    const newPlace: Place = {
      id: Date.now().toString(),
      name: prediction.structured_formatting?.main_text || prediction.description.split(',')[0],
      address: prediction.description,
    };

    dispatch(addPlace(newPlace));
    setInputValue('');
    setShowDropdown(false);
    dispatch(clearAutocompleteResults());
  };

  const handleBlur = () => {
    // Delay hiding dropdown to allow click on items
    setTimeout(() => {
      setShowDropdown(false);
    }, 200);
  };

  return (
    <div className="input-group">
      <label htmlFor="placeInput">Add Addresses (Locations in India)</label>
      <div className="input-container">
        <input
          ref={inputRef}
          type="text"
          id="placeInput"
          className="place-input"
          placeholder="e.g., 123 MG Road, Mumbai, Maharashtra..."
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          onBlur={handleBlur}
          onFocus={() => setShowDropdown(autocompleteResults.length > 0)}
          autoComplete="off"
        />
        <div 
          ref={dropdownRef}
          className={`autocomplete-dropdown ${showDropdown ? 'show' : ''}`}
        >
          {autocompleteResults.slice(0, 5).map((prediction) => (
            <div
              key={prediction.place_id}
              className="autocomplete-item"
              onClick={() => handleSelectPrediction(prediction)}
            >
              {prediction.description}
            </div>
          ))}
        </div>
      </div>
      <button 
        className="btn btn-primary"
        onClick={handleAddPlace}
      >
        ➕ Add Address
      </button>
    </div>
  );
};

export default PlaceInput;
