import React from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { removePlace } from '../store/routePlannerSlice';

const PlacesList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { places } = useAppSelector(state => state.routePlanner);

  const handleRemovePlace = (placeId: string) => {
    dispatch(removePlace(placeId));
  };

  // Function to convert text to Title Case (First Letter Caps For Each Word)
  const toTitleCase = (text: string): string => {
    return text
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="places-list">
      {places.map((place, index) => (
        <div key={place.id} className="place-item">
          <div className="place-number">{index + 1}</div>
          <div className="place-content">
            <div className="place-name" title={place.address}>
              {toTitleCase(place.name)}
            </div>
          </div>
          <div className="place-actions">
            <button 
              className="remove-btn"
              onClick={() => handleRemovePlace(place.id)}
              title="Remove place"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PlacesList;
