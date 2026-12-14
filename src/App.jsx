import MistakeNotebook from "./MistakeNotebook";
import { useEffect, useState } from "react";
import SmartQuiz from "./SmartQuiz";
import ProgressDashboard from "./ProgressDashboard";
import ResetPassword from "./ResetPassword";
import FormulaLibrary from "./FormulaLibrary";
import { supabase } from "./supabaseClient";
import "./App.css";

function AuthScreen({ onClose }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const showMessage = (text, error = false) => {
    setMessage(text);
    setIsError(error);
  };

  const handleEmailAuth = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      showMessage("Please enter your email and password.", true);
      return;
    }

    if (password.length < 6) {
      showMessage("Your password must contain at least 6 characters.", true);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        if (data.session) {
          showMessage("Your account has been created. Welcome to Learnwise!");
        } else {
          showMessage(
            "Account created. Please check your email and confirm your address before signing in."
          );
          setMode("login");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;
      }
    } catch (error) {
      showMessage(
        error.message || "Authentication failed. Please try again.",
        true
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      showMessage("Please enter your email address first.", true);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) throw error;

      showMessage("Password reset link sent. Please check your email.");
    } catch (error) {
      showMessage(
        error.message || "Unable to send the reset link.",
        true
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });

      if (error) throw error;
    } catch (error) {
      showMessage(
        error.message || "Google sign-in could not be started.",
        true
      );
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(20, 16, 38, 0.62)",
        display: "grid",
        placeItems: "center",
        padding: 18,
        overflowY: "auto",
      }}
    >
      <section
        className="lw-auth-card"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 440,
          background: "#ffffff",
          borderRadius: 22,
          padding: 32,
          boxSizing: "border-box",
          boxShadow: "0 24px 80px rgba(0,0,0,.2)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in"
          style={{
            position: "absolute",
            right: 16,
            top: 12,
            border: 0,
            background: "transparent",
            fontSize: 28,
            cursor: "pointer",
            color: "#777",
          }}
        >
          ×
        </button>

        <div className="lw-auth-brand">
          <div className="lw-auth-brand-mark">L</div>
          <span>Learnwise</span>
        </div>

        <p className="lw-auth-eyebrow">
          YOUR PERSONAL LEARNING SPACE
        </p>

        <h1>
          {mode === "signup"
            ? "Create your account"
            : "Welcome to Learnwise"}
        </h1>

        <p className="lw-auth-description">
          {mode === "signup"
            ? "Create your student account to begin learning with Learnwise."
            : "Sign in to your account"}
        </p>

        <button
          type="button"
          className="lw-google-button"
          onClick={handleGoogleSignIn}
          disabled={loading}
        >
          <span className="lw-google-g" aria-hidden="true">
            G
          </span>
          Continue with Google
        </button>

        <div className="lw-auth-divider">
          <span>or continue with email</span>
        </div>

        <form onSubmit={handleEmailAuth} className="lw-auth-form">
          <label htmlFor="auth-email">EMAIL ADDRESS</label>

          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="auth-password">PASSWORD</label>

          <input
            id="auth-password"
            type="password"
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />

          {mode === "login" && (
            <div
              style={{
                textAlign: "right",
                margin: "10px 0 16px",
              }}
            >
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={loading}
                style={{
                  display: "inline-block",
                  background: "transparent",
                  border: "none",
                  color: "#7155dc",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            className="lw-auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : mode === "signup"
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        {message && (
          <p
            className={`lw-auth-message ${isError ? "error" : "success"}`}
            role="status"
          >
            {message}
          </p>
        )}

        <p className="lw-auth-switch">
          {mode === "signup"
            ? "Already have an account?"
            : "New to Learnwise?"}{" "}

          <button
            type="button"
            onClick={() => {
              setMode(mode === "signup" ? "login" : "signup");
              setMessage("");
            }}
            disabled={loading}
          >
            {mode === "signup" ? "Sign in" : "Create an account"}
          </button>
        </p>
      </section>

      <p className="lw-auth-footer">
        Learnwise · Grade 11 CBSE Mathematics
      </p>
    </div>
  );
}

function LandingScreen({ onStart, onSignIn }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#faf9ff",
        color: "#202033",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <header
        style={{
          height: 78,
          padding: "0 7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#fff",
          borderBottom: "1px solid #eeecf5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            fontSize: 23,
            fontWeight: 750,
          }}
        >
          <span
            style={{
              background: "#7155dc",
              color: "white",
              width: 39,
              height: 39,
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
            }}
          >
            L
          </span>
          Learnwise
        </div>

        <button
          onClick={onSignIn}
          style={{
            background: "white",
            border: "1px solid #ddd7f0",
            padding: "11px 22px",
            borderRadius: 10,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      </header>

      <main
        style={{
          maxWidth: 1200,
          minHeight: "calc(100vh - 78px)",
          margin: "auto",
          padding: "65px 7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
          flexWrap: "wrap",
          boxSizing: "border-box",
        }}
      >
        <section style={{ flex: "1 1 420px" }}>
          <div
            style={{
              color: "#7155dc",
              background: "#eeeaff",
              display: "inline-block",
              padding: "9px 14px",
              borderRadius: 30,
              fontSize: 11,
              fontWeight: 750,
              letterSpacing: 1.3,
            }}
          >
            YOUR PERSONAL LEARNING SPACE
          </div>

          <h1
            style={{
              fontSize: "clamp(48px, 7vw, 76px)",
              lineHeight: 1.08,
              letterSpacing: -2,
              margin: "24px 0",
              color: "#171525",
            }}
          >
            Think Better.
            <br />
            <span style={{ color: "#7155dc" }}>
              Learn Better.
            </span>
          </h1>

          <button
            onClick={onStart}
            style={{
              background: "#7155dc",
              color: "white",
              border: 0,
              borderRadius: 11,
              padding: "16px 25px",
              fontSize: 15,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            Start Learning →
          </button>
        </section>

        <section
          style={{
            flex: "1 1 340px",
            minHeight: 350,
            display: "grid",
            placeItems: "center",
            position: "relative",
            background: "radial-gradient(circle, #eee9ff 0%, #faf9ff 70%)",
            borderRadius: 32,
          }}
        >
          <div
            style={{
              background: "white",
              border: "1px solid #eeeaf7",
              borderRadius: 22,
              padding: 32,
              width: "min(340px, 82%)",
              boxShadow: "0 20px 60px #48358b15",
            }}
          >
            <div
              style={{
                color: "#858096",
                fontSize: 11,
                fontWeight: 750,
                letterSpacing: 1.4,
              }}
            >
              LEARNWISE
            </div>

            <div
              style={{
                width: 65,
                height: 65,
                marginTop: 32,
                background: "#eeeaff",
                color: "#7155dc",
                borderRadius: 18,
                display: "grid",
                placeItems: "center",
                fontSize: 32,
              }}
            >
              ✦
            </div>

            <h2
              style={{
                fontSize: 24,
                lineHeight: 1.3,
                color: "#252238",
              }}
            >
              Your next learning journey starts here.
            </h2>

            <p style={{ color: "#858096" }}>
              Explore. Practice. Improve.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);

  const [activeTab, setActiveTab] = useState("tutor");
  const [topic, setTopic] = useState("Mathematics");
  const [question, setQuestion] = useState("");
  const [hint, setHint] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [attemptNumber, setAttemptNumber] = useState(0);
  const [evaluationStatus, setEvaluationStatus] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error(
          "Could not load the authentication session:",
          error.message
        );
      }

      setSession(data?.session ?? null);
      setAuthLoading(false);
    };

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Show the password reset page on its dedicated URL.
  const isResetPasswordPage =
    window.location.pathname === "/reset-password";

  if (isResetPasswordPage) {
    return <ResetPassword />;
  }

  const handleSignOut = async () => {
    setSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setFeedback(error.message || "Unable to sign out. Please try again.");
      setSigningOut(false);
      return;
    }

    setActiveTab("tutor");
    setQuestion("");
    setHint("");
    setAnswer("");
    setFeedback("");
    setAttemptNumber(0);
    setEvaluationStatus("");
    setSigningOut(false);
  };

  const getHint = async () => {
    if (!question.trim()) {
      setFeedback("Please enter your question first.");
      return;
    }

    setLoading(true);
    setFeedback("");
    setHint("");
    setAnswer("");
    setAttemptNumber(0);
    setEvaluationStatus("");

    try {
      const response = await fetch("https://learnwise-ai-learning-assistant.onrender.com/api/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          doubt: question,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a guiding hint.");
      }

      setHint(data.answer || "");
    } catch (error) {
      setFeedback(error.message || "Unable to connect to the AI tutor.");
    } finally {
      setLoading(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!answer.trim()) {
      setFeedback("Please enter your answer first.");
      return;
    }

    if (attemptNumber >= 3) {
      setFeedback(
        "You have completed all three attempts. Please try another question."
      );
      return;
    }

    setLoading(true);
    setFeedback("");

    const nextAttempt = attemptNumber + 1;

    try {
      const response = await fetch("https://learnwise-ai-learning-assistant.onrender.com/api/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          doubt: question,
          tutorHint: hint,
          studentAnswer: answer,
          attempt: nextAttempt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to evaluate your answer.");
      }

      setAttemptNumber(nextAttempt);
      setEvaluationStatus(data.status || "");
      setFeedback(data.feedback || "Your answer has been evaluated.");

      if (data.status === "correct" || data.status === "solution") {
        setAnswer("");
      }
    } catch (error) {
      setFeedback(
        error.message || "Unable to connect to the evaluation service."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetTutor = () => {
    setQuestion("");
    setHint("");
    setAnswer("");
    setFeedback("");
    setAttemptNumber(0);
    setEvaluationStatus("");
  };

  if (authLoading) {
    return (
      <main className="lw-auth-page">
        <div className="lw-auth-loading">
          Loading your Learnwise account...
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <>
        <LandingScreen
          onStart={() => setShowAuth(true)}
          onSignIn={() => setShowAuth(true)}
        />

        {showAuth && (
          <AuthScreen onClose={() => setShowAuth(false)} />
        )}
      </>
    );
  }

  const studentEmail = session.user?.email || "Student";
  const studentInitial = studentEmail.charAt(0).toUpperCase();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">L</div>
          <span>Learnwise</span>
        </div>

        <p className="sidebar-label">LEARNING SPACE</p>

        <button
          className={`nav-item ${activeTab === "tutor" ? "active" : ""}`}
          onClick={() => setActiveTab("tutor")}
        >
          <span>✦</span>AI Tutor
        </button>

        <button
          className={`nav-item ${activeTab === "quiz" ? "active" : ""}`}
          onClick={() => setActiveTab("quiz")}
        >
          <span>▤</span>Smart Quiz
        </button>

        <button
          className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          <span>▥</span>My Progress
        </button>

        <button
          className={`nav-item ${activeTab === "formulas" ? "active" : ""}`}
          onClick={() => setActiveTab("formulas")}
        >
          <span>∑</span>Formula Intelligence
        </button>
        <button
  className={`nav-item ${activeTab === "mistakes" ? "active" : ""}`}
  onClick={() => setActiveTab("mistakes")}
>
  <span>📒</span> Mistake Notebook
</button>

        <div className="sidebar-bottom">
          <div className="student-avatar">{studentInitial}</div>

          <div className="student-account">
            <strong>{studentEmail}</strong>
            <small>Grade 11 · CBSE</small>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <p className="topbar-eyebrow">
              YOUR PERSONAL LEARNING SPACE
            </p>

            <h2>
              {activeTab === "tutor" && "AI Learning Tutor"}
              {activeTab === "quiz" && "Smart Quiz"}
              {activeTab === "dashboard" && "My Learning Progress"}
              {activeTab === "formulas" && "Formula Intelligence Lab"}
              {activeTab === "mistakes" && "Mistake Notebook"}
            </h2>
          </div>

          <div className="topbar-actions">
            <div className="grade-pill">
              Grade 11 · Mathematics
            </div>

            <button
              type="button"
              className="lw-signout-button"
              onClick={handleSignOut}
              disabled={signingOut}
            >
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </header>

        <section className="content-area">
          {activeTab === "tutor" && (
            <div className="tutor-page">
              <div className="welcome-section">
                <span className="welcome-tag">
                  YOUR AI LEARNING COACH
                </span>

                <h1>
                  Understand concepts.
                  <br />
                  Build confidence.
                </h1>

                <p>
                  Ask a question, explore guided hints, and learn how to
                  solve problems step by step.
                </p>
              </div>

              <div className="tutor-card">
                <div className="card-heading">
                  <div className="heading-icon">✦</div>

                  <div>
                    <h3>What are you working on?</h3>
                    <p>
                      Your tutor will guide you instead of simply giving
                      the answer.
                    </p>
                  </div>
                </div>

                <label htmlFor="topic">SUBJECT / TOPIC</label>

                <select
                  id="topic"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Algebra">Algebra</option>
                  <option value="Trigonometry">Trigonometry</option>
                  <option value="Calculus">Calculus</option>
                  <option value="Probability">Probability</option>
                </select>

                <label htmlFor="question">YOUR QUESTION</label>

                <textarea
                  id="question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Type your doubt here... For example: How do I solve a quadratic equation?"
                  rows="4"
                />

                <div className="tutor-actions">
                  <button
                    className="primary-button"
                    onClick={getHint}
                    disabled={loading}
                  >
                    {loading ? "Thinking..." : "Get a guiding hint →"}
                  </button>

                  <button
                    className="secondary-button"
                    onClick={resetTutor}
                    disabled={loading}
                  >
                    Clear
                  </button>
                </div>

                {hint && (
                  <div className="hint-panel">
                    <span className="result-label">
                      YOUR GUIDING HINT
                    </span>

                    <p>{hint}</p>

                    {evaluationStatus !== "correct" &&
                      evaluationStatus !== "solution" &&
                      attemptNumber < 3 && (
                        <>
                          <label htmlFor="answer">
                            YOUR ATTEMPT ({attemptNumber + 1} OF 3)
                          </label>

                          <textarea
                            id="answer"
                            value={answer}
                            onChange={(event) => setAnswer(event.target.value)}
                            placeholder="Explain your approach or enter your answer..."
                            rows="3"
                          />

                          <button
                            className="primary-button"
                            onClick={evaluateAnswer}
                            disabled={loading}
                          >
                            {loading
                              ? "Evaluating..."
                              : "Submit my attempt →"}
                          </button>
                        </>
                      )}

                    {attemptNumber >= 3 && (
                      <p>You have completed all three attempts.</p>
                    )}
                  </div>
                )}

                {feedback && (
                  <div className="feedback-panel">
                    {feedback}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "quiz" && (
            <div className="quiz-wrap">
              <SmartQuiz />
            </div>
          )}

          {activeTab === "dashboard" && (
            <div className="dashboard-wrap">
              <ProgressDashboard />
            </div>
          )}

          {activeTab === "formulas" && (
            <div className="dashboard-wrap">
              <FormulaLibrary />
            </div>
          )}
          {activeTab === "mistakes" && (
  <div className="dashboard-wrap">
    <MistakeNotebook />
  </div>
)}
        </section>
      </main>

      <nav className="mobile-nav">
        <button
          className={activeTab === "tutor" ? "active" : ""}
          onClick={() => setActiveTab("tutor")}
        >
          ✦<span>Tutor</span>
        </button>

        <button
          className={activeTab === "quiz" ? "active" : ""}
          onClick={() => setActiveTab("quiz")}
        >
          ▤<span>Quiz</span>
        </button>

        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          ▥<span>Progress</span>
        </button>

        <button
          className={activeTab === "formulas" ? "active" : ""}
          onClick={() => setActiveTab("formulas")}
        >
          ∑<span>Formulas</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
