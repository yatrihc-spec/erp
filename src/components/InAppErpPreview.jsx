
import { useState } from "react";
import {
  Grid,
  Lock,
  ArrowRight,
  Check,
  Sparkles,
  Search,
  LayoutDashboard,
  CheckCircle2,
  Calendar,
} from "lucide-react";

import { APPS, PRODUCT_CONFIG } from "../config/erpConfig";
import { AppRealtimeScreen } from "./AppRealtimeScreen";
import * as LucideIcons from "lucide-react";

export function InAppErpPreview({ onOpenDemo }) {
  const [selectedPlan, setSelectedPlan] = useState("Site Lite");
  const [activeAppId, setActiveAppId] = useState("projects");
  const [isLauncherOpen, setIsLauncherOpen] = useState(false);
  const [lockedModalApp, setLockedModalApp] = useState(null);

  // Determine which apps are available in the selected package.
  const isAppUnlocked = (app) => {
    if (selectedPlan === "Enterprise") return true;

    if (selectedPlan === "Business") {
      return app.id !== "tender";
    }

    if (selectedPlan === "Site Lite") {
      return ["projects", "inventory", "payroll", "tasks"].includes(app.id);
    }

    // Single App preview allows exploring any one app.
    return app.id === activeAppId;
  };

  const activeApp = APPS.find((app) => app.id === activeAppId) || APPS[0];
  const ActiveIcon = LucideIcons[activeApp.iconName] || LucideIcons.Layers;

  const handleAppClick = (app) => {
    if (isAppUnlocked(app)) {
      setActiveAppId(app.id);
      setIsLauncherOpen(false);
    } else {
      setLockedModalApp(app);
    }
  };

  return (
    <div className="in-app-simulator-container">

      {/* Simulator Information Banner */}
      <div className="simulator-banner">
        <div className="simulator-badge">
          <Sparkles size={14} />
          DELIVERABLE 2 PREVIEW
        </div>

        <span>
          <strong>In-ERP Changes Prototype:</strong> Experience the app
          launcher, locked applications, upgrade prompts and package-based
          access simulation.
        </span>

        <div className="simulator-plan-picker">
          <span>Simulate Customer Plan:</span>

          <select
            value={selectedPlan}
            onChange={(e) => setSelectedPlan(e.target.value)}
          >
            <option value="Site Lite">Site Lite Plan (4 Apps)</option>
            <option value="Business">Business Plan (8 Apps)</option>
            <option value="Enterprise">Enterprise Plan (All 9 Apps)</option>
            <option value="Single App">Single App Plan (Choose Any App)</option>
          </select>
        </div>
      </div>

      {/* Mock ERP Frame */}
      <div className="erp-app-shell">

        {/* Preview Mode Banner */}
        <div className="erp-trial-banner">
          <div className="banner-left">
            <Sparkles size={16} />

            <span>
              <strong>Preview Mode:</strong> Explore the {selectedPlan}
              package and its available applications.
            </span>
          </div>

          <div className="banner-right">
            <button
              className="banner-upgrade-btn"
              onClick={() => onOpenDemo()}
            >
              Request a Demo <ArrowRight size={12} />
            </button>
          </div>
        </div>

        {/* ERP Top Navigation */}
        <header className="erp-topbar">
          <div className="erp-topbar-left">

            <button
              className={`app-launcher-toggle-btn ${isLauncherOpen ? "active" : ""
                }`}
              onClick={() => setIsLauncherOpen(!isLauncherOpen)}
              title="Toggle App Launcher"
            >
              <Grid size={20} />
              <span>Apps</span>
            </button>

            <div className="erp-product-brand">
              <span className="brand-dot" />
              <strong className="brand-text">
                {PRODUCT_CONFIG.name} ERP
              </strong>
            </div>

            <div className="erp-current-app-pill">
              <span
                className="current-app-dot"
                style={{ backgroundColor: activeApp.color }}
              />

              <span className="current-app-name">
                {activeApp.name}
              </span>
            </div>
          </div>

          <div className="erp-topbar-center">
            <div className="erp-search-box">
              <Search size={14} />

              <input
                type="text"
                placeholder="Search projects, challans, party ledgers..."
                readOnly
              />
            </div>
          </div>

          <div className="erp-topbar-right">
            <div className="erp-user-badge">
              <span className="user-avatar">YM</span>

              <div className="user-details">
                <strong>Sample Construction Firm</strong>
                <small>Administrator Preview</small>
              </div>
            </div>
          </div>
        </header>

        {/* Application Launcher */}
        {isLauncherOpen && (
          <div
            className="launcher-overlay"
            onClick={() => setIsLauncherOpen(false)}
          >
            <div
              className="launcher-grid-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="launcher-grid-header">
                <div>
                  <h3>Application Launcher</h3>
                  <small>Select an app to switch workspaces</small>
                </div>

                <span className="plan-tag-small">
                  {selectedPlan} Subscription
                </span>
              </div>

              <div className="launcher-icons-grid">
                {APPS.map((app) => {
                  const unlocked = isAppUnlocked(app);
                  const Icon =
                    LucideIcons[app.iconName] || LucideIcons.Layers;

                  return (
                    <div
                      key={app.id}
                      className={`launcher-item ${unlocked ? "unlocked" : "locked"
                        } ${activeAppId === app.id ? "current" : ""
                        }`}
                      onClick={() => handleAppClick(app)}
                    >
                      <div
                        className="launcher-icon-box"
                        style={{
                          backgroundColor: unlocked
                            ? `${app.color}18`
                            : "var(--bg-subtle)",
                          color: unlocked ? app.color : "var(--muted)",
                        }}
                      >
                        <Icon size={26} />

                        {!unlocked && (
                          <span className="lock-sub-icon">
                            <Lock size={12} />
                          </span>
                        )}
                      </div>

                      <span className="launcher-app-title">
                        {app.name}
                      </span>

                      {!unlocked && (
                        <span className="locked-pill">Locked</span>
                      )}

                      {activeAppId === app.id && (
                        <span className="active-dot-pill" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ERP Workspace */}
        <div className="erp-workspace-layout">

          {/* Application Sidebar */}
          <aside className="erp-sidebar">
            <div className="sidebar-app-header">
              <span
                className="sidebar-app-icon"
                style={{
                  backgroundColor: `${activeApp.color}20`,
                  color: activeApp.color,
                }}
              >
                <ActiveIcon size={18} />
              </span>

              <div>
                <h4>{activeApp.name}</h4>
                <small>Application Workspace</small>
              </div>
            </div>

            <nav className="sidebar-nav-menu">
              <div className="menu-group-label">
                APPLICATION MENU
              </div>

              <a href="#overview" className="menu-item active">
                <LayoutDashboard size={15} />
                Dashboard & Overview
              </a>

              {activeApp.features.slice(0, 4).map((feature, index) => (
                <a
                  href="#feature"
                  className="menu-item"
                  key={index}
                >
                  <CheckCircle2 size={15} />
                  {feature.title}
                </a>
              ))}

              <div className="menu-group-label">
                REPORTS & CONFIG
              </div>

              <a href="#reports" className="menu-item">
                <Calendar size={15} />
                Audit Log & Exports
              </a>
            </nav>

            <div className="sidebar-footer">
              <span className="powered-tag">
                {PRODUCT_CONFIG.name} ERP Preview
              </span>
            </div>
          </aside>

          {/* Active Application */}
          <main className="erp-main-view">
            <div className="view-header">
              <div>
                <h2>{activeApp.name} Workspace</h2>
                <p className="view-subtext">{activeApp.oneLine}</p>
              </div>

              <div className="view-actions">
                <button
                  className="btn-primary"
                  onClick={() => setIsLauncherOpen(true)}
                >
                  <Grid size={15} />
                  Open App Launcher
                </button>
              </div>
            </div>

            {/* Bento Split-Panel Real-Time Workspace */}
            <AppRealtimeScreen app={activeApp} />
          </main>
        </div>
      </div>

      {/* Locked Application Modal */}
      {lockedModalApp && (
        <div
          className="locked-app-modal-backdrop"
          onClick={() => setLockedModalApp(null)}
        >
          <div
            className="locked-upgrade-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="locked-card-header">
              <span className="locked-badge-big">
                <Lock size={24} />
              </span>

              <h3>Unlock {lockedModalApp.name}</h3>

              <p>
                {lockedModalApp.name} is not included in your current{" "}
                <strong>{selectedPlan}</strong> subscription.
              </p>
            </div>

            <div className="locked-app-pitch-box">
              <div className="pitch-tag">
                WHY EXPLORE THIS APP?
              </div>

              <p>{lockedModalApp.oneLine}</p>

              <div className="pitch-features">
                {lockedModalApp.features.slice(0, 3).map((feature, index) => (
                  <div key={index} className="pitch-row">
                    <Check size={14} className="check-icon" />
                    <span>{feature.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="locked-card-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  const appName = lockedModalApp.name;
                  setLockedModalApp(null);
                  onOpenDemo(appName);
                }}
              >
                Request App Demo <ArrowRight size={15} />
              </button>

              <button
                className="btn-secondary"
                onClick={() => setLockedModalApp(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
