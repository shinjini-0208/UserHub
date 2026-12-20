import express from 'express';

import {
  registerUser,
  loginUser,
  logoutUser
} from '../controllers/auth.controller.js';

import { protect } from '../middleware/auth.middleware.js';

import validate from '../middleware/validate.js';

import {
  registerSchema,
  loginSchema
} from '../utils/validators.js';

const router = express.Router();

// Registration
router.post('/register', validate(registerSchema), registerUser);

// Login
router.post('/login', validate(loginSchema), loginUser);

// Logout
router.post('/logout', protect, logoutUser);

// Get logged-in user
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }
  });
});

export default router;