
import { useState } from "react";
import { supabase } from "./supabaseClient";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleResetPassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setSuccess(false);

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) throw error;

      setSuccess(true);
      setMessage("Your password has been updated successfully!");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setMessage(
        error.message || "Unable to reset your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 20,
        background: "#faf9ff",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: 420,
          padding: 32,
          background: "#ffffff",
          borderRadius: 20,
          boxShadow: "0 20px 60px rgba(40, 30, 80, 0.10)",
          boxSizing: "border-box",
        }}
      >
        <h1 style={{ color: "#7155dc", marginBottom: 8 }}>
          Learnwise
        </h1>

        <h2 style={{ color: "#202033" }}>
          Reset your password
        </h2>

        <p style={{ color: "#777", lineHeight: 1.6 }}>
          Create a new password for your Learnwise account.
        </p>

        <form onSubmit={handleResetPassword}>
          <label
            htmlFor="new-password"
            style={{ display: "block", marginBottom: 8 }}
          >
            New Password
          </label>

          <input
            id="new-password"
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
            style={{
              width: "100%",
              padding: 13,
              border: "1px solid #ddd7f0",
              borderRadius: 9,
              boxSizing: "border-box",
              marginBottom: 18,
            }}
          />

          <label
            htmlFor="confirm-password"
            style={{ display: "block", marginBottom: 8 }}
          >
            Confirm Password
          </label>

          <input
            id="confirm-password"
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            minLength={6}
            required
            style={{
              width: "100%",
              padding: 13,
              border: "1px solid #ddd7f0",
              borderRadius: 9,
              boxSizing: "border-box",
              marginBottom: 20,
            }}
          />

          <button
            type="submit"
            disabled={loading || success}
            style={{
              width: "100%",
              padding: 14,
              background: "#7155dc",
              color: "#fff",
              border: 0,
              borderRadius: 9,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>

        {message && (
          <p
            role="status"
            style={{
              marginTop: 18,
              color: success ? "#16834a" : "#c0392b",
              lineHeight: 1.5,
            }}
          >
            {message}
          </p>
        )}

        {success && (
          <button
            type="button"
            onClick={() => {
              window.location.href = "/";
            }}
            style={{
              width: "100%",
              marginTop: 10,
              padding: 13,
              background: "#eeeaff",
              color: "#7155dc",
              border: 0,
              borderRadius: 9,
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Go to Learnwise Login
          </button>
        )}
      </section>
    </main>
  );
}

export default ResetPassword;
