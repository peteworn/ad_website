"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================
   SCROLL REVEAL HOOK
   ============================================================ */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ============================================================
   ANIMATED COUNTER
   ============================================================ */
function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 1200,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ============================================================
   ICONS (inline SVGs for zero deps)
   ============================================================ */
const Icons = {
  menu: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  ),
  close: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  ),
  play: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" stroke="none" />
    </svg>
  ),
  zap: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  layers: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  shield: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  monitor: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  link: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  arrowRight: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  check: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  trendUp: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  clock: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  linkedin: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
};

/* ============================================================
   MAIN PAGE COMPONENT
   ============================================================ */
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroRef = useReveal<HTMLDivElement>();
  const statsRef = useReveal<HTMLDivElement>();
  const bentoRef = useReveal<HTMLDivElement>();
  const aiRef = useReveal<HTMLDivElement>();
  const featuresRef = useReveal<HTMLDivElement>();
  const features2Ref = useReveal<HTMLDivElement>();
  const socialRef = useReveal<HTMLDivElement>();
  const ctaRef = useReveal<HTMLDivElement>();

  const navLinks = [
    { label: "Platform", href: "#platform" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  return (
    <main className="relative overflow-hidden">
      {/* ====================================================
          NAVIGATION
          ==================================================== */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
        <div className="glass-nav rounded-full max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-cta flex items-center justify-center text-white font-bold text-sm">
              AD
            </div>
            <span className="text-white font-semibold text-[15px] tracking-tight hidden sm:inline">
              Advice Designer
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] text-white/50 hover:text-white transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://calendly.com/advicedesigner/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-cta text-white text-[13px] font-medium px-5 py-2 rounded-full hover:opacity-90 transition-opacity hidden sm:inline-block"
            >
              Book a Demo
            </a>
            <button
              className="md:hidden text-white/60 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? Icons.close : Icons.menu}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 glass rounded-2xl max-w-6xl mx-auto p-6 animate-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-white text-lg font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://calendly.com/advicedesigner/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-cta text-white text-center font-medium px-6 py-3 rounded-full mt-2"
              >
                Book a Demo
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ====================================================
          HERO SECTION
          ==================================================== */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 px-6 md:px-12 lg:px-20">
        {/* Aurora glows */}
        <div className="aurora-glow-1" style={{ top: "-15%", right: "-5%" }} />
        <div className="aurora-glow-2" style={{ bottom: "-10%", left: "15%" }} />
        <div className="aurora-glow-3" style={{ top: "20%", left: "-10%" }} />

        <div ref={heroRef} className="reveal max-w-6xl mx-auto w-full">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-teal-500/50" />
            <span className="text-[11px] font-bold tracking-[2px] uppercase text-teal-400">
              Purpose-Built for Financial Advice
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-3xl">
            The future of
            <br />
            financial advice is{" "}
            <span className="gradient-text">intelligent</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-white/45 mt-5 max-w-xl leading-relaxed">
            Create, present, and review advice in a fraction of the time —
            powered by an engine that understands your practice.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="https://calendly.com/advicedesigner/demo"
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-cta cta-glow text-white font-medium px-8 py-3.5 rounded-full text-[15px] inline-flex items-center gap-2"
            >
              Book a Demo
              {Icons.arrowRight}
            </a>
            <a
              href="#demo"
              className="text-white/40 hover:text-white/70 transition-colors text-sm inline-flex items-center gap-2"
            >
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50">
                {Icons.play}
              </span>
              Watch the 2-min overview
            </a>
          </div>

          {/* Glass stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-semibold tracking-wide uppercase text-white/35 mb-1">
                Advice Velocity
              </p>
              <p className="text-3xl font-bold text-white">
                <AnimatedCounter end={47} />
                <span className="text-base font-normal text-teal-400 ml-1">
                  min
                </span>
              </p>
              <p className="text-xs text-white/35 mt-1 flex items-center gap-1">
                {Icons.clock} Average SOA completion time
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-semibold tracking-wide uppercase text-white/35 mb-1">
                Strategies
              </p>
              <p className="text-3xl font-bold text-white">
                <AnimatedCounter end={140} suffix="+" />
              </p>
              <p className="text-xs text-white/35 mt-1 flex items-center gap-1">
                {Icons.check} Fully maintained and compliant
              </p>
            </div>
            <div className="glass rounded-2xl p-6 hidden sm:block">
              <p className="text-xs font-semibold tracking-wide uppercase text-white/35 mb-1">
                Efficiency Gain
              </p>
              <p className="text-3xl font-bold text-white">
                <AnimatedCounter end={43} suffix="%" />
              </p>
              <p className="text-xs text-white/35 mt-1 flex items-center gap-1">
                {Icons.trendUp} Advice completed in under 1 hour
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          TRUSTED BY STRIP
          ==================================================== */}
      <section ref={statsRef} className="reveal px-6 md:px-12 lg:px-20 py-12 border-t border-b border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-semibold tracking-[2px] uppercase text-white/25">
            Trusted by leading practices
          </p>
          <div className="flex flex-wrap items-center gap-8 md:gap-12">
            <div className="flex items-center gap-2 text-white/25">
              <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[10px] font-bold">H</div>
              <span className="text-sm font-medium">HUB24 Invested</span>
            </div>
            <div className="flex items-center gap-2 text-white/25">
              {Icons.shield}
              <span className="text-sm font-medium">ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-2 text-white/25">
              <span className="text-sm font-medium">30+ AFSLs Connected</span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          BENTO GRID — PLATFORM OVERVIEW
          ==================================================== */}
      <section id="platform" className="px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="max-w-xl mb-12">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-teal-500/50" />
              <span className="text-[11px] font-bold tracking-[2px] uppercase text-teal-400">
                Platform
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything you need.
              <br />
              <span className="text-white/40">Nothing you don&apos;t.</span>
            </h2>
          </div>

          {/* Bento grid */}
          <div
            ref={bentoRef}
            className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {/* Large feature card */}
            <div className="bento-cell sm:col-span-2 bg-gradient-to-br from-navy-800 to-navy-900 border border-white/8 rounded-2xl p-8 relative overflow-hidden min-h-[200px] flex flex-col justify-end">
              <div className="aurora-glow-1 opacity-30" style={{ top: "-40%", right: "-20%", width: "300px", height: "300px" }} />
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-teal-400">{Icons.zap}</span>
                  <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-white/35">
                    Core Engine
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Intelligent Advice Creation
                </h3>
                <p className="text-sm text-white/40 mt-2 max-w-sm">
                  An engine that understands your advice workflow — replacing
                  XPLAN wizards with streamlined, compliant document generation.
                </p>
              </div>
            </div>

            {/* Speed metric */}
            <div className="bento-cell bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col justify-end">
              <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-white/30 mb-1">
                Speed
              </span>
              <p className="text-2xl font-bold text-white">
                <AnimatedCounter end={47} />
                <span className="text-sm font-normal text-teal-400 ml-1">min avg</span>
              </p>
              <p className="text-xs text-white/30 mt-1">SOA completion time</p>
            </div>

            {/* Strategies */}
            <div className="bento-cell bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col justify-end">
              <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-white/30 mb-1">
                Strategies
              </span>
              <p className="text-2xl font-bold text-white">
                <AnimatedCounter end={140} suffix="+" />
              </p>
              <p className="text-xs text-white/30 mt-1">Fully maintained</p>
            </div>

            {/* Presentations */}
            <div className="bento-cell bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-teal-400">{Icons.monitor}</span>
                <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-white/30">
                  Presentations
                </span>
              </div>
              <p className="text-lg font-bold text-white">Auto-Generated</p>
              <p className="text-xs text-white/30 mt-1">
                Digital presentations your clients will love
              </p>
            </div>

            {/* Integrations — wide */}
            <div className="bento-cell sm:col-span-2 bg-white/[0.03] border border-white/8 rounded-2xl p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-teal-400">{Icons.link}</span>
                <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-white/30">
                  Integrations
                </span>
              </div>
              <p className="text-lg font-bold text-white">
                XPLAN · HUB24 · Class Super
              </p>
              <p className="text-xs text-white/30 mt-1">
                Seamless bi-directional sync with your existing tech stack
              </p>
            </div>

            {/* Compliance */}
            <div className="bento-cell bg-teal-500/8 border border-teal-500/15 rounded-2xl p-6 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-teal-400">{Icons.shield}</span>
                <span className="text-[10px] font-bold tracking-[1.5px] uppercase text-teal-400/50">
                  Compliance
                </span>
              </div>
              <p className="text-lg font-bold text-white">ISO 27001</p>
              <p className="text-xs text-white/30 mt-1">
                Enterprise-grade security
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          AI NARRATIVE SECTION
          ==================================================== */}
      <section className="relative px-6 md:px-12 lg:px-20 py-24 md:py-32 overflow-hidden">
        {/* Background aurora */}
        <div className="aurora-glow-1 opacity-20" style={{ top: "-20%", left: "30%" }} />
        <div className="aurora-glow-2 opacity-15" style={{ bottom: "-15%", right: "10%" }} />

        <div ref={aiRef} className="reveal max-w-6xl mx-auto relative">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/50">
                Intelligent by Design
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Built with{" "}
              <span className="gradient-text">intelligence</span>
              <br />
              at every layer
            </h2>
            <p className="text-base text-white/40 mt-5 max-w-lg mx-auto leading-relaxed">
              Not just automation — an interconnected system that learns your
              practice patterns, maintains compliance, and delivers advice your
              clients will trust.
            </p>
          </div>

          {/* Intelligence features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="glass rounded-2xl p-8 text-center group hover:border-teal-500/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mx-auto mb-4 group-hover:bg-teal-500/20 transition-colors">
                {Icons.zap}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Smart Document Engine
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Understands your advice workflow and generates compliant
                documents that match your practice&apos;s voice and standards.
              </p>
            </div>
            <div className="glass rounded-2xl p-8 text-center group hover:border-teal-500/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mx-auto mb-4 group-hover:bg-indigo-500/20 transition-colors">
                {Icons.layers}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Adaptive Presentations
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                Your advice, automatically transformed into client-ready
                narratives — no PowerPoint required.
              </p>
            </div>
            <div className="glass rounded-2xl p-8 text-center group hover:border-teal-500/20 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-violet-400/10 flex items-center justify-center text-violet-400 mx-auto mb-4 group-hover:bg-violet-400/20 transition-colors">
                {Icons.shield}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Compliance Automation
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">
                140+ strategies maintained in real-time. Your advice is always
                current, always compliant, always audit-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FEATURE DEEP-DIVE 1 — ADVICE CREATION
          ==================================================== */}
      <section id="features" className="px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-white/5">
        <div ref={featuresRef} className="reveal max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-teal-500/50" />
              <span className="text-[11px] font-bold tracking-[2px] uppercase text-teal-400">
                Advice Creation
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Best in class
              <br />
              <span className="text-white/40">advice generation</span>
            </h2>
            <p className="text-base text-white/45 mt-4 leading-relaxed max-w-md">
              Replace clunky XPLAN wizards with a streamlined, intelligent
              interface. Reduce research and modelling time dramatically while
              maintaining full compliance with your AFSL requirements.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "43% of advice completed in under 1 hour",
                "140+ fully maintained strategies",
                "Compliant with 30+ AFSL requirements",
                "Bi-directional XPLAN data sync",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-white/50"
                >
                  <span className="text-teal-400 mt-0.5 flex-shrink-0">
                    {Icons.check}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 mt-8 text-teal-400 text-sm font-medium hover:text-teal-300 transition-colors"
            >
              See how it works {Icons.arrowRight}
            </a>
          </div>

          {/* Visual placeholder — glass card mockup */}
          <div className="relative">
            <div className="aurora-glow-1 opacity-20" style={{ top: "-20%", right: "-20%", width: "350px", height: "350px" }} />
            <div className="glass rounded-2xl p-6 relative">
              <div className="rounded-xl bg-navy-900/80 border border-white/5 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  <span className="text-[11px] text-white/20 ml-2">
                    Advice Designer — Statement of Advice
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="h-3 bg-white/8 rounded w-3/4" />
                  <div className="h-3 bg-white/5 rounded w-full" />
                  <div className="h-3 bg-white/5 rounded w-5/6" />
                  <div className="h-8 bg-teal-500/10 border border-teal-500/20 rounded-lg mt-4 flex items-center px-3">
                    <span className="text-xs text-teal-400/60">
                      Generating retirement strategy...
                    </span>
                  </div>
                  <div className="h-3 bg-white/5 rounded w-2/3 mt-4" />
                  <div className="h-3 bg-white/5 rounded w-4/5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FEATURE DEEP-DIVE 2 — PRESENTATIONS
          ==================================================== */}
      <section className="px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-white/5">
        <div ref={features2Ref} className="reveal max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Visual — left on desktop */}
          <div className="relative order-2 lg:order-1">
            <div className="aurora-glow-2 opacity-20" style={{ bottom: "-20%", left: "-15%", width: "300px", height: "300px" }} />
            <div className="glass rounded-2xl p-6 relative">
              <div className="rounded-xl bg-navy-900/80 border border-white/5 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/40 uppercase tracking-wide">
                    Client Presentation
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-400 font-medium">
                    Auto-Generated
                  </span>
                </div>
                <div className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-lg p-4 border border-white/5">
                  <div className="h-2 bg-white/10 rounded w-1/2 mb-3" />
                  <div className="h-2 bg-white/5 rounded w-3/4 mb-2" />
                  <div className="h-2 bg-white/5 rounded w-2/3 mb-4" />
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-12 bg-teal-500/10 rounded border border-teal-500/15" />
                    <div className="h-12 bg-indigo-500/10 rounded border border-indigo-500/15" />
                    <div className="h-12 bg-violet-400/10 rounded border border-violet-400/15" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-1.5 w-8 rounded-full bg-teal-400" />
                  <div className="h-1.5 w-8 rounded-full bg-white/10" />
                  <div className="h-1.5 w-8 rounded-full bg-white/10" />
                </div>
              </div>
            </div>
          </div>

          {/* Text — right on desktop */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-indigo-400/50" />
              <span className="text-[11px] font-bold tracking-[2px] uppercase text-indigo-400">
                Presentations
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Digital presentations
              <br />
              <span className="text-white/40">your clients will love</span>
            </h2>
            <p className="text-base text-white/45 mt-4 leading-relaxed max-w-md">
              Automatically generate interactive, client-facing presentations
              alongside your advice documents. No PowerPoint. No manual
              formatting. Just beautiful, branded presentations in seconds.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Auto-generated from your SOA content",
                "Interactive charts and projections",
                "Fully branded to your practice",
                "Share via secure client portal",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-white/50"
                >
                  <span className="text-indigo-400 mt-0.5 flex-shrink-0">
                    {Icons.check}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 mt-8 text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors"
            >
              See presentations in action {Icons.arrowRight}
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================
          SOCIAL PROOF
          ==================================================== */}
      <section className="px-6 md:px-12 lg:px-20 py-24 md:py-32 border-t border-white/5">
        <div ref={socialRef} className="reveal max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
            <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white/50">
              Why Advisers Choose Us
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-xl mx-auto">
            Trusted by practices
            <br />
            <span className="text-white/40">across Australia</span>
          </h2>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
            <div className="glass rounded-2xl p-8">
              <p className="text-4xl font-bold text-white">
                <AnimatedCounter end={43} suffix="%" />
              </p>
              <p className="text-sm text-white/35 mt-2">
                of advice completed
                <br />
                in under 1 hour
              </p>
            </div>
            <div className="glass rounded-2xl p-8">
              <p className="text-4xl font-bold text-white">
                <AnimatedCounter end={30} suffix="+" />
              </p>
              <p className="text-sm text-white/35 mt-2">
                AFSLs approved
                <br />
                and connected
              </p>
            </div>
            <div className="glass rounded-2xl p-8">
              <p className="text-4xl font-bold text-white">
                <AnimatedCounter end={140} suffix="+" />
              </p>
              <p className="text-sm text-white/35 mt-2">
                strategies fully
                <br />
                maintained
              </p>
            </div>
          </div>

          {/* Testimonial placeholder */}
          <div className="glass rounded-2xl p-8 mt-12 max-w-2xl mx-auto text-left">
            <p className="text-base text-white/60 leading-relaxed italic">
              &quot;Advice Designer has fundamentally changed how our practice
              delivers advice. What used to take days now takes hours, and the
              quality of our client presentations has never been higher.&quot;
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-indigo-500 flex items-center justify-center text-white text-sm font-bold">
                JR
              </div>
              <div>
                <p className="text-sm font-semibold text-white/80">
                  James R.
                </p>
                <p className="text-xs text-white/35">
                  Principal Adviser, Sydney
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          DEMO / HEALTH CHECK CTA
          ==================================================== */}
      <section id="demo" className="px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div ref={ctaRef} className="reveal max-w-4xl mx-auto relative">
          {/* Aurora background */}
          <div className="aurora-glow-1 opacity-25" style={{ top: "-30%", left: "20%" }} />
          <div className="aurora-glow-2 opacity-20" style={{ bottom: "-25%", right: "15%" }} />

          <div className="relative glass rounded-3xl p-10 md:p-16 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-teal-500/20 bg-teal-500/5">
              <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-teal-400">
                Get Started
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Ready to transform
              <br />
              your <span className="gradient-text">advice delivery?</span>
            </h2>
            <p className="text-base text-white/40 mt-4 max-w-md mx-auto leading-relaxed">
              See how Advice Designer can streamline your practice in a
              personalised 30-minute demo.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="https://calendly.com/advicedesigner/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-cta cta-glow animate-pulse-glow text-white font-medium px-10 py-4 rounded-full text-[16px] inline-flex items-center gap-2"
              >
                Book Your Demo
                {Icons.arrowRight}
              </a>
              <a
                href="https://advicedesigner.com/health-check"
                className="text-white/40 hover:text-white/70 transition-colors text-sm font-medium"
              >
                Or take our Advice Delivery Health Check →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FOOTER
          ==================================================== */}
      <footer className="px-6 md:px-12 lg:px-20 py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-cta flex items-center justify-center text-white font-bold text-sm">
                  AD
                </div>
                <span className="text-white font-semibold text-[15px]">
                  Advice Designer
                </span>
              </div>
              <p className="text-sm text-white/30 leading-relaxed max-w-[240px]">
                The industry&apos;s first purpose-built platform for creating,
                presenting, and reviewing financial advice.
              </p>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://www.linkedin.com/company/advice-designer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/20 hover:text-white/50 transition-colors"
                >
                  {Icons.linkedin}
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-xs font-bold tracking-[1.5px] uppercase text-white/30 mb-4">
                Product
              </h4>
              <ul className="space-y-2.5">
                {["Advice Creation", "Presentations", "Integrations", "Pricing", "ROI Calculator"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-white/40 hover:text-white/70 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-bold tracking-[1.5px] uppercase text-white/30 mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {["About", "Contact", "Careers", "Blog"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/40 hover:text-white/70 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-xs font-bold tracking-[1.5px] uppercase text-white/30 mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5">
                {["Health Check", "Support", "Login"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/40 hover:text-white/70 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">
              &copy; {new Date().getFullYear()} Advice Designer Pty Ltd. All
              rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
