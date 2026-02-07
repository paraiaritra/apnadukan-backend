// backend/routes/productRoutes.js
import express from 'express';
const router = express.Router();

import {
  getProducts,
  getProductById,
  createProduct,
} from '../controllers/productController.js';

import { protect, admin } from '../middleware/auth.js';

// Public
router.get('/', getProducts);
router.get('/:id', getProductById);

// Admin
router.post('/', protect, admin, createProduct);

export default router;
