import { type User, type InsertUser, type Question, type Analysis, type InsertQuestion, type InsertAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createQuestion(question: Omit<InsertQuestion, 'id'> & { userId: string; difficulty?: string; correctAnswer?: string }): Promise<Question>;
  createAnalysis(analysis: Omit<InsertAnalysis, 'id'> & { questionId: string }): Promise<Analysis>;
  getQuestions(userId: string): Promise<Question[]>;
  getUserStats(userId: string): Promise<{ totalQuestions: number; correctAnswers: number; mathScore: number; englishScore: number }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private questions: Map<string, Question>;
  private analyses: Map<string, Analysis>;

  constructor() {
    this.users = new Map();
    this.questions = new Map();
    this.analyses = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createQuestion(questionData: Omit<InsertQuestion, 'id'> & { userId: string; difficulty?: string; correctAnswer?: string }): Promise<Question> {
    const id = randomUUID();
    const question: Question = {
      id,
      content: questionData.content,
      subject: questionData.subject,
      userId: questionData.userId,
      difficulty: (questionData.difficulty === "Easy" || questionData.difficulty === "Medium" || questionData.difficulty === "Hard") ? questionData.difficulty : null,
      correctAnswer: questionData.correctAnswer || null,
      userAnswer: questionData.userAnswer || null,
      isCorrect: null,
      createdAt: new Date(),
    };
    this.questions.set(id, question);
    return question;
  }

  async createAnalysis(analysisData: Omit<InsertAnalysis, 'id'> & { questionId: string }): Promise<Analysis> {
    const id = randomUUID();
    const analysis: Analysis = {
      id,
      questionId: analysisData.questionId,
      questionType: analysisData.questionType || null,
      explanation: analysisData.explanation || null,
      steps: analysisData.steps || null,
      logicPattern: analysisData.logicPattern || null,
      createdAt: new Date(),
    };
    this.analyses.set(id, analysis);
    return analysis;
  }

  async getQuestions(userId: string): Promise<Question[]> {
    return Array.from(this.questions.values())
      .filter((question) => question.userId === userId)
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getUserStats(userId: string): Promise<{ totalQuestions: number; correctAnswers: number; mathScore: number; englishScore: number }> {
    const userQuestions = await this.getQuestions(userId);
    const totalQuestions = userQuestions.length;
    const correctAnswers = userQuestions.filter(q => q.isCorrect === true).length;
    
    const mathQuestions = userQuestions.filter(q => q.subject === 'Math');
    const englishQuestions = userQuestions.filter(q => q.subject === 'English');
    
    // Simple scoring algorithm - base score + performance bonus
    const mathScore = 400 + Math.min(200, mathQuestions.length * 10);
    const englishScore = 400 + Math.min(200, englishQuestions.length * 10);
    
    return {
      totalQuestions,
      correctAnswers,
      mathScore,
      englishScore
    };
  }
}

export const storage = new MemStorage();
