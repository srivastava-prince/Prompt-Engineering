"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { chaptersMeta } from "@/data/chaptersMeta";
import { clearToken, fetchProfile } from "@/lib/auth";
import "./Profile.css";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "U";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const result = await fetchProfile();
        if (!active) return;

        if (result.unauthorized || !result.user) {
          router.replace("/login?next=/profile");
          return;
        }

        setUser(result.user);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Unable to load profile.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = () => {
    clearToken();
    router.replace("/login");
  };

  if (loading) {
    return (
      <main className="pf-state">
        <div className="pf-state-card">
          <PromptLabIcon size={32} />
          <h2>Loading your profile...</h2>
          <p>Fetching your saved chapter progress and leaderboard standing.</p>
        </div>
      </main>
    );
  }

  if (error && !user) {
    return (
      <main className="pf-state">
        <div className="pf-state-card">
          <h2>Could not load profile</h2>
          <p>{error}</p>
          <button type="button" onClick={() => router.replace("/login?next=/profile")}>
            Go to Login
          </button>
        </div>
      </main>
    );
  }

  const progressMap = {};
  for (const entry of user?.progress || []) {
    progressMap[entry.chapterId] = entry;
  }

  const maxTotalPoints = chaptersMeta.length * 100;
  const completionPct = Math.round(
    ((user?.completedCount || 0) / chaptersMeta.length) * 100
  );

  return (
    <main className="pf-page">
      <header className="pf-navbar">
        <Link href="/" className="pf-brand">
          <span>
            <PromptLabIcon />
          </span>
          promptly
        </Link>

        <nav className="pf-nav-links">
          <Link href="/">Home</Link>
          <Link href="/browse-chapter">Chapters</Link>
          <Link href="/leaderboard">Leaderboard</Link>
          <Link href="/profile" className="active">
            Profile
          </Link>
        </nav>

        <button type="button" className="pf-logout" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <section className="pf-hero">
        <div className="pf-hero-inner">
          <div className="pf-identity">
            <div className="pf-avatar">{getInitials(user?.name)}</div>
            <div>
              <span className="pf-kicker">LEARNER PROFILE</span>
              <h1>{user?.name || "Learner"}</h1>
              <p>
                {user?.email}
                {user?.city && user.city !== "Unknown" ? ` · ${user.city}` : ""}
              </p>
            </div>
          </div>

          <div className="pf-hero-actions">
            <Link href="/browse-chapter" className="pf-btn primary">
              Continue Learning →
            </Link>
            <Link href="/leaderboard" className="pf-btn secondary">
              View Leaderboard
            </Link>
          </div>
        </div>
      </section>

      <section className="pf-content">
        {/* SUMMARY STATS */}
        <div className="pf-stats-grid">
          <div className="pf-stat highlight">
            <span>LEADERBOARD RANK</span>
            <strong>
              #{user?.rank || 1}
              <small> of {user?.totalLearners || 1}</small>
            </strong>
          </div>

          <div className="pf-stat">
            <span>TOTAL POINTS</span>
            <strong>
              {user?.totalPoints || 0}
              <small> / {maxTotalPoints}</small>
            </strong>
          </div>

          <div className="pf-stat">
            <span>CHAPTERS COMPLETED</span>
            <strong>
              {user?.completedCount || 0}
              <small> / {chaptersMeta.length}</small>
            </strong>
          </div>

          <div className="pf-stat">
            <span>AVERAGE SCORE</span>
            <strong>{user?.averageScore || 0}%</strong>
          </div>
        </div>

        {/* OVERALL PROGRESS BAR */}
        <div className="pf-overall-card">
          <div className="pf-overall-top">
            <div>
              <h2>Course Progress</h2>
              <p>
                You have completed {user?.completedCount || 0} of{" "}
                {chaptersMeta.length} chapters.
              </p>
            </div>
            <strong>{completionPct}%</strong>
          </div>
          <div className="pf-track">
            <div className="pf-fill" style={{ width: `${completionPct}%` }} />
          </div>
        </div>

        {/* PER-CHAPTER PROGRESS */}
        <div className="pf-chapters-card">
          <div className="pf-section-head">
            <div>
              <span className="pf-kicker">DETAILED BREAKDOWN</span>
              <h2>Chapter Progress &amp; Scores</h2>
            </div>
          </div>

          <div className="pf-chapter-list">
            {chaptersMeta.map((chapter) => {
              const entry = progressMap[chapter.id];
              const isCompleted = Boolean(entry?.completed);
              const total = Number(entry?.assessmentScore) || 0;
              const practical = Number(entry?.practicalScore) || 0;
              const mcq = Number(entry?.mcqScore) || 0;
              const started = isCompleted || total > 0;

              return (
                <article
                  key={chapter.id}
                  className={`pf-chapter-row ${isCompleted ? "done" : ""}`}
                >
                  <div className="pf-ch-num">{chapter.id}</div>

                  <div className="pf-ch-info">
                    <div className="pf-ch-title-line">
                      <h3>{chapter.title}</h3>
                      <span
                        className={`pf-status ${
                          isCompleted
                            ? "done"
                            : started
                            ? "progress"
                            : "idle"
                        }`}
                      >
                        {isCompleted
                          ? "✓ Completed"
                          : started
                          ? "In Progress"
                          : "Not Started"}
                      </span>
                    </div>

                    <div className="pf-ch-meta">
                      <span>{chapter.category}</span>
                      <span>·</span>
                      <span>Practical: {practical}/70</span>
                      <span>·</span>
                      <span>MCQs: {mcq}/30</span>
                      <span>·</span>
                      <strong>Total: {total}/100</strong>
                    </div>

                    <div className="pf-mini-track">
                      <div
                        className={`pf-mini-fill ${isCompleted ? "done" : ""}`}
                        style={{ width: `${Math.min(100, total)}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    href={`/chapter/${chapter.id}`}
                    className="pf-open-ch-btn"
                  >
                    {isCompleted ? "Review" : started ? "Continue" : "Start"} →
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="pf-footer">
        <strong>
          <PromptLabIcon /> promptly
        </strong>
        <span>Your progress syncs automatically to the leaderboard.</span>
      </footer>
    </main>
  );
}
