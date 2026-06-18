const navItems = [
  { label: "Home", path: "#/" },
  { label: "Features", path: "#/features" },
  { label: "Compliance & Security", path: "#/compliance-security" },
  { label: "Pricing", path: "#/pricing" },
];

const features = [
  {
    title: "Audit Management",
    summary: "Plan internal and external audits, record findings and keep closure work visible.",
    points: ["Schedule audits", "Record findings", "Assign actions", "Track closure"],
  },
  {
    title: "CAPA Tracking",
    summary: "Manage corrective and preventive actions with ownership, dates and evidence.",
    points: ["Corrective and preventive actions", "Ownership and due dates", "Progress tracking", "Evidence capture"],
  },
  {
    title: "Deviations & Incidents",
    summary: "Log events, investigate root cause and keep records consistent from triage to closure.",
    points: ["Log events", "Investigate root cause", "Track actions", "Maintain records"],
  },
  {
    title: "Training Records",
    summary: "Maintain a staff training matrix with expiry dates, competency records and evidence.",
    points: ["Staff training matrix", "Expiry dates", "Competency tracking", "Evidence uploads"],
  },
  {
    title: "Equipment Management",
    summary: "Centralise asset records, calibration schedules, maintenance history and status.",
    points: ["Asset register", "Calibration schedules", "Maintenance records", "Status tracking"],
  },
  {
    title: "Document Control",
    summary: "Control documents, revisions and approval workflows with clear access for teams.",
    points: ["Controlled documents", "Revision history", "Approval workflows", "Centralised access"],
  },
  {
    title: "Audit Trails",
    summary: "Track user activity and record changes to support traceability and accountability.",
    points: ["User activity history", "Record changes", "Traceability", "Compliance accountability"],
  },
];

const benefits = [
  "Improve inspection readiness",
  "Reduce manual admin",
  "Keep compliance records centralised",
  "Track accountability",
  "Increase visibility across the lab",
];

const securityItems = [
  {
    title: "Role-based access controls",
    copy: "Give each user access aligned with their role, team and responsibility.",
  },
  {
    title: "Audit history and traceability",
    copy: "Record meaningful activity so teams can understand what changed and when.",
  },
  {
    title: "Secure cloud hosting",
    copy: "Designed for secure cloud deployment with controlled access and modern operational practices.",
  },
  {
    title: "Backups and data protection",
    copy: "Support resilient operations with backup routines and practical data safeguards.",
  },
  {
    title: "Controlled document records",
    copy: "Keep revisions, approval states and document ownership in one accessible place.",
  },
  {
    title: "Inspection readiness",
    copy: "Bring evidence, actions and records together before audits become urgent.",
  },
];

const routes = {
  "/": homePage,
  "/features": featuresPage,
  "/compliance-security": compliancePage,
  "/pricing": pricingPage,
  "/contact": contactPage,
};

function app() {
  return `
    ${header()}
    <main id="page-root">${renderRoute()}</main>
    ${footer()}
  `;
}

function header() {
  const activePath = getRoute();
  return `
    <header class="site-header">
      <div class="nav-shell">
        <a href="#/" class="brand" aria-label="LabSweep home">
          <img class="site-logo" src="./assets/labsweep-logo.svg" alt="LabSweep" />
        </a>
        <nav class="nav-links" id="nav-links" aria-label="Primary navigation">
          ${navItems
            .map(
              (item) => `
                <a class="nav-link ${activePath === item.path.replace("#", "") ? "active" : ""}" href="${item.path}">
                  ${item.label}
                </a>
              `,
            )
            .join("")}
        </nav>
        <div class="nav-actions">
          <a class="btn btn-primary" href="#/contact">Book a Demo</a>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-controls="nav-links" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a href="#/" class="brand">
            <img class="site-logo footer-logo" src="./assets/labsweep-logo.svg" alt="LabSweep" />
          </a>
          <p style="margin-top: 18px; max-width: 430px;">
            Laboratory compliance software for audits, CAPAs, deviations, training records, assets, documents and audit trails.
          </p>
          <a class="btn btn-primary" href="#/contact">Book a Demo</a>
        </div>
        <div>
          <h3>Product</h3>
          <div class="footer-links">
            <a href="#/features">Features</a>
            <a href="#/compliance-security">Compliance & Security</a>
            <a href="#/pricing">Pricing</a>
          </div>
        </div>
        <div>
          <h3>Contact</h3>
          <div class="footer-links">
            <a href="#/contact">Book Demo</a>
            <a href="#/contact">Contact</a>
          </div>
        </div>
      </div>
      <div class="container footer-bottom">© ${new Date().getFullYear()} LabSweep. All rights reserved.</div>
    </footer>
  `;
}

function homePage() {
  return `
    <div class="page">
      <section class="hero">
        <div class="container hero-stage">
          <div class="hero-copy">
            <h1><span>Lab Compliance Without</span><span>Spreadsheet Chaos</span></h1>
            <p class="lead">Manage audits, CAPAs, deviations, training records, equipment, documents and audit trails in one secure platform built for modern laboratories.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/contact">Book a Demo</a>
              <a class="btn btn-secondary" href="#/features">View Features</a>
            </div>
          </div>
          <div class="hero-dashboard">
            ${dashboardMockup()}
          </div>
        </div>
      </section>
      <section class="friction-section">
        <div class="friction-layout">
          <div class="friction-copy">
            <div class="challenge-badge">${dashboardIcon("warning")}<span>The challenge</span></div>
            <h2>Compliance work<br />shouldn’t be this hard.</h2>
            <p class="friction-intro">Disjointed tools, scattered files and manual tracking create gaps, risk and stress.</p>
            <div class="problem-list">
              ${[
                ["table", "Disconnected spreadsheets", "Data lives in too many places and is always out of date."],
                ["bell", "Missed actions and overdue training", "Deadlines slip through the cracks."],
                ["eyeOff", "Poor audit visibility", "Hard to see what’s open, overdue or at risk."],
                ["document", "Manual evidence gathering", "Wasting hours pulling files and emails."],
                ["shield", "Weak traceability", "No clear audit trail or accountability."],
              ]
                .map(
                  ([icon, title, copy]) => `
                    <div class="problem-item">
                      <span class="problem-icon">${dashboardIcon(icon)}</span>
                      <p><strong>${title}</strong><span> – ${copy}</span></p>
                    </div>`,
                )
                .join("")}
            </div>
          </div>
          <div class="friction-visual" aria-label="Scattered compliance tools consolidated into LabSweep">
            <span class="scribble scribble-track">Hard to track<svg viewBox="0 0 120 54" aria-hidden="true"><path d="M4 13c25 22 64 24 101 4"/><path d="m94 10 12 7-8 12"/></svg></span>
            <span class="scribble scribble-date">Out of date<svg viewBox="0 0 92 66" aria-hidden="true"><path d="M84 5C47 7 24 27 23 54"/><path d="m14 45 9 10 11-8"/></svg></span>
            <span class="scribble scribble-visibility">No visibility<svg viewBox="0 0 110 76" aria-hidden="true"><path d="M7 68C19 30 49 9 95 12"/><path d="M84 3l12 9-10 12"/></svg></span>
            <span class="scribble scribble-time">Wasted time<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M95 62C62 64 32 42 15 12"/><path d="M8 25l7-14 14 5"/></svg></span>
            <div class="comparison-label comparison-label-muted"><span>×</span> Without LabSweep <small>⌄</small></div>
            <div class="scattered-tools">
              <div class="tool-window spreadsheet-window">
                <span class="window-dots"><i></i><i></i><i></i></span>
                <div class="sheet-grid"></div>
                <b class="excel-badge">X</b>
              </div>
              <div class="tool-window folder-window">
                <span class="window-dots"><i></i><i></i><i></i></span>
                <span class="folder-shape"></span>
                <span class="file-lines"></span>
              </div>
              <div class="tool-window stale-window">
                <span class="word-mark" aria-hidden="true">
                  <i class="word-page"><span></span></i>
                  <b>W</b>
                </span>
                <span class="word-lines"></span>
                <strong class="word-alert">12</strong>
              </div>
            </div>
            <svg class="merge-arrow" viewBox="0 0 76 108" aria-hidden="true"><path d="M16 4c49 18 50 54 29 91"/><path d="M41 71 45 95 69 86"/></svg>
            <div class="comparison-label comparison-label-live"><span>✓</span> With LabSweep <small>✦</small></div>
            <div class="unified-dashboard">
              <div class="mini-sidebar">
                <i></i><i></i><i></i><i></i><i></i><i></i>
              </div>
              <div class="mini-dashboard-main">
                <h3>Dashboard</h3>
                <div class="mini-metrics">
                  <div><span>Audits</span><strong>12</strong><small>Open</small></div>
                  <div class="danger"><span>CAPAs</span><strong>9</strong><small>Overdue</small></div>
                  <div class="warning"><span>Training</span><strong>3</strong><small>Expiring soon</small></div>
                  <div><span>Incidents</span><strong>5</strong><small>Open</small></div>
                </div>
                <div class="mini-panels">
                  <div>
                    <h4>Recent Activity</h4>
                    <p><i class="green"></i>CAPA-2024-015 assigned <small>2h ago</small></p>
                    <p><i></i>Audit finding updated <small>4h ago</small></p>
                    <p><i class="red"></i>Training record added <small>1d ago</small></p>
                  </div>
                  <div>
                    <h4>Upcoming Deadlines</h4>
                    <p>Internal Audit <small>May 14, 2024</small></p>
                    <p>Equipment Calibration <small>May 18, 2024</small></p>
                    <p>Training Expiry <small>May 22, 2024</small></p>
                    <a>View all</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="section section-soft">
        <div class="container grid-2">
          <div class="solution-panel">
            <p class="eyebrow">Centralised workspace</p>
            <h2>One place for the records, actions and context your lab depends on.</h2>
            <p class="lead">LabSweep gives laboratory and quality teams a shared workspace for recurring compliance tasks, evidence, ownership and audit-ready records.</p>
          </div>
          <div class="workflow">
            ${["Capture records consistently", "Assign accountable owners", "Track progress and closure", "Keep evidence ready"]
              .map((item, index) => `<div class="workflow-step"><strong>0${index + 1}. ${item}</strong><span>Simple workflows help teams move compliance work forward without losing context.</span></div>`)
              .join("")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="narrow">
            <p class="eyebrow">Feature overview</p>
            <h2>Designed around the compliance workflows laboratories use every week.</h2>
          </div>
          <div class="grid-4">
            ${featureCards()}
          </div>
        </div>
      </section>
      <section class="section section-soft">
        <div class="container">
          <div class="narrow">
            <p class="eyebrow">Benefits</p>
            <h2>Less chasing. Better visibility. Cleaner records.</h2>
          </div>
          <div class="grid-3">
            ${benefits.map((benefit) => `<div class="card benefit-card"><span class="icon">✓</span><h3>${benefit}</h3><p>Give quality teams a clearer view of work, ownership and evidence across the lab.</p></div>`).join("")}
          </div>
        </div>
      </section>
      ${ctaSection()}
    </div>
  `;
}

function featuresPage() {
  return `
    <div class="page">
      ${pageHero("Features", "Compliance workflows in one connected platform.", "Manage audits, CAPAs, deviations, training records, equipment, document control and audit trails without spreading evidence across separate tools.")}
      <section class="section">
        <div class="container grid-3">
          ${features
            .map(
              (feature) => `
                <article class="card feature-detail">
                  <div class="feature-detail-header">
                    <span class="icon">${feature.title.charAt(0)}</span>
                    <div>
                      <h3>${feature.title}</h3>
                      <p>${feature.summary}</p>
                    </div>
                  </div>
                  <ul class="check-list">
                    ${feature.points.map((point) => `<li>${point}</li>`).join("")}
                  </ul>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      ${ctaSection()}
    </div>
  `;
}

function compliancePage() {
  return `
    <div class="page">
      ${pageHero("Compliance & Security", "Built to support regulated laboratory quality work.", "LabSweep is designed to support compliance with standards such as ISO 17025, ISO 9001 and GLP while keeping access, traceability and records easy to manage.")}
      <section class="section">
        <div class="container grid-3">
          ${securityItems
            .map((item) => `<article class="card security-card"><span class="icon">•</span><h3>${item.title}</h3><p>${item.copy}</p></article>`)
            .join("")}
        </div>
      </section>
      <section class="section section-soft">
        <div class="container security-band">
          <div class="grid-2">
            <div>
              <p class="eyebrow">Responsible wording</p>
              <h2>Software to support your compliance system, not replace your quality judgement.</h2>
            </div>
            <p class="lead">The platform helps teams structure records, actions and evidence. Your laboratory remains responsible for its own procedures, approvals and regulatory decisions.</p>
          </div>
        </div>
      </section>
      ${ctaSection()}
    </div>
  `;
}

function pricingPage() {
  return `
    <div class="page">
      ${pageHero("Pricing", "Simple, Transparent Pricing", "Everything included. Pricing is based only on the number of users. No module gating. No hidden feature tiers. Every customer gets the full platform.")}
      <section class="section">
        <div class="container pricing-layout">
          <article class="pricing-card">
            <div class="plan-name">Lab Compliance Platform</div>
            <div class="price">£349<small>/month</small></div>
            <p class="price-note">Includes up to 10 users</p>
            <p class="notice">Additional users: £45 per user/month</p>
            <a class="btn btn-primary" href="#/contact">Book a Demo</a>
          </article>
          <div>
            <h2>Included features</h2>
            <ul class="check-list included-list">
              ${["Audit Management", "CAPA Tracking", "Deviations & Incidents", "Training Records", "Equipment Management", "Document Control", "Full Audit Trail", "Secure Cloud Hosting", "Email Support"]
                .map((item) => `<li>${item}</li>`)
                .join("")}
            </ul>
            <div class="card table-card" style="margin-top: 30px;">
              <table class="pricing-table">
                <thead><tr><th>Users</th><th>Monthly Cost</th></tr></thead>
                <tbody>
                  <tr><td>10</td><td>£349</td></tr>
                  <tr><td>15</td><td>£574</td></tr>
                  <tr><td>20</td><td>£799</td></tr>
                  <tr><td>30</td><td>£1,249</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      ${ctaSection()}
    </div>
  `;
}

function contactPage() {
  return `
    <div class="page">
      ${pageHero("Contact", "Book a Demo", "Tell us a little about your laboratory and we’ll show you how the platform can support your compliance workflow. Use the form below to share your current setup and team size.")}
      <section class="section">
        <div class="container contact-layout">
          <div>
            <p class="eyebrow">Demo enquiry</p>
            <h2>See how LabSweep can fit your compliance workflow.</h2>
            <p class="lead">Share your current process, the number of users and the areas you want to bring under better control.</p>
            <ul class="check-list">
              <li>Walk through core workflows</li>
              <li>Discuss current record keeping</li>
              <li>Review team and user requirements</li>
            </ul>
          </div>
          <form class="card contact-form" id="demo-form">
            <div class="form-grid">
              ${inputField("Name", "name", "text")}
              ${inputField("Organisation", "organisation", "text")}
              ${inputField("Email", "email", "email")}
              ${inputField("Phone", "phone", "tel")}
              <label class="field">
                <span>Number of users</span>
                <select name="users" required>
                  <option value="">Select range</option>
                  <option>1-10</option>
                  <option>11-20</option>
                  <option>21-50</option>
                  <option>50+</option>
                </select>
              </label>
              <label class="field">
                <span>Current process/system</span>
                <input name="process" type="text" placeholder="Spreadsheets, QMS, shared drive" />
              </label>
              <label class="field full">
                <span>Message</span>
                <textarea name="message" placeholder="Tell us what you want to improve"></textarea>
              </label>
            </div>
            <button class="btn btn-primary" type="submit" style="margin-top: 22px;">Submit Enquiry</button>
            <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>
    </div>
  `;
}

function inputField(label, name, type) {
  return `
    <label class="field">
      <span>${label}</span>
      <input name="${name}" type="${type}" required />
    </label>
  `;
}

function pageHero(eyebrow, headline, copy) {
  return `
    <section class="page-hero">
      <div class="container narrow">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${headline}</h1>
        <p class="lead">${copy}</p>
      </div>
    </section>
  `;
}

function ctaSection() {
  return `
    <section class="section section-blue">
      <div class="container grid-2">
        <div>
          <p class="eyebrow">Next step</p>
          <h2>Ready to simplify laboratory compliance?</h2>
          <p class="lead">Book a focused product walkthrough and see how audits, actions, documents and records can live in one practical workspace.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-primary" href="#/contact">Book a Demo</a>
          <a class="btn btn-secondary" href="#/features">View Features</a>
        </div>
      </div>
    </section>
  `;
}

function featureCards() {
  return features
    .map(
      (feature) => `
        <article class="card feature-card">
          <span class="icon">${feature.title.charAt(0)}</span>
          <h3>${feature.title}</h3>
          <p>${feature.summary}</p>
        </article>
      `,
    )
    .join("");
}

function dashboardMockup() {
  return `
    <div class="dashboard-frame" aria-label="LabSweep dashboard preview">
      <div class="dashboard-productbar">
        <div class="dashboard-logo">
          <img src="./assets/labsweep-logo.svg" alt="LabSweep" />
        </div>
        <div class="dashboard-nav">
          <span class="active">${dashboardIcon("home")}Dashboard</span>
          <span>${dashboardIcon("check")}Tasks</span>
          <span>${dashboardIcon("box")}Inventory</span>
          <span>${dashboardIcon("document")}Documentation</span>
          <span>${dashboardIcon("briefcase")}Audit History</span>
          <span>${dashboardIcon("users")}Users & Access</span>
        </div>
        <div class="dashboard-user">
          <span class="notification">${dashboardIcon("bell")}<span class="notification-dot">3</span></span>
          <span class="avatar">OC</span>
          <strong>Olivia Carter</strong>
          <span class="user-chevron">⌄</span>
        </div>
      </div>
      <div class="dashboard-main">
        <div class="dashboard-heading">
          <div>
            <h3>Dashboard</h3>
            <p>Audit readiness, urgent actions, and controlled-document visibility in one place.</p>
          </div>
          <div class="dashboard-actions">
            <span class="export-button">Export audit report</span>
            <span class="filter-button">Filters</span>
          </div>
        </div>
        <div class="metric-grid">
          ${[
            ["chart", "Audit readiness score", "92%", "Healthy", "Audit readiness is reduced by 1 overdue equipment item."],
            ["clipboard", "Overdue tasks", "0", "Attention", "Open the overdue task set and assign owners first."],
            ["calendar", "Due this week", "0", "Upcoming", "Jump to the due-this-week task view."],
            ["flask", "Expiring chemicals", "0", "Expiring", "Review expiring stock and disposal windows."],
            ["document", "Documents due for review", "0", "Review due", "Open documentation review work that needs follow-up."],
          ]
            .map(
              ([icon, title, value, badge, copy]) => `
                <div class="metric-card">
                  <span class="metric-icon">${dashboardIcon(icon)}</span>
                  <strong>${value}</strong>
                  <span class="metric-title">${title}</span>
                  <em>${badge}</em>
                  <p>${copy}</p>
                </div>
              `,
            )
            .join("")}
        </div>
        <div class="dashboard-lower">
          <div class="panel audit-panel">
            <div class="panel-head">
              <span>Audit summary</span>
              <span class="export-button small">Export audit report</span>
            </div>
            <p>The current readiness picture is based on live compliance records.</p>
            <div class="summary-grid">
              <div><span class="metric-icon">${dashboardIcon("calendar")}</span><strong>0</strong><small>Due this week</small></div>
              <div><span class="metric-icon">${dashboardIcon("flask")}</span><strong>1</strong><small>Inventory issues</small></div>
              <div><span class="metric-icon">${dashboardIcon("check")}</span><strong>0</strong><small>Overdue tasks</small></div>
            </div>
          </div>
          <div class="panel actions-panel">
            <div class="panel-head"><span>Quick actions</span></div>
            <p>Open the core create flows directly from the control panel.</p>
            <div class="action-grid">
              <span>Log completed calibration</span>
              <span>Log maintenance history</span>
              <span>Add new task</span>
              <span>Add new equipment</span>
              <span>Add received chemical</span>
              <span>Upload document</span>
            </div>
          </div>
        </div>
        <div class="panel alerts-panel">
          <div class="panel-head">
            <span>Alerts</span>
            <span class="filter-button small">View all alerts</span>
          </div>
          <div class="alert-row"><strong>Nested modal equipment 2026-06-04T11:23:34.573Z.1a1a4e</strong><span>High</span><small>3h ago</small></div>
        </div>
      </div>
    </div>
  `;
}

function dashboardIcon(name) {
  const icons = {
    chart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18h16"/><path d="M6 15l4-4 3 3 5-7"/><path d="M15 7h3v3"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h6"/><path d="M9 4h6v3H9z"/><path d="M7 6H5v14h14V6h-2"/><path d="M8 12h8"/><path d="M8 16h6"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v3"/><path d="M18 4v3"/><path d="M4 8h16"/><path d="M5 6h14v14H5z"/><path d="M8 12h3"/><path d="M13 12h3"/><path d="M8 16h3"/></svg>`,
    flask: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M8 16h8"/><path d="M11 12h2"/></svg>`,
    document: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5"/><path d="M10 12h6"/><path d="M10 16h6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v14H5z"/><path d="M8 12l3 3 5-6"/></svg>`,
    home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
    box: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l8-4 8 4-8 4z"/><path d="M4 7v10l8 4 8-4V7"/><path d="M12 11v10"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16v12H4z"/><path d="M9 8V5h6v3"/><path d="M9 12h6"/><path d="M12 10v4"/></svg>`,
    users: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M16 10a3 3 0 1 0 0-6"/><path d="M2 21v-3a6 6 0 0 1 12 0v3"/><path d="M15 14a5 5 0 0 1 7 4v3"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9"/><path d="M10 21h4"/></svg>`,
    warning: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5"/><path d="M12 17h.01"/></svg>`,
    table: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 9v11M15 9v11"/></svg>`,
    eyeOff: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.8 4.3A10.8 10.8 0 0 1 12 4c5.5 0 9 8 9 8a16 16 0 0 1-2.1 3.3M6.1 6.1C4 7.6 3 10 3 12c0 0 3.5 8 9 8 1 0 2-.2 2.9-.5"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.8 2.9 8.3 7 10 4.1-1.7 7-5.2 7-10V6z"/><path d="M12 9v4"/><path d="M12 16h.01"/></svg>`,
  };

  return icons[name] || icons.check;
}

function getRoute() {
  const hash = window.location.hash.replace("#", "") || "/";
  return routes[hash] ? hash : "/";
}

function renderRoute() {
  return routes[getRoute()]();
}

function bindEvents() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav-links");
  const form = document.querySelector("#demo-form");

  toggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav?.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    status.textContent = "Thanks. Your enquiry is ready to connect to your chosen form handler.";
    form.reset();
  });
}

function renderApp() {
  document.querySelector("#app").innerHTML = app();
  document.body.classList.toggle("route-home", getRoute() === "/");
  document.title = `${document.querySelector("h1")?.textContent || "LabSweep"} | LabSweep`;
  bindEvents();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", renderApp);
renderApp();
