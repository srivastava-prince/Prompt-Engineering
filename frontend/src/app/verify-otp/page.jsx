"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { API_BASE } from "@/lib/auth";
import "../AuthLab.css";
import "@/components/PasswordReset.css";

const OTP_LENGTH = 6;

function formatTime(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function VerifyOtpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const [otpSecondsLeft, setOtpSecondsLeft] = useState(300);
  const [resendSecondsLeft, setResendSecondsLeft] = useState(60);

  const inputRefs = useRef([]);

  // Hydrate email and timers from sessionStorage on mount
  useEffect(() => {
    const storedEmail = sessionStorage.getItem("pr_email");
    if (!storedEmail) {
      router.replace("/forgot-password");
      return;
    }

    const expiresAt = Number(sessionStorage.getItem("pr_otp_expires_at") || 0);
    const resendAt = Number(sessionStorage.getItem("pr_resend_at") || 0);
    const now = Date.now();

    const timer = setTimeout(() => {
      setEmail(storedEmail);
      setOtpSecondsLeft(
        expiresAt > now ? Math.ceil((expiresAt - now) / 1000) : 0
      );
      setResendSecondsLeft(
        resendAt > now ? Math.ceil((resendAt - now) / 1000) : 0
      );
      inputRefs.current[0]?.focus();
    }, 0);

    return () => clearTimeout(timer);
  }, [router]);

  // Live 1-second countdown for OTP expiry and Resend cooldown
  useEffect(() => {
    const interval = setInterval(() => {
      const expiresAt = Number(sessionStorage.getItem("pr_otp_expires_at") || 0);
      const resendAt = Number(sessionStorage.getItem("pr_resend_at") || 0);
      const now = Date.now();

      setOtpSecondsLeft(
        expiresAt > now ? Math.ceil((expiresAt - now) / 1000) : 0
      );
      setResendSecondsLeft(
        resendAt > now ? Math.ceil((resendAt - now) / 1000) : 0
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleDigitChange = (index, rawValue) => {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    setError("");

    // Support typing or autofilling multiple digits
    const chars = cleaned.slice(0, OTP_LENGTH - index).split("");
    setDigits((prev) => {
      const next = [...prev];
      chars.forEach((ch, offset) => {
        next[index + offset] = ch;
      });
      return next;
    });

    const nextIndex = Math.min(OTP_LENGTH - 1, index + chars.length);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((ch, idx) => {
      next[idx] = ch;
    });
    setDigits(next);
    setError("");

    const focusIdx = Math.min(OTP_LENGTH - 1, pasted.length - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const otp = digits.join("");
    if (otp.length !== OTP_LENGTH) {
      setError("Please enter all 6 digits of your verification code.");
      return;
    }

    if (otpSecondsLeft <= 0) {
      setError("This OTP has expired. Please click Resend OTP to get a new one.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Invalid OTP. Please try again.");
        if (data.attemptsRemaining === 0) {
          setDigits(Array(OTP_LENGTH).fill(""));
        }
        return;
      }

      if (data.resetToken) {
        sessionStorage.setItem("pr_reset_token", data.resetToken);
      }

      setSuccess("OTP verified! Redirecting to password reset...");
      setTimeout(() => {
        router.push("/reset-password");
      }, 650);
    } catch {
      setError("Could not connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email || resendSecondsLeft > 0 || resending) return;

    setError("");
    setSuccess("");
    setResending(true);

    try {
      const res = await fetch(`${API_BASE}/auth/resend-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.retryAfterSeconds) {
          sessionStorage.setItem(
            "pr_resend_at",
            String(Date.now() + data.retryAfterSeconds * 1000)
          );
          setResendSecondsLeft(data.retryAfterSeconds);
        }
        setError(data.message || "Unable to resend OTP right now.");
        return;
      }

      const now = Date.now();
      sessionStorage.setItem(
        "pr_otp_expires_at",
        String(now + (data.expiresInSeconds || 300) * 1000)
      );
      sessionStorage.setItem(
        "pr_resend_at",
        String(now + (data.resendCooldownSeconds || 60) * 1000)
      );
      setOtpSecondsLeft(data.expiresInSeconds || 300);
      setResendSecondsLeft(data.resendCooldownSeconds || 60);
      setDigits(Array(OTP_LENGTH).fill(""));
      setSuccess("A fresh 6-digit OTP has been sent to your email.");
      inputRefs.current[0]?.focus();
    } catch {
      setError("Could not connect to the server. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        {/* LEFT OBSIDIAN SHOWCASE */}
        <section className="auth-showcase">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/auth-lab-visual.jpg"
            alt="Secure OTP verification illustration"
            className="auth-bg-img"
          />
          <div className="auth-showcase-overlay" />

          <div className="auth-showcase-top">
            <Link href="/" className="auth-brand">
              <span className="auth-brand-icon">
                <PromptLabIcon />
              </span>
              Promptly.
            </Link>
          </div>

          <div className="auth-showcase-bottom">
            <span className="auth-kicker">
              <i /> 2-STEP VERIFICATION
            </span>
            <h1>
              Check your
              <br />
              <span>email inbox.</span>
            </h1>
            <p>
              Enter the 6-digit one-time code we sent you. For your protection,
              codes expire in 5 minutes and lock after 5 failed attempts.
            </p>

            <div className="auth-terminal" aria-hidden="true">
              <div className="auth-term-head">
                <span className="auth-term-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>otp.verify</span>
              </div>
              <div>
                <span className="t-role">LENGTH:</span> 6 numeric digits
              </div>
              <div>
                <span className="t-task">EXPIRY:</span> {formatTime(otpSecondsLeft)} remaining
              </div>
              <div>
                <span className="t-fmt">STORAGE:</span> bcrypt hashed only
              </div>
            </div>

            <div className="auth-showcase-footer">
              <span>© 2026 PROMPTLY</span>
              <span>SINGLE-USE CODE</span>
            </div>
          </div>
        </section>

        {/* RIGHT FORM PANEL */}
        <section className="auth-form-panel pr-fade-in">
          <Link href="/" className="auth-mobile-brand">
            <PromptLabIcon /> Promptly.
          </Link>

          <div className="pr-steps" aria-label="Password reset progress">
            <div className="pr-step-item done">
              <span className="pr-step-dot">✓</span>
              <span className="pr-step-text">Email</span>
            </div>
            <span className="pr-step-line done" />
            <div className="pr-step-item active">
              <span className="pr-step-dot">2</span>
              <span className="pr-step-text">OTP</span>
            </div>
            <span className="pr-step-line" />
            <div className="pr-step-item">
              <span className="pr-step-dot">3</span>
              <span className="pr-step-text">Reset</span>
            </div>
            <span className="pr-step-line" />
            <div className="pr-step-item">
              <span className="pr-step-dot">4</span>
              <span className="pr-step-text">Done</span>
            </div>
          </div>

          <div className="auth-form-head">
            <span className="auth-eyebrow">VERIFICATION CODE</span>
            <h2>Verify your OTP</h2>
            <p>
              Enter the 6-digit code sent to:
              <br />
              <span className="pr-email-chip">{email || "..."}</span>
            </p>
          </div>

          <form className="auth-form" onSubmit={handleVerify} noValidate>
            <div
              className="otp-grid"
              onPaste={handlePaste}
              role="group"
              aria-label="6-digit OTP code"
            >
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  aria-label={`OTP digit ${idx + 1}`}
                  className={`otp-box ${digit ? "filled" : ""} ${
                    error ? "has-error" : ""
                  }`}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                />
              ))}
            </div>

            <div className="otp-meta-bar">
              <span
                className={`otp-timer ${otpSecondsLeft <= 0 ? "expired" : ""}`}
              >
                {otpSecondsLeft > 0
                  ? `Expires in ${formatTime(otpSecondsLeft)}`
                  : "OTP expired"}
              </span>

              <button
                type="button"
                className="otp-resend-btn"
                onClick={handleResend}
                disabled={resendSecondsLeft > 0 || resending}
              >
                {resending
                  ? "Resending..."
                  : resendSecondsLeft > 0
                  ? `Resend OTP in ${resendSecondsLeft}s`
                  : "Resend OTP"}
              </button>
            </div>

            {error && (
              <div className="pr-alert error" role="alert">
                <span>!</span>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="pr-alert success" role="status">
                <span>✓</span>
                <span>{success}</span>
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading || digits.join("").length !== OTP_LENGTH}
            >
              {loading ? (
                <>
                  <span className="pr-spinner" aria-hidden="true" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Verify OTP</span>
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          <div className="pr-links-row">
            <Link href="/forgot-password">Change email</Link>
            <span>·</span>
            <Link href="/login">Back to Login</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
