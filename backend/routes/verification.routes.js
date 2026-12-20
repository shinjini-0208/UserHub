
import express from 'express';

import {
    verifyEmail,
    resendOTP
} from '../controllers/verification.controller.js';

const router = express.Router();

router.post('/verify-email', verifyEmail);

router.post('/resend-otp', resendOTP);

export default router;
