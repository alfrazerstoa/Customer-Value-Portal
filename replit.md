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
- Action color: muted purple-blue gradient (from-violet-600 to-indigo-600) — used on all action buttons and CTAs; blends with the purple theme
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
- `client/src/pages/dashboard.tsx` - Main dashboard with 5 sections (Overview, Value Tracking, Your Solution, Solution Health, Intelligence)
- `client/src/pages/business-detail.tsx` - Detail pages for Your Business (Company Context, Solution Overview, Recommendations & Decisions, Stakeholders) with Documents & Notes sections
- `client/src/lib/constants.ts` - Extracted constants: productUseCases, kpiHistoricalData, featureAnalysisData, suggestedTopics, ongoingActivities, implementationEstimate
- `client/src/lib/challengeAnalysis.ts` - Extracted getChallengeAnalysis() function (multi-domain NLP analysis engine)
- `client/src/hooks/use-toast.ts` - Shadcn toast hook for notifications
- `server/routes.ts` - API endpoints including `/api/seed` for initial data
- `server/storage.ts` - Database storage layer using Drizzle ORM
- `shared/schema.ts` - Drizzle schema definitions and Zod validation
- `client/src/lib/queryClient.ts` - TanStack Query setup with API helpers

## Features
- 5 navigable dashboard sections via sidebar with active state indicators (left border + highlight)
- Section transitions: fade animation (150ms) + scroll-to-top via handleSectionChange
- KPI cards with trend indicators and hover tooltips explaining each metric
- Gantt chart for roadmap/initiatives
- Recommendations tracker with search, status filtering, approve/reject actions with toast notifications
- Executive Summary dialog with timeframe/focus area configuration
- AI-powered Challenge Analysis with tooltip explaining the feature
- Explore Opportunities popup with data-driven opportunities
- Clickable KPI cards with 9-month historical trend charts (Recharts AreaChart) showing actual vs target
- Six Box Assessment with tooltip explaining the 6 strategic dimensions
- New Initiative form with inline validation (required name field, red border + error text)
- Product Inquiry dialog with use case count badge and toast on submission
- Implementation Estimate dialog with SoW confirmation step (two-step flow with back/confirm)
- Skeleton loaders (SkeletonCard, SkeletonList) for KPI cards, recommendations, and initiatives during loading
- Empty states with icons and guidance text when lists are empty
- Toast notifications for: initiative creation, recommendation updates, product inquiry, SoW request
- Intelligence tab: ChatGPT-like query interface with conversation history, simulated AI responses, and 9 specialised AI agents (Challenge Analyst, Value Tracker, Adoption Coach, Risk Sentinel, Process Optimiser, Data Insights Engine, Report Builder, Solution Scout, Implementation Agent)
- Feature analysis bars with hover tooltips showing module descriptions
- Mobile responsive sidebar with backdrop-blur overlay transition
- Standardized button sizes: h-8 for card buttons, h-9 for action buttons
- Auto-seeds database on first load if empty

## Important Notes
- CRITICAL BUG PATTERN: When adding JSX siblings within conditional rendering `{condition && (...)}`, always wrap in a container div
- Recharts `Tooltip` is imported as `RechartsTooltip` to avoid conflict with Radix UI `Tooltip`
- `sowConfirmStep` state resets on dialog close via custom onOpenChange handler
- `initFormTouched` state tracks form interaction for inline validation
- All interactive elements have `data-testid` attributes
- Recommendation status values: "In review", "Accepted", "Rejected"
