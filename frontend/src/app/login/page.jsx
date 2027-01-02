"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { API_BASE, getSafeNextPath, setToken } from "@/lib/auth";
import "../AuthLab.css";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/user/authenticate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          res.status === 403
            ? "Invalid email or password."
            : data.message || "Login failed. Please try again."
        );
        return;
      }

      if (data.token) {
        setToken(data.token);
      }

      const params = new URLSearchParams(window.location.search);
      const target = getSafeNextPath(params.get("next"), "/browse-chapter");
      router.push(target);
    } catch {
      setError(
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
              <i /> PROMPT ENGINEERING LAB
            </span>
            <h1>
              Welcome back.
              <br />
              <span>Keep engineering.</span>
            </h1>
            <p>
              Resume your chapters, open the adjustable Gemini playground, and
              track your AI-graded scores on the leaderboard.
            </p>

            <div className="auth-terminal" aria-hidden="true">
              <div className="auth-term-head">
                <span className="auth-term-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>session.prompt</span>
              </div>
              <div>
                <span className="t-role">ROLE:</span> Prompt engineering mentor
              </div>
              <div>
                <span className="t-task">TASK:</span> Continue learning path
              </div>
              <div>
                <span className="t-fmt">NEXT:</span> /browse-chapter →
              </div>
            </div>

            <div className="auth-showcase-footer">
              <span>© 2026 PROMPTLY</span>
              <span>BUILD · TEST · RANK</span>
            </div>
          </div>
        </section>

        {/* RIGHT FORM */}
        <section className="auth-form-panel">
          <Link href="/" className="auth-mobile-brand">
            <PromptLabIcon /> Promptly.
          </Link>

          <div className="auth-form-head">
            <span className="auth-eyebrow">AUTHENTICATION</span>
            <h2>Sign in to your lab</h2>
            <p>Enter your email and password to unlock chapters &amp; scores.</p>
          </div>

          <form className="auth-form" onSubmit={handleLogin}>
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
              <div className="auth-field-head">
                <label htmlFor="password">Password</label>
                <Link href="/forgot-password" className="auth-field-note">
                  Forgot password?
                </Link>
              </div>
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
                  placeholder="Enter your password"
                  autoComplete="current-password"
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

            <label className="auth-check">
              <input type="checkbox" />
              <span>Keep me signed in on this device</span>
            </label>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button className="auth-submit" type="submit" disabled={loading}>
              <span>{loading ? "Signing in..." : "Continue to chapters"}</span>
              <span>↗</span>
            </button>
          </form>

          <p className="auth-switch">
            New to Promptly? <Link href="/Signup">Create a free account</Link>
          </p>

          <div className="auth-security-note">
            <PromptLabIcon size={13} />
            <span>Protected JWT session · Progress synced to profile</span>
          </div>
        </section>
      </div>
    </main>
  );
}
