
import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function LandingPage({ onLogin }) {
  const [showLogin, setShowLogin] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const closeModal = () => {
    setShowLogin(false);
    setMessage("");
    setPassword("");
  };

  const openModal = (signup) => {
    setIsSignup(signup);
    setShowLogin(true);
    setMessage("");
    setPassword("");
  };

  // EMAIL SIGN UP AND SIGN IN
  const handleEmailAuth = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      showMessage("Please enter your email and password.");
      return;
    }

    if (password.length < 6) {
      showMessage("Password must contain at least 6 characters.");
      return;
    }

    if (isSignup && !fullName.trim()) {
      showMessage("Please enter your full name.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              grade: "11",
              subject: "Mathematics",
            },
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        if (data.session) {
          if (onLogin) onLogin(data.user);
          closeModal();
        } else {
          showMessage(
            "Account created! Please check your email to confirm your account.",
            "success"
          );
        }
      } else {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (error) throw error;

        if (onLogin) onLogin(data.user);
        closeModal();
      }
    } catch (error) {
      showMessage(error.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE SIGN IN
  const handleGoogleLogin = async () => {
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
      showMessage(error.message || "Google sign-in failed.");
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!email.trim()) {
      showMessage("Please enter your email address first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/reset-password`,
          }
        );

      if (error) throw error;

      showMessage(
        "Password reset instructions have been sent to your email. Please check your inbox.",
        "success"
      );
    } catch (error) {
      showMessage(
        error.message || "Unable to send password reset email."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>L</span>
          <span>Learnwise</span>
        </div>

        <button
          style={styles.signIn}
          onClick={() => openModal(false)}
        >
          Sign In
        </button>
      </header>

      <main style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.tag}>YOUR LEARNING SPACE</div>

          <h1>
            Think Better.
            <br />
            <span style={styles.purple}>Learn Better.</span>
          </h1>

          <p style={styles.description}>
            AI-powered learning that builds understanding
            and independent thinking.
          </p>

          <button
            style={styles.primaryButton}
            onClick={() => openModal(true)}
          >
            Start Learning <span>→</span>
          </button>

          <div style={styles.trustText}>
            Learn at your pace. Build your understanding.
          </div>
        </div>

        <div style={styles.visual}>
          <div style={styles.mainCard}>
            <div style={styles.cardTop}>
              <span>LEARNWISE</span>
              <span style={styles.dot}>●</span>
            </div>

            <div style={styles.bookIcon}>✦</div>
            <h2>Your next learning journey starts here.</h2>
            <p>Explore. Practice. Improve.</p>

            <div style={styles.progressTrack}>
              <div style={styles.progressFill} />
            </div>

            <div style={styles.progressLabel}>
              A better way to learn
            </div>
          </div>

          <div style={styles.floatingOne}>✎ Practice</div>
          <div style={styles.floatingTwo}>✦ Think independently</div>
        </div>
      </main>

      {showLogin && (
        <div
          style={styles.overlay}
          onClick={closeModal}
        >
          <div
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              style={styles.close}
              onClick={closeModal}
              aria-label="Close"
            >
              ×
            </button>

            <div style={styles.modalBrand}>
              <span style={styles.modalLogo}>L</span>
              <span>Learnwise</span>
            </div>

            <div style={styles.modalEyebrow}>
              YOUR PERSONAL LEARNING SPACE
            </div>

            <h2 style={styles.modalTitle}>
              {isSignup
                ? "Create your account"
                : "Welcome to Learnwise"}
            </h2>

            <p style={styles.modalSubtitle}>
              {isSignup
                ? "Create your student account to begin learning with Learnwise."
                : "Sign in to your account"}
            </p>

            <button
              style={styles.googleButton}
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <span style={styles.googleG}>G</span>
              Continue with Google
            </button>

            <div style={styles.divider}>
              <span>or continue with email</span>
            </div>

            <form onSubmit={handleEmailAuth}>
              {isSignup && (
                <>
                  <label style={styles.label}>FULL NAME</label>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </>
              )}

              <label style={styles.label}>EMAIL ADDRESS</label>
              <input
                style={styles.input}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label style={styles.label}>PASSWORD</label>
              <input
                style={styles.input}
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />

              {/* ALWAYS DISPLAY FORGOT PASSWORD */}
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={loading}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "right",
                  color: "#7155dc",
                  fontSize: "14px",
                  fontWeight: "700",
                  marginTop: "12px",
                  marginBottom: "10px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Forgot password?
              </button>

              <button
                type="submit"
                style={{
                  ...styles.modalButton,
                  opacity: loading ? 0.65 : 1,
                }}
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isSignup
                  ? "Create account"
                  : "Sign In"}
              </button>
            </form>

            {message && (
              <div
                style={{
                  ...styles.message,
                  color:
                    messageType === "success"
                      ? "#16834a"
                      : "#d93025",
                  background:
                    messageType === "success"
                      ? "#edfaf2"
                      : "#fff1f0",
                }}
              >
                {message}
              </div>
            )}

            <p style={styles.switchText}>
              {isSignup
                ? "Already have an account?"
                : "New to Learnwise?"}{" "}

              <span
                style={styles.switchLink}
                onClick={() => {
                  setIsSignup(!isSignup);
                  setMessage("");
                  setPassword("");
                }}
              >
                {isSignup ? "Sign In" : "Create an account"}
              </span>
            </p>

            <p style={styles.terms}>
              By continuing, you agree to our Terms of Service
              and Privacy Policy.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#faf9ff",
    color: "#202033",
    fontFamily: "Inter, Arial, sans-serif",
    overflow: "hidden",
  },
  header: {
    height: 82,
    padding: "0 7%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #eeecf5",
    background: "#fff",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 11,
    fontSize: 23,
    fontWeight: 750,
  },
  logoIcon: {
    background: "#7155dc",
    color: "#fff",
    width: 39,
    height: 39,
    borderRadius: 12,
    display: "grid",
    placeItems: "center",
  },
  signIn: {
    background: "#fff",
    border: "1px solid #ddd7f0",
    padding: "11px 24px",
    borderRadius: 10,
    fontWeight: 600,
    cursor: "pointer",
  },
  hero: {
    maxWidth: 1200,
    minHeight: "calc(100vh - 82px)",
    margin: "auto",
    padding: "65px 7%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 50,
    flexWrap: "wrap",
  },
  heroContent: {
    flex: "1 1 420px",
  },
  tag: {
    color: "#7155dc",
    background: "#eeeaff",
    display: "inline-block",
    padding: "9px 14px",
    borderRadius: 30,
    fontSize: 11,
    fontWeight: 750,
    letterSpacing: 1.3,
  },
  purple: {
    color: "#7155dc",
  },
  description: {
    fontSize: 17,
    color: "#77758a",
    lineHeight: 1.8,
    maxWidth: 470,
    margin: "22px 0 30px",
  },
  primaryButton: {
    background: "#7155dc",
    color: "#fff",
    border: "none",
    borderRadius: 11,
    padding: "16px 25px",
    fontSize: 15,
    fontWeight: 650,
    cursor: "pointer",
  },
  trustText: {
    marginTop: 22,
    fontSize: 13,
    color: "#9290a0",
  },
  visual: {
    flex: "1 1 360px",
    minHeight: 390,
    display: "grid",
    placeItems: "center",
    position: "relative",
    background: "radial-gradient(circle, #eee9ff 0%, #faf9ff 70%)",
    borderRadius: 35,
  },
  mainCard: {
    background: "#fff",
    border: "1px solid #eeeaf7",
    borderRadius: 22,
    padding: 30,
    width: "min(340px, 85%)",
    boxShadow: "0 20px 60px #48358b15",
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    color: "#858096",
    fontSize: 11,
    fontWeight: 750,
    letterSpacing: 1.4,
  },
  dot: {
    color: "#7155dc",
  },
  bookIcon: {
    width: 65,
    height: 65,
    marginTop: 35,
    background: "#eeeaff",
    color: "#7155dc",
    borderRadius: 18,
    display: "grid",
    placeItems: "center",
    fontSize: 34,
  },
  progressTrack: {
    height: 7,
    background: "#eeeaf7",
    borderRadius: 20,
    marginTop: 25,
  },
  progressFill: {
    width: "68%",
    height: "100%",
    background: "#7155dc",
    borderRadius: 20,
  },
  progressLabel: {
    color: "#9290a0",
    fontSize: 11,
    marginTop: 10,
  },
  floatingOne: {
    position: "absolute",
    top: 45,
    right: 5,
    background: "#fff",
    padding: 14,
    borderRadius: 12,
    boxShadow: "0 8px 25px #48358b12",
    fontSize: 13,
  },
  floatingTwo: {
    position: "absolute",
    bottom: 40,
    left: 0,
    background: "#fff",
    padding: 14,
    borderRadius: 12,
    boxShadow: "0 8px 25px #48358b12",
    fontSize: 13,
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "#17132699",
    display: "grid",
    placeItems: "center",
    padding: 18,
    zIndex: 100,
  },
  modal: {
    width: "100%",
    maxWidth: 520,
    background: "#fff",
    borderRadius: 22,
    padding: 38,
    position: "relative",
    maxHeight: "92vh",
    overflowY: "auto",
    boxSizing: "border-box",
    boxShadow: "0 25px 80px #17132630",
  },
  close: {
    position: "absolute",
    right: 20,
    top: 14,
    border: "none",
    background: "transparent",
    fontSize: 28,
    color: "#888",
    cursor: "pointer",
  },
  modalBrand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    fontSize: 23,
    fontWeight: 750,
    marginBottom: 30,
  },
  modalLogo: {
    width: 43,
    height: 43,
    background: "#7155dc",
    color: "#fff",
    borderRadius: 13,
    display: "grid",
    placeItems: "center",
    fontSize: 22,
    fontWeight: 750,
  },
  modalEyebrow: {
    color: "#7155dc",
    fontSize: 11,
    letterSpacing: 1.2,
    fontWeight: 750,
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 27,
    lineHeight: 1.25,
    margin: "0 0 9px",
    color: "#202033",
  },
  modalSubtitle: {
    color: "#888598",
    fontSize: 14,
    lineHeight: 1.6,
    marginBottom: 25,
  },
  googleButton: {
    width: "100%",
    minHeight: 52,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 13,
    background: "#fff",
    border: "1px solid #e5e1ed",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 14,
  },
  googleG: {
    color: "#4285f4",
    fontWeight: 800,
    fontSize: 19,
  },
  divider: {
    textAlign: "center",
    color: "#999",
    fontSize: 13,
    margin: "23px 0",
  },
  label: {
    display: "block",
    fontSize: 11,
    fontWeight: 750,
    letterSpacing: 0.7,
    marginBottom: 9,
    marginTop: 17,
    color: "#55516a",
  },
  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    minHeight: 49,
    padding: "13px 15px",
    border: "1px solid #e5e1ed",
    borderRadius: 10,
    fontSize: 14,
    outlineColor: "#7155dc",
  },
  modalButton: {
    width: "100%",
    minHeight: 50,
    marginTop: 23,
    padding: 14,
    border: "none",
    borderRadius: 10,
    background: "#7155dc",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
    fontSize: 15,
  },
  message: {
    padding: 12,
    borderRadius: 9,
    fontSize: 13,
    lineHeight: 1.5,
    marginTop: 15,
  },
  switchText: {
    textAlign: "center",
    fontSize: 13,
    color: "#777",
    marginTop: 23,
  },
  switchLink: {
    color: "#7155dc",
    fontWeight: 700,
    cursor: "pointer",
  },
  terms: {
    textAlign: "center",
    color: "#aaa",
    fontSize: 10,
    lineHeight: 1.6,
    marginTop: 20,
  },
};
