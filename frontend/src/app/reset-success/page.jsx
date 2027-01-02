"use client";

import Link from "next/link";
import PromptLabIcon from "@/components/PromptLabIcon";
import "../AuthLab.css";
import "@/components/PasswordReset.css";

export default function ResetSuccessPage() {
  return (
    <main className="auth-page">
      <div className="auth-shell">
        {/* LEFT OBSIDIAN SHOWCASE */}
        <section className="auth-showcase">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/auth-lab-visual.jpg"
            alt="Password reset completed illustration"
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
              <i /> ALL SET
            </span>
            <h1>
              Account secured.
              <br />
              <span>Welcome back.</span>
            </h1>
            <p>
              Your new password is active and safely encrypted. Sign in to
              resume your chapters, playground experiments, and leaderboard
              progress.
            </p>

            <div className="auth-showcase-footer">
              <span>© 2026 PROMPTLY</span>
              <span>PASSWORD UPDATED</span>
            </div>
          </div>
        </section>

        {/* RIGHT SUCCESS PANEL */}
        <section className="auth-form-panel pr-fade-in">
          <Link href="/" className="auth-mobile-brand">
            <PromptLabIcon /> Promptly.
          </Link>

          <div className="pr-steps" aria-label="Password reset complete">
            <div className="pr-step-item done">
              <span className="pr-step-dot">✓</span>
              <span className="pr-step-text">Email</span>
            </div>
            <span className="pr-step-line done" />
            <div className="pr-step-item done">
              <span className="pr-step-dot">✓</span>
              <span className="pr-step-text">OTP</span>
            </div>
            <span className="pr-step-line done" />
            <div className="pr-step-item done">
              <span className="pr-step-dot">✓</span>
              <span className="pr-step-text">Reset</span>
            </div>
            <span className="pr-step-line done" />
            <div className="pr-step-item done">
              <span className="pr-step-dot">✓</span>
              <span className="pr-step-text">Done</span>
            </div>
          </div>

          <div className="pr-success-box">
            <div className="pr-check-wrap" aria-hidden="true">
              <svg viewBox="0 0 80 80" className="pr-check-svg">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  className="pr-check-circle"
                />
                <path
                  d="M25 41l10 10 20-22"
                  fill="none"
                  className="pr-check-mark"
                />
              </svg>
            </div>

            <h2>Your Password Has Been Reset Successfully!</h2>
            <p>
              Your previous reset code and authorization token have been
              permanently invalidated. You can now sign in with your new
              password.
            </p>

            <Link href="/login" className="auth-submit" style={{ textDecoration: "none" }}>
              <span>Back to Login</span>
              <span>↗</span>
            </Link>
          </div>

          <div className="auth-security-note">
            <PromptLabIcon size={13} />
            <span>Password securely hashed with bcrypt</span>
          </div>
        </section>
      </div>
    </main>
  );
}
