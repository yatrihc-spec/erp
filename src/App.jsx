
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import {
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Home,
  Grid3X3,
  CreditCard,
  Monitor,
  Sun,
  Moon,
} from "lucide-react";

import * as LucideIcons from "lucide-react";

import { APPS, PRODUCT_CONFIG } from "./config/erpConfig";

import { AppDetailPage } from "./components/AppDetailPage";
import { PricingSection } from "./components/PricingSection";
import { TrialModal } from "./components/TrialModal";
import { DemoModal } from "./components/DemoModal";
import { InAppErpPreview } from "./components/InAppErpPreview";
import { AppRealtimeScreen } from "./components/AppRealtimeScreen";

import "./App.css";

function App() {
  const [currentView, setCurrentView] = useState("home");
  const [selectedAppId, setSelectedAppId] = useState("projects");

  const [isTrialOpen, setIsTrialOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const [modalTarget, setModalTarget] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [flippedAppCards, setFlippedAppCards] = useState({});
  const pendingScrollTarget = useRef(null);

  const toggleAppCardDirection = (id) => {
    setFlippedAppCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Light and Dark Theme
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("erp_theme") || "light";
    }

    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("erp_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Scroll to requested section or top when changing views
  useEffect(() => {
    const target = pendingScrollTarget.current;
    pendingScrollTarget.current = null;

    if (currentView === "home" && target && target !== "top") {
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentView, selectedAppId]);

  // GSAP + ScrollTrigger animations across Hero, Apps, Pricing & Contact
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (currentView === "home") {
        // Hero word-by-word masked text reveal + entrance timeline
        const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
        heroTl
          .from(".hero-text-side .gsap-word", {
            yPercent: 120,
            rotateX: 16,
            opacity: 0,
            duration: 0.85,
            stagger: 0.075,
            clearProps: "transform",
          })
          .from(
            ".hero-tagline, .hero-cta-group",
            {
              y: 24,
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.45"
          )
          .from(
            ".hero-visual-side",
            {
              x: 45,
              opacity: 0,
              scale: 0.96,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.55"
          );

        // Gentle floating motion on hero ERP screen
        gsap.to(".hero-visual-side .real-ss-window", {
          y: -8,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Scroll-linked parallax on background glow orbs
        gsap.to(".hero-glow-orb.orb-1", {
          y: 70,
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.to(".hero-glow-orb.orb-2", {
          y: -60,
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        // Stats Pill Bar reveal + live GSAP number count-up
        gsap.from(".hero-stats-pill", {
          y: 28,
          opacity: 0,
          scale: 0.97,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".hero-stats-pill",
            start: "top 90%",
            once: true,
          },
        });

        gsap.utils.toArray(".hero-stat-item strong[data-target]").forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const suffix = el.dataset.suffix || "";
          const prefix = el.dataset.prefix || "";
          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".hero-stats-pill",
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
            },
          });
        });

        // GSAP Masked Text Reveal on Section Headings & Tags
        gsap.utils
          .toArray(".section-heading h2, .center-heading h2, .contact-info-side h2, .section-tag")
          .forEach((heading) => {
            gsap.from(heading, {
              y: 26,
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform,clipPath",
              scrollTrigger: {
                trigger: heading,
                start: "top 88%",
                once: true,
              },
            });
          });

        // 9 Modular Apps staggered reveal
        gsap.from(".app-summary-card", {
          y: 36,
          opacity: 0,
          scale: 0.96,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".apps-grid-container",
            start: "top 85%",
            once: true,
          },
        });

        // Pricing tier cards staggered reveal
        gsap.from(".package-card", {
          y: 40,
          opacity: 0,
          scale: 0.96,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".pricing-cards-grid",
            start: "top 85%",
            once: true,
          },
        });

        // Per-App Pricing Grid reveal
        gsap.from(".per-app-pricing-section", {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".per-app-pricing-section",
            start: "top 88%",
            once: true,
          },
        });

        // Contact section directional slide
        gsap.from(".contact-info-side", {
          x: -36,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".section-contact-demo",
            start: "top 85%",
            once: true,
          },
        });
        gsap.from(".contact-form-side", {
          x: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".section-contact-demo",
            start: "top 85%",
            once: true,
          },
        });
      }

      if (currentView === "app-detail") {
        gsap.from(".app-detail-titles h1, .app-detail-lead", {
          y: 24,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,clipPath",
        });
      }
    });

    return () => ctx.revert();
  }, [currentView, selectedAppId]);

  // GSAP signature slow color-fill hover animation on buttons
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const btnSelector =
      ".btn-primary, .btn-secondary, .btn-whatsapp-hero, .btn-trial-nav, .btn-demo-nav, .pkg-cta-btn, .per-app-select-btn, .btn-whatsapp-modal, .modal-submit-btn, .toggle-comparison-btn, .back-btn, .btn-whatsapp-outline, .app-summary-card, .package-card, .per-app-card, .modal-card, .demo-request-card";

    const handleEnter = (e) => {
      const btn = e.target.closest?.(btnSelector);
      if (!btn || btn.contains(e.relatedTarget)) return;

      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;

      gsap.killTweensOf(btn);
      gsap.set(btn, { "--fill-x": `${x}%`, "--fill-y": `${y}%` });
      gsap.to(btn, {
        "--fill-scale": 1,
        duration: 0.6,
        ease: "power2.out",
      });
    };

    const handleLeave = (e) => {
      const btn = e.target.closest?.(btnSelector);
      if (!btn || btn.contains(e.relatedTarget)) return;

      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;

      gsap.killTweensOf(btn);
      gsap.set(btn, { "--fill-x": `${x}%`, "--fill-y": `${y}%` });
      gsap.to(btn, {
        "--fill-scale": 0,
        duration: 0.5,
        ease: "power2.inOut",
      });
    };

    document.addEventListener("mouseover", handleEnter);
    document.addEventListener("mouseout", handleLeave);
    return () => {
      document.removeEventListener("mouseover", handleEnter);
      document.removeEventListener("mouseout", handleLeave);
    };
  }, []);

  // Open Trial Modal
  const openTrial = (target = "Site Lite") => {
    setModalTarget(target);
    setIsTrialOpen(true);
    setMobileMenuOpen(false);
  };

  // Open Demo Modal
  const openDemo = (target = "All Applications") => {
    setModalTarget(target);
    setIsDemoOpen(true);
    setMobileMenuOpen(false);
  };

  // Open Application Details
  const openApp = (id) => {
    setSelectedAppId(id);
    setCurrentView("app-detail");
    setActiveNav("apps");
    setMobileMenuOpen(false);
  };

  const navigateToHomeSection = (nav, sectionId) => {
    setActiveNav(nav);
    setMobileMenuOpen(false);

    if (currentView === "home") {
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
      return;
    }

    pendingScrollTarget.current = sectionId;
    setCurrentView("home");
  };

  // Go Home
  const goHome = () => navigateToHomeSection("home", "top");

  // Navigate to Applications
  const goToApplications = () => navigateToHomeSection("apps", "apps");

  // Navigate to Pricing
  const goToPricing = () => navigateToHomeSection("pricing", "pricing");

  // Navigate to ERP Preview
  const goToErpPreview = () => {
    setActiveNav("erp-preview");
    setCurrentView("erp-preview");
    setMobileMenuOpen(false);
  };

  return (
    <div className="website-root">

  

      {/* =====================================================
          FLOATING CIRCLE NAVBAR WITH SLIDING CUTOUT
      ===================================================== */}

      <header className="global-navbar">
        <div className="navbar-container">
          {/* Left Spacer for True Centering */}
          {/* <div className="nav-left-spacer" aria-hidden="true" /> */}

          {/* Mobile Menu Button */}
          <button
            className="mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            type="button"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          {/* Navigation Menu */}
          <nav
            className={`main-nav-links ${
              mobileMenuOpen ? "mobile-open" : ""
            }`}
          >
            {/* Center Navigation Capsule with Floating Circle & Sliding Cutout */}
            {(() => {
              const activeIndex =
                currentView === "erp-preview"
                  ? 3
                  : activeNav === "pricing" && currentView === "home"
                    ? 2
                    : activeNav === "apps" && currentView !== "erp-preview"
                      ? 1
                      : 0;

              return (
                <div
                  className="nav-center-island"
                  style={{ "--active-index": activeIndex }}
                >
                  {/* Sliding Outward-Bulge Cutout Background Layer */}
                  <div className="nav-island-bg" aria-hidden="true">
                    <div className="nav-bg-left" />
                    <svg
                      className="nav-bg-cutout"
                      viewBox="0 0 112 104"
                      preserveAspectRatio="none"
                    >
                      <path d="M 0 0 L 92 0 C 92 22, 112 24, 112 52 C 112 80, 92 82, 92 104 L 0 104 Z" />
                    </svg>
                    <div className="nav-bg-right" />
                  </div>

                  {/* Sliding Floating Circle */}
                  <div className="nav-floating-circle" aria-hidden="true" />

                  {/* Home */}
                  <button
                    className={`nav-item-btn ${
                      activeIndex === 0 ? "active" : ""
                    }`}
                    onClick={goHome}
                    type="button"
                  >
                    <span className="nav-icon-wrap">
                      <Home size={20} />
                    </span>
                    <span className="nav-item-label">Home</span>
                  </button>

                  {/* Applications */}
                  <button
                    className={`nav-item-btn ${
                      activeIndex === 1 ? "active" : ""
                    }`}
                    onClick={goToApplications}
                    type="button"
                  >
                    <span className="nav-icon-wrap">
                      <Grid3X3 size={20} />
                    </span>
                    <span className="nav-item-label">Applications</span>
                  </button>

                  {/* Pricing */}
                  <button
                    className={`nav-item-btn ${
                      activeIndex === 2 ? "active" : ""
                    }`}
                    onClick={goToPricing}
                    type="button"
                  >
                    <span className="nav-icon-wrap">
                      <CreditCard size={20} />
                    </span>
                    <span className="nav-item-label">Pricing</span>
                  </button>

                  {/* ERP Launcher */}
                  <button
                    className={`nav-item-btn ${
                      activeIndex === 3 ? "active" : ""
                    }`}
                    onClick={goToErpPreview}
                    type="button"
                  >
                    <span className="nav-icon-wrap">
                      <Monitor size={20} />
                    </span>
                    <span className="nav-item-label">ERP Launcher</span>
                  </button>
                </div>
              );
            })()}

            {/* Right Navigation Actions */}
            <div className="nav-actions">

              {/* Theme Toggle */}

              <button
                className="theme-toggle-btn"
                onClick={toggleTheme}
                title={`Switch to ${
                  theme === "light" ? "Dark" : "Light"
                } Mode`}
                aria-label="Toggle light or dark theme"
                type="button"
              >

                {theme === "light" ? (
                  <Moon size={17} />
                ) : (
                  <Sun size={17} />
                )}

              </button>

              {/* Start Trial */}

              <button
                className="btn-trial-nav"
                onClick={() => openTrial()}
                type="button"
              >
                Start Trial
              </button>

              {/* Request Demo */}

              <button
                className="btn-demo-nav"
                onClick={() => openDemo()}
                type="button"
              >
                Request Demo
              </button>

            </div>

          </nav>

        </div>

      </header>

      {/* =====================================================
          APPLICATION DETAIL PAGE
      ===================================================== */}

      {currentView === "app-detail" && (

        <AppDetailPage
          appId={selectedAppId}
          onSelectApp={openApp}
          onBack={goToApplications}
          onOpenTrial={openTrial}
          onOpenDemo={openDemo}
        />

      )}

      {/* =====================================================
          ERP LAUNCHER PREVIEW
      ===================================================== */}

      {currentView === "erp-preview" && (

        <main className="erp-preview-view-wrapper">

          <div className="preview-top-controls">

            <button
              className="back-btn"
              onClick={goHome}
              type="button"
            >
              <ArrowRight
                size={15}
                style={{ transform: "rotate(180deg)" }}
              />
              Back to Website
            </button>

            <h2>
              ERP Application Launcher Preview
            </h2>

          </div>

          <InAppErpPreview
            onOpenDemo={openDemo}
          />

        </main>

      )}

      {/* =====================================================
          HOME PAGE
      ===================================================== */}

      {currentView === "home" && (

        <main className="home-main">

          {/* HERO SECTION */}

          <section className="hero-section">
            <div className="hero-glow-orb orb-1" aria-hidden="true" />
            <div className="hero-glow-orb orb-2" aria-hidden="true" />
            <div className="hero-container">

              <div className="hero-text-side">
               

                <h1 className="hero-anim-2">
                  {"One platform.".split(" ").map((word, i) => (
                    <span className="gsap-word-mask" key={`l1-${i}`}>
                      <span className="gsap-word">{word}&nbsp;</span>
                    </span>
                  ))}
                  <br />
                  <span className="hero-accent-line">
                    {"Every construction workflow.".split(" ").map((word, i) => (
                      <span className="gsap-word-mask" key={`l2-${i}`}>
                        <span className="gsap-word">{word}&nbsp;</span>
                      </span>
                    ))}
                  </span>
                </h1>

                <p className="hero-tagline hero-anim-3">
                  Manage projects, procurement, inventory,
                  finance and your entire construction business
                  from one platform.
                </p>

                <div className="hero-cta-group hero-anim-4">

                  <button
                    className="btn-primary hero-btn"
                    onClick={() => openTrial()}
                    type="button"
                  >
                    Start Free Trial
                    <ArrowRight size={17} />
                  </button>

                  <button
                    className="btn-secondary hero-btn"
                    onClick={() => openDemo()}
                    type="button"
                  >
                    Request a Demo
                  </button>

                  <a
                    href={PRODUCT_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-hero"
                  >
                    <MessageCircle size={17} />
                    WhatsApp Connect
                  </a>

                </div>

               

              </div>

              <div className="hero-visual-side hero-anim-right">
                <div className="real-ss-window">
                  <div className="window-header">
                    <div className="window-dots">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <span className="window-title">
                      Structura ERP • Company Dashboard
                    </span>
                    <span className="window-route-tag">/dashboard</span>
                  </div>
                  <div className="real-ss-stage">
                    <img
                      src="/screenshots/dashboard.png"
                      alt="Company Dashboard live ERP screenshot"
                      className="real-ss-img full"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Floating Pill Stats Bar (Halo Lab Inspired) */}
            <div className="hero-stats-pill reveal-on-scroll">
              <div className="hero-stat-item">
                <span className="stat-ring-accent" aria-hidden="true" />
                <strong data-target="9" data-prefix="." data-suffix="+">.9+</strong>
                <small>Modular ERP Apps</small>
              </div>
              <div className="hero-stat-divider" aria-hidden="true" />
              <div className="hero-stat-item">
                <span className="stat-ring-accent" aria-hidden="true" />
                <strong data-target="200" data-prefix="." data-suffix="+">.200+</strong>
                <small>Active Construction Sites</small>
              </div>
              <div className="hero-stat-divider" aria-hidden="true" />
              <div className="hero-stat-item">
                <span className="stat-ring-accent" aria-hidden="true" />
                <strong data-target="10" data-prefix="." data-suffix="k+">.10k+</strong>
                <small>Daily Site Check-ins</small>
              </div>
            </div>

          </section>

          {/* =====================================================
              APPLICATIONS CATALOGUE
          ===================================================== */}

          <section
            className="section-apps-catalogue"
            id="apps"
          >

            <div className="section-heading">

              <div>

                

                <h2>
                  Nine modular apps.
                  <br />
                  <span>
                    Choose what you need.
                  </span>
                </h2>

              </div>


            </div>

            <div className="apps-grid-container">

              {APPS.map((app, idx) => {

                const AppIcon =
                  LucideIcons[app.iconName] ||
                  LucideIcons.Layers;

                return (

                  <article
                    className={`app-summary-card reveal-on-scroll ${flippedAppCards[app.id] ? "grad-flipped" : ""}`}
                    style={{ "--stagger": idx }}
                    key={app.id}
                    onClick={() => toggleAppCardDirection(app.id)}
                    onDoubleClick={() => openApp(app.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (
                        e.key === "Enter" ||
                        e.key === " "
                      ) {
                        e.preventDefault();
                        openApp(app.id);
                      }
                    }}
                  >

                    <div className="app-card-header">

                      <div
                        className="app-card-icon"
                        style={{
                          backgroundColor: `${app.color}18`,
                          color: app.color,
                        }}
                      >
                        <AppIcon size={25} />
                      </div>

                      <span className="team-tag">
                        {app.team}
                      </span>

                    </div>

                    <h3>
                      {app.name}
                    </h3>

                    <p className="app-one-line">
                      {app.oneLine}
                    </p>

                    <AppRealtimeScreen app={app} compact />

                    <div className="app-card-footer">

                      <button
                        type="button"
                        className="view-detail-link"
                        onClick={(e) => {
                          e.stopPropagation();
                          openApp(app.id);
                        }}
                      >
                        Explore Application
                        <ArrowRight size={15} />
                      </button>

                    </div>

                  </article>

                );

              })}

            </div>

          </section>

          {/* =====================================================
              PRICING SECTION
          ===================================================== */}

          <div id="pricing">

            <PricingSection
              onOpenTrial={openTrial}
              onOpenDemo={openDemo}
            />

          </div>

          {/* =====================================================
              CONTACT CTA
          ===================================================== */}

          <section className="section-contact-demo">

            <div className="contact-container">

              <div className="contact-info-side">

               

                <h2>
                  Ready to manage your
                  <br />
                  <span>
                    construction business better?
                  </span>
                </h2>

                <p>
                  Request a personalised walkthrough of the
                  ERP applications for your business.
                </p>

              </div>

              <div className="contact-form-side">

                <div className="demo-request-card">

                  <h3>
                    Talk to Our Team
                  </h3>

                  <p>
                    Book a personalised product demonstration
                    or connect on WhatsApp.
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                      flexWrap: "wrap",
                      marginTop: "16px",
                    }}
                  >

                    <button
                      className="btn-primary"
                      onClick={() => openDemo()}
                      type="button"
                    >
                      Request a Demo
                      <ArrowRight size={16} />
                    </button>

                    <a
                      href={PRODUCT_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp-outline"
                      style={{
                        padding: "12px 18px",
                        borderRadius: "8px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        textDecoration: "none",
                        fontWeight: 700,
                        fontSize: "13px",
                      }}
                    >
                      <MessageCircle size={16} />
                      WhatsApp Connect
                    </a>

                  </div>

                </div>

              </div>

            </div>

          </section>

        </main>

      )}

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="global-footer">

        <div className="footer-container">

          <div className="footer-brand-col">

            {/* <div className="brand-title">
              {PRODUCT_CONFIG.name} ERP
            </div> */}

            <p>
              A modular platform for construction project
              management and business operations.
            </p>

          </div>

          <div className="footer-bottom">

            © {PRODUCT_CONFIG.copyrightYear}{" "}
            {PRODUCT_CONFIG.name}.
            Product prototype.

          </div>

        </div>

      </footer>

      {/* =====================================================
          FLOATING WHATSAPP ACTION
      ===================================================== */}

      <a
        href={PRODUCT_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >

        <MessageCircle size={22} />

        <span className="wa-text">
          WhatsApp Us
        </span>

      </a>

      {/* =====================================================
          TRIAL MODAL
      ===================================================== */}

      <TrialModal
        key={`trial-${isTrialOpen}-${modalTarget}`}
        isOpen={isTrialOpen}
        onClose={() => setIsTrialOpen(false)}
        preselectedAppOrPackage={modalTarget}
        onLaunchSimulator={() => {
          setIsTrialOpen(false);
          setCurrentView("erp-preview");
          setActiveNav("erp-preview");
        }}
      />

      {/* =====================================================
          DEMO MODAL
      ===================================================== */}

      <DemoModal
        key={`demo-${isDemoOpen}-${modalTarget}`}
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        preselectedInterest={modalTarget}
      />

    </div>
  );
}

export default App;
