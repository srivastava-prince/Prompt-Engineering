const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const { rateLimit } = require("express-rate-limit");

const UserModel = require("../models/userModel");
const PasswordResetModel = require("../models/passwordResetModel");
const { sendOtpEmail } = require("../utils/mailer");

const router = express.Router();

const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
const RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
const RESET_TOKEN_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
const CLEANUP_TTL_MS = 30 * 60 * 1000; // 30 minutes
const MAX_OTP_ATTEMPTS = 5;
const BCRYPT_ROUNDS = 10;

// Rate limiters to protect OTP generation, verification, and password reset
const requestOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many OTP requests from this IP. Please wait 15 minutes before trying again.",
  },
});

const verifyOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many verification attempts. Please wait a few minutes and try again.",
  },
});

const resetPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many password reset attempts. Please try again later.",
  },
});

function normalizeEmail(raw) {
  return String(raw || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function generateOtp() {
  return crypto.randomInt(100000, 1000000).toString();
}

function hashToken(token) {
  return crypto.createHash("sha256").update(String(token)).digest("hex");
}

function safeHexEqual(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
}

function validatePasswordStrength(password) {
  const value = String(password || "");
  const rules = [
    { valid: value.length >= 8, label: "at least 8 characters" },
    { valid: /[A-Z]/.test(value), label: "one uppercase letter" },
    { valid: /[a-z]/.test(value), label: "one lowercase letter" },
    { valid: /[0-9]/.test(value), label: "one number" },
    { valid: /[^A-Za-z0-9]/.test(value), label: "one special character" },
  ];
  return rules.filter((r) => !r.valid).map((r) => r.label);
}

async function issueAndSendOtp(user) {
  const now = Date.now();
  const normalizedEmail = normalizeEmail(user.email);

  // Enforce 60-second resend cooldown per email address
  const latest = await PasswordResetModel.findOne({
    email: normalizedEmail,
    used: false,
  }).sort({ createdAt: -1 });

  if (latest && latest.resendAvailableAt.getTime() > now) {
    const retryAfterSeconds = Math.ceil(
      (latest.resendAvailableAt.getTime() - now) / 1000
    );
    const err = new Error(
      `Please wait ${retryAfterSeconds}s before requesting another OTP.`
    );
    err.statusCode = 429;
    err.retryAfterSeconds = retryAfterSeconds;
    throw err;
  }

  const otp = generateOtp();
  const otpHash = await bcrypt.hash(otp, BCRYPT_ROUNDS);

  // Remove any previous active reset records for this user
  await PasswordResetModel.deleteMany({ userId: user._id });

  const record = await PasswordResetModel.create({
    userId: user._id,
    email: normalizedEmail,
    otpHash,
    otpExpiresAt: new Date(now + OTP_EXPIRY_MS),
    resendAvailableAt: new Date(now + RESEND_COOLDOWN_MS),
    attempts: 0,
    maxAttempts: MAX_OTP_ATTEMPTS,
    verified: false,
    used: false,
    cleanupAt: new Date(now + CLEANUP_TTL_MS),
  });

  try {
    await sendOtpEmail({
      to: normalizedEmail,
      name: user.name,
      otp,
      expiresMinutes: 5,
    });
  } catch (mailError) {
    // Delete the record so the user isn't locked into a 60s cooldown on email failure
    await PasswordResetModel.findByIdAndDelete(record._id).catch(() => {});
    throw mailError;
  }

  return {
    expiresInSeconds: OTP_EXPIRY_MS / 1000,
    resendCooldownSeconds: RESEND_COOLDOWN_MS / 1000,
  };
}

// 1. POST /auth/forgot-password — Request a 6-digit OTP
router.post("/forgot-password", requestOtpLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);

    if (!email || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const user = await UserModel.findOne({
      email: { $regex: new RegExp(`^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account is registered with this email address.",
      });
    }

    const timing = await issueAndSendOtp(user);

    return res.status(200).json({
      success: true,
      message: "A 6-digit OTP has been sent to your registered email.",
      email,
      ...timing,
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Unable to send OTP right now. Please try again.",
      ...(err.retryAfterSeconds
        ? { retryAfterSeconds: err.retryAfterSeconds }
        : {}),
    });
  }
});

// 2. POST /auth/resend-otp — Resend a fresh 6-digit OTP (60s cooldown)
router.post("/resend-otp", requestOtpLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);

    if (!email || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const user = await UserModel.findOne({
      email: { $regex: new RegExp(`^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account is registered with this email address.",
      });
    }

    const timing = await issueAndSendOtp(user);

    return res.status(200).json({
      success: true,
      message: "A fresh 6-digit OTP has been sent to your email.",
      email,
      ...timing,
    });
  } catch (err) {
    console.error("Resend OTP error:", err);
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Unable to resend OTP right now.",
      ...(err.retryAfterSeconds
        ? { retryAfterSeconds: err.retryAfterSeconds }
        : {}),
    });
  }
});

// 3. POST /auth/verify-otp — Verify 6-digit OTP and issue single-use reset token
router.post("/verify-otp", verifyOtpLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const otp = String(req.body?.otp || "").trim();

    if (!email || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "A valid email address is required.",
      });
    }

    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: "Please enter the complete 6-digit numeric OTP.",
      });
    }

    const record = await PasswordResetModel.findOne({
      email,
      used: false,
    }).sort({ createdAt: -1 });

    if (!record || !record.otpHash) {
      return res.status(400).json({
        success: false,
        message: "No active OTP found. Please request a new verification code.",
      });
    }

    if (record.otpExpiresAt.getTime() <= Date.now()) {
      record.otpHash = null;
      await record.save();
      return res.status(400).json({
        success: false,
        message: "This OTP has expired. Please request a new code.",
      });
    }

    if (record.attempts >= record.maxAttempts) {
      record.otpHash = null;
      await record.save();
      return res.status(429).json({
        success: false,
        message:
          "Maximum incorrect attempts reached. Please request a new OTP.",
        attemptsRemaining: 0,
      });
    }

    const isMatch = await bcrypt.compare(otp, record.otpHash);

    if (!isMatch) {
      record.attempts += 1;
      const remaining = Math.max(0, record.maxAttempts - record.attempts);

      if (remaining === 0) {
        record.otpHash = null;
      }
      await record.save();

      return res.status(remaining === 0 ? 429 : 400).json({
        success: false,
        message:
          remaining === 0
            ? "Too many incorrect attempts. This OTP is now locked—please request a new code."
            : `Incorrect OTP. You have ${remaining} attempt${
                remaining === 1 ? "" : "s"
              } remaining.`,
        attemptsRemaining: remaining,
      });
    }

    // OTP verified — generate a single-use cryptographic reset token
    const rawResetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = hashToken(rawResetToken);

    record.verified = true;
    record.otpHash = null; // Invalidate OTP immediately after use
    record.resetTokenHash = resetTokenHash;
    record.resetTokenExpiresAt = new Date(Date.now() + RESET_TOKEN_EXPIRY_MS);
    record.cleanupAt = new Date(Date.now() + CLEANUP_TTL_MS);
    await record.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully. You may now reset your password.",
      resetToken: rawResetToken,
      resetExpiresInSeconds: RESET_TOKEN_EXPIRY_MS / 1000,
    });
  } catch (err) {
    console.error("Verify OTP error:", err);
    return res.status(500).json({
      success: false,
      message: "Unable to verify OTP right now. Please try again.",
    });
  }
});

// 4. POST /auth/reset-password — Update password securely after OTP verification
router.post("/reset-password", resetPasswordLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const resetToken = String(req.body?.resetToken || "").trim();
    const newPassword = String(req.body?.newPassword || "");
    const confirmPassword = String(req.body?.confirmPassword || "");

    if (!email || !resetToken) {
      return res.status(401).json({
        success: false,
        message:
          "Unauthorized password reset request. Please complete OTP verification first.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match.",
      });
    }

    const missingRules = validatePasswordStrength(newPassword);
    if (missingRules.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Password must contain ${missingRules.join(", ")}.`,
      });
    }

    const record = await PasswordResetModel.findOne({
      email,
      verified: true,
      used: false,
    }).sort({ createdAt: -1 });

    if (
      !record ||
      !record.resetTokenHash ||
      !record.resetTokenExpiresAt ||
      record.resetTokenExpiresAt.getTime() <= Date.now()
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Your reset session has expired or is invalid. Please verify a new OTP.",
      });
    }

    const providedHash = hashToken(resetToken);
    if (!safeHexEqual(providedHash, record.resetTokenHash)) {
      return res.status(401).json({
        success: false,
        message: "Invalid reset authorization token. Please restart the flow.",
      });
    }

    const user = await UserModel.findById(record.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Account not found.",
      });
    }

    // Hash new password with bcrypt before storing
    user.password = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    await user.save();

    // Permanently invalidate reset record & any sibling tokens
    record.used = true;
    record.resetTokenHash = null;
    record.otpHash = null;
    await record.save();
    await PasswordResetModel.deleteMany({
      userId: user._id,
      _id: { $ne: record._id },
    });

    return res.status(200).json({
      success: true,
      message: "Your Password Has Been Reset Successfully!",
    });
  } catch (err) {
    console.error("Reset password error:", err);
    return res.status(500).json({
      success: false,
      message: "Unable to reset password right now. Please try again.",
    });
  }
});

module.exports = router;
