import { useCallback, useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  LayoutGrid,
} from "lucide-react";
import { APPS, PACKAGES, PRODUCT_CONFIG } from "../config/erpConfig";
import { CustomSelect } from "./CustomSelect";

export function TrialModal({
  isOpen,
  onClose,
  preselectedAppOrPackage,
  onLaunchSimulator,
}) {
  const trialDays = PRODUCT_CONFIG.trialDays || 10;
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    companyName: "",
    phone: "",
    selectedPackage: preselectedAppOrPackage || "4–5 Apps",
    teamSize: "6-15",
  });

  const handleClose = useCallback(() => {
    setStep(1);
    onClose();
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const cleanWaNumber = PRODUCT_CONFIG.whatsapp.replace(/\D/g, "");
  const waTrialUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    `Hello Structura ERP Team, I would like to start a ${trialDays}-day free trial for ${
      formData.companyName || "my company"
    } on the ${formData.selectedPackage} plan.`
  )}`;

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-trial-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={handleClose}
          aria-label="Close modal"
          type="button"
        >
          <X size={20} />
        </button>

        {step === 1 ? (
          <div className="modal-body">
            <div className="modal-badge">
              <Sparkles size={14} />
              <span>{trialDays}-DAY FREE TRIAL • NO CREDIT CARD REQUIRED</span>
            </div>

            <h2 id="modal-trial-title">
              Start Your Free Trial with {PRODUCT_CONFIG.name} ERP
            </h2>

            <p className="modal-subtext">
              Experience all 9 construction applications with sample site data or
              bring your own numbers. Instant setup in under 60 seconds.
            </p>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="modal-form-grid">
                <label>
                  <span>Full Name *</span>
                  <input
                    required
                    type="text"
                    name="fullName"
                    placeholder="e.g. Bhargav Shah"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoFocus
                  />
                </label>

                <label>
                  <span>Company / Firm Name *</span>
                  <input
                    required
                    type="text"
                    name="companyName"
                    placeholder="e.g. Apex Infrastructure LLP"
                    value={formData.companyName}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  <span>WhatsApp / Phone Number *</span>
                  <input
                    required
                    type="tel"
                    name="phone"
                    pattern="[0-9+() -]{10,20}"
                    placeholder="+91 70169 53661"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  <span>Work Email *</span>
                  <input
                    required
                    type="email"
                    name="workEmail"
                    placeholder="bhargav@company.com"
                    value={formData.workEmail}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  <span>Initial Package or Application</span>
                  <CustomSelect
                    name="selectedPackage"
                    value={formData.selectedPackage}
                    onChange={handleChange}
                    groups={[
                      {
                        label: "Curated Packages",
                        options: PACKAGES.map((p) => ({
                          value: p.name,
                          label: `${p.name} (${p.appCountBadge}) — ₹${p.priceYearly}/user/mo`,
                        })),
                      },
                      {
                        label: "Single Modular Applications",
                        options: APPS.map((app) => ({
                          value: `${app.name} (Single App)`,
                          label: `${app.name} (${app.team} Team) — ₹299/mo`,
                        })),
                      },
                    ]}
                  />
                </label>

                <label>
                  <span>Active Team Size</span>
                  <CustomSelect
                    name="teamSize"
                    value={formData.teamSize}
                    onChange={handleChange}
                    options={[
                      { value: "1-5", label: "1 – 5 Users (Small Site)" },
                      { value: "6-15", label: "6 – 15 Users (2–3 Active Sites)" },
                      { value: "16-50", label: "16 – 50 Users (Commercial)" },
                      { value: "50+", label: "50+ Users (Enterprise Group)" },
                    ]}
                  />
                </label>
              </div>

              <div className="trial-terms-note">
                <ShieldCheck size={18} className="trial-shield-icon" />
                <span>
                  Unrestricted access for {trialDays} days. Data is private,
                  encrypted with 256-bit SSL, and never shared.
                </span>
              </div>

              <div className="modal-actions-row">
                <button type="submit" className="btn-primary modal-submit-btn">
                  Launch {trialDays}-Day Free Trial <ArrowRight size={16} />
                </button>

                <a
                  href={waTrialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-modal"
                >
                  <MessageCircle size={16} /> WhatsApp Us: +91 70169 53661
                </a>
              </div>
            </form>
          </div>
        ) : (
          <div className="modal-success-body">
            <div className="success-icon-badge">
              <CheckCircle2 size={52} color="#10b981" />
            </div>

            <h2>Trial Workspace Configured!</h2>

            <p className="success-tagline">
              Welcome aboard, <strong>{formData.fullName || "Partner"}</strong>.
              Your {trialDays}-day free trial has been provisioned.
            </p>

            <div className="workspace-card">
              <div className="ws-row">
                <span>Contracting Firm:</span>
                <strong>{formData.companyName || "Your Organization"}</strong>
              </div>

              <div className="ws-row">
                <span>Selected Subscription:</span>
                <strong className="plan-badge">{formData.selectedPackage}</strong>
              </div>

              <div className="ws-row">
                <span>Trial Validity:</span>
                <strong className="validity-highlight">
                  {trialDays} Days Unrestricted Access
                </strong>
              </div>

              <div className="ws-row">
                <span>Dedicated Support:</span>
                <strong>+91 70169 53661 (WhatsApp & Call)</strong>
              </div>
            </div>

            <p className="success-sub">
              You can immediately test drive the actual in-ERP application launcher
              below or connect with our implementation team on WhatsApp.
            </p>

            <div className="success-actions-column">
              {onLaunchSimulator && (
                <button
                  type="button"
                  className="btn-primary success-btn"
                  onClick={() => {
                    handleClose();
                    onLaunchSimulator();
                  }}
                >
                  <LayoutGrid size={16} /> Launch In-ERP App Launcher Demo
                </button>
              )}

              <a
                href={waTrialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-outline success-btn"
              >
                <MessageCircle size={16} /> Confirm on WhatsApp (+91 70169 53661)
              </a>

              <button
                type="button"
                className="btn-secondary success-btn"
                onClick={handleClose}
              >
                Return to Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
