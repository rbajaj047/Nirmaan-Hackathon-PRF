import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSavedAddresses, setLoadingAddresses, addSavedAddressToPlaces, setMessage } from '../store/routePlannerSlice';
import { addressService } from '../services/addressService';

const SavedAddresses: React.FC = () => {
  const dispatch = useAppDispatch();
  const { savedAddresses, isLoadingAddresses } = useAppSelector(state => state.routePlanner);
  const [userId, setUserId] = useState('67f4bca7a71de72958556ee6'); // Default user ID
  const [showAddresses, setShowAddresses] = useState(false);

  const fetchAddresses = async () => {
    if (!userId.trim()) {
      dispatch(setMessage({ text: 'Please enter a valid User ID', type: 'error' }));
      return;
    }

    dispatch(setLoadingAddresses(true));
    try {
      const response = await addressService.getAddresses(userId);
      dispatch(setSavedAddresses(response.presentAddresses));
      setShowAddresses(true);
      dispatch(setMessage({ text: `Found ${response.presentAddresses.length} saved addresses`, type: 'success' }));
    } catch (error) {
      dispatch(setLoadingAddresses(false));
      dispatch(setMessage({ 
        text: error instanceof Error ? error.message : 'Failed to fetch addresses', 
        type: 'error' 
      }));
    }
  };

  const handleAddAddress = (address: string) => {
    dispatch(addSavedAddressToPlaces(address));
  };

  const parseAddressForDisplay = (address: string) => {
    const parsed = addressService.parseAddress(address);
    return {
      name: parsed.name,
      location: address.substring(parsed.name.length).replace(/^[,\s]+/, '')
    };
  };

  return (
    <div className="saved-addresses">
      <div className="saved-addresses-header">
        <h3>📍 Your Saved Addresses</h3>
        
        <div className="user-id-input">
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter User ID"
            className="input-field"
          />
          <button 
            onClick={fetchAddresses}
            disabled={isLoadingAddresses}
            className="btn btn-primary"
          >
            {isLoadingAddresses ? '⏳ Loading...' : '🔍 Load Addresses'}
          </button>
        </div>
      </div>

      {showAddresses && (
        <div className="addresses-list">
          {savedAddresses.length === 0 ? (
            <div className="no-addresses">
              <p>No saved addresses found for this user.</p>
            </div>
          ) : (
            <>
              <div className="addresses-count">
                <p>{savedAddresses.length} saved address{savedAddresses.length !== 1 ? 'es' : ''} found</p>
              </div>
              
              <div className="addresses-grid">
                {savedAddresses.map((address, index) => {
                  const { name, location } = parseAddressForDisplay(address);
                  return (
                    <div key={index} className="address-card">
                      <div className="address-info">
                        <div className="address-name">{name}</div>
                        <div className="address-location">{location}</div>
                      </div>
                      <button
                        onClick={() => handleAddAddress(address)}
                        className="btn btn-add-address"
                        title="Add to route"
                      >
                        ➕
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SavedAddresses;
