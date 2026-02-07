import express from 'express';
const router = express.Router();

import {
  authUser,
  registerUser,
  getUserProfile
} from '../controllers/userController.js';

import { protect } from '../middleware/auth.js';

// REGISTER
router.post('/', registerUser);

// LOGIN
router.post('/login', authUser);

// PROFILE
router.get('/profile', protect, getUserProfile);

export default router;
