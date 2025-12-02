'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { servicesAPI } from '@/lib/api';
import ServiceCard from '@/components/ServiceCard';
import FilterBar from '@/components/FilterBar';
import LocationInput from '@/components/LocationInput';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Home() {
  const { userLocation, filters } = useStore();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userLocation && userLocation.latitude && userLocation.longitude) {
      fetchNearbyServices();
    }
  }, [userLocation, filters]);

  const fetchNearbyServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await servicesAPI.getNearbyServices(
        userLocation.latitude,
        userLocation.longitude,
        filters.serviceType,
        filters.radius
      );
      setServices(response.data);
    } catch (err) {
      setError('Failed to fetch services');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">🔧 Dial For Help</div>
          <div className="flex gap-4">
            <Link href="/services/create">
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
                Post Service
              </button>
            </Link>
            <Link href="/admin/login">
              <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg">
                Admin
              </button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Location Input */}
        <LocationInput />

        {/* Filter Bar */}
        <FilterBar />

        {/* Services Grid */}
        <div className="mt-8">
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {!loading && services.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          )}

          {!loading && services.length === 0 && !error && userLocation && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No services found in your area.</p>
              <p className="text-gray-500 mt-2">Try adjusting your search radius or filters.</p>
            </div>
          )}

          {!userLocation && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Enter your location to find services nearby.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
