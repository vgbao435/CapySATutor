import OpenAI from "openai";
import type { QuestionAnalysisResponseType } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function analyzeSATQuestion(questionText: string): Promise<QuestionAnalysisResponseType> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: `You are CapyBot, an expert SAT tutor. Analyze the given SAT question and provide a comprehensive breakdown. 

          Respond with JSON in this exact format:
          {
            "questionType": "string describing the type of question (e.g., 'Reading Comprehension', 'Algebra', 'Geometry', etc.)",
            "correctAnswer": "the correct answer choice or solution",
            "explanation": "detailed explanation of why this is the correct answer",
            "steps": ["array of step-by-step reasoning", "each step as a separate string"],
            "logicPattern": "explanation of the underlying logic pattern or strategy for solving this type of question",
            "subject": "Math or English",
            "difficulty": "Easy, Medium, or Hard"
          }`
        },
        {
          role: "user",
          content: `Please analyze this SAT question:\n\n${questionText}`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    // Validate and ensure proper format
    return {
      questionType: result.questionType || "General SAT Question",
      correctAnswer: result.correctAnswer || "Unable to determine",
      explanation: result.explanation || "Analysis not available",
      steps: Array.isArray(result.steps) ? result.steps : ["Analysis steps not available"],
      logicPattern: result.logicPattern || "Pattern analysis not available",
      subject: (result.subject === "Math" || result.subject === "English") ? result.subject : "English",
      difficulty: (result.difficulty === "Easy" || result.difficulty === "Medium" || result.difficulty === "Hard") ? result.difficulty : "Medium"
    };
  } catch (error) {
    console.error("OpenAI analysis error:", error);
    throw new Error("Failed to analyze question: " + (error as Error).message);
  }
}