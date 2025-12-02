import mongoose from 'mongoose';

const ServiceProviderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
    },
    serviceType: {
      type: String,
      enum: ['Electrician', 'Plumber', 'Tailor', 'Tutor', 'Other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    address: {
      street: String,
      city: {
        type: String,
        required: true,
      },
      state: String,
      zipCode: String,
    },
    profileImage: String,
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    isApproved: {
      type: Boolean,
      default: false, // Require admin approval
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    yearsOfExperience: Number,
    certifications: [String],
    serviceArea: {
      type: Number,
      default: 5, // in km
    },
  },
  {
    timestamps: true,
  }
);

// Create geospatial index for location-based queries
ServiceProviderSchema.index({ location: '2dsphere' });

const ServiceProvider = mongoose.model('ServiceProvider', ServiceProviderSchema);

export default ServiceProvider;
