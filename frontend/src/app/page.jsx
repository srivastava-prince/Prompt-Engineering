"use client";

import Link from "next/link";
import PromptLabIcon from "@/components/PromptLabIcon";
import { ChapterIcon, PromptPipelineGraphic } from "@/components/PromptGraphics";
import { chaptersMeta } from "@/data/chaptersMeta";
import "./Home.css";

export default function HomePage() {
  return (
    <main className="home-page">
      {/* NAVBAR */}
      <header className="home-navbar">
        <Link href="/" className="home-logo">
          <span className="home-logo-icon">
            <PromptLabIcon />
          </span>
          Promptly<span className="home-logo-dot">.</span>
        </Link>

        <nav className="home-nav-links">
          <a href="#anatomy">How it works</a>
          <a href="#curriculum">Curriculum</a>
          <Link href="/browse-chapter">Chapters</Link>
          <Link href="/leaderboard">Leaderboard</Link>
        </nav>

        <div className="home-nav-actions">
          <Link href="/login" className="home-login-link">
            Log in
          </Link>
          <Link href="/Signup" className="home-cta-sm">
            Get started ↗
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <div className="home-eyebrow">
              <span className="home-live-dot" />
              INTERACTIVE PROMPT ENGINEERING LAB
            </div>

            <h1>
              Engineer sharper prompts.
              <br />
              <span>Unlock better AI.</span>
            </h1>

            <p>
              Master structured prompting with 6 guided chapters, an adjustable
              live Gemini sidebar playground, and AI-graded practical
              assessments tracked on your profile and leaderboard.
            </p>

            <div className="home-hero-buttons">
              <Link href="/Signup" className="home-btn-primary">
                Start learning free <span>↗</span>
              </Link>
              <Link href="/browse-chapter" className="home-btn-secondary">
                Explore chapters <span>→</span>
              </Link>
            </div>

            <div className="home-hero-metrics">
              <div>
                <strong>06</strong>
                <span>Guided Chapters</span>
              </div>
              <div>
                <strong>70 / 30</strong>
                <span>Practical / MCQ Grade</span>
              </div>
              <div>
                <strong>Live AI</strong>
                <span>Gemini Evaluation</span>
              </div>
            </div>
          </div>

          <div className="home-hero-visual">
            <div className="hero-art-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-prompt-lab.jpg"
                alt="3D illustration of a glowing AI Prompt Engineering Lab flask and modular prompt blocks"
                className="hero-art-img"
              />
            </div>

            <div className="hero-float-prompt" aria-hidden="true">
              <div className="hfp-top">
                <span className="hfp-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>prompt-lab.md</span>
              </div>
              <div>
                <span className="hfp-tag role">ROLE:</span> Senior CS tutor
              </div>
              <div>
                <span className="hfp-tag task">TASK:</span> Explain transformers
              </div>
              <div>
                <span className="hfp-tag fmt">FMT:</span> 5 bullets + analogy
              </div>
            </div>

            <div className="hero-float-score" aria-hidden="true">
              <div className="hfs-ring">94</div>
              <div>
                <strong>AI Grade Report</strong>
                <small>✓ Excellent clarity</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMPT ANATOMY PIPELINE */}
      <section className="home-section" id="anatomy">
        <div className="home-section-head">
          <span className="home-section-kicker">THE ENGINEERING PIPELINE</span>
          <h2>
            Every great prompt follows a <span>repeatable system.</span>
          </h2>
          <p>
            Stop guessing what to type. Learn the building blocks behind
            reliable AI outputs, test variations live, and iterate with instant
            AI feedback.
          </p>
        </div>

        <PromptPipelineGraphic />
      </section>

      {/* DARK OBSIDIAN PROMPT COMPARISON */}
      <section className="compare-band">
        <div className="compare-inner">
          <div className="home-section-head">
            <span className="home-section-kicker">BEFORE VS. AFTER</span>
            <h2>See the difference structured prompts make.</h2>
            <p>
              Inside every chapter, click <strong>Try this prompt</strong> on
              real before/after examples to test them side-by-side in your
              adjustable playground.
            </p>
          </div>

          <div className="compare-grid">
            <article className="compare-card">
              <div className="compare-top">
                <span className="compare-badge bad">VAGUE PROMPT</span>
                <span className="compare-score bad">32 / 100</span>
              </div>
              <div className="compare-code">
                Explain databases and make it good.
              </div>
              <p className="compare-note">
                Missing audience, scope, depth, and expected structure—forces
                the model to guess what you actually need.
              </p>
            </article>

            <article className="compare-card good">
              <div className="compare-top">
                <span className="compare-badge good">ENGINEERED PROMPT</span>
                <span className="compare-score good">96 / 100</span>
              </div>
              <div className="compare-code">
                <div>
                  <span className="tok role">ROLE</span> Act as a backend mentor.
                </div>
                <div>
                  <span className="tok ctx">CONTEXT</span> I am a beginner building
                  my first Node.js app.
                </div>
                <div>
                  <span className="tok task">TASK</span> Compare SQL vs. NoSQL.
                </div>
                <div>
                  <span className="tok fmt">FORMAT</span> A 3-row table + 1
                  recommendation.
                </div>
              </div>
              <p className="compare-note">
                Specifies persona, learner context, exact comparison task, and
                predictable output formatting.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CURRICULUM PREVIEW */}
      <section className="home-section" id="curriculum">
        <div className="home-section-head">
          <span className="home-section-kicker">6-CHAPTER PATH</span>
          <h2>
            From first prompt to <span>production workflows.</span>
          </h2>
          <p>
            Each chapter pairs concise theory with live examples, an integrated
            right-sidebar playground, and an end-of-chapter practical exam.
          </p>
        </div>

        <div className="home-chapters-grid">
          {chaptersMeta.map((ch) => (
            <Link
              key={ch.id}
              href={`/chapter/${ch.id}`}
              className="home-chapter-card"
            >
              <div className="hcc-top">
                <div className="hcc-icon">
                  <ChapterIcon id={ch.id} size={21} />
                </div>
                <span className="hcc-num">CHAPTER {ch.id}</span>
              </div>
              <h3>{ch.title}</h3>
              <p>{ch.description}</p>
              <div className="hcc-footer">
                <span>{ch.level} · {ch.duration}</span>
                <span>Open →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="home-section" style={{ paddingTop: 0 }}>
        <div className="home-features-grid">
          <article className="home-feature-card">
            <div className="hf-icon">
              <ChapterIcon id="02" size={22} />
            </div>
            <h3>Adjustable Sidebar Playground</h3>
            <p>
              Open any practical example straight into a draggable right-side
              Gemini workspace without losing your place in the lesson.
            </p>
            <Link href="/chapter/01#playground" className="hf-link">
              Try in Chapter 01 →
            </Link>
          </article>

          <article className="home-feature-card featured">
            <div className="hf-icon">
              <ChapterIcon id="06" size={22} />
            </div>
            <h3>AI-Graded Assessments</h3>
            <p>
              70% of each chapter assessment grades your real written prompts
              and the AI responses received—plus 30% quick concept MCQs.
            </p>
            <Link href="/chapter/06#assessment" className="hf-link">
              See assessment →
            </Link>
          </article>

          <article className="home-feature-card">
            <div className="hf-icon">
              <ChapterIcon id="03" size={22} />
            </div>
            <h3>Profile &amp; Leaderboard</h3>
            <p>
              Every completed chapter and best score syncs to your personal
              profile and updates your ranking on the global leaderboard.
            </p>
            <Link href="/leaderboard" className="hf-link">
              View leaderboard →
            </Link>
          </article>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="home-cta-wrap">
        <div className="home-cta-banner">
          <div className="home-cta-icon">
            <PromptLabIcon />
          </div>
          <h2>Make every prompt count.</h2>
          <p>
            Create your free learner account to unlock all 6 interactive
            chapters, save your scores, and climb the Prompt Lab leaderboard.
          </p>
          <div className="home-cta-actions">
            <Link href="/Signup" className="home-cta-white">
              Create free account ↗
            </Link>
            <Link href="/login" className="home-cta-ghost">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <Link href="/" className="home-logo" style={{ fontSize: 18 }}>
          <span className="home-logo-icon" style={{ width: 30, height: 30, fontSize: 16 }}>
            <PromptLabIcon />
          </span>
          promptly<span className="home-logo-dot">.</span>
        </Link>
        <span>Interactive Prompt Engineering Lab</span>
        <span>© 2026 Promptly</span>
      </footer>
    </main>
  );
}
