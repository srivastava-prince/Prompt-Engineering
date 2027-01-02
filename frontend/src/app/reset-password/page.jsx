"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { API_BASE } from "@/lib/auth";
import "../AuthLab.css";
import "@/components/PasswordReset.css";

function evaluatePassword(password) {
  const rules = [
    { key: "length", label: "8+ characters", met: password.length >= 8 },
    { key: "upper", label: "Uppercase letter", met: /[A-Z]/.test(password) },
    { key: "lower", label: "Lowercase letter", met: /[a-z]/.test(password) },
    { key: "number", label: "One number", met: /[0-9]/.test(password) },
    {
      key: "special",
      label: "Special character",
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const metCount = rules.filter((r) => r.met).length;
  let strength = "weak";
  let strengthLabel = "Weak";
  let activeBars = 1;

  if (!password) {
    activeBars = 0;
  } else if (metCount === 5 && password.length >= 10) {
    strength = "strong";
    strengthLabel = "Strong";
    activeBars = 3;
  } else if (metCount === 5) {
    strength = "strong";
    strengthLabel = "Strong";
    activeBars = 3;
  } else if (metCount >= 3) {
    strength = "medium";
    strengthLabel = "Medium";
    activeBars = 2;
  }

  return { rules, allMet: metCount === 5, strength, strengthLabel, activeBars };
}

export default function ResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Prevent access without verified OTP authorization token
  useEffect(() => {
    const storedEmail = sessionStorage.getItem("pr_email");
    const storedToken = sessionStorage.getItem("pr_reset_token");

    if (!storedEmail || !storedToken) {
      router.replace("/forgot-password");
      return;
    }

    const timer = setTimeout(() => {
      setEmail(storedEmail);
      setResetToken(storedToken);
      setAuthorized(true);
    }, 0);

    return () => clearTimeout(timer);
  }, [router]);

  const { rules, allMet, strength, strengthLabel, activeBars } =
    evaluatePassword(newPassword);
  const passwordsMatch =
    Boolean(confirmPassword) && newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!allMet) {
      setError("Please satisfy all password strength requirements.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          resetToken,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || "Could not reset password. Please try again.");
        return;
      }

      // Clear temporary reset state immediately after completion
      sessionStorage.removeItem("pr_email");
      sessionStorage.removeItem("pr_reset_token");
      sessionStorage.removeItem("pr_otp_expires_at");
      sessionStorage.removeItem("pr_resend_at");

      router.replace("/reset-success");
    } catch {
      setError("Could not connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!authorized) {
    return (
      <main className="auth-page">
        <div
          className="auth-shell"
          style={{
            gridTemplateColumns: "1fr",
            maxWidth: 460,
            minHeight: "auto",
          }}
        >
          <section
            className="auth-form-panel"
            style={{ textAlign: "center", padding: "48px 32px" }}
          >
            <span className="auth-eyebrow">CHECKING AUTHORIZATION</span>
            <h2 style={{ margin: "10px 0 8px" }}>Verifying reset session...</h2>
            <p style={{ color: "#64748b", fontSize: 13.5, margin: 0 }}>
              OTP verification is required before resetting your password.
            </p>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-shell">
        {/* LEFT OBSIDIAN SHOWCASE */}
        <section className="auth-showcase">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/auth-lab-visual.jpg"
            alt="Secure password creation illustration"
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
              <i /> OTP VERIFIED
            </span>
            <h1>
              Create a new
              <br />
              <span>strong password.</span>
            </h1>
            <p>
              Choose a unique password with uppercase, lowercase, numbers, and a
              special character. Your password is encrypted with bcrypt before
              being stored.
            </p>

            <div className="auth-terminal" aria-hidden="true">
              <div className="auth-term-head">
                <span className="auth-term-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>security.policy</span>
              </div>
              <div>
                <span className="t-role">STATUS:</span> OTP verified ✓
              </div>
              <div>
                <span className="t-task">HASH:</span> bcrypt (10 salt rounds)
              </div>
              <div>
                <span className="t-fmt">TOKEN:</span> single-use &amp; expiring
              </div>
            </div>

            <div className="auth-showcase-footer">
              <span>© 2026 PROMPTLY</span>
              <span>ENCRYPTED STORAGE</span>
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
            <div className="pr-step-item done">
              <span className="pr-step-dot">✓</span>
              <span className="pr-step-text">OTP</span>
            </div>
            <span className="pr-step-line done" />
            <div className="pr-step-item active">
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
            <span className="auth-eyebrow">NEW CREDENTIALS</span>
            <h2>Reset your password</h2>
            <p>
              Setting a new password for{" "}
              <span className="pr-email-chip">{email}</span>
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="new-password">New password</label>
              <div className="auth-input-wrap">
                <input
                  id="new-password"
                  type={showNew ? "text" : "password"}
                  className="has-toggle"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-toggle-btn"
                  aria-label={showNew ? "Hide password" : "Show password"}
                  aria-pressed={showNew}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowNew((prev) => !prev)}
                >
                  {showNew ? "Hide" : "Show"}
                </button>
              </div>

              {/* Strength Indicator */}
              {newPassword && (
                <div className="pr-strength-wrap">
                  <div className="pr-strength-top">
                    <span>Password strength</span>
                    <span className={`pr-strength-label ${strength}`}>
                      {strengthLabel}
                    </span>
                  </div>
                  <div className="pr-strength-bars" aria-hidden="true">
                    {[1, 2, 3].map((bar) => (
                      <div
                        key={bar}
                        className={`pr-strength-bar ${
                          bar <= activeBars ? `active ${strength}` : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Requirements Checklist */}
              <ul className="pr-rules-list" aria-label="Password requirements">
                {rules.map((rule) => (
                  <li
                    key={rule.key}
                    className={`pr-rule ${rule.met ? "met" : ""}`}
                  >
                    <span className="pr-rule-icon">
                      {rule.met ? "✓" : "•"}
                    </span>
                    <span>{rule.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="auth-field">
              <label htmlFor="confirm-password">Confirm password</label>
              <div className="auth-input-wrap">
                <input
                  id="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  className="has-toggle"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Re-enter your new password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-toggle-btn"
                  aria-label={
                    showConfirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  aria-pressed={showConfirm}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowConfirm((prev) => !prev)}
                >
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>
              {confirmPassword && (
                <span
                  className={`pr-match-hint ${passwordsMatch ? "ok" : "no"}`}
                >
                  {passwordsMatch
                    ? "✓ Passwords match"
                    : "✕ Passwords do not match"}
                </span>
              )}
            </div>

            {error && (
              <div className="pr-alert error" role="alert">
                <span>!</span>
                <span>{error}</span>
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading || !allMet || !passwordsMatch}
            >
              {loading ? (
                <>
                  <span className="pr-spinner" aria-hidden="true" />
                  <span>Resetting Password...</span>
                </>
              ) : (
                <>
                  <span>Reset Password</span>
                  <span>→</span>
                </>
              )}
            </button>
          </form>

          <div className="pr-links-row">
            <Link href="/login">← Back to Login</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
