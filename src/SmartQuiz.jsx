
import { useState } from "react";
import { supabase } from "./supabaseClient";

function SmartQuiz() {
  const [topic, setTopic] = useState("Algebra");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [review, setReview] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saveStatus, setSaveStatus] = useState("idle");
  const [mistakeSaveStatus, setMistakeSaveStatus] = useState("idle");

  async function startQuiz() {
    setLoading(true);
    setError("");
    setSaveStatus("idle");
    setMistakeSaveStatus("idle");

    try {
      const response = await fetch("https://learnwise-ai-learning-assistant.onrender.com/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate quiz.");
      }

      setQuestions(data.questions);
      setAnswers({});
      setCurrent(0);
      setReview(false);
      setSubmitted(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function chooseAnswer(optionIndex) {
    setAnswers((previous) => ({
      ...previous,
      [current]: optionIndex,
    }));
  }

  const score = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);

  async function saveQuizResult() {
    setSaveStatus("saving");

    try {
      const response = await fetch("https://learnwise-ai-learning-assistant.onrender.com/api/quiz/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          totalQuestions: 10,
          correctAnswers: score,
          scorePercentage: score * 10,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save quiz result.");
      }

      setSaveStatus("saved");
    } catch (err) {
      console.error("Quiz save error:", err);
      setSaveStatus("failed");
    }
  }

  async function saveMistakes() {
    setMistakeSaveStatus("saving");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Please log in to save your mistakes.");
      }

      const mistakes = questions
        .map((question, index) => {
          const selectedIndex = answers[index];

          if (selectedIndex === question.correctAnswer) {
            return null;
          }

          return {
            user_id: userData.user.id,
            topic,
            question: question.question,
            selected_answer:
              selectedIndex !== undefined
                ? question.options[selectedIndex]
                : "No answer selected",
            correct_answer:
              question.options[question.correctAnswer],
            explanation: question.explanation || "",
            source: "Smart Quiz",
          };
        })
        .filter(Boolean);

      if (mistakes.length === 0) {
        setMistakeSaveStatus("saved");
        return;
      }

      const { error: insertError } = await supabase
        .from("mistake_notebook")
        .insert(mistakes);

      if (insertError) {
        throw insertError;
      }

      setMistakeSaveStatus("saved");
    } catch (err) {
      console.error("Mistake Notebook save error:", err);
      setMistakeSaveStatus("failed");
    }
  }

  async function submitQuiz() {
    if (submitted) return;

    setSubmitted(true);
    setReview(false);

    await Promise.all([
      saveQuizResult(),
      saveMistakes(),
    ]);
  }

  return (
    <section
      style={{
        background: "white",
        padding: "28px",
        borderRadius: "12px",
        marginTop: "30px",
        boxShadow: "0 2px 10px #00000010",
      }}
    >
      <h2>Smart Quiz</h2>
      <p>Test your understanding with 10 questions.</p>

      <label>Select a topic</label>

      <select
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        disabled={questions.length > 0 && !submitted}
        style={{
          display: "block",
          padding: "10px",
          margin: "12px 0",
        }}
      >
        <option>Algebra</option>
        <option>Trigonometry</option>
        <option>Calculus</option>
        <option>Statistics</option>
        <option>Sets</option>
      </select>

      <button onClick={startQuiz} disabled={loading}>
        {loading ? "Generating quiz..." : "Start Smart Quiz"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {questions.length > 0 && !submitted && !review && (
        <div style={{ marginTop: "25px" }}>
          <h3>Question {current + 1} of 10</h3>

          <div
            style={{
              background: "#e5e7eb",
              height: "8px",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                background: "#2563eb",
                height: "8px",
                width: `${((current + 1) / 10) * 100}%`,
                borderRadius: "10px",
              }}
            />
          </div>

          <h3>{questions[current].question}</h3>

          {questions[current].options.map((option, index) => (
            <button
              key={index}
              onClick={() => chooseAnswer(index)}
              style={{
                display: "block",
                width: "100%",
                padding: "14px",
                margin: "10px 0",
                textAlign: "left",
                borderRadius: "8px",
                border:
                  answers[current] === index
                    ? "2px solid #2563eb"
                    : "1px solid #ccc",
                background:
                  answers[current] === index ? "#dbeafe" : "white",
                color: "#111827",
                cursor: "pointer",
              }}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            <button
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
            >
              Previous
            </button>

            <button
              onClick={() => {
                if (current === 9) {
                  setReview(true);
                } else {
                  setCurrent(current + 1);
                }
              }}
            >
              {current === 9 ? "Review Answers" : "Next"}
            </button>

            <button
              onClick={() => {
                if (current === 9) {
                  setReview(true);
                } else {
                  setCurrent(current + 1);
                }
              }}
              style={{
                background: "#f3f4f6",
                color: "#111827",
              }}
            >
              Skip
            </button>
          </div>
        </div>
      )}

      {review && !submitted && (
        <div style={{ marginTop: "25px" }}>
          <h3>Review Your Answers</h3>

          <p>Answered: {Object.keys(answers).length} / 10</p>

          <p>Unanswered: {10 - Object.keys(answers).length}</p>

          {questions.map((question, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrent(index);
                setReview(false);
              }}
              style={{
                margin: "5px",
                padding: "10px",
                background:
                  answers[index] !== undefined ? "#dcfce7" : "#fee2e2",
                color: "#111827",
              }}
            >
              Q{index + 1}{" "}
              {answers[index] !== undefined ? "Answered" : "Skipped"}
            </button>
          ))}

          <p>You can revisit any question and change your answer.</p>

          <button
            onClick={submitQuiz}
            disabled={Object.keys(answers).length !== 10}
          >
            Submit Final Quiz
          </button>

          {Object.keys(answers).length !== 10 && (
            <p style={{ color: "#b45309" }}>
              Please answer all 10 questions before submitting.
            </p>
          )}
        </div>
      )}

      {submitted && (
        <div style={{ marginTop: "25px" }}>
          <h2>Quiz Results</h2>

          <h3>Score: {score} / 10</h3>

          <h3>Percentage: {score * 10}%</h3>

          {saveStatus === "saving" && (
            <p>Saving your quiz result...</p>
          )}

          {saveStatus === "saved" && (
            <p style={{ color: "green" }}>
              Quiz result saved successfully!
            </p>
          )}

          {saveStatus === "failed" && (
            <div>
              <p style={{ color: "red" }}>
                Unable to save your result.
              </p>

              <button onClick={saveQuizResult}>
                Retry Saving Quiz Result
              </button>
            </div>
          )}

          {mistakeSaveStatus === "saving" && (
            <p>Saving incorrect answers to your Mistake Notebook...</p>
          )}

          {mistakeSaveStatus === "saved" && (
            <p style={{ color: "green" }}>
              Mistake Notebook updated successfully!
            </p>
          )}

          {mistakeSaveStatus === "failed" && (
            <div>
              <p style={{ color: "red" }}>
                Unable to save your mistakes.
              </p>

              <button onClick={saveMistakes}>
                Retry Saving Mistakes
              </button>
            </div>
          )}

          {questions.map((question, index) => (
            <div
              key={index}
              style={{
                borderTop: "1px solid #ddd",
                padding: "15px 0",
              }}
            >
              <strong>
                Question {index + 1}: {question.question}
              </strong>

              <p>Your answer: {question.options[answers[index]]}</p>

              <p>
                Correct answer: {question.options[question.correctAnswer]}
              </p>

              <p>Explanation: {question.explanation}</p>
            </div>
          ))}

          <button onClick={startQuiz}>
            Try Another Quiz
          </button>
        </div>
      )}
    </section>
  );
}

export default SmartQuiz;
