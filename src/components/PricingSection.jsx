import React, { useState } from "react";
import {
  Check,
  Minus,
  Plus,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import {
  APPS,
  PACKAGES,
  COMPARISON_MATRIX,
  PRICING_FAQS,
} from "../config/erpConfig";
import * as LucideIcons from "lucide-react";

export function PricingSection({ onOpenTrial, onSelectApp }) {
  const [billingCycle, setBillingCycle] = useState("Yearly");
  const [userCount, setUserCount] = useState(10);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [showComparison, setShowComparison] = useState(false);
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCardDirection = (key) => {
    setFlippedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isYearly = billingCycle === "Yearly";
  const singleAppRate = isYearly ? 299 : 375;

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleDecrement = () => {
    setUserCount((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setUserCount((prev) => Math.min(500, prev + 1));
  };

  return (
    <section className="pricing-master-section" id="pricing">
      {/* Section Header */}
      <div className="center-heading">
        <div className="section-tag">MODULAR PRICING</div>
        <h2>
          Simple pricing by app count.
          <br />
          <span>Pay only for the apps you use.</span>
        </h2>
        <p>
          Start with 1 app, bundle 2–3 or 4–5 apps, or unlock all 9 apps. All
          prices are per user / month (+ 18% GST).
        </p>
      </div>

      {/* Pricing Controls: Billing Cycle & User Counter */}
      <div className="pricing-controller-bar">
        <div className="billing-switch-wrapper">
          <span className="switch-label">Billing:</span>
          <div className="billing-pill-group">
            <button
              className={`pill-btn ${billingCycle === "Monthly" ? "active" : ""}`}
              onClick={() => setBillingCycle("Monthly")}
              type="button"
            >
              Monthly
            </button>
            <button
              className={`pill-btn ${billingCycle === "Yearly" ? "active" : ""}`}
              onClick={() => setBillingCycle("Yearly")}
              type="button"
            >
              Yearly
              <span className="save-badge">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="user-counter-wrapper">
          <span className="counter-label">Users:</span>
          <div className="stepper-box">
            <button
              className="stepper-btn"
              onClick={handleDecrement}
              aria-label="Decrease users"
              type="button"
            >
              <Minus size={14} />
            </button>
            <span className="stepper-count">{userCount}</span>
            <button
              className="stepper-btn"
              onClick={handleIncrement}
              aria-label="Increase users"
              type="button"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Bundle Cards: Per App | 2-3 Apps | 4-5 Apps | All Apps */}
      <div className="pricing-cards-grid">
        {PACKAGES.map((pkg) => {
          const unitRate = isYearly ? pkg.priceYearly : pkg.priceMonthly;
          const monthlyTotal = unitRate * userCount;

          return (
            <div
              className={`package-card reveal-on-scroll ${pkg.popular ? "featured" : ""} ${flippedCards[pkg.id] ? "grad-flipped" : ""}`}
              style={{ "--stagger": PACKAGES.indexOf(pkg) }}
              key={pkg.id}
              onClick={() => toggleCardDirection(pkg.id)}
            >
              {pkg.popular && (
                <div className="popular-ribbon">
                  <Sparkles size={12} /> {pkg.badgeText || "MOST POPULAR"}
                </div>
              )}

              <div className="pkg-top-row">
                <h3>{pkg.name}</h3>
                <span className="pkg-count-pill">{pkg.appCountBadge}</span>
              </div>
              <p className="pkg-tagline">{pkg.tagline}</p>

              {/* Price Display (Main Highlight) */}
              <div className="pkg-price-block">
                <div className="price-amount-row">
                  <span className="currency">₹</span>
                  <strong className="rate">
                    {unitRate.toLocaleString("en-IN")}
                  </strong>
                  <span className="period">/ user / mo</span>
                </div>
                <div className="total-calculation-note">
                  {userCount} {userCount === 1 ? "user" : "users"}:{" "}
                  <strong>₹{monthlyTotal.toLocaleString("en-IN")}/mo</strong> + GST
                </div>
              </div>

              {/* CTA */}
              <button
                className={`pkg-cta-btn ${pkg.popular ? "btn-primary" : "btn-secondary"}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenTrial(pkg.name);
                }}
                type="button"
              >
                {pkg.ctaText} <ArrowRight size={15} />
              </button>

              {/* Apps Included (Main Highlight) */}
              <div className="pkg-apps-included">
                <div className="included-heading">APPS INCLUDED</div>
                <ul className="included-apps-list">
                  {pkg.appsIncluded.map((appItem, idx) => {
                    const AppIcon =
                      LucideIcons[appItem.iconName] || LucideIcons.Box;
                    return (
                      <li key={idx}>
                        <span className="pkg-app-icon">
                          <AppIcon size={15} />
                        </span>
                        <div className="pkg-app-text">
                          <strong>{appItem.name}</strong>
                          {appItem.note && <small>{appItem.note}</small>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Individual Per-App Price Grid */}
      <div className="per-app-pricing-section reveal-on-scroll">
        <div className="per-app-header">
          <div>
            <h3>Or pick any individual app at ₹{singleAppRate} / user / mo</h3>
          </div>
          <span className="per-app-subnote">
            Every standalone app includes the full Platform Layer (Dashboard, Approvals, Roles & AI Scan).
          </span>
        </div>

        <div className="per-app-grid">
          {APPS.map((app) => {
            const Icon = LucideIcons[app.iconName] || LucideIcons.Layers;
            const appTotal = singleAppRate * userCount;

            return (
              <div
                className="per-app-card"
                key={app.id}
                onClick={() => onSelectApp?.(app.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectApp?.(app.id);
                  }
                }}
              >
                <div className="per-app-card-left">
                  <span
                    className="per-app-icon-box"
                    style={{
                      backgroundColor: `${app.color}1a`,
                      color: app.color,
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <div className="per-app-info">
                    <strong>{app.name}</strong>
                    <small>{app.team} Team</small>
                  </div>
                </div>

                <div className="per-app-card-right">
                  <div className="per-app-price">
                    <strong>₹{singleAppRate}</strong>
                    <span>/user/mo</span>
                  </div>
                  <button
                    className="per-app-select-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenTrial(`${app.name} (Single App)`);
                    }}
                    title={`Start trial with ${app.name} (₹${appTotal.toLocaleString("en-IN")}/mo for ${userCount} users)`}
                    type="button"
                  >
                    Select <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparison Table Toggle & Matrix */}
      <div className="comparison-section">
        <div
          className="comparison-header"
          onClick={() => setShowComparison(!showComparison)}
        >
          <div>
            <h3>Compare Apps Across Tiers</h3>
          </div>
          <button className="toggle-comparison-btn" type="button">
            {showComparison ? "Collapse Table" : "Expand Full Comparison"}
            {showComparison ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {showComparison && (
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th className="feature-col">Feature / Application</th>
                  {COMPARISON_MATRIX.columns.map((col) => (
                    <th key={col.key} className="plan-col">
                      <div className="th-title">{col.label}</div>
                      <div className="th-sub">{col.sub}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_MATRIX.categories.map((category, catIdx) => (
                  <React.Fragment key={catIdx}>
                    <tr className="category-row">
                      <td colSpan={COMPARISON_MATRIX.columns.length + 1}>
                        {category.name}
                      </td>
                    </tr>
                    {category.rows.map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        <td className="row-feature-name">{row.feature}</td>
                        {COMPARISON_MATRIX.columns.map((col) => {
                          const val = row[col.key];
                          return (
                            <td key={col.key} className="row-val-cell">
                              {typeof val === "boolean" ? (
                                val ? (
                                  <span className="matrix-check">
                                    <Check size={16} />
                                  </span>
                                ) : (
                                  <span className="matrix-dash">—</span>
                                )
                              ) : (
                                <span className="matrix-text">{val}</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Frequently Asked Questions */}
      <div className="faqs-container">
        <div className="center-heading">
          <h3>Frequently Asked Questions</h3>
          <p>Everything you need to know about billing, onboarding, and rollout.</p>
        </div>

        <div className="faqs-accordion">
          {PRICING_FAQS.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                className={`faq-item ${isOpen ? "open" : ""}`}
                key={idx}
                onClick={() => toggleFaq(idx)}
              >
                <div className="faq-question">
                  <span>{faq.q}</span>
                  <span className="faq-icon">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </div>
                {isOpen && <div className="faq-answer">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
