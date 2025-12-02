import express from 'express';
import {
  getNearbyServices,
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
  getServiceTypes,
} from '../controllers/serviceController.js';

const router = express.Router();

// Public routes
router.get('/nearby', getNearbyServices);
router.get('/types', getServiceTypes);
router.get('/', getAllServices);
router.get('/:id', getServiceById);

// Service provider routes
router.post('/', createService);
router.put('/:id', updateService);
router.delete('/:id', deleteService);

export default router;
