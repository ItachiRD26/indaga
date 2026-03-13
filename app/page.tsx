"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    number: "01",
    title: "Sales Decomposition",
    description:
      "Break down your Etsy revenue into granular layers — by product, season, traffic source, and buyer behavior — so nothing stays hidden.",
  },
  {
    number: "02",
    title: "Trend Intelligence",
    description:
      "Surface patterns in your historical data to anticipate what will perform next, not just what performed last.",
  },
  {
    number: "03",
    title: "Conversion Pathways",
    description:
      "Understand exactly which listings convert, at what price points, and what drives shoppers from browse to buy.",
  },
  {
    number: "04",
    title: "Strategic Recommendations",
    description:
      "Receive clear, data-backed actions on pricing, inventory focus, and listing optimization tailored to your shop.",
  },
];

const stats = [
  { value: "100+", label: "Metrics Tracked" },
  { value: "Real-time", label: "Data Sync" },
  { value: "360°", label: "Shop Overview" },
];

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [year, setYear] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="main-wrapper">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <span className="logo-mark">▲</span>
          <span className="logo-text">Indagacore</span>
        </div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#cta" className="nav-cta">Get Early Access</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg-grid" />
        <div
          className="hero-parallax-line"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        <div className="hero-content">
          <p className="hero-eyebrow">Etsy Analytics, Reimagined</p>
          <h1 className="hero-title">
            <span className="hero-title-line">Understand</span>
            <span className="hero-title-line hero-title-line--accent">every metric</span>
            <span className="hero-title-line">that drives</span>
            <span className="hero-title-line">your shop.</span>
          </h1>
          <p className="hero-description">
            Indagacore transforms your raw Etsy data into a precise, structured
            intelligence layer — revealing exactly which decisions move your
            business forward.
          </p>
          <div className="hero-actions">
            <a href="#cta" className="btn-primary">Request Early Access</a>
            <a href="#features" className="btn-ghost">Explore Features →</a>
          </div>
        </div>

        {/* MOCK TERMINAL */}
        <div className="hero-terminal">
          <div className="terminal-header">
            <span className="terminal-dot" />
            <span className="terminal-dot" />
            <span className="terminal-dot" />
            <span className="terminal-title">indagacore / analytics</span>
          </div>
          <div className="terminal-body">
            <div className="terminal-row">
              <span className="t-dim">$</span>
              <span className="t-cmd"> analyze --shop mystore</span>
            </div>
            <div className="terminal-row t-output">→ Fetching 12 months of data...</div>
            <div className="terminal-row t-output">→ Decomposing 847 transactions</div>
            <div className="terminal-spacer" />
            <div className="terminal-block">
              <div className="t-label">Top Revenue Driver</div>
              <div className="t-value">Ceramic Mugs · $4,820 · +34%</div>
            </div>
            <div className="terminal-block">
              <div className="t-label">Conversion Rate</div>
              <div className="t-value">4.7% <span className="t-up">↑ above avg</span></div>
            </div>
            <div className="terminal-block">
              <div className="t-label">Best Day to List</div>
              <div className="t-value">Thursday, 09:00–11:00 EST</div>
            </div>
            <div className="terminal-row t-dim">█</div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="stats-strip">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        <div className="features-header">
          <p className="section-eyebrow">What Indagacore Does</p>
          <h2 className="section-title">
            A structured lens on <br />
            every dimension of your sales.
          </h2>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div key={f.number} className="feature-card">
              <span className="feature-number">{f.number}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT BAND */}
      <section className="about-band" id="about">
        <div className="about-inner">
          <div className="about-text">
            <p className="section-eyebrow">The Problem We Solve</p>
            <h2 className="about-title">
              Etsy gives you numbers. <br />
              We give you direction.
            </h2>
            <p className="about-desc">
              Most sellers spend hours inside spreadsheets trying to make sense
              of revenue fluctuations, seasonal dips, and listing performance.
              Indagacore eliminates that friction — it does the decomposition
              automatically, surfaces what matters, and frames the path forward
              in clear, actionable terms.
            </p>
            <p className="about-desc">
              Built for serious Etsy sellers who treat their shop as a business
              and need the analytical rigor to match.
            </p>
          </div>
          <div className="about-visual">
            <div className="chart-mock">
              <div className="chart-bar-wrap">
                {[65, 80, 45, 90, 70, 55, 95, 60, 85, 40, 75, 88].map((h, i) => (
                  <div
                    key={i}
                    className="chart-bar"
                    style={{ "--h": `${h}%`, "--delay": `${i * 0.05}s` } as React.CSSProperties}
                  />
                ))}
              </div>
              <div className="chart-label">Monthly Revenue Trend</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="cta-inner">
          <p className="section-eyebrow">Early Access</p>
          <h2 className="cta-title">Be the first to know.</h2>
          <p className="cta-desc">
            Indagacore is currently in development. Leave your email and
            we&apos;ll reach out when early access opens.
          </p>
          <form
            className="cta-form"
            onSubmit={(e) => {
              e.preventDefault();
              const input = (e.target as HTMLFormElement).querySelector("input");
              if (input) input.value = "";
              alert("You're on the list! We'll be in touch.");
            }}
          >
            <input type="email" placeholder="your@email.com" required className="cta-input" />
            <button type="submit" className="btn-primary">Notify Me</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="nav-logo">
            <span className="logo-mark">▲</span>
            <span className="logo-text">Indagacore</span>
          </div>
          <p className="footer-tagline">Precision analytics for Etsy sellers.</p>
          {/* year set client-side to avoid SSR/client hydration mismatch */}
          <p className="footer-copy" suppressHydrationWarning>
            © {year ?? "2025"} Indagacore. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}