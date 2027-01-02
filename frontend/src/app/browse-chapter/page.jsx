"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { ChapterIcon } from "@/components/PromptGraphics";
import { chaptersMeta } from "@/data/chaptersMeta";
import { clearToken, fetchProfile } from "@/lib/auth";
import "./BrowseChapter.css";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "U";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function BrowseChapter() {
  const router = useRouter();

  const [authChecking, setAuthChecking] = useState(true);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState("");

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      try {
        const result = await fetchProfile();
        if (!active) return;

        if (result.unauthorized || !result.user) {
          router.replace("/login?next=/browse-chapter");
          return;
        }

        setUser(result.user);
      } catch (err) {
        if (!active) return;
        setAuthError(
          err.message || "Could not verify your session. Please check the backend."
        );
      } finally {
        if (active) setAuthChecking(false);
      }
    };

    verifySession();
    return () => {
      active = false;
    };
  }, [router]);

  const categories = [
    "All",
    "Fundamentals",
    "Techniques",
    "Best Practices",
    "Advanced",
    "Optimization",
  ];

  const progressMap = {};
  if (user?.progress) {
    for (const entry of user.progress) {
      progressMap[entry.chapterId] = entry;
    }
  }

  const filteredChapters = chaptersMeta.filter((chapter) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      chapter.title.toLowerCase().includes(searchText) ||
      chapter.description.toLowerCase().includes(searchText);

    const matchesCategory =
      activeCategory === "All" || chapter.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const handleLogout = () => {
    clearToken();
    router.replace("/login");
  };

  if (authChecking) {
    return (
      <div className="browse-auth-gate">
        <div className="browse-auth-card">
          <div className="browse-auth-icon">
            <PromptLabIcon />
          </div>
          <h2>Checking your session...</h2>
          <p>Chapters are available to signed-in learners.</p>
        </div>
      </div>
    );
  }

  if (authError && !user) {
    return (
      <div className="browse-auth-gate">
        <div className="browse-auth-card">
          <h2>Unable to load chapters</h2>
          <p>{authError}</p>
          <button
            type="button"
            className="browse-auth-btn"
            onClick={() => router.replace("/login?next=/browse-chapter")}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="browse-page">
      {/* NAVBAR */}
      <header className="browse-navbar">
        <Link href="/" className="brand">
          <div className="brand-icon">
            <PromptLabIcon />
          </div>

          <div>
            <h2>Promptly</h2>
            <span>PROMPT ENGINEERING</span>
          </div>
        </Link>

        <nav>
          <Link href="/">Home</Link>
          <Link href="/browse-chapter" className="active-link">
            Chapters
          </Link>
          <Link href="/leaderboard">Leaderboard</Link>
          <Link href="/profile">Profile</Link>
        </nav>

        <div className="browse-nav-right">
          <button
            type="button"
            className="profile-pill-btn"
            onClick={() => router.push("/profile")}
          >
            <span className="profile-avatar">{getInitials(user?.name)}</span>
            <span className="profile-name">
              {user?.name?.split(" ")[0] || "Profile"}
            </span>
          </button>

          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="chapter-hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="small-label">
              <span></span>
              PROMPT LAB CURRICULUM
            </div>

            <h1>
              Welcome back,
              <br />
              <strong>{user?.name?.split(" ")[0] || "Learner"}.</strong>
            </h1>

            <p>
              Build your prompting skills step by step. Every completed chapter,
              live playground experiment, and AI-graded assessment updates your
              profile and leaderboard rank automatically.
            </p>

            <div className="hero-stats">
              <div className="hero-stat-box">
                <strong>
                  {user?.completedCount || 0}/{chaptersMeta.length}
                </strong>
                <span>Completed</span>
              </div>

              <div className="hero-stat-box">
                <strong>{user?.totalPoints || 0} pts</strong>
                <span>Total Score</span>
              </div>

              <div className="hero-stat-box">
                <strong>#{user?.rank || 1}</strong>
                <span>Global Rank</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-panel">
            <div className="hero-banner-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/chapters-banner.jpg"
                alt="Six-step AI Prompt Engineering learning path illustration"
                className="hero-banner-img"
              />
              <div className="hero-progress-overlay">
                <div className="hero-progress-top">
                  <span>PATH PROGRESS</span>
                  <strong>
                    {Math.round(
                      ((user?.completedCount || 0) / chaptersMeta.length) * 100
                    )}
                    % COMPLETE
                  </strong>
                </div>
                <div className="progress-line">
                  <div
                    style={{
                      width: `${Math.round(
                        ((user?.completedCount || 0) / chaptersMeta.length) *
                          100
                      )}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="chapter-content">
        {/* SEARCH + FILTER */}
        <div className="toolbar">
          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search chapters..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "category active" : "category"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* SECTION HEADING */}
        <div className="section-heading">
          <div>
            <span>YOUR LEARNING PATH</span>
            <h2>Browse Chapters</h2>
          </div>

          <p>
            {filteredChapters.length}{" "}
            {filteredChapters.length === 1 ? "chapter" : "chapters"} available
          </p>
        </div>

        {/* CHAPTER CARDS */}
        <div className="chapters-grid">
          {filteredChapters.map((chapter) => {
            const entry = progressMap[chapter.id];
            const isCompleted = Boolean(entry?.completed);
            const bestScore = Number(entry?.assessmentScore) || 0;

            return (
              <article
                className={`chapter-card ${isCompleted ? "chapter-done" : ""}`}
                key={chapter.id}
              >
                <div className="card-top">
                  <div className="chapter-icon-wrap">
                    <div className="chapter-icon-box">
                      <ChapterIcon id={chapter.id} size={22} />
                    </div>
                    <span className="chapter-number">CH {chapter.id}</span>
                  </div>

                  <div className="card-badges">
                    {isCompleted && (
                      <span className="status-badge done">✓ Done</span>
                    )}
                    {!isCompleted && bestScore > 0 && (
                      <span className="status-badge score">
                        {bestScore}/100
                      </span>
                    )}
                    <span className="level">{chapter.level}</span>
                  </div>
                </div>

                <div className="card-line"></div>

                <span className="category-label">{chapter.category}</span>

                <h3>{chapter.title}</h3>

                <p>{chapter.description}</p>

                <div className="chapter-info">
                  <span>◉ {chapter.lessons} Lessons</span>
                  <span>◷ {chapter.duration}</span>
                  {bestScore > 0 && (
                    <span className="chapter-score-meta">
                      ★ {bestScore}/100 pts
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="start-btn"
                  onClick={() => router.push(`/chapter/${chapter.id}`)}
                >
                  <span>
                    {isCompleted
                      ? "Review Chapter"
                      : bestScore > 0
                      ? "Continue Chapter"
                      : "Start Chapter"}
                  </span>
                  <b>→</b>
                </button>
              </article>
            );
          })}
        </div>

        {/* EMPTY STATE */}
        {filteredChapters.length === 0 && (
          <div className="empty-state">
            <div>⌕</div>

            <h3>No chapters found</h3>

            <p>Try searching with a different keyword.</p>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="browse-footer">
        <span>© 2026 Promptly</span>
        <span>Learn. Experiment. Improve.</span>
      </footer>
    </div>
  );
}
