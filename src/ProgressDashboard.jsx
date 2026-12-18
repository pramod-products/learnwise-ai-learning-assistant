import "./ProgressDashboard.css";
import { useEffect, useState } from "react";

function ProgressDashboard() {
  const [attempts, setAttempts] = useState([]);
  const [tutorAttempts, setTutorAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHistory() {
      try {
        const [quizResponse, tutorResponse] = await Promise.all([
          fetch("https://learnwise-ai-learning-assistant.onrender.com/api/quiz/history"),
          fetch("https://learnwise-ai-learning-assistant.onrender.com/api/tutor/history")
        ]);

        if (!quizResponse.ok) {
          throw new Error("Unable to load quiz history.");
        }

        if (!tutorResponse.ok) {
          throw new Error("Unable to load AI Tutor history.");
        }

        const quizResult = await quizResponse.json();
        const tutorResult = await tutorResponse.json();

        setAttempts(quizResult.attempts || []);
        setTutorAttempts(tutorResult.attempts || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  const totalTutorAttempts = tutorAttempts.length;

  const tutorSuccesses = tutorAttempts.filter(
    (item) => item.status === "correct"
  ).length;

  const firstAttemptSuccesses = tutorAttempts.filter(
    (item) =>
      item.status === "correct" &&
      Number(item.attempt_number) === 1
  ).length;

  const firstAttemptSuccessRate = totalTutorAttempts
    ? Math.round((firstAttemptSuccesses / totalTutorAttempts) * 100)
    : 0;

  const tutorTopicMap = {};

  tutorAttempts.forEach((item) => {
    const topic = item.topic || "Mathematics";

    if (!tutorTopicMap[topic]) {
      tutorTopicMap[topic] = { attempts: 0, successes: 0 };
    }

    tutorTopicMap[topic].attempts += 1;

    if (item.status === "correct") {
      tutorTopicMap[topic].successes += 1;
    }
  });

  const tutorTopicPerformance = Object.entries(tutorTopicMap)
    .map(([topic, data]) => ({
      topic,
      attempts: data.attempts,
      successes: data.successes,
      successRate: Math.round((data.successes / data.attempts) * 100)
    }))
    .sort((a, b) => b.successRate - a.successRate);

  const recentTutorAttempts = [...tutorAttempts]
    .sort((a, b) => new Date(b.attempted_at) - new Date(a.attempted_at))
    .slice(0, 8);

  const totalQuizzes = attempts.length;

  const totalQuestions = attempts.reduce(
    (sum, item) => sum + Number(item.total_questions), 0
  );

  const correctAnswers = attempts.reduce(
    (sum, item) => sum + Number(item.correct_answers), 0
  );

  const incorrectAnswers = totalQuestions - correctAnswers;

  const averageScore = totalQuizzes
    ? Math.round(
        attempts.reduce(
          (sum, item) => sum + Number(item.score_percentage), 0
        ) / totalQuizzes
      )
    : 0;

  const bestScore = totalQuizzes
    ? Math.max(...attempts.map(
        (item) => Number(item.score_percentage)
      ))
    : 0;

  const chronological = [...attempts].sort(
    (a, b) => new Date(a.attempted_at) - new Date(b.attempted_at)
  );

  const topicMap = {};

  attempts.forEach((item) => {
    const topic = item.topic;

    if (!topicMap[topic]) {
      topicMap[topic] = { total: 0, count: 0 };
    }

    topicMap[topic].total += Number(item.score_percentage);
    topicMap[topic].count += 1;
  });

  const topicPerformance = Object.entries(topicMap)
    .map(([topic, data]) => ({
      topic,
      average: Math.round(data.total / data.count),
      count: data.count
    }))
    .sort((a, b) => b.average - a.average);

  const strongestTopic = topicPerformance[0];
  const weakestTopic = topicPerformance.length
    ? topicPerformance[topicPerformance.length - 1]
    : null;

  const firstScore = chronological.length
    ? Number(chronological[0].score_percentage)
    : 0;

  const latestScore = chronological.length
    ? Number(chronological[chronological.length - 1].score_percentage)
    : 0;

  const scoreChange = latestScore - firstScore;

  const chartPoints = chronological.map((item, index) => {
    const x = chronological.length === 1
      ? 300
      : 40 + index * (520 / (chronological.length - 1));

    const y = 180 - Number(item.score_percentage) * 1.5;

    return { x, y, score: Number(item.score_percentage) };
  });

  const linePoints = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short"
    });

  if (loading) {
    return <div style={styles.message}>Loading your analytics...</div>;
  }

  if (error) {
    return <div style={styles.message}>Error: {error}</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.heading}>Learning Analytics</h1>
          <p style={styles.subtitle}>
            Understand your performance and improve your learning.
          </p>
        </div>
        <div style={styles.studentBadge}>Student Dashboard</div>
      </div>

      <div style={styles.cards}>
        <MetricCard label="Quizzes Attempted" value={totalQuizzes} />
        <MetricCard label="Average Score" value={`${averageScore}%`} />
        <MetricCard label="Best Score" value={`${bestScore}%`} />
        <MetricCard label="Questions Answered" value={totalQuestions} />
      </div>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>AI Tutor Learning Analytics</h2>
        <p style={styles.subtitle}>
          Track evaluated answers and learning progress from your AI Tutor sessions.
        </p>

        <div style={styles.cards}>
          <MetricCard label="Tutor Attempts" value={totalTutorAttempts} />
          <MetricCard label="Correct Solutions" value={tutorSuccesses} />
          <MetricCard
            label="First-Attempt Successes"
            value={firstAttemptSuccesses}
          />
          <MetricCard
            label="First-Attempt Success Rate"
            value={`${firstAttemptSuccessRate}%`}
          />
        </div>

        {totalTutorAttempts === 0 ? (
          <p style={styles.subtitle}>
            Complete an AI Tutor answer evaluation to see your learning analytics here.
          </p>
        ) : (
          <>
            <h3 style={styles.subheading}>Topic-wise AI Tutor Performance</h3>
            {tutorTopicPerformance.map((item) => (
              <div key={item.topic} style={styles.topicRow}>
                <div style={styles.topicInfo}>
                  <strong>{item.topic}</strong>
                  <span>{item.attempts} evaluated answer(s)</span>
                </div>
                <div style={styles.progressBackground}>
                  <div
                    style={{
                      ...styles.progressFill,
                      width: `${item.successRate}%`
                    }}
                  />
                </div>
                <strong>{item.successRate}%</strong>
              </div>
            ))}

            <h3 style={styles.subheading}>Recent AI Tutor Activity</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.cell}>Topic</th>
                    <th style={styles.cell}>Attempt</th>
                    <th style={styles.cell}>Result</th>
                    <th style={styles.cell}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTutorAttempts.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.cell}>{item.topic}</td>
                      <td style={styles.cell}>{item.attempt_number} of 3</td>
                      <td style={styles.cell}>
                        {item.status === "correct"
                          ? "Correct"
                          : item.status === "solution"
                          ? "Solution shown"
                          : "Needs another attempt"}
                      </td>
                      <td style={styles.cell}>
                        {item.attempted_at
                          ? formatDate(item.attempted_at)
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {totalQuizzes === 0 ? (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Your analytics will appear here</h2>
          <p>Complete your first Smart Quiz to start tracking your learning progress.</p>
        </section>
      ) : (
        <>
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Performance Trend</h2>
            <p style={styles.subtitle}>
              Your quiz scores over time, from oldest to newest.
            </p>

            <div style={{ overflowX: "auto" }}>
              <svg
                viewBox="0 0 600 220"
                style={{ width: "100%", minWidth: "300px" }}
                role="img"
                aria-label="Quiz score trend chart"
              >
                {[0, 25, 50, 75, 100].map((value) => {
                  const y = 180 - value * 1.5;
                  return (
                    <g key={value}>
                      <line
                        x1="40" y1={y} x2="560" y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="30" y={y + 4}
                        textAnchor="end"
                        fontSize="11"
                        fill="#64748b"
                      >
                        {value}
                      </text>
                    </g>
                  );
                })}

                {chartPoints.length > 1 && (
                  <polyline
                    points={linePoints}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

                {chartPoints.map((point, index) => (
                  <g key={index}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="5"
                      fill="#2563eb"
                    />
                    <text
                      x={point.x}
                      y={point.y - 12}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#1e293b"
                    >
                      {point.score}%
                    </text>
                  </g>
                ))}

                {chartPoints.length > 0 && (
                  <>
                    <text x="40" y="205" fontSize="11" fill="#64748b">
                      First
                    </text>
                    <text x="560" y="205" textAnchor="end" fontSize="11" fill="#64748b">
                      Latest
                    </text>
                  </>
                )}
              </svg>
            </div>

            <p style={styles.insight}>
              {totalQuizzes === 1
                ? "Complete another quiz to see how your score changes."
                : scoreChange > 0
                ? `Your latest score is ${scoreChange} percentage points higher than your first score.`
                : scoreChange < 0
                ? `Your latest score is ${Math.abs(scoreChange)} percentage points lower than your first score.`
                : "Your first and latest scores are the same."}
            </p>
          </section>

          <div style={styles.twoColumns}>
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Topic Performance</h2>

              {topicPerformance.map((item) => (
                <div key={item.topic} style={styles.topicRow}>
                  <div style={styles.topicInfo}>
                    <strong>{item.topic}</strong>
                    <span>{item.count} quiz attempt(s)</span>
                  </div>

                  <div style={styles.progressBackground}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${item.average}%`
                      }}
                    />
                  </div>

                  <strong>{item.average}%</strong>
                </div>
              ))}
            </section>

            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Answer Analysis</h2>

              <div style={styles.answerNumber}>
                <span style={{ color: "#15803d" }}>Correct answers</span>
                <strong>{correctAnswers}</strong>
              </div>

              <div style={styles.answerNumber}>
                <span style={{ color: "#dc2626" }}>Incorrect answers</span>
                <strong>{incorrectAnswers}</strong>
              </div>

              <div style={styles.progressBackground}>
                <div
                  style={{
                    height: "100%",
                    width: `${totalQuestions ? correctAnswers / totalQuestions * 100 : 0}%`,
                    background: "#16a34a",
                    borderRadius: "10px"
                  }}
                />
              </div>

              <p style={styles.subtitle}>
                {totalQuestions
                  ? `${Math.round(correctAnswers / totalQuestions * 100)}% overall answer accuracy`
                  : "No answers recorded yet."}
              </p>
            </section>
          </div>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Learning Insights</h2>

            <div style={styles.insightGrid}>
              <div style={styles.insightCard}>
                <span style={styles.insightLabel}>Strongest topic</span>
                <h3>{strongestTopic.topic}</h3>
                <p>Average score: {strongestTopic.average}%</p>
              </div>

              <div style={styles.insightCard}>
                <span style={styles.insightLabel}>Needs more practice</span>
                <h3>{weakestTopic.topic}</h3>
                <p>Average score: {weakestTopic.average}%</p>
              </div>

              <div style={styles.insightCard}>
                <span style={styles.insightLabel}>Latest performance</span>
                <h3>{latestScore}%</h3>
                <p>
                  {scoreChange > 0
                    ? "Higher than your first score"
                    : scoreChange < 0
                    ? "Lower than your first score"
                    : "Same as your first score"}
                </p>
              </div>
            </div>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Recent Quiz History</h2>

            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.cell}>Topic</th>
                    <th style={styles.cell}>Score</th>
                    <th style={styles.cell}>Correct</th>
                    <th style={styles.cell}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[...attempts]
                    .sort((a, b) => new Date(b.attempted_at) - new Date(a.attempted_at))
                    .map((item) => (
                      <tr key={item.id}>
                        <td style={styles.cell}>{item.topic}</td>
                        <td style={styles.cell}>{Number(item.score_percentage)}%</td>
                        <td style={styles.cell}>
                          {item.correct_answers}/{item.total_questions}
                        </td>
                        <td style={styles.cell}>{formatDate(item.attempted_at)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function MetricCard({ label, value }) {
  return (
    <div style={styles.card}>
      <p style={styles.cardLabel}>{label}</p>
      <h2 style={styles.cardValue}>{value}</h2>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px 0",
    maxWidth: "1100px",
    margin: "0 auto",
    color: "#1f2937",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "25px"
  },
  heading: { fontSize: "28px", margin: "0 0 8px" },
  subtitle: { color: "#64748b", margin: "5px 0 15px" },
  studentBadge: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "10px 15px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold"
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "18px",
    marginBottom: "24px"
  },
  card: {
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "22px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
  },
  cardLabel: { color: "#64748b", margin: "0 0 12px" },
  cardValue: { fontSize: "30px", margin: 0 },
  section: {
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "22px",
    marginBottom: "24px",
    overflow: "hidden"
  },
  sectionTitle: { fontSize: "20px", marginTop: 0, marginBottom: "20px" },
  subheading: { fontSize: "16px", margin: "22px 0 14px" },
  twoColumns: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  },
  topicRow: {
    display: "grid",
    gridTemplateColumns: "minmax(85px, 1fr) 2fr 45px",
    gap: "12px",
    alignItems: "center",
    marginBottom: "20px"
  },
  topicInfo: { display: "flex", flexDirection: "column", gap: "5px" },
  progressBackground: {
    height: "10px",
    background: "#e2e8f0",
    borderRadius: "10px",
    overflow: "hidden",
    margin: "12px 0"
  },
  progressFill: {
    height: "100%",
    background: "#2563eb",
    borderRadius: "10px"
  },
  answerNumber: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "18px"
  },
  insight: {
    background: "#eff6ff",
    padding: "14px",
    borderRadius: "8px",
    color: "#1e40af"
  },
  insightGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px"
  },
  insightCard: {
    background: "#f8fafc",
    padding: "18px",
    borderRadius: "10px"
  },
  insightLabel: { color: "#64748b", fontSize: "13px" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  cell: { padding: "13px 10px", borderBottom: "1px solid #e2e8f0" },
  message: { padding: "30px", textAlign: "center" }
};

export default ProgressDashboard;
