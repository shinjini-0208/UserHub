
import User from '../models/User.js';
import EmailVerification from '../models/EmailVerification.js';
import { hashOTP } from '../utils/otp.js';
import { createAndSendOTP } from '../services/verification.service.js';

// Verify email OTP
export const verifyEmail = async (req, res, next) => {
    try {
        const { email, otp } = req.body;

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email or OTP.'
            });
        }

        if (user.isVerified) {
            return res.status(200).json({
                success: true,
                message: 'Email is already verified.'
            });
        }

        const verification = await EmailVerification.findOne({
            userId: user._id
        });

        if (!verification) {
            return res.status(400).json({
                success: false,
                message: 'OTP is invalid or expired. Request a new OTP.'
            });
        }

        if (verification.expiresAt <= new Date()) {
            await EmailVerification.deleteOne({
                _id: verification._id
            });

            return res.status(400).json({
                success: false,
                message: 'OTP has expired. Request a new OTP.'
            });
        }

        if (verification.attempts >= 5) {
            return res.status(429).json({
                success: false,
                message: 'Maximum attempts reached. Request a new OTP.'
            });
        }

        const enteredHash = hashOTP(otp);

        if (enteredHash !== verification.otpHash) {
            verification.attempts += 1;
            await verification.save();

            return res.status(400).json({
                success: false,
                message: 'Incorrect OTP.',
                attemptsRemaining: 5 - verification.attempts
            });
        }

        // Mark user as verified
        user.isVerified = true;
        await user.save();

        // Remove used OTP
        await EmailVerification.deleteOne({
            _id: verification._id
        });

        return res.status(200).json({
            success: true,
            message: 'Email verified successfully!',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isVerified: user.isVerified
            }
        });

    } catch (error) {
        next(error);
    }
};


// Resend email OTP
export const resendOTP = async (req, res, next) => {
    try {
        const email = req.body.email.trim().toLowerCase();

        const user = await User.findOne({ email });

        if (!user || user.isVerified) {
            return res.status(200).json({
                success: true,
                message: 'If the account requires verification, an OTP will be sent.'
            });
        }

        await createAndSendOTP(user);

        return res.status(200).json({
            success: true,
            message: 'A new verification OTP has been sent.'
        });

    } catch (error) {
        next(error);
    }
};
