import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const questions = pgTable("questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  content: text("content").notNull(),
  subject: varchar("subject", { enum: ["Math", "English"] }).notNull(),
  difficulty: varchar("difficulty", { enum: ["Easy", "Medium", "Hard"] }),
  correctAnswer: text("correct_answer"),
  userAnswer: text("user_answer"),
  isCorrect: boolean("is_correct"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analyses = pgTable("analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  questionId: varchar("question_id").references(() => questions.id),
  questionType: text("question_type"),
  explanation: text("explanation"),
  steps: text("steps").array(),
  logicPattern: text("logic_pattern"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertQuestionSchema = createInsertSchema(questions).pick({
  content: true,
  subject: true,
  userAnswer: true,
});

export const insertAnalysisSchema = createInsertSchema(analyses).pick({
  questionType: true,
  explanation: true,
  steps: true,
  logicPattern: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Question = typeof questions.$inferSelect;
export type Analysis = typeof analyses.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;

// API Response types
export const QuestionAnalysisResponse = z.object({
  questionType: z.string(),
  correctAnswer: z.string(),
  explanation: z.string(),
  steps: z.array(z.string()),
  logicPattern: z.string(),
  subject: z.enum(["Math", "English"]),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
});

export type QuestionAnalysisResponseType = z.infer<typeof QuestionAnalysisResponse>;