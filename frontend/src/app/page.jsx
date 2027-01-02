"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <main className="home">
        <div className="glow glow1" />
        <div className="glow glow2" />

        {/* NAVBAR */}
        <header className="navbar">
          <Link href="/" className="logo">
            <span className="logo-icon">✦</span>
            Promptly<span className="logo-dot">.</span>
          </Link>

          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <Link href="/browse-chapter">Chapters</Link>
          </nav>

          <div className="nav-right">
            <Link href="/login" className="login">Log in</Link>
            <Link href="/signup" className="nav-btn">
              Get started <span>↗</span>
            </Link>
          </div>
        </header>

        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot" />
              AI PROMPT ENGINEERING
            </div>

            <h1>
              Turn your ideas
              <br />
              into <span className="highlight">powerful</span>
              <br />
              prompts<span className="period">.</span>
            </h1>

            <p className="hero-desc">
              Create, test and improve your AI prompts in one intelligent
              workspace. Turn simple thoughts into meaningful results.
            </p>

            <div className="hero-buttons">
              <Link href="/signup" className="primary-btn">
                Start creating <span>↗</span>
              </Link>
              <Link href="/browse-chapter" className="outline-btn">
                <span className="play">▷</span>
                Explore chapters
              </Link>
            </div>

            <div className="hero-note">
              <span className="note-icon">✧</span>
              <div>
                <strong>Think clearly. Create smarter.</strong>
                <p>Your ideas, amplified by AI.</p>
              </div>
            </div>
          </div>

          {/* WORKSPACE PREVIEW */}
          <div className="visual" id="workspace">
            <div className="back-card back-one" />
            <div className="back-card back-two" />

            <div className="floating-label">
              <span>✦</span> Your AI workspace
            </div>

            <div className="app-card">
              <div className="app-top">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>promptly / chapter 01</span>
                <span className="menu-dots">•••</span>
              </div>

              <div className="app-body">
                <div className="app-heading">
                  <div>
                    <span className="mini-label">YOUR WORKSPACE</span>
                    <h3>Prompt studio</h3>
                  </div>
                  <span className="connected">
                    <i /> Connected
                  </span>
                </div>

                <div className="field-heading">
                  <label>YOUR PROMPT</label>
                  <span>01 / DRAFT</span>
                </div>

                <div className="prompt-box">
                  <span className="prompt-sparkle">✦</span>
                  <p>
                    Act as an expert content strategist.
                    Create a compelling product launch
                    strategy for a modern AI tool.
                  </p>
                  <span className="typing-cursor" />
                </div>

                <div className="settings-row">
                  <div className="setting">
                    <span className="setting-icon">◈</span>
                    <div>
                      <small>AI MODEL</small>
                      <strong>Gemini Flash</strong>
                    </div>
                  </div>

                  <div className="setting-divider" />

                  <div className="setting">
                    <span className="setting-icon">◉</span>
                    <div>
                      <small>TEMPERATURE</small>
                      <strong>0.7</strong>
                    </div>
                  </div>
                </div>

                <Link href="/chapter/01#playground" className="run-btn">
                  <span>✦</span>
                  Run your prompt
                  <span className="run-arrow">↗</span>
                </Link>

                <div className="result-box">
                  <div className="result-heading">
                    <span>✧</span>
                    <strong>AI response</strong>
                    <small>PREVIEW</small>
                  </div>

                  <div className="skeleton">
                    <i />
                    <i />
                    <i />
                  </div>

                  <div className="result-footer">
                    <span>Ready to refine</span>
                    <span>✦</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="score-card">
              <div className="score-circle">94</div>
              <div>
                <strong>Prompt score</strong>
                <p>Excellent clarity</p>
              </div>
              <span className="check">✓</span>
            </div>

            <div className="tip-card">
              <span>✧</span>
              <div>
                <strong>Think better.</strong>
                <p>Prompt smarter.</p>
              </div>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="highlights">
          <span className="highlight-label">YOUR IDEAS, AMPLIFIED</span>
          <div className="highlight-divider" />
          <p><span>✳</span> Create with clarity</p>
          <p><span>◈</span> Experiment freely</p>
          <p><span>↗</span> Improve continuously</p>
        </section>

        {/* FEATURES */}
        <section className="features" id="features">
          <div className="section-heading">
            <span className="section-label">
              LESS GUESSWORK. BETTER RESULTS.
            </span>
            <h2>
              Your ideas deserve
              <br />
              <span>better prompts.</span>
            </h2>
            <p>
              Everything you need to turn rough thoughts into clear,
              effective AI instructions.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-top">
                <div className="feature-icon lavender">✳</div>
                <span>01</span>
              </div>
              <h3>Build with clarity</h3>
              <p>
                Structure your thoughts into meaningful prompts that tell AI
                exactly what you need.
              </p>
              <Link href="/browse-chapter" className="feature-link">
                Start building <span>↗</span>
              </Link>
            </article>

            <article className="feature-card featured">
              <div className="feature-top">
                <div className="feature-icon indigo">◈</div>
                <span>02</span>
              </div>
              <h3>Experiment freely</h3>
              <p>
                Test different instructions, explore new approaches and
                discover what works best.
              </p>
              <Link href="/chapter/01#playground" className="feature-link">
                Try in chapter <span>↗</span>
              </Link>
            </article>

            <article className="feature-card">
              <div className="feature-top">
                <div className="feature-icon silver">↗</div>
                <span>03</span>
              </div>
              <h3>Improve what works</h3>
              <p>
                Refine your approach with every experiment and build a better
                prompting workflow.
              </p>
              <Link href="/chapter/06#playground" className="feature-link">
                Improve prompts <span>↗</span>
              </Link>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-section" id="how">
          <div className="how-intro">
            <span className="section-label">A SIMPLE WORKFLOW</span>
            <h2>
              From first thought
              <br />
              to <span>better output.</span>
            </h2>
            <p>
              No complicated process. Just a smarter way to work with AI.
            </p>
            <Link href="/browse-chapter" className="primary-btn how-btn">
              Browse chapters <span>↗</span>
            </Link>
          </div>

          <div className="steps">
            <article className="step">
              <span className="step-number">01</span>
              <div>
                <h3>Write your idea</h3>
                <p>
                  Start with a thought, a question or a task you want to solve.
                </p>
              </div>
              <span className="step-arrow">↗</span>
            </article>

            <article className="step">
              <span className="step-number">02</span>
              <div>
                <h3>Run your prompt</h3>
                <p>
                  Send your instructions to AI and explore the response.
                </p>
              </div>
              <span className="step-arrow">↗</span>
            </article>

            <article className="step">
              <span className="step-number">03</span>
              <div>
                <h3>Refine the result</h3>
                <p>
                  Adjust your wording and discover a better way to ask.
                </p>
              </div>
              <span className="step-arrow">↗</span>
            </article>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-decoration">✦</div>
          <span className="section-label">YOUR NEXT IDEA STARTS HERE</span>
          <h2>
            Make every prompt
            <br />
            <span>count.</span>
          </h2>
          <p>
            Bring your ideas. Explore what’s possible.
            <br />
            Build something better with Promptly.
          </p>
          <Link href="/signup" className="cta-button">
            Get started for free <span>↗</span>
          </Link>
          <small>A smarter workspace for your AI journey.</small>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <Link href="/" className="logo">
            <span className="logo-icon">✦</span>
            promptly<span className="logo-dot">.</span>
          </Link>
          <p>Interactive Prompt Engineering Learning</p>
          <div className="footer-right">
            <span>Made for curious minds</span>
            <span>© 2026 Promptly</span>
          </div>
        </footer>
      </main>