
import crypto from 'node:crypto';

export const generateOTP = () => {
    return crypto
        .randomInt(0, 1000000)
        .toString()
        .padStart(6, '0');
};

export const hashOTP = (otp) => {
    return crypto
        .createHmac('sha256', process.env.OTP_SECRET)
        .update(otp)
        .digest('hex');
};
