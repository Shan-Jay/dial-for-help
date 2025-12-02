'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { FaMapMarkerAlt } from 'react-icons/fa';

export default function LocationInput() {
  const { setUserLocation } = useStore();
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLoading(false);
          alert('Unable to get your location. Please enable location services.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">📍 Find Services Near You</h2>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Enter city or area"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />
        <button
          onClick={handleGetLocation}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
        >
          <FaMapMarkerAlt />
          {loading ? 'Getting Location...' : 'Use My Location'}
        </button>
      </div>
    </div>
  );
}
