'use client';

import { useEffect, useState } from 'react';
import { adminAPI } from '@/lib/api';
import Link from 'next/link';

export default function PendingApprovals() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState(null);

  useEffect(() => {
    fetchPendingServices();
  }, []);

  const fetchPendingServices = async () => {
    try {
      const response = await adminAPI.getPendingApprovals();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching pending services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (serviceId) => {
    setActioning(serviceId);
    try {
      await adminAPI.approveService(serviceId);
      setServices(services.filter((s) => s._id !== serviceId));
      alert('Service approved!');
    } catch (error) {
      alert('Error approving service');
    } finally {
      setActioning(null);
    }
  };

  const handleReject = async (serviceId) => {
    if (!window.confirm('Are you sure you want to reject this service?')) return;

    setActioning(serviceId);
    try {
      await adminAPI.rejectService(serviceId);
      setServices(services.filter((s) => s._id !== serviceId));
      alert('Service rejected!');
    } catch (error) {
      alert('Error rejecting service');
    } finally {
      setActioning(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">Pending Service Approvals</h1>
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
            <p className="text-gray-600 text-lg">No pending services for approval</p>
          </div>
        ) : (
          <div className="space-y-6">
            {services.map((service) => (
              <div key={service._id} className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
                    <p className="text-gray-600">{service.serviceType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold">{service.email}</p>
                    <p className="text-sm text-gray-600 mt-2">Phone</p>
                    <p className="font-semibold">{service.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-semibold">{service.address?.city}</p>
                    <p className="text-sm text-gray-600 mt-2">Experience</p>
                    <p className="font-semibold">{service.yearsOfExperience || 'N/A'} years</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{service.description}</p>

                {service.certifications && service.certifications.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 font-semibold">Certifications:</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {service.certifications.map((cert, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(service._id)}
                    disabled={actioning === service._id}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg disabled:opacity-50"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => handleReject(service._id)}
                    disabled={actioning === service._id}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg disabled:opacity-50"
                  >
                    ✕ Reject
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
