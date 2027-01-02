"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { API_BASE } from "@/lib/auth";
import "../AuthLab.css";
import "@/components/PasswordReset.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setError("Please enter a valid registered email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Could not send OTP. Please try again.");
        return;
      }

      // Store pending reset context for the next step (never store OTP or password)
      sessionStorage.setItem("pr_email", trimmedEmail);
      sessionStorage.setItem(
        "pr_otp_expires_at",
        String(Date.now() + (data.expiresInSeconds || 300) * 1000)
      );
      sessionStorage.setItem(
        "pr_resend_at",
        String(Date.now() + (data.resendCooldownSeconds || 60) * 1000)
      );
      sessionStorage.removeItem("pr_reset_token");

      setSuccess("6-digit OTP sent! Redirecting to verification...");
      setTimeout(() => {
        router.push("/verify-otp");
      }, 650);
    } catch {
      setError(
        "Could not connect to the server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
  <main className="auth-page forgot-password-page">
      <div className="auth-shell">
        {/* LEFT OBSIDIAN SHOWCASE */}
        <section className="auth-showcase">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/auth-lab-visual.jpg"
            alt="Secure Prompt Engineering Lab recovery illustration"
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
              <i /> ACCOUNT RECOVERY
            </span>
            <h1>
              Locked out?
              <br />
              <span>We&apos;ve got you.</span>
            </h1>
            <p>
              Verify your identity with a one-time 6-digit code sent directly to
              your registered email address.
            </p>

            <div className="auth-terminal" aria-hidden="true">
              <div className="auth-term-head">
                <span className="auth-term-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>recovery.flow</span>
              </div>
              <div>
                <span className="t-role">STEP 1:</span> Request 6-digit OTP
              </div>
              <div>
                <span className="t-task">STEP 2:</span> Verify within 5 min
              </div>
              <div>
                <span className="t-fmt">STEP 3:</span> Set strong password
              </div>
            </div>

            <div className="auth-showcase-footer">
              <span>© 2026 PROMPTLY</span>
              <span>BCRYPT · OTP · SECURE</span>
            </div>
          </div>
        </section>

        {/* RIGHT FORM PANEL */}
        <section className="auth-form-panel pr-fade-in">
          <Link href="/" className="auth-mobile-brand">
            <PromptLabIcon /> Promptly.
          </Link>

          {/* 4-Step Progress */}
          <div className="pr-steps" aria-label="Password reset progress">
            <div className="pr-step-item active">
              <span className="pr-step-dot">1</span>
              <span className="pr-step-text">Email</span>
            </div>
            <span className="pr-step-line" />
            <div className="pr-step-item">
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
            <span className="auth-eyebrow">PASSWORD RECOVERY</span>
            <h2>Forgot Your Password?</h2>
            <p>
              Enter the email address linked to your account and we&apos;ll send
              you a 6-digit verification code.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="reset-email">Registered email address</label>
              <div className="auth-input-wrap">
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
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

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="pr-spinner" aria-hidden="true" />
                  <span>Sending OTP...</span>
                </>
              ) : (
                <>
                  <span>Send OTP</span>
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          <div className="pr-links-row">
            <Link href="/login">← Back to Login</Link>
          </div>

          <div className="auth-security-note">
            <PromptLabIcon size={13} />
            <span>OTP hashed with bcrypt · Expires in 5 minutes</span>
          </div>
        </section>
      </div>
    </main>
  );
}
