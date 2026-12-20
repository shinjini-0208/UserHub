import PasswordReset from '../models/PasswordReset.js';
import {
  generateResetToken,
  hashResetToken
} from '../utils/passwordReset.js';

import { sendPasswordResetEmail } from './email.service.js';

export const createPasswordReset = async (user) => {
  const token = generateResetToken();

  const tokenHash = hashResetToken(token);

  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  // Store only the hashed token
  await PasswordReset.findOneAndUpdate(
    { userId: user._id },
    {
      tokenHash,
      expiresAt
    },
    {
      upsert: true,
      returnDocument: 'after',
      runValidators: true
    }
  );

  const resetUrl =
    `${process.env.FRONTEND_RESET_URL}?token=${token}`;

  try {
    await sendPasswordResetEmail(user.email, resetUrl);
  } catch (error) {
    await PasswordReset.deleteOne({ userId: user._id });
    throw error;
  }
};