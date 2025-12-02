'use client';

import { FaStar, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { SiWhatsapp } from 'react-icons/si';
import Link from 'next/link';

export default function ServiceCard({ service }) {
  const openWhatsApp = () => {
    const message = `Hello ${service.name}, I found you on Neighborhood Service Finder app. I'm interested in your services.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${service.whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
          <p className="text-sm text-gray-500">{service.serviceType}</p>
        </div>
        <div className="bg-blue-100 px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-blue-800">{service.serviceType}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              size={16}
              className={i < Math.round(service.rating) ? 'text-yellow-400' : 'text-gray-300'}
            />
          ))}
        </div>
        <span className="text-sm text-gray-600">
          {service.rating.toFixed(1)} ({service.reviewCount} reviews)
        </span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
        <FaMapMarkerAlt className="text-red-500" />
        <span>{service.address?.city}</span>
      </div>

      {/* Experience */}
      {service.yearsOfExperience && (
        <p className="text-sm text-gray-600 mb-4">
          📅 {service.yearsOfExperience} years experience
        </p>
      )}

      {/* Contact Buttons */}
      <div className="flex gap-3 mt-6">
        <a
          href={`tel:${service.phone}`}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-sm"
        >
          <FaPhone size={16} /> Call
        </a>
        <button
          onClick={openWhatsApp}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-sm"
        >
          <SiWhatsapp size={16} /> WhatsApp
        </button>
        <Link href={`/services/${service._id}`}>
          <button className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm">
            Details
          </button>
        </Link>
      </div>
    </div>
  );
}
