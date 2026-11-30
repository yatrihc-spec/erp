import { useCallback, useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { APPS, PRODUCT_CONFIG } from "../config/erpConfig";
import { CustomSelect } from "./CustomSelect";

export function DemoModal({ isOpen, onClose, preselectedInterest }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    teamSize: "11–50 Users",
    selectedApp: preselectedInterest || "All Applications",
    notes: "",
  });

  const handleClose = useCallback(() => {
    setSubmitted(false);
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
    setSubmitted(true);
  };

  const cleanWaNumber = PRODUCT_CONFIG.whatsapp.replace(/\D/g, "");
  const waDemoUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    `Hello Structura Team, my name is ${formData.fullName || "Contractor"} from ${
      formData.companyName || "our firm"
    }. I would like to schedule a product demo for ${formData.selectedApp}.`
  )}`;

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-demo-title"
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

        {!submitted ? (
          <div className="modal-body">
            <div className="modal-badge demo">
              <PhoneCall size={14} />
              <span>LIVE PRODUCT DEMONSTRATION</span>
            </div>

            <h2 id="modal-demo-title">Schedule a Construction ERP Demonstration</h2>

            <p className="modal-subtext">
              See how Structura solves site BOQs, vendor RFQs, GST billing, and
              selfie GPS attendance with an experienced product specialist.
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
                  <span>Team Size *</span>
                  <CustomSelect
                    name="teamSize"
                    value={formData.teamSize}
                    onChange={handleChange}
                    options={[
                      { value: "1–10 Users", label: "1–10 Users" },
                      { value: "11–50 Users", label: "11–50 Users" },
                      { value: "51–100 Users", label: "51–100 Users" },
                      { value: "100+ Users", label: "100+ Users" },
                    ]}
                  />
                </label>

                <label className="form-full">
                  <span>Applications of Highest Interest</span>
                  <CustomSelect
                    name="selectedApp"
                    value={formData.selectedApp}
                    onChange={handleChange}
                    options={[
                      {
                        value: "All Applications",
                        label: "All 9 Applications (Complete Construction ERP)",
                      },
                      ...APPS.map((app) => ({
                        value: app.name,
                        label: `${app.name} (${app.team} Team)`,
                      })),
                    ]}
                  />
                </label>
              </div>

              <div className="demo-actions-row">
                <button type="submit" className="btn-primary modal-submit-btn">
                  Book Demonstration <ArrowRight size={16} />
                </button>

                <a
                  href={waDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-modal"
                >
                  <MessageCircle size={16} /> Instant WhatsApp: +91 70169 53661
                </a>
              </div>
            </form>
          </div>
        ) : (
          <div className="modal-success-body">
            <div className="success-icon-badge">
              <CheckCircle2 size={52} className="success-check-icon" />
            </div>

            <h2>Demo Request Received!</h2>

            <p className="success-tagline">
              Thank you, <strong>{formData.fullName}</strong>.
            </p>

            <div className="workspace-card">
              <div className="ws-row">
                <span>Company:</span>
                <strong>{formData.companyName}</strong>
              </div>

              <div className="ws-row">
                <span>Contact Phone:</span>
                <strong>{formData.phone}</strong>
              </div>

              <div className="ws-row">
                <span>Team Size:</span>
                <strong>{formData.teamSize}</strong>
              </div>

              <div className="ws-row">
                <span>Applications Requested:</span>
                <strong className="plan-badge">{formData.selectedApp}</strong>
              </div>
            </div>

            <p className="success-sub">
              Our implementation team will connect with you on{" "}
              <strong>{formData.phone}</strong> within 3 business hours to align a
              convenient walkthrough or site visit.
            </p>

            <div className="success-actions-column">
              <a
                href={waDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary success-btn"
              >
                <MessageCircle size={16} /> Connect Immediately on WhatsApp
              </a>

              <button
                className="btn-secondary success-btn"
                onClick={handleClose}
                type="button"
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
