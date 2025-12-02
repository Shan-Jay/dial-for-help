import express from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import {
  adminLogin,
  approveService,
  rejectService,
  getPendingApprovals,
  getAllServicesAdmin,
  approveReview,
  getPendingReviews,
  getDashboardStats,
} from '../controllers/adminController.js';

const router = express.Router();

// Public route
router.post('/login', adminLogin);

// Protected routes
router.get('/dashboard/stats', authMiddleware, adminMiddleware, getDashboardStats);
router.get('/approvals/pending', authMiddleware, adminMiddleware, getPendingApprovals);
router.get('/reviews/pending', authMiddleware, adminMiddleware, getPendingReviews);
router.get('/services', authMiddleware, adminMiddleware, getAllServicesAdmin);

router.put('/approvals/:serviceId', authMiddleware, adminMiddleware, approveService);
router.delete('/approvals/:serviceId', authMiddleware, adminMiddleware, rejectService);
router.put('/reviews/:reviewId', authMiddleware, adminMiddleware, approveReview);

export default router;
