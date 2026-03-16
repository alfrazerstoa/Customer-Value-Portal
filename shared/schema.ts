import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const kpiMetrics = pgTable("kpi_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  label: text("label").notNull(),
  value: text("value").notNull(),
  change: text("change").notNull(),
  trend: text("trend").notNull(),
});

export const recommendations = pgTable("recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  status: text("status").notNull(),
  stage: text("stage").notNull(),
  description: text("description").notNull(),
  impact: text("impact").notNull(),
  timeline: text("timeline").notNull(),
  owner: text("owner").notNull(),
  targetDate: text("target_date").default(""),
  completedDate: text("completed_date").default(""),
});

export const initiatives = pgTable("initiatives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").default(""),
  status: text("status").notNull(),
  size: text("size").notNull(),
  startQ: integer("start_q").notNull(),
  duration: integer("duration").notNull(),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  matched: text("matched").notNull(),
});

export const quarterlyMetrics = pgTable("quarterly_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  quarter: text("quarter").notNull(),
  planned: integer("planned").notNull(),
  delivered: integer("delivered").notNull(),
  contracted: integer("contracted").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({ username: true, password: true });
export const insertKpiMetricSchema = createInsertSchema(kpiMetrics).omit({ id: true });
export const insertRecommendationSchema = createInsertSchema(recommendations).omit({ id: true });
export const insertInitiativeSchema = createInsertSchema(initiatives).omit({ id: true });
export const insertProductSchema = createInsertSchema(products).omit({ id: true });
export const insertQuarterlyMetricSchema = createInsertSchema(quarterlyMetrics).omit({ id: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type KpiMetric = typeof kpiMetrics.$inferSelect;
export type InsertKpiMetric = z.infer<typeof insertKpiMetricSchema>;
export type Recommendation = typeof recommendations.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;
export type Initiative = typeof initiatives.$inferSelect;
export type InsertInitiative = z.infer<typeof insertInitiativeSchema>;
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type QuarterlyMetric = typeof quarterlyMetrics.$inferSelect;
export type InsertQuarterlyMetric = z.infer<typeof insertQuarterlyMetricSchema>;
