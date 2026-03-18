import {
  type User, type InsertUser,
  type KpiMetric, type InsertKpiMetric,
  type Recommendation, type InsertRecommendation,
  type Initiative, type InsertInitiative,
  type Product, type InsertProduct,
  type QuarterlyMetric, type InsertQuarterlyMetric,
  users, kpiMetrics, recommendations, initiatives, products, quarterlyMetrics,
} from "@shared/schema";
import { drizzle } from "drizzle-orm/neon-serverless";
import { eq } from "drizzle-orm";
import ws from "ws";
import { Pool, neonConfig } from "@neondatabase/serverless";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle({ client: pool });

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getKpiMetrics(): Promise<KpiMetric[]>;
  createKpiMetric(metric: InsertKpiMetric): Promise<KpiMetric>;
  updateKpiMetric(id: string, metric: Partial<InsertKpiMetric>): Promise<KpiMetric | undefined>;

  getRecommendations(): Promise<Recommendation[]>;
  getRecommendation(id: string): Promise<Recommendation | undefined>;
  createRecommendation(rec: InsertRecommendation): Promise<Recommendation>;
  updateRecommendation(id: string, rec: Partial<InsertRecommendation>): Promise<Recommendation | undefined>;
  deleteRecommendation(id: string): Promise<void>;
  deleteAllRecommendations(): Promise<void>;

  getInitiatives(): Promise<Initiative[]>;
  createInitiative(init: InsertInitiative): Promise<Initiative>;
  updateInitiative(id: string, init: Partial<InsertInitiative>): Promise<Initiative | undefined>;

  getProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  getQuarterlyMetrics(): Promise<QuarterlyMetric[]>;
  createQuarterlyMetric(metric: InsertQuarterlyMetric): Promise<QuarterlyMetric>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getKpiMetrics(): Promise<KpiMetric[]> {
    return db.select().from(kpiMetrics);
  }

  async createKpiMetric(metric: InsertKpiMetric): Promise<KpiMetric> {
    const [created] = await db.insert(kpiMetrics).values(metric).returning();
    return created;
  }

  async updateKpiMetric(id: string, metric: Partial<InsertKpiMetric>): Promise<KpiMetric | undefined> {
    const [updated] = await db.update(kpiMetrics).set(metric).where(eq(kpiMetrics.id, id)).returning();
    return updated;
  }

  async getRecommendations(): Promise<Recommendation[]> {
    return db.select().from(recommendations);
  }

  async getRecommendation(id: string): Promise<Recommendation | undefined> {
    const [rec] = await db.select().from(recommendations).where(eq(recommendations.id, id));
    return rec;
  }

  async createRecommendation(rec: InsertRecommendation): Promise<Recommendation> {
    const [created] = await db.insert(recommendations).values(rec).returning();
    return created;
  }

  async updateRecommendation(id: string, rec: Partial<InsertRecommendation>): Promise<Recommendation | undefined> {
    const [updated] = await db.update(recommendations).set(rec).where(eq(recommendations.id, id)).returning();
    return updated;
  }

  async getInitiatives(): Promise<Initiative[]> {
    return db.select().from(initiatives);
  }

  async createInitiative(init: InsertInitiative): Promise<Initiative> {
    const [created] = await db.insert(initiatives).values(init).returning();
    return created;
  }

  async updateInitiative(id: string, init: Partial<InsertInitiative>): Promise<Initiative | undefined> {
    const [updated] = await db.update(initiatives).set(init).where(eq(initiatives.id, id)).returning();
    return updated;
  }

  async deleteRecommendation(id: string): Promise<void> {
    await db.delete(recommendations).where(eq(recommendations.id, id));
  }

  async deleteAllRecommendations(): Promise<void> {
    await db.delete(recommendations);
  }

  async deleteAllProducts(): Promise<void> {
    await db.delete(products);
  }

  async getProducts(): Promise<Product[]> {
    return db.select().from(products);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }

  async getQuarterlyMetrics(): Promise<QuarterlyMetric[]> {
    return db.select().from(quarterlyMetrics);
  }

  async createQuarterlyMetric(metric: InsertQuarterlyMetric): Promise<QuarterlyMetric> {
    const [created] = await db.insert(quarterlyMetrics).values(metric).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
