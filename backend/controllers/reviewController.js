import Review from '../models/Review.js';
import ServiceProvider from '../models/ServiceProvider.js';

// Add review
export const addReview = async (req, res) => {
  try {
    const { serviceProviderId, userId, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const review = new Review({
      serviceProviderId,
      userId,
      rating,
      comment,
    });

    const savedReview = await review.save();

    // Update service provider rating
    const reviews = await Review.find({
      serviceProviderId,
      isApproved: true,
    });

    const averageRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await ServiceProvider.findByIdAndUpdate(serviceProviderId, {
      rating: averageRating,
      reviewCount: reviews.length,
    });

    res.status(201).json(savedReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get reviews for service provider
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      serviceProviderId: req.params.serviceProviderId,
      isApproved: true,
    }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
