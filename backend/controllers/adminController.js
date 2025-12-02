import Admin from '../models/Admin.js';
import ServiceProvider from '../models/ServiceProvider.js';
import Review from '../models/Review.js';
import jwt from 'jsonwebtoken';

// Admin login
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, admin });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve service provider
export const approveService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const service = await ServiceProvider.findByIdAndUpdate(
      serviceId,
      { isApproved: true, approvedBy: req.userId },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({ message: 'Service approved', service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject service provider
export const rejectService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const service = await ServiceProvider.findByIdAndDelete(serviceId);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    res.json({ message: 'Service rejected and deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get pending approvals
export const getPendingApprovals = async (req, res) => {
  try {
    const pendingServices = await ServiceProvider.find({ isApproved: false });

    res.json(pendingServices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all services (admin view)
export const getAllServicesAdmin = async (req, res) => {
  try {
    const services = await ServiceProvider.find();

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve review
export const approveReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findByIdAndUpdate(
      reviewId,
      { isApproved: true },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.json({ message: 'Review approved', review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get pending reviews
export const getPendingReviews = async (req, res) => {
  try {
    const pendingReviews = await Review.find({ isApproved: false });

    res.json(pendingReviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalServices = await ServiceProvider.countDocuments({ isApproved: true });
    const pendingServices = await ServiceProvider.countDocuments({ isApproved: false });
    const totalReviews = await Review.countDocuments({ isApproved: true });
    const pendingReviews = await Review.countDocuments({ isApproved: false });

    const servicesByType = await ServiceProvider.aggregate([
      { $match: { isApproved: true } },
      { $group: { _id: '$serviceType', count: { $sum: 1 } } },
    ]);

    res.json({
      totalServices,
      pendingServices,
      totalReviews,
      pendingReviews,
      servicesByType,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
