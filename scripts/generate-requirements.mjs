import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  AlignmentType,
  UnderlineType,
  PageBreak,
  convertInchesToTwip,
} from "docx";
import { writeFileSync } from "fs";

const PURPLE = "3B1F6E";
const PINK = "BE185D";
const LIGHT_PURPLE = "EDE9F6";
const LIGHT_GRAY = "F3F4F6";
const WHITE = "FFFFFF";
const DARK = "111827";

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 120 },
    children: [
      new TextRun({
        text,
        color: WHITE,
        bold: true,
        size: 28,
        font: "Calibri",
      }),
    ],
    shading: { type: ShadingType.SOLID, color: PURPLE, fill: PURPLE },
    indent: { left: convertInchesToTwip(0.1), right: convertInchesToTwip(0.1) },
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 80 },
    children: [
      new TextRun({ text, color: PURPLE, bold: true, size: 24, font: "Calibri" }),
    ],
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: PURPLE } },
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 60 },
    children: [
      new TextRun({ text, color: PINK, bold: true, size: 22, font: "Calibri" }),
    ],
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [
      new TextRun({
        text,
        size: 20,
        font: "Calibri",
        color: DARK,
        ...opts,
      }),
    ],
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    bullet: { level },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 20, font: "Calibri", color: DARK })],
  });
}

function spacer() {
  return new Paragraph({ spacing: { before: 80, after: 0 }, children: [] });
}

function makeTable(headers, rows, colWidths) {
  const headerCells = headers.map((h, i) =>
    new TableCell({
      width: { size: colWidths[i], type: WidthType.PERCENTAGE },
      shading: { type: ShadingType.SOLID, color: PURPLE, fill: PURPLE },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [
        new Paragraph({
          children: [new TextRun({ text: h, bold: true, color: WHITE, size: 18, font: "Calibri" })],
          alignment: AlignmentType.LEFT,
        }),
      ],
    })
  );

  const dataRows = rows.map((row, ri) =>
    new TableRow({
      children: row.map((cell, ci) =>
        new TableCell({
          width: { size: colWidths[ci], type: WidthType.PERCENTAGE },
          shading: {
            type: ShadingType.SOLID,
            color: ri % 2 === 0 ? LIGHT_PURPLE : WHITE,
            fill: ri % 2 === 0 ? LIGHT_PURPLE : WHITE,
          },
          margins: { top: 60, bottom: 60, left: 120, right: 120 },
          children: [
            new Paragraph({
              children: [new TextRun({ text: String(cell), size: 18, font: "Calibri", color: DARK })],
            }),
          ],
        })
      ),
    })
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [new TableRow({ children: headerCells, tableHeader: true }), ...dataRows],
    margins: { top: 60, bottom: 60 },
  });
}

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Calibri", size: 20, color: DARK },
      },
    },
  },
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: convertInchesToTwip(1),
            bottom: convertInchesToTwip(1),
            left: convertInchesToTwip(1.1),
            right: convertInchesToTwip(1.1),
          },
        },
      },
      children: [
        // Cover
        new Paragraph({
          spacing: { before: 1200, after: 200 },
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Customer Value Portal", bold: true, size: 56, color: PURPLE, font: "Calibri" })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 200 },
          children: [new TextRun({ text: "Product Requirements Document", size: 32, color: PINK, font: "Calibri" })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 80 },
          children: [new TextRun({ text: "Version 1.0  ·  April 2026  ·  Internal", size: 20, color: "6B7280", font: "Calibri" })],
        }),
        spacer(),
        spacer(),

        // 1. Purpose & Scope
        h1("1.  Purpose & Scope"),
        para(
          "The Customer Value Portal is an enterprise-grade, web-based strategic dashboard designed for IFS Cloud customers. Its primary purpose is to give stakeholders a single, trusted interface to track the business value delivered by their IFS investment, monitor solution health, manage implementation activity, and engage IFS support and advisory services."
        ),
        para(
          "The portal is intended for use by senior business stakeholders, programme managers, and IFS account teams. It is not a transactional system; it is a strategic oversight and engagement tool."
        ),
        spacer(),

        // 2. System Overview
        h1("2.  System Overview"),
        spacer(),
        makeTable(
          ["Attribute", "Detail"],
          [
            ["Frontend", "React 19, Vite, Tailwind CSS, Radix UI, Recharts"],
            ["Backend", "Express.js (TypeScript)"],
            ["Database", "PostgreSQL via Neon serverless (Drizzle ORM)"],
            ["Routing", "Wouter (client-side)"],
            ["Authentication", "Password-gated, server-issued Bearer tokens"],
            ["Deployment", "Autoscale (Replit), build via Vite + esbuild"],
          ],
          [30, 70]
        ),
        spacer(),

        // 3. Authentication
        h1("3.  Authentication & Access Control"),
        h2("3.1  Password Gate"),
        bullet("All routes redirect to a password gate on first visit."),
        bullet("A single shared portal password is configured via the PORTAL_PASSWORD environment variable."),
        bullet("On correct entry, the server issues a 64-character hex Bearer token."),
        bullet("Tokens are stored in localStorage under the key portal_auth and sent as an Authorization: Bearer header on all subsequent API calls."),
        bullet("Sessions expire after 24 hours. An hourly background job cleans expired sessions from the server-side map."),
        h2("3.2  Rate Limiting"),
        bullet("The login endpoint (POST /api/auth/verify) is limited to 10 attempts per IP per 15-minute window."),
        bullet("All other API routes require a valid active session; unauthenticated requests receive a 401 Session expired response."),
        h2("3.3  Logout"),
        bullet("A logout action (POST /api/auth/logout) invalidates the server-side session and clears localStorage, redirecting to the password gate."),
        spacer(),

        // 4. Layout & Navigation
        h1("4.  Layout & Navigation"),
        h2("4.1  Sidebar — Dual-Pane Design"),
        bullet("Left strip (48 px): Dark icon rail containing icon buttons for each of the five main sections, plus a logo mark and user avatar."),
        bullet("Right panel (200 px): White text panel displaying the active section label, subtitle, and navigation links to contextual sub-pages."),
        bullet("The sidebar is collapsible on smaller viewports via a hamburger toggle."),
        h2("4.2  Main Content Area"),
        bullet("Full light-mode with white/gray card surfaces."),
        bullet("Deep IFS purple (from-violet-900 to-purple-800) gradient header bars on all cards."),
        bullet("Hot pink (bg-pink-600) as the primary CTA colour for all action buttons."),
        bullet("Typography: Plus Jakarta Sans (body), Orbitron (data/metric figures)."),
        h2("4.3  Top Bar"),
        bullet("Displays the active section title and subtitle."),
        bullet("Shows the customer name and a last-updated timestamp."),
        bullet("Contains quick-access buttons: Executive Summary generator and a notification bell."),
        spacer(),

        // 5. Functional Sections
        h1("5.  Functional Sections"),
        h2("5.1  Overview"),
        para("Purpose: Provide a high-level snapshot of the customer's IFS investment value and programme status.", { italic: true }),
        h3("Requirements"),
        bullet("Display four KPI metric cards: Health Score, Adoption Rate, Active Users, Revenue Impact — each showing current value, directional trend arrow, and percentage change."),
        bullet("Display a Quarterly Value Delivery chart (area/line) plotting Planned, Delivered, and Contracted values across four quarters."),
        bullet("Display a Value Initiatives panel listing active recommendations with their status and stage."),
        bullet("Display a Recommendations panel with the ability to Accept, Revise, or Reject each item inline."),
        bullet("Each recommendation opens a detail dialog showing: description, business impact, owner, target date, Expert Notes, pros/cons for three delivery paths (OS tokens, Consulting SoW, Partner)."),
        bullet("Provide an Executive Summary Generator: a multi-step wizard that selects timeframe and focus areas, then renders a board-ready memo preview with a Share button."),
        bullet("Display a compact Ask Intelligence text prompt that navigates to the Intelligence tab on submission."),
        spacer(),

        h2("5.2  Value Tracking"),
        para("Purpose: Allow customers to define, track, and benchmark KPIs tied to their IFS investment.", { italic: true }),
        h3("Requirements"),
        bullet("Display tracked KPIs as cards with: name, current value, target value, percentage progress bar, trend sparkline, industry name, and linked initiative name."),
        bullet("Clicking a KPI card opens a historical chart dialog showing month-by-month actuals versus target across the past 9 months."),
        bullet("Inline edit of Current Value and Target Value per KPI card."),
        bullet("A KPI deletion button with a confirmation dialog."),
        bullet("An Add KPI wizard (3 steps): (1) Select industry vertical; (2) Select sub-industry; (3) Choose KPIs and optionally link each to a roadmap initiative."),
        bullet("A KPI Library panel showing all available industry KPIs not yet tracked, with an Add shortcut on each row."),
        bullet("An Explore Opportunities dialog: surfaces AI-generated opportunities grouped by Cost Reduction, Efficiency, and Adoption Improvement."),
        spacer(),

        h2("5.3  Your Solution"),
        para("Purpose: Track the implementation status of all IFS modules in scope.", { italic: true }),
        h3("Requirements"),
        bullet("Display a visual IFS Methodology timeline (Initiate → Confirm Prototype → Establish → Implement → Go-Live) showing the active stage."),
        bullet("Display an Implementation Tracker listing each item with: title, delivery route badge (Success / Consulting / Partner), business owner, IFS owner, stage pill, and estimated completion date."),
        bullet("A New Initiative form: Name, Status, Size (XS–XL), Start Quarter, Duration."),
        bullet("A Timeline/Gantt view across four quarters showing initiative bars sized and coloured by status."),
        bullet("A Next Steps dialog with three path choices: Success Tokens (Operational Success), Consulting SoW, and Partner Path (shown when Consulting is recommended)."),
        bullet("An Explore Our Products card listing all 14 IFS products with coloured icon tiles, category badge, short description, and match percentage. Clicking a product opens a Product Inquiry dialog."),
        spacer(),

        h2("5.4  Solution Health"),
        para("Purpose: Provide a detailed view of how deeply and effectively the customer is using their IFS solution.", { italic: true }),
        h3("Requirements"),
        bullet("Display a Feature Analysis panel and an Adoption Heatmap side by side in a 2-column grid."),
        bullet("Feature Analysis lists features sorted least-to-most adopted by default, with a Show all / Show less toggle (default: bottom 5)."),
        bullet("Clicking a feature opens a Feature Detail dialog showing usage metrics, adoption percentage bar, and tailored insights."),
        bullet("Display an Instance Selector dropdown for switching between IFS solution instances."),
        bullet("Per instance: health score ring, active users count, feature utilisation bar, and instance-specific recommendations."),
        bullet("Display a Six-Box Assessment card covering: As-Is state, To-Be vision, Business Case, Stakeholder Alignment, Change Readiness, Technical Readiness. Expand button opens a full-screen modal with scores, commentary, and export."),
        bullet("Display an Upcoming Releases card showing the 4 next-quarter IFS releases most relevant to the customer's profile."),
        bullet("Each release has: Find out more button (detail dialog with summary, capabilities, availability) and Schedule expert session button (token cost, duration, agenda, confirm)."),
        spacer(),

        h2("5.5  Intelligence"),
        para("Purpose: Provide AI-assisted querying, support ticket management, and operational service requests.", { italic: true }),
        h3("Three-Panel Top Row (equal-width 3-column grid)"),
        spacer(),
        h3("Panel 1 — Ask Intelligence"),
        bullet("Four quick-prompt chips with pre-populated example questions."),
        bullet("Scrollable conversation thread (user bubbles right-aligned, assistant bubbles left-aligned)."),
        bullet("Textarea input with a hot-pink send button. Supports Enter to send."),
        bullet("Simulated AI responses that reference live KPI data from the dashboard state."),
        bullet("Loading state (Thinking… with spinner) while response is being generated."),
        h3("Panel 2 — Access Support"),
        bullet("List of 3 recent support tickets: ticket ID, priority dot, title, status badge, and age."),
        bullet("View all tickets ghost button and Raise ticket hot-pink CTA."),
        bullet("Raise Support Ticket dialog: Ticket Type (Incident / Problem / Change / Question), Priority (Low / Medium / High / Critical), Title, Description, Submit."),
        bullet("High/Critical priority selections surface contextual warning banners."),
        h3("Panel 3 — Operational Success"),
        bullet("Three category tiles: Report Configuration, System Administration, Access Administration — each with icon, description, and open-request amber badge."),
        bullet("Single hot-pink Raise a Request CTA at the bottom."),
        bullet("Clicking a tile or the CTA opens the Raise a Request dialog (Services Explorer) pre-filtered appropriately."),
        bullet("Services Explorer: live search, three category filter pills (All / Competency Centre / Operational Services), scrollable list of 25 services, each with name, subcategory badge, description, token cost (colour-coded), and a hot-pink Request button."),
        bullet("Clicking Request pre-fills the service name into the Operational Request form."),
        spacer(),
        h3("AI Agents & Tools section (below top row)"),
        bullet("Grid of specialist agents: Challenge Analyst, Value Tracker, Adoption Coach, Risk Sentinel, Process Optimiser, Solution Scout."),
        bullet("Three premium agents (Data Insights Engine, Report Builder, Implementation Agent) shown in greyscale with a Lock badge."),
        bullet("Clicking an active agent opens a Launch Agent dialog showing description, token cost, and confirm button."),
        bullet("A Challenge Analyst input flow: user types a business challenge; the system generates a multi-domain analysis with metrics, hypotheses, savings estimates, and prioritised next steps."),
        spacer(),

        // 6. Services Catalogue
        h1("6.  Operational Services Catalogue"),
        spacer(),
        makeTable(
          ["Category", "Service", "Tokens"],
          [
            ["Competency Centre", "Triage & Ticket Management", "10"],
            ["Competency Centre", "Standard Report Delivery", "15"],
            ["Competency Centre", "Basic Functional Advisory", "20"],
            ["Competency Centre", "Release Advice & Guidance", "15"],
            ["Competency Centre", "Basic Task Execution", "25"],
            ["Operational Services", "Issue Investigation", "20"],
            ["Operational Services", "Delivery Installation Support", "25"],
            ["Operational Services", "User Administration", "20"],
            ["Operational Services", "Database Copy & Restore", "45"],
            ["Operational Services", "Configuration Synchronization", "35"],
            ["Operational Services", "System Parameter Updates", "25"],
            ["Operational Services", "Security Configuration", "30"],
            ["Operational Services", "Profile Configuration", "25"],
            ["Operational Services", "Lobby Configuration", "20"],
            ["Operational Services", "Custom Object Configuration", "35"],
            ["Operational Services", "Report & Analysis Configuration", "25"],
            ["Operational Services", "BI Report Configuration", "40"],
            ["Operational Services", "Business Reporting Configuration", "35"],
            ["Operational Services", "Interface Configuration", "40"],
            ["Operational Services", "Background Processing Configuration", "30"],
            ["Operational Services", "Data Repair Assistance", "45"],
            ["Operational Services", "Data Migration Configuration", "50"],
            ["Operational Services", "Data Migration Assistance", "50"],
            ["Operational Services", "Data Maintenance", "35"],
            ["Operational Services", "Data Sync & Replication Config", "40"],
          ],
          [33, 50, 17]
        ),
        spacer(),

        // 7. Business Detail Pages
        h1("7.  Business Detail Pages"),
        para(
          "Four secondary pages accessible from the sidebar text panel. All use the data-theme='light' attribute for consistent light-mode rendering."
        ),
        spacer(),
        makeTable(
          ["URL Slug", "Content"],
          [
            ["company-context", "Industry profile, strategic priorities, org structure"],
            ["solution-overview", "Deployed IFS modules, versions, integration map"],
            ["recommendations-decisions", "History of accepted / pending / rejected strategic actions"],
            ["stakeholders", "Key contacts, engagement history (planned vs consumed days)"],
          ],
          [30, 70]
        ),
        spacer(),

        // 8. Data Model
        h1("8.  Data Model"),
        spacer(),
        makeTable(
          ["Table", "Key Fields"],
          [
            ["kpi_metrics", "id, label, value, change, trend"],
            ["recommendations", "id, title, status, stage, description, impact, timeline, owner, target_date, completed_date"],
            ["initiatives", "id, name, description, status, size, start_q, duration"],
            ["products", "id, name, description, matched"],
            ["quarterly_metrics", "id, quarter, planned, delivered, contracted"],
            ["users", "id, username, password"],
          ],
          [30, 70]
        ),
        spacer(),

        // 9. API Endpoints
        h1("9.  API Endpoints"),
        spacer(),
        makeTable(
          ["Method", "Route", "Purpose"],
          [
            ["POST", "/api/auth/verify", "Validate password, return session token"],
            ["POST", "/api/auth/logout", "Invalidate session"],
            ["GET / POST", "/api/kpi-metrics", "List / create KPI metrics"],
            ["PATCH", "/api/kpi-metrics/:id", "Update a KPI metric"],
            ["GET / POST", "/api/recommendations", "List / create recommendations"],
            ["PATCH / DELETE", "/api/recommendations/:id", "Update or delete recommendation"],
            ["GET / POST", "/api/initiatives", "List / create initiatives"],
            ["PATCH", "/api/initiatives/:id", "Update an initiative"],
            ["GET / POST", "/api/products", "List / create products"],
            ["GET / POST", "/api/quarterly-metrics", "List / create quarterly metrics"],
            ["POST", "/api/seed", "Re-seed the database with defaults"],
          ],
          [18, 38, 44]
        ),
        spacer(),

        // 10. Non-Functional Requirements
        h1("10.  Non-Functional Requirements"),
        spacer(),
        makeTable(
          ["Category", "Requirement"],
          [
            ["Security", "Single portal password; server-side session tokens; rate-limited auth (10 attempts / 15 min); no credentials stored client-side beyond token"],
            ["Performance", "Vite + esbuild production build; code-split bundles; lightweight Recharts charting"],
            ["Accessibility", "All interactive elements carry data-testid attributes; Radix UI primitives for dialogs and dropdowns"],
            ["Responsive", "Sidebar collapses on small viewports; grid layouts use lg: breakpoints"],
            ["Theming", "Full light mode enforced via data-theme='light' on all page roots"],
            ["Extensibility", "Product catalogue, KPI library, and services catalogue are defined as static constants, easily extended"],
            ["Deployment", "Autoscale target; build via node script/build.mjs (no devDependency tsx required at build time); run via node dist/index.cjs"],
          ],
          [25, 75]
        ),
        spacer(),
        spacer(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 400, after: 0 },
          children: [
            new TextRun({
              text: "© 2026 IFS — Confidential",
              size: 16,
              color: "9CA3AF",
              font: "Calibri",
            }),
          ],
        }),
      ],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
writeFileSync("Customer_Value_Portal_Requirements.docx", buffer);
console.log("Done: Customer_Value_Portal_Requirements.docx");
