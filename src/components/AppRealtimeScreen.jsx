import {
  Search,
  Bell,
  FolderKanban,
  LayoutDashboard,
  Package,
  ArrowLeftRight,
  ClipboardCheck,
  FileText,
  FolderOpen,
  FileCheck2,
  Plus,
  Filter,
} from "lucide-react";

const REAL_SCREENSHOTS = {
  projects: "/screenshots/projects.jpg",
  tender: "/screenshots/tender.jpg",
  procurement: "/screenshots/procurement.jpg",
  accounts: "/screenshots/accounts.jpg",
  payroll: "/screenshots/payroll.jpg",
  tasks: "/screenshots/tasks.jpg",
  equipment: "/screenshots/equipment.png",
};

/**
 * Displays real ERP screenshots for the 7 captured modules and exact matching
 * ERP-style screens for Inventory and Documents.
 */
export function AppRealtimeScreen({ app, compact = false }) {
  const realSrc = REAL_SCREENSHOTS[app.id];

  if (compact) {
    return (
      <div className="mini-ss-frame real-ss-mini-wrap">
        <div className="mini-ss-topbar">
          <div className="mini-ss-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mini-ss-route">{app.internalRoute}</span>
          <span className="mini-ss-live">
            <i className="mini-live-dot" /> LIVE
          </span>
        </div>

        {realSrc ? (
          <div className="real-ss-thumb-box">
            <img
              src={realSrc}
              alt={`${app.name} ERP screen`}
              className="real-ss-img compact"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="real-ss-thumb-box replica-mini">
            <MissingAppReplica appId={app.id} compact />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="real-ss-window">
      <div className="window-header">
        <div className="window-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <span className="window-title">
          Structura ERP • {app.name}
        </span>
        <span className="window-route-tag">{app.internalRoute}</span>
      </div>

      {realSrc ? (
        <div className="real-ss-stage">
          <img
            src={realSrc}
            alt={`${app.name} live ERP screenshot`}
            className="real-ss-img full"
          />
        </div>
      ) : (
        <div className="real-ss-stage">
          <MissingAppReplica appId={app.id} />
        </div>
      )}
    </div>
  );
}

/**
 * Exact visual match to the real ERP UI (white cards, clean sidebar, teal CTAs)
 * for Inventory (/warehouse) and Documents (/templates).
 */
function MissingAppReplica({ appId, compact = false }) {
  const isInventory = appId === "inventory";

  const sidebarItems = isInventory
    ? [
        { label: "Dashboard", icon: LayoutDashboard, active: true },
        { label: "Stock Items", icon: Package },
        { label: "Gate Passes", icon: ClipboardCheck },
        { label: "Site Transfers", icon: ArrowLeftRight },
      ]
    : [
        { label: "Dashboard", icon: LayoutDashboard, active: true },
        { label: "GFC Drawings", icon: FolderOpen },
        { label: "Templates", icon: FileText },
        { label: "Approvals", icon: FileCheck2 },
      ];

  const kpis = isInventory
    ? [
        { label: "Total SKUs", value: "342", sub: "Across 6 site stores" },
        { label: "Stock Value", value: "₹64,80,200", sub: "Cement, Steel & MEP" },
        { label: "Gate Passes", value: "18", sub: "Issued today" },
        { label: "Low Stock", value: "4", sub: "Reorder triggered", warn: true },
      ]
    : [
        { label: "Total Files", value: "1,240", sub: "Indexed & searchable" },
        { label: "GFC Drawings", value: "182", sub: "Latest revisions" },
        { label: "Templates", value: "34", sub: "Work orders & SLAs" },
        { label: "Storage Used", value: "18.4 GB", sub: "Encrypted cloud" },
      ];

  const rows = isInventory
    ? [
        { name: "OPC 53 Grade Cement", site: "Central Godown", qty: "1,420 Bags", status: "Healthy", tone: "green" },
        { name: "Fe500D TMT Steel 12mm", site: "Tower-A Store", qty: "2.4 MT", status: "Low Stock", tone: "yellow" },
        { name: "20mm Crushed Aggregate", site: "Sector 62 Site", qty: "85 Brass", status: "Healthy", tone: "green" },
      ]
    : [
        { name: "Tower-B_Slab_GFC_Rev04.pdf", site: "Structural", qty: "Rev-04", status: "Approved", tone: "green" },
        { name: "Subcontractor_WorkOrder.docx", site: "Contracts", qty: "Template", status: "Active", tone: "green" },
        { name: "MEP_Shaft_Layout_R2.dwg", site: "MEP", qty: "Rev-02", status: "In Review", tone: "yellow" },
      ];

  return (
    <div className={`erp-replica ${compact ? "is-compact" : ""}`}>
      {/* Real ERP Top Bar */}
      <div className="erp-rep-topbar">
        <div className="erp-rep-top-left">
          <strong>{isInventory ? "Inventory" : "Documents"}</strong>
          <span className="erp-rep-proj-pill">
            <FolderKanban size={11} /> All Projects
          </span>
        </div>
        <div className="erp-rep-search">
          <Search size={11} /> Search everything...
        </div>
        <div className="erp-rep-top-right">
          <Bell size={13} />
          <span className="erp-rep-avatar">A</span>
        </div>
      </div>

      <div className="erp-rep-body">
        {!compact && (
          <aside className="erp-rep-sidebar">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`erp-rep-nav-item ${item.active ? "active" : ""}`}
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </aside>
        )}

        <div className="erp-rep-main">
          <div className="erp-rep-page-head">
            <div>
              <h4>{isInventory ? "Inventory & Site Stores" : "Documents & Drawing Vault"}</h4>
              <p>
                {isInventory
                  ? "Multi-site stock, inward MRNs, and material gate passes."
                  : "Revision-controlled GFC drawings and standard contract templates."}
              </p>
            </div>
            <button type="button" className="erp-rep-teal-btn">
              <Plus size={12} /> {isInventory ? "New Stock Entry" : "Upload File"}
            </button>
          </div>

          <div className="erp-rep-kpis">
            {kpis.slice(0, compact ? 2 : 4).map((k) => (
              <div className="erp-rep-kpi-card" key={k.label}>
                <small>{k.label}</small>
                <strong className={k.warn ? "warn" : ""}>{k.value}</strong>
                <span>{k.sub}</span>
              </div>
            ))}
          </div>

          {!compact && (
            <div className="erp-rep-filter-bar">
              <span className="erp-rep-filter-input">
                <Search size={11} /> Search {isInventory ? "material, SKU or site..." : "drawing, folder or tag..."}
              </span>
              <span className="erp-rep-filter-pill">
                <Filter size={11} /> All Sites
              </span>
            </div>
          )}

          <div className="erp-rep-table">
            {rows.slice(0, compact ? 2 : 3).map((r) => (
              <div className="erp-rep-tr" key={r.name}>
                <strong className="erp-rep-name">{r.name}</strong>
                {!compact && <span className="erp-rep-site">{r.site}</span>}
                <span className="erp-rep-qty">{r.qty}</span>
                <span className={`badge-progress ${r.tone}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
