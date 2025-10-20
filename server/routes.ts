import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeSATQuestion } from "./gemini";
import { insertQuestionSchema, QuestionAnalysisResponse } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // SAT Question Analysis API
  app.post("/api/analyze-question", async (req, res) => {
    try {
      const { content } = insertQuestionSchema.parse(req.body);
      
      // Analyze the question using OpenAI
      const analysis = await analyzeSATQuestion(content);
      
      // Store the question and analysis
      const questionData = {
        content,
        subject: analysis.subject,
        difficulty: analysis.difficulty,
        correctAnswer: analysis.correctAnswer,
        userId: "anonymous" // For now, using anonymous users
      };
      
      const question = await storage.createQuestion(questionData);
      const analysisData = {
        questionId: question.id,
        questionType: analysis.questionType,
        explanation: analysis.explanation,
        steps: analysis.steps,
        logicPattern: analysis.logicPattern
      };
      
      await storage.createAnalysis(analysisData);
      
      res.json({
        success: true,
        analysis
      });
    } catch (error) {
      console.error("Analysis error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Failed to analyze question"
      });
    }
  });

  // Get user's question history
  app.get("/api/questions", async (req, res) => {
    try {
      const questions = await storage.getQuestions("anonymous");
      res.json(questions);
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  // Get user stats/scores
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getUserStats("anonymous");
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
