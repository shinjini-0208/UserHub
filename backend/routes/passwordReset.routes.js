import express from 'express';

import {
  forgotPassword,
  resetPassword
} from '../controllers/passwordReset.controller.js';

import validate from '../middleware/validate.js';

import {
  forgotPasswordSchema,
  resetPasswordSchema
} from '../utils/validators.js';

const router = express.Router();

router.post(
  '/forgot-password',
  validate(forgotPasswordSchema),
  forgotPassword
);

router.post(
  '/reset-password',
  validate(resetPasswordSchema),
  resetPassword
);

export default router;