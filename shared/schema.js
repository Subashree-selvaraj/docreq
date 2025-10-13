import { pgTable, text, varchar, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("student"), // "student" | "admin"
  department: text("department"),
  semester: integer("semester"),
  duesCleared: boolean("dues_cleared").default(true),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = insertUserSchema.extend({
  password: z.string().min(6),
  email: z.string().email(),
  name: z.string().min(2),
});

// Document Requests table
export const requests = pgTable("requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").notNull().references(() => users.id),
  documentType: text("document_type").notNull(),
  reason: text("reason").notNull(),
  requiredDate: text("required_date"),
  status: text("status").notNull().default("Pending"), // "Pending" | "Approved" | "Rejected" | "Completed"
  remarks: text("remarks"),
  issuedDocLink: text("issued_doc_link"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertRequestSchema = createInsertSchema(requests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  studentId: true,
});

export const updateRequestStatusSchema = z.object({
  status: z.enum(["Pending", "Approved", "Rejected", "Completed"]),
  remarks: z.string().optional(),
  issuedDocLink: z.string().optional(),
});
