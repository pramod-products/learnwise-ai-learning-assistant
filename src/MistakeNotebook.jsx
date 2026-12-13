
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

function MistakeNotebook() {
  const [mistakes, setMistakes] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function loadMistakes() {
    setLoading(true);
    setError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Please log in to view your Mistake Notebook.");
      }

      const { data, error: fetchError } = await supabase
        .from("mistake_notebook")
        .select("*")
        .eq("user_id", userData.user.id)
        .order("created_at", { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      setMistakes(data || []);
    } catch (err) {
      console.error("Mistake Notebook loading error:", err);
      setError(err.message || "Unable to load your mistakes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMistakes();
  }, []);

  async function deleteMistake(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this mistake?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");

    try {
      const { error: deleteError } = await supabase
        .from("mistake_notebook")
        .delete()
        .eq("id", id);

      if (deleteError) {
        throw deleteError;
      }

      setMistakes((previous) =>
        previous.filter((mistake) => mistake.id !== id)
      );
    } catch (err) {
      console.error("Mistake deletion error:", err);
      setError(err.message || "Unable to delete this mistake.");
    } finally {
      setDeletingId(null);
    }
  }

  const topics = [
    "All Topics",
    ...new Set(mistakes.map((mistake) => mistake.topic)),
  ];

  const filteredMistakes =
    selectedTopic === "All Topics"
      ? mistakes
      : mistakes.filter(
          (mistake) => mistake.topic === selectedTopic
        );

  return (
    <section
      style={{
        background: "#f8fafc",
        padding: "28px",
        borderRadius: "14px",
        marginTop: "30px",
        color: "#1e293b",
      }}
    >
      <h2>My Mistake Notebook</h2>

      <p>
        Learn from your mistakes. Review incorrect answers,
        understand the correct solutions, and improve your
        mathematics skills.
      </p>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "15px 22px",
            borderRadius: "10px",
            border: "1px solid #e2e8f0",
          }}
        >
          <strong style={{ fontSize: "25px" }}>
            {mistakes.length}
          </strong>
          <p style={{ margin: "5px 0 0" }}>Saved Mistakes</p>
        </div>

        <div>
          <label
            htmlFor="mistake-topic-filter"
            style={{ display: "block", marginBottom: "7px" }}
          >
            Filter by topic
          </label>

          <select
            id="mistake-topic-filter"
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "7px",
              border: "1px solid #cbd5e1",
            }}
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={loadMistakes}
          disabled={loading}
          style={{
            padding: "10px 16px",
            borderRadius: "7px",
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && (
        <p style={{ color: "#dc2626" }}>
          {error}
        </p>
      )}

      {loading && <p>Loading your mistakes...</p>}

      {!loading && mistakes.length === 0 && (
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <h3>Your notebook is empty!</h3>
          <p>
            Complete a Smart Quiz and your incorrect answers
            will appear here.
          </p>
        </div>
      )}

      {!loading &&
        mistakes.length > 0 &&
        filteredMistakes.length === 0 && (
          <p>No mistakes found for this topic.</p>
        )}

      {!loading &&
        filteredMistakes.map((mistake, index) => (
          <article
            key={mistake.id}
            style={{
              background: "white",
              padding: "22px",
              borderRadius: "12px",
              marginBottom: "18px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  background: "#dbeafe",
                  color: "#1d4ed8",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "13px",
                }}
              >
                {mistake.topic}
              </span>

              <span style={{ color: "#64748b", fontSize: "13px" }}>
                {mistake.created_at
                  ? new Date(mistake.created_at).toLocaleDateString()
                  : ""}
              </span>
            </div>

            <h3>
              Mistake {index + 1}: {mistake.question}
            </h3>

            <p>
              <strong style={{ color: "#dc2626" }}>
                Your answer:
              </strong>{" "}
              {mistake.selected_answer || "Not answered"}
            </p>

            <p>
              <strong style={{ color: "#15803d" }}>
                Correct answer:
              </strong>{" "}
              {mistake.correct_answer}
            </p>

            <div
              style={{
                background: "#f1f5f9",
                padding: "14px",
                borderRadius: "8px",
                marginTop: "12px",
              }}
            >
              <strong>Explanation</strong>
              <p style={{ marginBottom: 0 }}>
                {mistake.explanation || "No explanation available."}
              </p>
            </div>

            <button
              onClick={() => deleteMistake(mistake.id)}
              disabled={deletingId === mistake.id}
              style={{
                marginTop: "15px",
                padding: "9px 14px",
                borderRadius: "7px",
                border: "none",
                background: "#fee2e2",
                color: "#b91c1c",
                cursor: "pointer",
              }}
            >
              {deletingId === mistake.id
                ? "Deleting..."
                : "Delete Mistake"}
            </button>
          </article>
        ))}
    </section>
  );
}

export default MistakeNotebook;
