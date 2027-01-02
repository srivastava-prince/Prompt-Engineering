
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { API_BASE, setToken } from "@/lib/auth";
import "../AuthLab.css";

export default function SignupPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!fullName) {
      setError("Please enter your name.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // CREATE ACCOUNT
      const addRes = await fetch(`${API_BASE}/user/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email: normalizedEmail,
          password,
        }),
      });

      const addData = await addRes.json().catch(() => ({}));

      if (!addRes.ok) {
        if (addData?.code === 11000) {
          throw new Error(
            "An account with this email already exists. Please sign in."
          );
        }

        throw new Error(
          addData?.message || "Could not create account. Please try again."
        );
      }

      // SUCCESS POPUP
      alert("🎉 Account Created Successfully! Welcome to Promptly.");

      // AUTOMATIC LOGIN
      const loginRes = await fetch(`${API_BASE}/user/authenticate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
          password,
        }),
      });

      const loginData = await loginRes.json().catch(() => ({}));

      if (loginRes.ok && loginData.token) {
        setToken(loginData.token);
        router.push("/browse-chapter");
      } else {
        router.push("/login");
      }

    } catch (error) {
      setError(
        error.message ||
        "Could not connect to the server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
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
            alt="Glowing dark futuristic Prompt Engineering Lab illustration"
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
              <i /> CREATE YOUR LAB PROFILE
            </span>

            <h1>
              Build better prompts.
              <br />
              <span>Track every score.</span>
            </h1>

            <p>
              Unlock all 6 interactive chapters, test prompts live in the
              resizable Gemini sidebar, and earn points on the global
              leaderboard.
            </p>

            <div className="auth-terminal" aria-hidden="true">
              <div className="auth-term-head">
                <span className="auth-term-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>welcome.prompt</span>
              </div>

              <div>
                <span className="t-role">CHAPTERS:</span> 01 → 06 unlocked
              </div>

              <div>
                <span className="t-task">EXAMS:</span> 70% practical / 30% MCQ
              </div>

              <div>
                <span className="t-fmt">SYNC:</span> Profile &amp; Leaderboard
              </div>
            </div>

            <div className="auth-showcase-footer">
              <span>© 2026 PROMPTLY</span>
              <span>AI · PROMPTS · MASTERY</span>
            </div>
          </div>
        </section>

        {/* RIGHT FORM */}
        <section className="auth-form-panel">
          <Link href="/" className="auth-mobile-brand">
            <PromptLabIcon /> Promptly.
          </Link>

          <div className="auth-form-head">
            <span className="auth-eyebrow">GET STARTED</span>
            <h2>Create your account</h2>
            <p>Start mastering prompt engineering in under a minute.</p>
          </div>

          <form className="auth-form" onSubmit={handleSignup}>
            <div className="auth-row">

              <div className="auth-field">
                <label htmlFor="firstName">First name</label>
                <div className="auth-input-wrap">
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="First name"
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="lastName">Last name</label>
                <div className="auth-input-wrap">
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Last name"
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>

            </div>

            <div className="auth-field">
              <label htmlFor="email">Email address</label>
              <div className="auth-input-wrap">
                <input
                  id="email"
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

            <div className="auth-field">
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="has-toggle"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="auth-toggle-btn"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="auth-input-wrap">
                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  className="has-toggle"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Confirm your password"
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
            </div>

            <label className="auth-check">
              <input type="checkbox" required />
              <span>
                I agree to the <a href="#">Terms of Service</a> and{" "}
                <a href="#">Privacy Policy</a>.
              </span>
            </label>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              <span>
                {loading ? "Creating account..." : "Create account"}
              </span>
              <span>→</span>
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link href="/login">Sign in</Link>
          </p>

          <div className="auth-security-note">
            <PromptLabIcon size={13} />
            <span>Free learner access · Saves progress automatically</span>
          </div>
        </section>

      </div>
    </main>
  );
}
