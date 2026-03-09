# Customer Value Portal

## Overview
A data-driven enterprise dashboard with a "Dark Future" deep purple aesthetic. Built as a full-stack application with Express backend and PostgreSQL database.

## Architecture
- **Frontend**: React + TypeScript, Tailwind CSS v4, Shadcn UI components, TanStack Query
- **Backend**: Express.js, Drizzle ORM, PostgreSQL (Neon serverless driver)
- **Routing**: wouter (frontend), Express routes prefixed with `/api` (backend)
- **Fonts**: Plus Jakarta Sans (UI), Orbitron (display) via Google Fonts

## Design System
- Primary accent: deep purple (270 85% 55%) — used for subtle accents, active states, decorative elements
- Action color: blue gradient (from-blue-500 to-blue-600) — used on all card headers, buttons, and CTAs for accessibility
- Background: dark (260 50% 6%)
- Card: (260 50% 12%)
- CSS variables in H S% L% format (no hsl() wrapper in @theme)

## Database Schema (shared/schema.ts)
- `users` - Basic auth (id, username, password)
- `kpi_metrics` - Dashboard KPI cards (label, value, change, trend)
- `recommendations` - Tracker items (title, status, stage, description, impact, timeline, owner)
- `initiatives` - Gantt chart data (name, status, size, startQ, duration)
- `products` - Product recommendations (name, description, matched)
- `quarterly_metrics` - Quarterly chart data (quarter, planned, delivered, contracted)

All tables use UUID primary keys via `gen_random_uuid()`.

## Key Files
- `client/src/pages/dashboard.tsx` - Main dashboard with 4 sections (Overview, Value Tracking, Your Solution, Solution Health)
- `server/routes.ts` - API endpoints including `/api/seed` for initial data
- `server/storage.ts` - Database storage layer using Drizzle ORM
- `shared/schema.ts` - Drizzle schema definitions and Zod validation
- `client/src/lib/queryClient.ts` - TanStack Query setup with API helpers

## Features
- 4 navigable dashboard sections via sidebar
- KPI cards with trend indicators
- Gantt chart for roadmap/initiatives
- Recommendations tracker with search, status filtering, approve/reject actions
- Executive Summary dialog with timeframe/focus area configuration
- AI-powered Challenge Analysis: smart NLP engine detects 10 business domains (cost/ops, supply chain, efficiency/digital, maintenance, quality, workforce, sustainability, customer experience), generates contextual metrics with severity ratings, evidence-based hypotheses with confidence levels and savings potential, priority-ranked recommendations (P1/P2/P3), cross-domain synergy detection, and AI-style analysis summaries
- Explore Opportunities popup with data-driven opportunities (cost reduction, efficiency, feature adoption) and clear next steps
- Clickable KPI cards with 9-month historical trend charts (Recharts AreaChart) showing actual vs target with tooltips
- Six Box Assessment: digital business value assessment across 6 strategic dimensions (Strategic Alignment, Process Maturity, Data & Analytics, People & Capability, Operational Excellence, Value Realisation) with scores, findings, and recommendations
- New Initiative form: popup form to create initiatives with name, status, size, start quarter, and duration — automatically adds to the roadmap Timeline View via POST /api/initiatives
- "Your Solution" tab with mode toggle, activities, and recommended services
- Products grid on Solution Health page
- Quarterly planned/delivered/contracted chart
- Auto-seeds database on first load if empty
- Mobile responsive with collapsible sidebar

## Important Notes
- CRITICAL BUG PATTERN: When adding JSX siblings within conditional rendering `{condition && (...)}`, always wrap in a container div
- All interactive elements have `data-testid` attributes
- Recommendation status values: "In review", "Accepted", "Rejected"
