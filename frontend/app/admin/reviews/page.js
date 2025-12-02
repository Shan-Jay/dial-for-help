'use client';

import { useEffect, useState } from 'react';
import { adminAPI } from '@/lib/api';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';

export default function PendingReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState(null);

  useEffect(() => {
    fetchPendingReviews();
  }, []);

  const fetchPendingReviews = async () => {
    try {
      const response = await adminAPI.getPendingReviews();
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching pending reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (reviewId) => {
    setActioning(reviewId);
    try {
      await adminAPI.approveReview(reviewId);
      setReviews(reviews.filter((r) => r._id !== reviewId));
      alert('Review approved!');
    } catch (error) {
      alert('Error approving review');
    } finally {
      setActioning(null);
    }
  };

  const handleReject = async (reviewId) => {
    setActioning(reviewId);
    try {
      // Implement delete review endpoint or just remove from pending
      setReviews(reviews.filter((r) => r._id !== reviewId));
      alert('Review rejected!');
    } catch (error) {
      alert('Error rejecting review');
    } finally {
      setActioning(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white p-6 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">Pending Reviews</h1>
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
        ) : reviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 text-lg">No pending reviews for approval</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review._id} className="bg-white rounded-lg shadow p-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-600">Service Provider ID: {review.serviceProviderId}</p>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          size={18}
                          className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">
                    Submitted on {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <p className="text-gray-700 mb-4 bg-gray-50 p-4 rounded-lg">{review.comment}</p>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(review._id)}
                    disabled={actioning === review._id}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg disabled:opacity-50"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => handleReject(review._id)}
                    disabled={actioning === review._id}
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
