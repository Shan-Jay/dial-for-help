'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { servicesAPI } from '@/lib/api';

export default function FilterBar() {
  const { filters, setFilters } = useStore();
  const [serviceTypes, setServiceTypes] = useState([]);

  useEffect(() => {
    fetchServiceTypes();
  }, []);

  const fetchServiceTypes = async () => {
    try {
      const response = await servicesAPI.getServiceTypes();
      setServiceTypes(response.data);
    } catch (error) {
      console.error('Error fetching service types:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Filter Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Service Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
          <select
            value={filters.serviceType}
            onChange={(e) => setFilters({ serviceType: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="">All Services</option>
            {serviceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Radius Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Radius: {filters.radius} km
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={filters.radius}
            onChange={(e) => setFilters({ radius: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>

        {/* Search Query */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={filters.searchQuery}
            onChange={(e) => setFilters({ searchQuery: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>
      </div>
    </div>
  );
}
