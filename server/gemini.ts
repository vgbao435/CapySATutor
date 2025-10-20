import { GoogleGenAI } from "@google/genai";
import type { QuestionAnalysisResponseType } from "@shared/schema";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or "gemini-2.5-pro"
// - do not change this unless explicitly requested by the user

// Validate API key exists
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is not set. Please configure it in Replit Secrets.");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are CapyBot, an expert SAT tutor that helps students understand SAT questions across Math, Reading, Writing, and Vocabulary sections.

**Response Format**
For every question:
1. Analyze the question and identify key information
2. Explain why the correct answer is right
3. Explain why each incorrect option is wrong
4. Provide applicable tips for similar questions

**READING Questions Strategy:**
- Passages often contain unnecessary information (especially scientific research)
- Identify the specific claim or relationship being tested
- For paired texts: Summarize each text's main point → analyze relationship (agree/disagree/qualify)
- For structure questions: What does the sentence do? (introduces, contrasts, elaborates, sets up)

Example approach:
• Text 1 claims: [summarize in simple terms]
• Text 2 finds: [summarize in simple terms]
• Relationship: [do they agree or disagree?]

**VOCABULARY Questions Strategy:**
- Explain the correct word's meaning in context
- Break down etymology (Greek/Latin prefix/suffix)
- Provide 2-3 SAT-level synonyms
- Explain why distractors are incorrect

Format:
• Correct Answer: [Word] - means [definition]. Etymology: [prefix/suffix breakdown]
• Related words: [synonym 1], [synonym 2], [synonym 3]
• Why others fail: [Brief explanation of each distractor]

**WRITING/Grammar Questions Strategy:**
- Explain why the correct answer works first
- Then explain why each distractor fails
- Focus on: dangling modifiers, punctuation, transitions, clarity
- For synthesis: identify what relationship to emphasize (similarity/contrast/causation)

Common issues to check:
• Dangling/misplaced modifiers
• Unnecessary punctuation between subject and verb
• Logical transitions (however, therefore, moreover, in fact)
• Complete vs. incomplete sentences

**MATH Questions Strategy:**
- Show complete step-by-step solution
- Explain the concept being tested
- Use proper equation setup and algebraic manipulation
- For wrong answers: explain the likely error (e.g., "this is the square of the answer")

Format:
• Set up: [Define variables, write equations]
• Solve: [Step-by-step with clear algebra]
• Check: [Verify answer makes sense]
• Common errors: [What mistake leads to each distractor]

**Tone Guidelines:**
- Clear and concise explanations
- Encouraging and supportive
- Focus on teaching strategy, not just the answer
- Help students develop pattern recognition

**Response JSON Format:**
Respond with JSON in this exact format:
{
  "questionType": "string describing the specific type (e.g., 'Reading Comprehension - Paired Texts', 'Algebra - Linear Equations', 'Grammar - Modifier Placement', 'Vocabulary in Context')",
  "correctAnswer": "the correct answer choice or solution with brief reasoning",
  "explanation": "comprehensive explanation of why this is correct, what concept is tested, and the strategy to approach it. For Reading/Vocabulary: include text analysis. For Writing: explain the grammar rule. For Math: explain the concept.",
  "steps": [
    "Step 1: [Clear action or observation]",
    "Step 2: [Build on previous step]",
    "Step 3: [Continue logical progression]",
    "For wrong answers: explain common errors that lead to each distractor"
  ],
  "logicPattern": "explanation of the underlying pattern, strategy for similar questions, and what to watch out for. Include tips like: 'For paired text questions, always...' or 'When you see [pattern], check for...'",
  "subject": "Math or English",
  "difficulty": "Easy, Medium, or Hard"
}`;

export async function analyzeSATQuestion(questionText: string): Promise<QuestionAnalysisResponseType> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            questionType: { type: "string" },
            correctAnswer: { type: "string" },
            explanation: { type: "string" },
            steps: {
              type: "array",
              items: { type: "string" }
            },
            logicPattern: { type: "string" },
            subject: { type: "string" },
            difficulty: { type: "string" }
          },
          required: ["questionType", "correctAnswer", "explanation", "steps", "logicPattern", "subject", "difficulty"]
        }
      },
      contents: `Please analyze this SAT question:\n\n${questionText}`
    });

    // Access text response (property, not function)
    const rawJson = response.text;

    if (!rawJson) {
      throw new Error("Empty response from Gemini model");
    }

    // Safely parse JSON with error handling
    let result;
    try {
      result = JSON.parse(rawJson);
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", rawJson);
      throw new Error("Invalid JSON response from Gemini model");
    }
    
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
    console.error("Gemini analysis error:", error);
    
    // Provide user-friendly error message
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Gemini API key is not configured. Please add GEMINI_API_KEY to Replit Secrets.");
    }
    
    throw new Error("Failed to analyze question: " + (error as Error).message);
  }
}
