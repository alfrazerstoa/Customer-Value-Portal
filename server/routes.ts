import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { randomBytes } from "crypto";
import { storage } from "./storage";
import {
  insertKpiMetricSchema,
  insertRecommendationSchema,
  insertInitiativeSchema,
  insertProductSchema,
  insertQuarterlyMetricSchema,
} from "@shared/schema";

const activeSessions = new Map<string, { createdAt: number }>();
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

function generateToken(): string {
  return randomBytes(32).toString("hex");
}

function cleanExpiredSessions() {
  const now = Date.now();
  activeSessions.forEach((session, token) => {
    if (now - session.createdAt > SESSION_TTL_MS) activeSessions.delete(token);
  });
}

setInterval(cleanExpiredSessions, 60 * 60 * 1000);

const loginAttempts = new Map<string, { count: number; firstAttempt: number }>();
const MAX_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now - entry.firstAttempt > WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return true;
  }
  entry.count++;
  return entry.count <= MAX_ATTEMPTS;
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Authentication required" });
  }
  const token = authHeader.slice(7);
  const session = activeSessions.get(token);
  if (!session || Date.now() - session.createdAt > SESSION_TTL_MS) {
    activeSessions.delete(token);
    return res.status(401).json({ error: "Session expired" });
  }
  next();
}

const CURRENT_RECS = [
  { title: "Process Automation Initiative", status: "Accepted", stage: "Complete", description: "Automate warehouse operations to reduce manual processing time and errors", impact: "20% efficiency gain", timeline: "Q2 2026", owner: "Jane Smith", targetDate: "Jun 2026", completedDate: "14 Feb 2026" },
  { title: "Cloud Infrastructure Migration", status: "Accepted", stage: "In Progress", description: "Move to cloud-native architecture for improved scalability and cost efficiency", impact: "30% cost reduction", timeline: "Q1-Q3 2026", owner: "David Lee", targetDate: "Sep 2026", completedDate: "" },
  { title: "Real-time Analytics Platform", status: "Accepted", stage: "Complete", description: "Implement advanced analytics for real-time business intelligence and reporting", impact: "Better insights", timeline: "Q3 2026", owner: "Sarah Johnson", targetDate: "Aug 2026", completedDate: "28 Jan 2026" },
  { title: "Supply Chain Optimization", status: "Accepted", stage: "In Progress", description: "Optimize supplier network and logistics for regional operations", impact: "15% cost reduction", timeline: "Q2-Q4 2026", owner: "Michael Brown", targetDate: "Nov 2026", completedDate: "" },
  { title: "Customer Portal Redesign", status: "Rejected", stage: "Complete", description: "Modern UI/UX overhaul of the customer-facing portal", impact: "Better UX", timeline: "Postponed", owner: "Emily Davis", targetDate: "Postponed", completedDate: "5 Mar 2026" },
  { title: "Predictive Maintenance Engine", status: "In review", stage: "Planned", description: "Deploy AI-powered predictive maintenance to reduce unplanned downtime across manufacturing assets", impact: "35% downtime reduction", timeline: "Q3-Q4 2026", owner: "Tom Hargreaves", targetDate: "Dec 2026", completedDate: "" },
  { title: "Workforce Planning Module", status: "Accepted", stage: "Complete", description: "Implement dynamic workforce planning with skills matching and capacity forecasting", impact: "18% labour cost saving", timeline: "Q1-Q2 2026", owner: "Lisa Chen", targetDate: "May 2026", completedDate: "10 Mar 2026" },
  { title: "Sustainability Reporting Dashboard", status: "In review", stage: "In Progress", description: "Build ESG and carbon tracking dashboards aligned with CSRD and IFRS S2 reporting requirements", impact: "Regulatory compliance", timeline: "Q2-Q3 2026", owner: "Rachel Adams", targetDate: "Oct 2026", completedDate: "" },
  { title: "Mobile Field Service App", status: "Accepted", stage: "Complete", description: "Native mobile application for field technicians with offline capability and IoT device integration", impact: "40% faster resolution", timeline: "Q1 2026", owner: "James Carter", targetDate: "Apr 2026", completedDate: "22 Dec 2025" },
  { title: "Invoice Automation & Matching", status: "In review", stage: "Planned", description: "Three-way automated invoice matching with AI-driven exception handling and approval workflows", impact: "60% processing reduction", timeline: "Q4 2026", owner: "Karen Wright", targetDate: "Jan 2027", completedDate: "" },
];

async function refreshRecommendations() {
  try {
    await storage.deleteAllRecommendations();
    for (const rec of CURRENT_RECS) await storage.createRecommendation(rec);
    console.log("[seed] Recommendations refreshed:", CURRENT_RECS.length, "items");
  } catch (e) {
    console.error("[seed] Failed to refresh recommendations:", e);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await refreshRecommendations();

  app.use("/api", (req, res, next) => {
    if (req.path === "/auth/verify" || req.path === "/auth/logout") return next();
    requireAuth(req, res, next);
  });

  app.post("/api/auth/extend", (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Authentication required" });
    }
    const token = authHeader.slice(7);
    const session = activeSessions.get(token);
    if (!session) {
      return res.status(401).json({ error: "Session not found" });
    }
    session.createdAt = Date.now();
    res.json({ success: true });
  });

  app.get("/api/kpi-metrics", async (_req, res) => {
    const metrics = await storage.getKpiMetrics();
    res.json(metrics);
  });

  app.post("/api/kpi-metrics", async (req, res) => {
    const parsed = insertKpiMetricSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const metric = await storage.createKpiMetric(parsed.data);
    res.status(201).json(metric);
  });

  app.patch("/api/kpi-metrics/:id", async (req, res) => {
    const parsed = insertKpiMetricSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const updated = await storage.updateKpiMetric(req.params.id, parsed.data);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.get("/api/recommendations", async (_req, res) => {
    const recs = await storage.getRecommendations();
    res.json(recs);
  });

  app.get("/api/recommendations/:id", async (req, res) => {
    const rec = await storage.getRecommendation(req.params.id);
    if (!rec) return res.status(404).json({ error: "Not found" });
    res.json(rec);
  });

  app.post("/api/recommendations", async (req, res) => {
    const parsed = insertRecommendationSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const rec = await storage.createRecommendation(parsed.data);
    res.status(201).json(rec);
  });

  app.delete("/api/recommendations/:id", async (req, res) => {
    await storage.deleteRecommendation(req.params.id);
    res.status(204).send();
  });

  app.patch("/api/recommendations/:id", async (req, res) => {
    const parsed = insertRecommendationSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const updated = await storage.updateRecommendation(req.params.id, parsed.data);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.get("/api/initiatives", async (_req, res) => {
    const inits = await storage.getInitiatives();
    res.json(inits);
  });

  app.post("/api/initiatives", async (req, res) => {
    const parsed = insertInitiativeSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const init = await storage.createInitiative(parsed.data);
    res.status(201).json(init);
  });

  app.patch("/api/initiatives/:id", async (req, res) => {
    const parsed = insertInitiativeSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const updated = await storage.updateInitiative(req.params.id, parsed.data);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  });

  app.get("/api/products", async (_req, res) => {
    const prods = await storage.getProducts();
    res.json(prods);
  });

  app.post("/api/products", async (req, res) => {
    const parsed = insertProductSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const product = await storage.createProduct(parsed.data);
    res.status(201).json(product);
  });

  app.get("/api/quarterly-metrics", async (_req, res) => {
    const metrics = await storage.getQuarterlyMetrics();
    res.json(metrics);
  });

  app.post("/api/quarterly-metrics", async (req, res) => {
    const parsed = insertQuarterlyMetricSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
    const metric = await storage.createQuarterlyMetric(parsed.data);
    res.status(201).json(metric);
  });

  app.post("/api/auth/verify", (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(clientIp)) {
      return res.status(429).json({ success: false, error: "Too many attempts. Please try again later." });
    }

    const { password } = req.body;
    const portalPassword = process.env.PORTAL_PASSWORD;

    if (!portalPassword || password === portalPassword) {
      const token = generateToken();
      activeSessions.set(token, { createdAt: Date.now() });
      return res.json({ success: true, token });
    }
    return res.status(401).json({ success: false, error: "Invalid password" });
  });

  app.post("/api/auth/logout", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith("Bearer ")) {
      activeSessions.delete(authHeader.slice(7));
    }
    return res.json({ success: true });
  });

  app.post("/api/seed", async (_req, res) => {
    const [existingKpis, existingRecs, existingInits, existingProds, existingQm] = await Promise.all([
      storage.getKpiMetrics(),
      storage.getRecommendations(),
      storage.getInitiatives(),
      storage.getProducts(),
      storage.getQuarterlyMetrics(),
    ]);
    if (existingKpis.length > 0 && existingRecs.length > 0 && existingInits.length > 0 && existingQm.length > 0) {
      if (existingProds.length > 0) {
        await storage.deleteAllProducts();
        const prods = [
          { name: "Field Service Management", description: "End-to-end field service operations with scheduling, dispatch, and mobile workforce enablement", matched: "96%" },
          { name: "Agentic Worker", description: "AI-driven autonomous agents that handle complex workflows and decision-making", matched: "91%" },
          { name: "Connected Worker", description: "Real-time collaboration and connectivity for frontline teams with IoT integration", matched: "89%" },
          { name: "Nexus Black", description: "Enterprise intelligence platform for predictive insights and strategic planning", matched: "93%" },
          { name: "Copperleaf", description: "Asset investment planning and decision analytics for capital-intensive industries", matched: "87%" },
          { name: "Embedded AI", description: "Native AI capabilities built into workflows for automation and smart recommendations", matched: "94%" },
          { name: "Softeon", description: "Warehouse management and fulfilment optimisation with advanced logistics", matched: "85%" },
        ];
        for (const prod of prods) await storage.createProduct(prod);
      }
      return res.json({ message: "Data re-seeded with updated recommendations" });
    }

    const kpis = [
      { label: "Health Score", value: "87%", change: "+5%", trend: "up" },
      { label: "Adoption Rate", value: "72%", change: "+12%", trend: "up" },
      { label: "Active Users", value: "2,847", change: "-3%", trend: "down" },
      { label: "Revenue Impact", value: "$456K", change: "+28%", trend: "up" },
    ];
    for (const kpi of kpis) await storage.createKpiMetric(kpi);

    for (const rec of CURRENT_RECS) await storage.createRecommendation(rec);

    const inits = [
      { name: "ERP Core Module", status: "Completed", size: "XL", startQ: 0, duration: 2 },
      { name: "Analytics Suite", status: "In Progress", size: "L", startQ: 1, duration: 2 },
      { name: "Mobile Platform", status: "Planned", size: "M", startQ: 2, duration: 1 },
      { name: "API Gateway", status: "In Progress", size: "S", startQ: 1, duration: 1 },
      { name: "Data Warehouse", status: "Planned", size: "L", startQ: 2, duration: 2 },
    ];
    for (const init of inits) await storage.createInitiative(init);

    await storage.deleteAllProducts();
    const prods = [
      { name: "Field Service Management", description: "End-to-end field service operations with scheduling, dispatch, and mobile workforce enablement", matched: "96%" },
      { name: "Agentic Worker", description: "AI-driven autonomous agents that handle complex workflows and decision-making", matched: "91%" },
      { name: "Connected Worker", description: "Real-time collaboration and connectivity for frontline teams with IoT integration", matched: "89%" },
      { name: "Nexus Black", description: "Enterprise intelligence platform for predictive insights and strategic planning", matched: "93%" },
      { name: "Copperleaf", description: "Asset investment planning and decision analytics for capital-intensive industries", matched: "87%" },
      { name: "Embedded AI", description: "Native AI capabilities built into workflows for automation and smart recommendations", matched: "94%" },
      { name: "Softeon", description: "Warehouse management and fulfilment optimisation with advanced logistics", matched: "85%" },
    ];
    for (const prod of prods) await storage.createProduct(prod);

    const quarters = [
      { quarter: "Q1 2026", planned: 60, delivered: 40, contracted: 80 },
      { quarter: "Q2 2026", planned: 75, delivered: 65, contracted: 85 },
      { quarter: "Q3 2026", planned: 85, delivered: 70, contracted: 90 },
      { quarter: "Q4 2026", planned: 70, delivered: 45, contracted: 80 },
    ];
    for (const q of quarters) await storage.createQuarterlyMetric(q);

    res.json({ message: "Database seeded successfully" });
  });

  const correctProducts = [
    { name: "Field Service Management", description: "End-to-end field service operations with scheduling, dispatch, and mobile workforce enablement", matched: "96%" },
    { name: "Agentic Worker", description: "AI-driven autonomous agents that handle complex workflows and decision-making", matched: "91%" },
    { name: "Connected Worker", description: "Real-time collaboration and connectivity for frontline teams with IoT integration", matched: "89%" },
    { name: "Nexus Black", description: "Enterprise intelligence platform for predictive insights and strategic planning", matched: "93%" },
    { name: "Copperleaf", description: "Asset investment planning and decision analytics for capital-intensive industries", matched: "87%" },
    { name: "Embedded AI", description: "Native AI capabilities built into workflows for automation and smart recommendations", matched: "94%" },
    { name: "Softeon", description: "Warehouse management and fulfilment optimisation with advanced logistics", matched: "85%" },
  ];
  const existingProds = await storage.getProducts();
  const hasOldProducts = existingProds.some(p => p.name === "IFS Financials" || p.name === "IFS Supply Chain" || p.name === "IFS Maintenance" || p.name === "IFS Planning");
  const missingNewProducts = !existingProds.some(p => p.name === "Field Service Management");
  if (hasOldProducts || missingNewProducts) {
    await storage.deleteAllProducts();
    for (const prod of correctProducts) await storage.createProduct(prod);
  }

  return httpServer;
}
