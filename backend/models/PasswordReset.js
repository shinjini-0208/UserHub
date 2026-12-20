import mongoose from 'mongoose';

const passwordResetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },

  tokenHash: {
    type: String,
    required: true
  },

  expiresAt: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Automatically delete expired reset records
passwordResetSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

const PasswordReset = mongoose.model(
  'PasswordReset',
  passwordResetSchema
);

export default PasswordReset;