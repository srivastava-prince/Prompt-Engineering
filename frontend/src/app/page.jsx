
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
            <Link href="/Signup" className="nav-btn">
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
              <Link href="/Signup" className="primary-btn">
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
          <Link href="/Signup" className="cta-button">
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

      {/* GLOBAL CSS */}
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #f5f3ff;
          color: #1e1b4b;
          font-family: Arial, Helvetica, sans-serif;
        }

        a {
          text-decoration: none;
        }

        .home {
          --indigo: #4f46e5;
          --indigo-dark: #3730a3;
          --ink: #1e1b4b;
          --muted: #6b7280;
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          isolation: isolate;
          background: #f5f3ff;
          color: var(--ink);
        }

        .glow {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.35;
          pointer-events: none;
          z-index: -1;
        }

        .glow1 {
          top: 60px;
          right: -130px;
          background: #c4b5fd;
        }

        .glow2 {
          top: 600px;
          left: -260px;
          background: #ddd6fe;
        }

        .navbar {
          position: relative;
          z-index: 5;
          width: min(1200px, calc(100% - 64px));
          min-height: 84px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          border-bottom: 1px solid #e0e7ff;
        }

        .logo {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #1e1b4b;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: -1.2px;
          white-space: nowrap;
        }

        .logo-icon {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: #4f46e5;
          color: #fff;
          font-size: 19px;
        }

        .logo-dot {
          margin-left: -7px;
          color: #4f46e5;
        }

        .nav-links,
        .nav-right {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-links a,
        .login {
          color: #6b7280;
          font-size: 13px;
          font-weight: 600;
          transition: color 0.2s ease;
        }

        .nav-links a:hover,
        .login:hover {
          color: #4f46e5;
        }

        .nav-btn,
        .primary-btn,
        .run-btn,
        .cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          background: #4f46e5;
          color: #fff;
          font-weight: 700;
          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .nav-btn {
          padding: 12px 17px;
          border-radius: 10px;
          font-size: 12px;
        }

        .nav-btn:hover,
        .primary-btn:hover,
        .run-btn:hover,
        .cta-button:hover {
          background: #3730a3;
          transform: translateY(-2px);
        }

        .hero {
          width: min(1200px, calc(100% - 64px));
          min-height: 690px;
          margin: auto;
          padding: 76px 0 70px;
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          align-items: center;
          gap: 45px;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 12px;
          border: 1px solid #ddd6fe;
          border-radius: 30px;
          background: #fff;
          color: #4f46e5;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .live-dot,
        .connected i {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #8b5cf6;
        }

        .hero h1 {
          margin: 27px 0 20px;
          font-size: clamp(46px, 5.2vw, 70px);
          line-height: 1.07;
          letter-spacing: -4px;
          font-weight: 800;
        }

        .hero h1 .highlight,
        .section-heading h2 span,
        .how-intro h2 span,
        .cta-section h2 span {
          color: #4f46e5;
        }

        .period {
          color: #a78bfa;
        }

        .hero-desc {
          max-width: 455px;
          margin: 0;
          color: #6b7280;
          font-size: 15px;
          line-height: 1.9;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 29px;
        }

        .primary-btn,
        .outline-btn {
          min-height: 49px;
          padding: 0 19px;
          border-radius: 11px;
          font-size: 12px;
        }

        .outline-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #ddd6fe;
          background: #fff;
          color: #3730a3;
          font-weight: 700;
          transition: background 0.2s ease;
        }

        .outline-btn:hover {
          background: #ede9fe;
          border-color: #a5b4fc;
        }

        .play {
          display: grid;
          place-items: center;
          width: 23px;
          height: 23px;
          border-radius: 7px;
          background: #ede9fe;
          color: #4f46e5;
          font-size: 15px;
        }

        .hero-note {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 38px;
        }

        .note-icon {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border: 1px solid #ddd6fe;
          border-radius: 12px;
          background: #fff;
          color: #7c3aed;
          font-size: 23px;
        }

        .hero-note strong {
          font-size: 12px;
        }

        .hero-note p {
          margin: 5px 0 0;
          color: #9ca3af;
          font-size: 11px;
        }

        .visual {
          position: relative;
          min-width: 0;
          padding: 28px 18px 24px;
        }

        .back-card {
          position: absolute;
          inset: 55px 32px 35px;
          border: 1px solid #ddd6fe;
          border-radius: 25px;
          background: #ede9fe;
          transform: rotate(5deg);
        }

        .back-two {
          inset: 44px 42px 45px 16px;
          background: #e0e7ff;
          transform: rotate(-4deg);
        }

        .floating-label {
          position: absolute;
          top: 0;
          left: 5px;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 12px 15px;
          border: 1px solid #e0e7ff;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 10px 30px #312e8110;
          font-size: 11px;
          font-weight: 700;
        }

        .floating-label span {
          color: #4f46e5;
        }

        .app-card {
          position: relative;
          z-index: 2;
          overflow: hidden;
          border: 1px solid #e0e7ff;
          border-radius: 19px;
          background: #fff;
          box-shadow: 0 25px 70px #3730a315;
        }

        .app-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 15px 18px;
          border-bottom: 1px solid #f0edff;
          color: #9ca3af;
          font-size: 10px;
        }

        .window-dots {
          display: flex;
          gap: 5px;
        }

        .window-dots i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #c4b5fd;
        }

        .window-dots i:nth-child(2) {
          background: #a5b4fc;
        }

        .window-dots i:nth-child(3) {
          background: #ddd6fe;
        }

        .menu-dots {
          letter-spacing: 2px;
        }

        .app-body {
          padding: 23px;
        }

        .app-heading,
        .field-heading,
        .settings-row,
        .result-heading,
        .result-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .mini-label,
        .field-heading,
        .setting small {
          color: #9ca3af;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .app-heading h3 {
          margin: 7px 0 0;
          font-size: 19px;
          letter-spacing: -0.5px;
        }

        .connected {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 9px;
          border-radius: 20px;
          background: #f5f3ff;
          color: #6d28d9;
          font-size: 9px;
          font-weight: 700;
        }

        .connected i {
          width: 6px;
          height: 6px;
          background: #8b5cf6;
        }

        .field-heading {
          margin: 25px 0 10px;
        }

        .prompt-box,
        .result-box {
          border: 1px solid #ddd6fe;
          border-radius: 12px;
          background: #f5f3ff;
        }

        .prompt-box {
          position: relative;
          min-height: 105px;
          padding: 17px;
        }

        .prompt-sparkle {
          color: #7c3aed;
          font-size: 15px;
        }

        .prompt-box p {
          margin: 8px 0 0;
          color: #4b5563;
          font-size: 11px;
          line-height: 1.8;
        }

        .typing-cursor {
          display: inline-block;
          width: 2px;
          height: 12px;
          margin-left: 2px;
          background: #7c3aed;
        }

        .settings-row {
          justify-content: flex-start;
          margin: 18px 0;
          padding: 14px 0;
          border-bottom: 1px solid #f0edff;
        }

        .setting {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .setting-icon {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          border-radius: 9px;
          background: #ede9fe;
          color: #4f46e5;
        }

        .setting small,
        .setting strong {
          display: block;
        }

        .setting small {
          font-size: 8px;
        }

        .setting strong {
          margin-top: 5px;
          font-size: 10px;
        }

        .setting-divider {
          width: 1px;
          height: 30px;
          margin: 0 8px;
          background: #e5e7eb;
        }

        .run-btn {
          width: 100%;
          min-height: 43px;
          padding: 0 13px;
          border-radius: 9px;
          font-size: 11px;
        }

        .run-arrow {
          margin-left: auto;
        }

        .result-box {
          margin-top: 17px;
          padding: 14px;
          background: #fff;
        }

        .result-heading {
          justify-content: flex-start;
          font-size: 10px;
        }

        .result-heading > span {
          color: #7c3aed;
          font-size: 17px;
        }

        .result-heading small {
          margin-left: auto;
          color: #9ca3af;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .skeleton {
          display: grid;
          gap: 7px;
          margin-top: 15px;
        }

        .skeleton i {
          display: block;
          height: 5px;
          border-radius: 5px;
          background: #ede9fe;
        }

        .skeleton i:nth-child(2) {
          width: 82%;
        }

        .skeleton i:nth-child(3) {
          width: 60%;
        }

        .result-footer {
          margin-top: 14px;
          color: #9ca3af;
          font-size: 9px;
        }

        .result-footer span:last-child {
          color: #7c3aed;
        }

        .score-card,
        .tip-card {
          position: absolute;
          z-index: 4;
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #e0e7ff;
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 15px 35px #3730a310;
        }

        .score-card {
          right: -15px;
          bottom: 65px;
          padding: 12px;
        }

        .score-circle {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          border: 4px solid #c4b5fd;
          border-radius: 50%;
          color: #4f46e5;
          font-size: 13px;
          font-weight: 800;
        }

        .score-card strong,
        .tip-card strong {
          font-size: 10px;
        }

        .score-card p,
        .tip-card p {
          margin: 5px 0 0;
          color: #9ca3af;
          font-size: 9px;
        }

        .check {
          color: #7c3aed;
          font-size: 17px;
        }

        .tip-card {
          bottom: 10px;
          left: -15px;
          padding: 12px 15px;
        }

        .tip-card > span {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: #ede9fe;
          color: #4f46e5;
          font-size: 18px;
        }

        .highlights {
          width: min(1200px, calc(100% - 64px));
          margin: 0 auto;
          padding: 27px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          border-top: 1px solid #e0e7ff;
          border-bottom: 1px solid #e0e7ff;
        }

        .highlight-label {
          color: #9ca3af;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .highlight-divider {
          width: 1px;
          height: 24px;
          background: #ddd6fe;
        }

        .highlights p {
          display: flex;
          align-items: center;
          gap: 9px;
          margin: 0;
          color: #4b5563;
          font-size: 11px;
          font-weight: 600;
        }

        .highlights p span {
          color: #7c3aed;
          font-size: 17px;
        }

        .features {
          width: min(1100px, calc(100% - 64px));
          margin: auto;
          padding: 105px 0;
        }

        .section-heading {
          max-width: 580px;
          margin: 0 auto 48px;
          text-align: center;
        }

        .section-label {
          color: #7c3aed;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .section-heading h2,
        .how-intro h2,
        .cta-section h2 {
          margin: 18px 0;
          font-size: clamp(34px, 4vw, 48px);
          line-height: 1.15;
          letter-spacing: -2px;
        }

        .section-heading > p,
        .how-intro > p {
          color: #6b7280;
          font-size: 13px;
          line-height: 1.9;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .feature-card {
          display: flex;
          flex-direction: column;
          min-height: 285px;
          padding: 25px;
          border: 1px solid #e0e7ff;
          border-radius: 17px;
          background: #fff;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 40px #3730a30d;
        }

        .feature-card.featured {
          background: #ede9fe;
          border-color: #ddd6fe;
        }

        .feature-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .feature-icon {
          display: grid;
          place-items: center;
          width: 45px;
          height: 45px;
          border-radius: 13px;
          font-size: 22px;
        }

        .feature-icon.lavender {
          background: #ede9fe;
          color: #7c3aed;
        }

        .feature-icon.indigo {
          background: #4f46e5;
          color: #fff;
        }

        .feature-icon.silver {
          background: #f3f4f6;
          color: #4f46e5;
        }

        .feature-top > span {
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 800;
        }

        .feature-card h3 {
          margin: 24px 0 10px;
          font-size: 17px;
          letter-spacing: -0.4px;
        }

        .feature-card > p {
          margin: 0 0 22px;
          color: #6b7280;
          font-size: 12px;
          line-height: 1.8;
        }

        .feature-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: auto;
          color: #4f46e5;
          font-size: 11px;
          font-weight: 800;
        }

        .how-section {
          width: min(1200px, calc(100% - 64px));
          margin: 0 auto 100px;
          padding: 65px;
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 65px;
          border: 1px solid #ddd6fe;
          border-radius: 25px;
          background: #ede9fe;
        }

        .how-intro h2 {
          font-size: clamp(34px, 3.5vw, 44px);
        }

        .how-btn {
          margin-top: 15px;
        }

        .steps {
          display: grid;
        }

        .step {
          display: grid;
          grid-template-columns: 45px 1fr 20px;
          align-items: start;
          gap: 15px;
          padding: 23px 0;
          border-bottom: 1px solid #d8d2f6;
        }

        .step:first-child {
          padding-top: 0;
        }

        .step:last-child {
          padding-bottom: 0;
          border-bottom: none;
        }

        .step-number {
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          border: 1px solid #ddd6fe;
          border-radius: 12px;
          background: #fff;
          color: #4f46e5;
          font-size: 11px;
          font-weight: 800;
        }

        .step h3 {
          margin: 3px 0 8px;
          font-size: 14px;
        }

        .step p {
          margin: 0;
          color: #6b7280;
          font-size: 11px;
          line-height: 1.8;
        }

        .step-arrow {
          color: #7c3aed;
          font-size: 17px;
        }

        .cta-section {
          position: relative;
          overflow: hidden;
          width: min(1200px, calc(100% - 64px));
          margin: 0 auto 65px;
          padding: 75px 24px;
          border: 1px solid #ddd6fe;
          border-radius: 25px;
          background: #ede9fe;
          text-align: center;
        }

        .cta-decoration {
          position: absolute;
          top: 20px;
          right: 12%;
          color: #c4b5fd;
          font-size: 70px;
          opacity: 0.6;
        }

        .cta-section h2 {
          position: relative;
          font-size: clamp(38px, 5vw, 56px);
        }

        .cta-section > p {
          color: #6b7280;
          font-size: 13px;
          line-height: 1.9;
        }

        .cta-button {
          min-height: 49px;
          margin-top: 15px;
          padding: 0 22px;
          border-radius: 11px;
          font-size: 12px;
        }

        .cta-section > small {
          display: block;
          margin-top: 19px;
          color: #9ca3af;
          font-size: 10px;
        }

        .footer {
          width: min(1200px, calc(100% - 64px));
          min-height: 90px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
          border-top: 1px solid #e0e7ff;
        }

        .footer .logo {
          font-size: 21px;
        }

        .footer .logo-icon {
          width: 28px;
          height: 28px;
          font-size: 16px;
        }

        .footer > p,
        .footer-right {
          color: #9ca3af;
          font-size: 10px;
        }

        .footer-right {
          display: flex;
          gap: 20px;
        }

        @media (max-width: 950px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 60px;
            padding-top: 65px;
          }

          .hero-content {
            max-width: 650px;
          }

          .visual {
            width: min(600px, 100%);
            margin: auto;
          }

          .how-section {
            padding: 40px;
            gap: 35px;
          }

          .nav-links {
            gap: 16px;
          }
        }

        @media (max-width: 650px) {
          .navbar,
          .hero,
          .highlights,
          .features,
          .how-section,
          .cta-section,
          .footer {
            width: calc(100% - 32px);
          }

          .navbar {
            min-height: 72px;
            flex-wrap: wrap;
            gap: 12px;
            padding: 15px 0;
          }

          .logo {
            font-size: 22px;
          }

          .nav-links {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 10px;
          }

          .nav-links a {
            font-size: 11px;
          }

          .nav-right {
            gap: 12px;
          }

          .nav-btn {
            padding: 10px 12px;
            font-size: 11px;
          }

          .hero {
            padding: 55px 0 45px;
          }

          .hero h1 {
            font-size: clamp(43px, 11vw, 60px);
            letter-spacing: -2.5px;
          }

          .hero-desc {
            font-size: 13px;
          }

          .hero-buttons {
            align-items: stretch;
            flex-direction: column;
          }

          .hero-buttons a {
            width: 100%;
          }

          .visual {
            padding: 28px 0;
          }

          .app-body {
            padding: 16px;
          }

          .app-top {
            padding: 13px;
            font-size: 9px;
          }

          .score-card {
            right: -5px;
            bottom: 35px;
            transform: scale(0.9);
            transform-origin: right bottom;
          }

          .tip-card {
            left: -5px;
            bottom: -2px;
          }

          .highlights {
            justify-content: flex-start;
            gap: 17px;
          }

          .highlight-divider {
            display: none;
          }

          .highlights p {
            font-size: 10px;
          }

          .features {
            padding: 75px 0;
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }

          .feature-card {
            min-height: 250px;
          }

          .how-section {
            grid-template-columns: 1fr;
            margin-bottom: 70px;
            padding: 27px 22px;
            gap: 35px;
          }

          .step {
            grid-template-columns: 40px 1fr 15px;
            gap: 10px;
          }

          .cta-section {
            padding: 60px 20px;
            margin-bottom: 35px;
          }

          .footer {
            justify-content: center;
            padding: 25px 0;
            text-align: center;
          }

          .footer-right {
            width: 100%;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *,
          *::before,
          *::after {
            transition-duration: 0.01ms !important;
          }
        }
          
/* Reduce overall font weight */

.home {
  font-weight: 400;
}

.logo {
  font-weight: 700;
}

.nav-links a,
.login {
  font-weight: 400;
}

.nav-btn,
.primary-btn,
.outline-btn,
.run-btn,
.cta-button {
  font-weight: 500;
}

.hero h1 {
  font-weight: 650;
  letter-spacing: -2.5px;
}

.section-heading h2,
.how-intro h2,
.cta-section h2 {
  font-weight: 650;
  letter-spacing: -1.5px;
}

.feature-card h3,
.step h3 {
  font-weight: 600;
}

.feature-card > p,
.hero-desc,
.section-heading > p,
.how-intro > p {
  font-weight: 400;
}

.hero-note strong,
.score-card strong,
.tip-card strong {
  font-weight: 500;
}
  
/* Navbar links */
.nav-links a {
  font-weight: 600;
}

/* Features section heading */
.section-heading h2 {
  font-weight: 700;
}

/* How it works heading */
.how-intro h2 {
  font-weight: 700;
}

/* Section labels */
.section-label {
  font-weight: 600;
}

/* Increase font weight of navbar and hero buttons */
.login {
  font-weight: 700 !important;
}

.nav-btn {
  font-weight: 700 !important;
}

.primary-btn {
  font-weight: 700 !important;
}

.outline-btn {
  font-weight: 700 !important;
}


      `}</style>
    </>
  );
}
