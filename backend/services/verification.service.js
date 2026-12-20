
import EmailVerification from '../models/EmailVerification.js';
import { generateOTP, hashOTP } from '../utils/otp.js';
import { sendVerificationEmail } from './email.service.js';

export const createAndSendOTP = async (user) => {
    const now = new Date();

    const existing = await EmailVerification.findOne({
        userId: user._id
    });

    // Prevent frequent OTP requests
    if (
        existing &&
        now - existing.lastSentAt < 60 * 1000
    ) {
        const error = new Error(
            'Please wait 60 seconds before requesting another OTP.'
        );

        error.status = 429;
        throw error;
    }

    const otp = generateOTP();

    const verification = await EmailVerification.findOneAndUpdate(
        { userId: user._id },
        {
            otpHash: hashOTP(otp),
            expiresAt: new Date(now.getTime() + 5 * 60 * 1000),
            attempts: 0,
            lastSentAt: now
        },
        {
    upsert: true,
    returnDocument: 'after',
    runValidators: true
}
    );

    try {
        await sendVerificationEmail(user.email, otp);
    } catch (error) {
        // Invalidate the OTP if email delivery fails
        await EmailVerification.deleteOne({
            _id: verification._id
        });

        throw error;
    }

    return true;
};
