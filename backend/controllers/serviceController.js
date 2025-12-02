import ServiceProvider from '../models/ServiceProvider.js';
import Review from '../models/Review.js';

// Get nearby service providers
export const getNearbyServices = async (req, res) => {
  try {
    const { latitude, longitude, serviceType, radius = 5 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude required' });
    }

    const query = {
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: (radius || 5) * 1000, // Convert km to meters
        },
      },
      isApproved: true,
      isActive: true,
    };

    if (serviceType) {
      query.serviceType = serviceType;
    }

    const services = await ServiceProvider.find(query).limit(50);

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all service providers (paginated)
export const getAllServices = async (req, res) => {
  try {
    const { serviceType, page = 1, limit = 20, search } = req.query;

    const query = { isApproved: true, isActive: true };

    if (serviceType) {
      query.serviceType = serviceType;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'address.city': { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const services = await ServiceProvider.find(query)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await ServiceProvider.countDocuments(query);

    res.json({
      services,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single service provider
export const getServiceById = async (req, res) => {
  try {
    const service = await ServiceProvider.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Get reviews
    const reviews = await Review.find({
      serviceProviderId: req.params.id,
      isApproved: true,
    });

    res.json({
      ...service.toObject(),
      reviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create service provider listing
export const createService = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      whatsappNumber,
      serviceType,
      description,
      latitude,
      longitude,
      address,
      yearsOfExperience,
      certifications,
      serviceArea,
    } = req.body;

    // Check if email already exists
    const existingService = await ServiceProvider.findOne({ email });
    if (existingService) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const newService = new ServiceProvider({
      name,
      email,
      phone,
      whatsappNumber,
      serviceType,
      description,
      location: {
        type: 'Point',
        coordinates: [parseFloat(longitude), parseFloat(latitude)],
      },
      address,
      yearsOfExperience,
      certifications,
      serviceArea,
      isApproved: false, // Require admin approval
    });

    const savedService = await newService.save();

    res.status(201).json({
      message: 'Service listing created. Awaiting admin approval.',
      service: savedService,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update service provider
export const updateService = async (req, res) => {
  try {
    const service = await ServiceProvider.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete service provider
export const deleteService = async (req, res) => {
  try {
    const service = await ServiceProvider.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get service types
export const getServiceTypes = async (req, res) => {
  try {
    const types = ['Electrician', 'Plumber', 'Tailor', 'Tutor', 'Other'];
    res.json(types);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
