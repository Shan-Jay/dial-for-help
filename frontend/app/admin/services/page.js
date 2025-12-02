'use client';

import { useEffect, useState } from 'react';
import { adminAPI } from '@/lib/api';
import Link from 'next/link';

export default function AllServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllServices();
  }, []);

  const fetchAllServices = async () => {
    try {
      const response = await adminAPI.getAllServices();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;

    try {
      await adminAPI.rejectService(serviceId);
      setServices(services.filter((s) => s._id !== serviceId));
      alert('Service deleted!');
    } catch (error) {
      alert('Error deleting service');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">All Services</h1>
          <Link href="/admin/dashboard">
            <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100">
              Back to Dashboard
            </button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">No services available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service._id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-2">{service.serviceType}</p>
                <p className="text-sm text-gray-500 mb-4">{service.email}</p>

                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Rating:</span> {service.rating.toFixed(1)} ⭐
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Status:</span>{' '}
                    <span className={service.isApproved ? 'text-green-600' : 'text-yellow-600'}>
                      {service.isApproved ? '✓ Approved' : '⏳ Pending'}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Location:</span> {service.address?.city}
                  </p>
                </div>

                <p className="text-gray-700 text-sm mb-4 line-clamp-2">{service.description}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(service._id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                  <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded-lg text-sm">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
