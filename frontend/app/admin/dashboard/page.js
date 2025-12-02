'use client';

import { useEffect, useState } from 'react';
import { adminAPI } from '@/lib/api';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Approved Services</h3>
            <p className="text-3xl font-bold text-indigo-600">{stats?.totalServices || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Pending Approvals</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats?.pendingServices || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Total Reviews</h3>
            <p className="text-3xl font-bold text-green-600">{stats?.totalReviews || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Pending Reviews</h3>
            <p className="text-3xl font-bold text-red-600">{stats?.pendingReviews || 0}</p>
          </div>
        </div>

        {/* Services by Type */}
        {stats?.servicesByType && stats.servicesByType.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Services by Type</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {stats.servicesByType.map((type) => (
                <div key={type._id} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                  <p className="text-gray-700 font-semibold">{type._id}</p>
                  <p className="text-2xl font-bold text-indigo-600">{type.count}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin/approvals">
            <div className="bg-yellow-500 hover:bg-yellow-600 text-white p-6 rounded-lg shadow cursor-pointer transform hover:scale-105 transition">
              <h3 className="text-2xl font-bold mb-2">👥 Pending Approvals</h3>
              <p className="text-lg">{stats?.pendingServices || 0} awaiting approval</p>
            </div>
          </Link>
          <Link href="/admin/reviews">
            <div className="bg-red-500 hover:bg-red-600 text-white p-6 rounded-lg shadow cursor-pointer transform hover:scale-105 transition">
              <h3 className="text-2xl font-bold mb-2">📝 Pending Reviews</h3>
              <p className="text-lg">{stats?.pendingReviews || 0} awaiting approval</p>
            </div>
          </Link>
          <Link href="/admin/services">
            <div className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-lg shadow cursor-pointer transform hover:scale-105 transition">
              <h3 className="text-2xl font-bold mb-2">🔍 All Services</h3>
              <p className="text-lg">{stats?.totalServices || 0} total approved</p>
            </div>
          </Link>
          <button
            onClick={() => {
              localStorage.removeItem('adminToken');
              window.location.href = '/admin/login';
            }}
            className="bg-gray-500 hover:bg-gray-600 text-white p-6 rounded-lg shadow transform hover:scale-105 transition"
          >
            <h3 className="text-2xl font-bold mb-2">🚪 Logout</h3>
            <p className="text-lg">Sign out</p>
          </button>
        </div>
      </main>
    </div>
  );
}
