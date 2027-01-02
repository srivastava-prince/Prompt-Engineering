"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PromptLabIcon from "@/components/PromptLabIcon";
import { MedalIcon } from "@/components/PromptGraphics";
import { chaptersMeta } from "@/data/chaptersMeta";
import { clearToken, fetchLeaderboard } from "@/lib/auth";
import "./Leaderboard.css";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "U";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function LeaderboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadBoard = async () => {
      try {
        const result = await fetchLeaderboard();
        if (!active) return;

        if (result.unauthorized) {
          router.replace("/login?next=/leaderboard");
          return;
        }

        setLeaderboard(result.leaderboard);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Unable to load leaderboard.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadBoard();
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
      <main className="lb-state">
        <div className="lb-state-card">
          <PromptLabIcon size={32} />
          <h2>Loading leaderboard...</h2>
          <p>Fetching the latest learner rankings and chapter scores.</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="lb-state">
        <div className="lb-state-card">
          <h2>Could not load leaderboard</h2>
          <p>{error}</p>
          <button
            type="button"
            onClick={() => router.replace("/login?next=/leaderboard")}
          >
            Go to Login
          </button>
        </div>
      </main>
    );
  }

  const topThree = leaderboard.slice(0, 3);
  const currentUser = leaderboard.find((entry) => entry.isCurrentUser);
  const maxPoints = chaptersMeta.length * 100;

  return (
    <main className="lb-page">
      <header className="lb-navbar">
        <Link href="/" className="lb-brand">
          <span>
            <PromptLabIcon />
          </span>
          promptly
        </Link>

        <nav className="lb-nav-links">
          <Link href="/">Home</Link>
          <Link href="/browse-chapter">Chapters</Link>
          <Link href="/leaderboard" className="active">
            Leaderboard
          </Link>
          <Link href="/profile">Profile</Link>
        </nav>

        <button type="button" className="lb-logout" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <section className="lb-hero">
        <span className="lb-kicker">COMMUNITY RANKINGS</span>
        <h1>Prompt Lab Leaderboard</h1>
        <p>
          Rankings are calculated from total assessment marks across all 6
          chapters ({maxPoints} points max), completed chapters, and average
          score.
        </p>

        {currentUser && (
          <div className="lb-your-standing">
            <span className="lb-standing-badge">YOUR STANDING</span>
            <strong>Rank #{currentUser.rank}</strong>
            <span>·</span>
            <span>{currentUser.totalPoints} pts</span>
            <span>·</span>
            <span>
              {currentUser.completedCount}/{chaptersMeta.length} chapters done
            </span>
            <Link href="/profile">Open Profile →</Link>
          </div>
        )}
      </section>

      <section className="lb-content">
        {/* TOP 3 PODIUM */}
        {topThree.length > 0 && (
          <div className="lb-podium">
            {topThree.map((entry, idx) => (
              <div
                key={entry._id}
                className={`lb-podium-card place-${idx + 1} ${
                  entry.isCurrentUser ? "is-me" : ""
                }`}
              >
                <span className="lb-medal">
                  <MedalIcon place={idx + 1} size={14} />
                  {idx === 0 ? "1st" : idx === 1 ? "2nd" : "3rd"}
                </span>
                <div className="lb-podium-avatar">
                  {getInitials(entry.name)}
                </div>
                <h3>
                  {entry.name} {entry.isCurrentUser && <small>(You)</small>}
                </h3>
                <p className="lb-podium-city">{entry.city}</p>
                <div className="lb-podium-score">
                  <strong>{entry.totalPoints}</strong>
                  <span>pts</span>
                </div>
                <div className="lb-podium-meta">
                  {entry.completedCount}/{chaptersMeta.length} chapters ·{" "}
                  {entry.averageScore}% avg
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FULL RANKING TABLE */}
        <div className="lb-table-card">
          <div className="lb-table-head">
            <h2>All Learners</h2>
            <span>{leaderboard.length} ranked</span>
          </div>

          {leaderboard.length === 0 ? (
            <div className="lb-empty">
              <p>No learners ranked yet. Complete a chapter to claim #1!</p>
            </div>
          ) : (
            <div className="lb-table-scroll">
              <table className="lb-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Learner</th>
                    <th>City</th>
                    <th>Chapters</th>
                    <th>Avg Score</th>
                    <th className="num">Total Points</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry) => (
                    <tr
                      key={entry._id}
                      className={entry.isCurrentUser ? "current-row" : ""}
                    >
                      <td>
                        <span
                          className={`lb-rank-pill ${
                            entry.rank <= 3 ? `top-${entry.rank}` : ""
                          }`}
                        >
                          #{entry.rank}
                        </span>
                      </td>
                      <td>
                        <div className="lb-learner-cell">
                          <span className="lb-row-avatar">
                            {getInitials(entry.name)}
                          </span>
                          <strong>{entry.name}</strong>
                          {entry.isCurrentUser && (
                            <span className="lb-you-tag">You</span>
                          )}
                        </div>
                      </td>
                      <td className="muted">{entry.city}</td>
                      <td>
                        {entry.completedCount} / {chaptersMeta.length}
                      </td>
                      <td>{entry.averageScore}%</td>
                      <td className="num">
                        <strong>{entry.totalPoints}</strong>
                        <small> / {maxPoints}</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <footer className="lb-footer">
        <strong>
          <PromptLabIcon /> promptly
        </strong>
        <span>Keep learning and testing prompts to climb the board.</span>
      </footer>
    </main>
  );
}
