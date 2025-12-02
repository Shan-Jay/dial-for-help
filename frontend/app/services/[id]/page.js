'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { servicesAPI, reviewsAPI } from '@/lib/api';
import { FaStar, FaPhone } from 'react-icons/fa';
import { SiWhatsapp } from 'react-icons/si';

export default function ServiceDetail() {
  const params = useParams();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetchService();
  }, [params.id]);

  const fetchService = async () => {
    try {
      const response = await servicesAPI.getServiceById(params.id);
      setService(response.data);
      setReviews(response.data.reviews || []);
    } catch (error) {
      console.error('Error fetching service:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);

    try {
      await reviewsAPI.addReview({
        serviceProviderId: params.id,
        userId: 'anonymous-' + Date.now(),
        rating: parseInt(newReview.rating),
        comment: newReview.comment,
      });

      alert('Review submitted successfully!');
      setNewReview({ rating: 5, comment: '' });
      fetchService();
    } catch (error) {
      alert('Error submitting review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const openWhatsApp = () => {
    const message = `Hello ${service.name}, I found you on Neighborhood Service Finder app. I'm interested in your services.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${service.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!service) {
    return <div className="text-center py-12">Service not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800">{service.name}</h1>
              <p className="text-xl text-gray-600 mt-2">{service.serviceType}</p>
            </div>
          </div>

          {/* Rating and Stats */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  size={20}
                  className={i < Math.round(service.rating) ? 'text-yellow-400' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-lg text-gray-600">
              {service.rating.toFixed(1)} ({service.reviewCount} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 text-lg mb-6">{service.description}</p>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">📍 Location</p>
              <p className="font-semibold">{service.address?.city}, {service.address?.state}</p>
            </div>
            {service.yearsOfExperience && (
              <div>
                <p className="text-sm text-gray-600">📅 Experience</p>
                <p className="font-semibold">{service.yearsOfExperience} years</p>
              </div>
            )}
          </div>

          {/* Contact Buttons */}
          <div className="flex gap-3">
            <a
              href={`tel:${service.phone}`}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold"
            >
              <FaPhone /> Call: {service.phone}
            </a>
            <button
              onClick={openWhatsApp}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold"
            >
              <SiWhatsapp /> WhatsApp
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Reviews</h2>

          {/* Add Review Form */}
          <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Leave a Review</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Good</option>
                <option value="3">⭐⭐⭐ Average</option>
                <option value="2">⭐⭐ Poor</option>
                <option value="1">⭐ Very Poor</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Share your experience..."
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <button
              type="submit"
              disabled={submittingReview}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg disabled:opacity-50"
            >
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div key={review._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          size={16}
                          className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No reviews yet. Be the first to review!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
