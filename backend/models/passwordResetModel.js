const { Schema, model, models } = require("mongoose");

const passwordResetSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    // Bcrypt hash of the 6-digit OTP (never stored in plain text)
    otpHash: {
      type: String,
      default: null,
    },
    // OTP expires 5 minutes after generation
    otpExpiresAt: {
      type: Date,
      required: true,
    },
    // Incorrect OTP verification attempt tracking
    attempts: {
      type: Number,
      default: 0,
      min: 0,
    },
    maxAttempts: {
      type: Number,
      default: 5,
    },
    // 60-second cooldown before another OTP can be sent
    resendAvailableAt: {
      type: Date,
      required: true,
    },
    // Set to true only after successful OTP verification
    verified: {
      type: Boolean,
      default: false,
    },
    // SHA-256 hash of single-use password reset authorization token
    resetTokenHash: {
      type: String,
      default: null,
    },
    // Reset token expires 10 minutes after OTP verification
    resetTokenExpiresAt: {
      type: Date,
      default: null,
    },
    // Marks completion so a token can never be reused
    used: {
      type: Boolean,
      default: false,
    },
    // TTL index cleans up stale records automatically after 30 minutes
    cleanupAt: {
      type: Date,
      required: true,
      index: { expires: 0 },
    },
  },
  { timestamps: true }
);

module.exports =
  models.PasswordReset ||
  model("PasswordReset", passwordResetSchema);
