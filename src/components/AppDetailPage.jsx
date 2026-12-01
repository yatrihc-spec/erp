
import "./AppDetailPage.css";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  MessageCircle,
} from "lucide-react";
import { APPS, PACKAGES, PRODUCT_CONFIG } from "../config/erpConfig";
import { AppRealtimeScreen } from "./AppRealtimeScreen";
import * as LucideIcons from "lucide-react";

export function AppDetailPage({
  appId,
  onSelectApp,
  onBack,
  onOpenTrial,
  onOpenDemo,
}) {
  const app = APPS.find((a) => a.id === appId) || APPS[0];
  const trialDays = PRODUCT_CONFIG.trialDays;
  const singleAppPackage = PACKAGES.find(
    (pkg) => pkg.id === "single-app"
  );
  const singleAppPrice = singleAppPackage?.priceYearly ?? 299;
  const currentIndex = APPS.findIndex((a) => a.id === app.id);
  const prevApp = APPS[(currentIndex - 1 + APPS.length) % APPS.length];
  const nextApp = APPS[(currentIndex + 1) % APPS.length];

  // Resolve dynamic Lucide icon
  const IconComponent = LucideIcons[app.iconName] || LucideIcons.Layers;

  return (
    <div className="app-detail-page">
      {/* Top Breadcrumb & Navigation */}
      <div className="detail-top-bar">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} /> Back to All Applications
        </button>

        <div className="app-pager">
          <button
            className="pager-btn"
            onClick={() => onSelectApp(prevApp.id)}
            title={`Previous: ${prevApp.name}`}
          >
            ← {prevApp.name}
          </button>
          <span className="pager-separator">|</span>
          <button
            className="pager-btn"
            onClick={() => onSelectApp(nextApp.id)}
            title={`Next: ${nextApp.name}`}
          >
            {nextApp.name} →
          </button>
        </div>
      </div>

      {/* App Header Hero */}
      <section className="app-detail-hero">
        <div className="app-detail-header-left">
          <div className="app-badge-row">
            <span
              className="app-detail-icon"
              style={{ backgroundColor: `${app.color}15`, color: app.color }}
            >
              <IconComponent size={32} />
            </span>
            <div className="app-detail-titles">
              <div className="app-category-pill">
                <span>{app.team} Team</span>
                <span className="pill-dot" />
                <span className="pill-badge">{app.badge}</span>
              </div>
              <h1>{app.name}</h1>
            </div>
          </div>

          <p className="app-detail-lead">{app.oneLine}</p>

          <div className="app-action-buttons">
            <button
              className="btn-primary"
              onClick={() => onOpenTrial(app.name)}
            >
              Start {trialDays}-Day Free Trial <ArrowRight size={16} />
            </button>
            <button
              className="btn-secondary"
              onClick={() => onOpenDemo(app.name)}
            >
              Schedule Live Demo
            </button>
            <a
              href={`https://wa.me/${PRODUCT_CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                `Hello ${PRODUCT_CONFIG.name} team, I am interested in a demo of the ${app.name} application.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-outline"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>

          <div className="app-trust-bullets">
            <span>
              <CheckCircle2 size={15} className="check-icon" /> 10-day free trial
            </span>
            <span>
              <CheckCircle2 size={15} className="check-icon" /> No credit card required
            </span>
            <span>
              <CheckCircle2 size={15} className="check-icon" /> Standalone or bundled
            </span>
          </div>
        </div>

        {/* Live Interactive Real-Time Screenshot for this App */}
        <div className="app-detail-header-right">
          <AppRealtimeScreen app={app} />
        </div>
      </section>

      {/* What It Does & Who Buys It Alone */}
      <section className="app-deep-dive-section">
        <div className="dive-card what-it-does">
          <div className="section-tag">CAPABILITY SUMMARY</div>
          <h2>What {app.name} Does</h2>
          <p className="dive-body-text">{app.description}</p>
        </div>

        <div className="dive-card who-buys">
          <div className="section-tag">TARGET AUDIENCE</div>
          <h3>Who Buys This Alone?</h3>
          <p className="who-target">{app.whoBuysItAlone}</p>
          <div className="solo-pricing-tag">
            <span>Available as Single App:</span>
            <strong>₹{singleAppPrice}</strong>
            <small>/ user / mo + GST</small>
          </div>
          <p className="solo-note">
            Includes the complete Structura Platform Layer (dashboard, approvals,
            roles, multi-company switch, audit log, and global search).
          </p>
        </div>
      </section>

      {/* 4 to 6 Features with In-Depth Details */}
      <section className="app-features-section">
        <div className="section-heading">
          <div>
            <div className="section-tag">KEY FEATURES</div>
            <h2>
              Engineered specifically for{" "}
              <span style={{ color: app.color }}>{app.name}</span>
            </h2>
          </div>
          <p>
            Field-tested workflows designed to eliminate guesswork, manual paper
            logs, and WhatsApp follow-ups.
          </p>
        </div>

        <div className="features-grid">
          {app.features.map((feat, idx) => (
            <div className="feature-detail-card" key={idx}>
              <div className="feature-card-header">
                <span className="feature-number">0{idx + 1}</span>
                <span
                  className="feature-badge"
                  style={{
                    backgroundColor: `${app.color}15`,
                    color: app.color,
                  }}
                >
                  {feat.badge}
                </span>
              </div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages That Include This App */}
      <section className="app-packages-section">
        <div className="section-heading">
          <div>
            <div className="section-tag">COMMERCIAL OPTIONS</div>
            <h2>Packages that include {app.name}</h2>
          </div>
          <p>
            Purchase this application individually or unlock significant savings
            with our curated bundles.
          </p>
        </div>

        <div className="packages-row">
          {PACKAGES.map((pkg) => {
            const isIncluded =
              pkg.id === "single-app" ||
              pkg.id === "all-apps" ||
              pkg.appIds?.includes(app.id);

            const targetPlan =
              pkg.id === "single-app"
                ? `${app.name} (Single App)`
                : pkg.name;

            return (
              <div
                className={`pkg-tile ${isIncluded ? "included" : "excluded"}`}
                key={pkg.id}
                onClick={() => onOpenTrial?.(targetPlan)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenTrial?.(targetPlan);
                  }
                }}
              >
                <div className="pkg-tile-header">
                  <h4>{pkg.name}</h4>
                  {pkg.priceYearly ? (
                    <div className="pkg-tile-price">
                      <strong>₹{pkg.priceYearly}</strong>
                      <small>/ mo</small>
                    </div>
                  ) : (
                    <div className="pkg-tile-price">
                      <strong>Custom</strong>
                    </div>
                  )}
                </div>

                <div className="pkg-inclusion-status">
                  {isIncluded ? (
                    <span className="tag-included">
                      <Check size={14} /> Included in Plan
                    </span>
                  ) : (
                    <span className="tag-excluded">
                      <Lock size={14} /> Not in this tier
                    </span>
                  )}
                </div>

                <p className="pkg-tile-desc">{pkg.tagline}</p>

                <div className="pkg-tile-action">
                  <span>{pkg.ctaText || `Start ${trialDays}-Day Trial`}</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connected Applications */}
      <section className="app-connected-section">
        <div className="connected-card">
          <div className="connected-left">
            <div className="section-tag">SEAMLESS INTEGRATION</div>
            <h2>Apps connected with {app.name}</h2>
            <p>
              Structura is a unified platform. Data flows automatically between
              these applications without double-entry or CSV imports.
            </p>
          </div>

          <div className="connected-chips-grid">
            {app.connectedApps.map((connectedName) => {
              const matchedApp = APPS.find((a) => a.name === connectedName);
              if (!matchedApp) return null;
              const CIcon = LucideIcons[matchedApp.iconName] || LucideIcons.Layers;

              return (
                <div
                  className="connected-chip-card"
                  key={connectedName}
                  onClick={() => onSelectApp(matchedApp.id)}
                  title={`View details for ${connectedName}`}
                >
                  <span
                    className="connected-icon"
                    style={{
                      backgroundColor: `${matchedApp.color}15`,
                      color: matchedApp.color,
                    }}
                  >
                    <CIcon size={20} />
                  </span>
                  <div className="connected-info">
                    <strong>{matchedApp.name}</strong>
                    <small>{matchedApp.team} Team</small>
                  </div>
                  <ArrowRight size={14} className="chip-arrow" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="app-bottom-cta">
        <div className="bottom-cta-content">
          <h2>Ready to experience {app.name} in action?</h2>
          <p>
            Start your 10-day unrestricted trial now or talk directly with a
            construction software specialist.
          </p>
          <div className="bottom-cta-buttons">
            <button
              className="btn-primary"
              onClick={() => onOpenTrial(app.name)}
            >
              Start 10-Day Free Trial
            </button>
            <button
              className="btn-white"
              onClick={() => onOpenDemo(app.name)}
            >
              Request a Custom Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
