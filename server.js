
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import path from "path";

dotenv.config({ path: ".env.local" });

const app = express();
const __dirname = path.resolve();

app.use(express.static(path.join(__dirname, "dist")));

// FRONTEND CONNECTION
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176",
    "https://learnwise-ai-learning-assistant-1.onrender.com"
  ]
}));

app.use(express.json());

// SUPABASE DATABASE CONNECTION

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
  console.error("Supabase credentials are missing from .env.local");
  process.exit(1);
}

const supabase = createClient(
  supabaseUrl,
  supabaseSecretKey
);

// GEMINI AI CONNECTION

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY is missing from .env.local");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

const MODEL = "gemini-3.8-flash";

const FALLBACK_MODEL = "gemini-3.5-flash-lite";

async function generateWithFallback(request) {
  const models = [MODEL, FALLBACK_MODEL];
  let lastError;

  for (const model of models) {
    try {
      console.log(`Trying Gemini model: ${model}`);

      return await ai.models.generateContent({
        ...request,
        model
      });

    } catch (error) {
      lastError = error;

      const message = `${error.status || ""} ${error.message || error}`;

      console.error(`Gemini ${model} failed:`, message);

      const temporaryError =
        /503|429|500|UNAVAILABLE|RESOURCE_EXHAUSTED|overloaded/i.test(message);

      if (!temporaryError || model === FALLBACK_MODEL) {
        throw error;
      }

      console.log("Switching to fallback Gemini model...");

      await new Promise(resolve => setTimeout(resolve, 1500));
    }
  }

  throw lastError;
}

// HELPER TO REMOVE MARKDOWN CODE FENCES

function cleanAIResponse(text) {
  return text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "");
}

// STEP 1: AI TUTOR - GIVE FIRST HINT

app.post("/api/tutor", async (req, res) => {
  try {
    const { doubt, topic } = req.body;

    if (!doubt || !doubt.trim()) {
      return res.status(400).json({
        error: "Please enter your Mathematics doubt."
      });
    }

    const response = await generateWithFallback({
      model: MODEL,
      contents: `
You are a friendly Grade 11 CBSE Mathematics tutor.

Topic: ${topic || "Mathematics"}
Student's question: ${doubt}

Give the student one simple guiding hint.
Do not reveal the final answer.
Encourage independent thinking.
Use clear, age-appropriate language.
Do not use emojis.
`
    });

    res.json({
      answer: response.text
    });

  } catch (error) {
    console.error("Tutor error:", error);

    res.status(500).json({
      error: "The AI tutor could not respond. Please try again."
    });
  }
});

// STEP 2: EVALUATE STUDENT ANSWER
// ALSO SAVE LEARNING ANALYTICS IN SUPABASE

app.post("/api/evaluate", async (req, res) => {
  try {
    const {
      topic,
      doubt,
      tutorHint,
      studentAnswer,
      attempt
    } = req.body;

    if (!studentAnswer || !studentAnswer.trim()) {
      return res.status(400).json({
        error: "Please enter your answer."
      });
    }

    const attemptNumber = Number(attempt);

    if (![1, 2, 3].includes(attemptNumber)) {
      return res.status(400).json({
        error: "Invalid attempt number."
      });
    }

    const response = await generateWithFallback({
      model: MODEL,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      },
      contents: `
You are an expert and encouraging Grade 11 CBSE Mathematics tutor.

Your task is to evaluate a student's mathematical answer accurately.

QUESTION:
${doubt}

TOPIC:
${topic || "Mathematics"}

PREVIOUS HINT:
${tutorHint || "No previous hint"}

STUDENT'S ANSWER:
${studentAnswer}

CURRENT ATTEMPT:
${attemptNumber} of 3

MATHEMATICAL EVALUATION INSTRUCTIONS:

1. First solve the original question independently.
2. Work through the mathematical steps before judging the student's answer.
3. Check algebraic expressions, equations, fractions, decimals,
   powers, roots, signs, identities and simplification carefully.
4. Accept mathematically equivalent answers even if they use
   different notation or formatting.
5. For algebra questions, compare the mathematical meaning,
   not just the appearance of the expressions.
6. For multi-step solutions, check the reasoning and calculations.
7. Identify partially correct work and explain what is correct
   and what needs correction.
8. Do not assume an answer is wrong simply because it is written
   differently from your own solution.
9. Never invent missing steps or claim the student has shown
   working that they have not provided.
10. If the question or answer is ambiguous, explain the ambiguity
    rather than guessing.
11. Never mark an incorrect answer as correct.

FEEDBACK RULES:

If the answer is mathematically correct:
- Set status to "correct".
- Explain briefly why it is correct.
- Give a short appreciation message.
- Use one or two suitable emojis.
- Attempt 1: "Yay! You got it right! You're a little superstar!"
- Attempt 2: "Awww, well done! Your effort paid off!"
- Attempt 3: "You did it! You never gave up. So proud of you!"

If incorrect and attempt is 1:
- Set status to "incorrect".
- Explain the mistake gently.
- Give a new guiding hint.
- Do not reveal the final answer.
- Do not use emojis.

If incorrect and attempt is 2:
- Set status to "incorrect".
- Give a stronger, more specific hint.
- Encourage another attempt.
- Do not reveal the final answer.
- Do not use emojis.

If incorrect and attempt is 3:
- Set status to "solution".
- Reveal the correct answer.
- Explain the complete solution step by step.
- Encourage the student to try a similar problem.
- Do not use emojis.

IMPORTANT:
- Evaluate the actual mathematical meaning.
- Accept equivalent correct answers.
- Explain partially correct answers accurately.
- Do not mark correct answers wrong because of formatting.
- Do not falsely praise incorrect answers.

Return ONLY valid JSON in this format:
{
  "status": "correct",
  "feedback": "Your feedback here"
}
`
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty evaluation.");
    }

    const result = JSON.parse(cleanAIResponse(response.text));

    if (
      !["correct", "incorrect", "solution"].includes(result.status) ||
      typeof result.feedback !== "string"
    ) {
      throw new Error("Invalid evaluation response.");
    }

    // SAVE STUDENT ATTEMPT IN SUPABASE

    let trackingSaved = false;

    try {
      const { error } = await supabase
        .from("tutor_attempts")
        .insert([
          {
            topic: topic || "Mathematics",
            attempt_number: attemptNumber,
            status: result.status,
            solved_independently:
              result.status === "correct" &&
              attemptNumber === 1
          }
        ]);

      if (error) {
        throw error;
      }

      trackingSaved = true;

      console.log("Tutor learning attempt saved.");

    } catch (dbError) {
      console.error(
        "Tutor analytics save error:",
        dbError.message
      );
    }

    // SEND FEEDBACK TO STUDENT

    res.json({
      status: result.status,
      feedback: result.feedback,
      trackingSaved
    });

  } catch (error) {
    console.error("Evaluation error:", error);

    res.status(500).json({
      error: "Unable to evaluate your answer. Please try again."
    });
  }
});

// STEP 3: GENERATE 10-QUESTION SMART QUIZ

app.post("/api/quiz", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic || !topic.trim()) {
      return res.status(400).json({
        error: "Please select a Mathematics topic."
      });
    }

    let quiz = null;
    let lastError = null;

    // RETRY QUIZ GENERATION UP TO 3 TIMES

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        console.log(`Quiz generation attempt ${attempt}/3`);

        const response = await ai.models.generateContent({
          model: MODEL,
          config: {
            responseMimeType: "application/json",
            temperature: 0.4
          },
          contents: `
Create exactly 10 multiple-choice questions for Grade 11 CBSE Mathematics.

Selected topic: ${topic}

Rules:
1. Generate exactly 10 questions.
2. Every question must have exactly 4 options.
3. Only one option must be correct.
4. Include easy, medium and difficult questions.
5. Do not repeat questions.
6. Provide a clear explanation for each correct answer.
7. Keep questions suitable for Grade 11 CBSE students.

Return one valid JSON object with this exact structure:

{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explanation of the correct answer",
      "topic": "${topic}"
    }
  ]
}

IMPORTANT:
- Return exactly 10 questions.
- correctAnswer must be an integer: 0, 1, 2 or 3.
- All questions must have exactly four options.
- Do not include Markdown or code fences.
- Return valid JSON only.
`
        });

        if (!response.text) {
          throw new Error("Gemini returned an empty response.");
        }

        const generatedQuiz = JSON.parse(
          cleanAIResponse(response.text)
        );

        // VALIDATE GENERATED QUIZ

        if (
          !Array.isArray(generatedQuiz.questions) ||
          generatedQuiz.questions.length !== 10 ||
          generatedQuiz.questions.some(q =>
            !q.question ||
            !Array.isArray(q.options) ||
            q.options.length !== 4 ||
            !Number.isInteger(q.correctAnswer) ||
            q.correctAnswer < 0 ||
            q.correctAnswer > 3 ||
            !q.explanation ||
            !q.topic
          )
        ) {
          throw new Error("Generated quiz failed validation.");
        }

        quiz = generatedQuiz;
        break;

      } catch (error) {
        lastError = error;

        console.error(
          `Quiz generation attempt ${attempt} failed:`,
          error.message
        );

        if (attempt < 3) {
          const delay = attempt * 2000;

          console.log(
            `Retrying in ${delay / 1000} seconds...`
          );

          await new Promise(resolve =>
            setTimeout(resolve, delay)
          );
        }
      }
    }

    if (!quiz) {
      throw lastError || new Error("Quiz generation failed.");
    }

    console.log("Quiz generated successfully.");

    res.json(quiz);

  } catch (error) {
    console.error("Quiz error:", error.message);

    res.status(503).json({
      error: "Quiz generation is temporarily unavailable. Please try again."
    });
  }
});

// STEP 4: FETCH QUIZ HISTORY FROM SUPABASE

app.get("/api/quiz/history", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
      .select("*")
      .order("attempted_at", { ascending: false });

    if (error) {
      throw error;
    }

    res.json({
      attempts: data
    });

  } catch (error) {
    console.error("Fetch quiz history error:", error.message);

    res.status(500).json({
      error: "Unable to fetch quiz history."
    });
  }
});

// STEP 5: SAVE QUIZ RESULTS TO SUPABASE

app.post("/api/quiz/save", async (req, res) => {
  try {
    const {
      topic,
      totalQuestions,
      correctAnswers,
      scorePercentage
    } = req.body;

    if (
      !topic ||
      !Number.isInteger(totalQuestions) ||
      totalQuestions !== 10 ||
      !Number.isInteger(correctAnswers) ||
      correctAnswers < 0 ||
      correctAnswers > totalQuestions ||
      typeof scorePercentage !== "number" ||
      scorePercentage < 0 ||
      scorePercentage > 100
    ) {
      return res.status(400).json({
        error: "Invalid quiz result data."
      });
    }

    const { data, error } = await supabase
      .from("quiz_attempts")
      .insert([
        {
          topic,
          total_questions: totalQuestions,
          correct_answers: correctAnswers,
          score_percentage: scorePercentage
        }
      ])
      .select();

    if (error) {
      throw error;
    }

    res.status(201).json({
      message: "Quiz result saved successfully.",
      result: data[0]
    });

  } catch (error) {
    console.error("Save quiz error:", error.message);

    res.status(500).json({
      error: "Unable to save quiz result."
    });
  }
});

// STEP 6: FETCH AI TUTOR LEARNING HISTORY

app.get("/api/tutor/history", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tutor_attempts")
      .select("*")
      .order("attempted_at", { ascending: false });

    if (error) {
      throw error;
    }

    res.json({
      attempts: data
    });

  } catch (error) {
    console.error("Fetch tutor history error:", error.message);

    res.status(500).json({
      error: "Unable to fetch tutor learning history."
    });
  }
});

// START BACKEND SERVER

const PORT = process.env.PORT || 3001;

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
