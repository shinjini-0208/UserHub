import User from '../models/User.js';
import PasswordReset from '../models/PasswordReset.js';

import {
  hashResetToken
} from '../utils/passwordReset.js';

import {
  createPasswordReset
} from '../services/passwordReset.service.js';

// FORGOT PASSWORD
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.validatedBody;

    const user = await User.findOne({
      email,
      isActive: true,
      isVerified: true
    });

    // Generic response prevents email enumeration
    if (!user) {
      return res.status(200).json({
        success: true,
        message: 'If an eligible account exists, a password reset link will be sent.'
      });
    }

    await createPasswordReset(user);

    return res.status(200).json({
      success: true,
      message: 'If an eligible account exists, a password reset link will be sent.'
    });

  } catch (error) {
    next(error);
  }
};


// RESET PASSWORD
export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.validatedBody;

    const tokenHash = hashResetToken(token);

    const resetRecord = await PasswordReset.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() }
    });

    if (!resetRecord) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset link.'
      });
    }

    const user = await User.findById(resetRecord.userId);

    if (!user || !user.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset link.'
      });
    }

    // Update password; User model hashes it automatically
    user.password = password;
    await user.save();

    // Delete the reset token after successful use
    await PasswordReset.deleteOne({
      _id: resetRecord._id
    });

    return res.status(200).json({
      success: true,
      message: 'Password reset successfully. Please log in with your new password.'
    });

  } catch (error) {
    next(error);
  }
};