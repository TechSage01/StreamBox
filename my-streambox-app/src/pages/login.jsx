import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }
    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    if (!email.includes('@')) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password should be at least 6 characters long.");
      return;
    }
    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      // 🚨 EMAIL NOT VERIFIED
      if (!user.emailVerified) {
        alert("Please check your spam folder first in your email");
        return;
      }
      setError("Login Successful! Redirecting...");
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      switch (error.code) {
        case "auth/user-not-found":
          setError("No account found with this email");
          break;
        case "auth/wrong-password":
          setError("Incorrect password");
          break;
        case "auth/invalid-email":
          setError("Invalid email address");
          break;
        case "auth/too-many-requests":
          setError("Too many attempts. Try again later.");
          break;
        default:
          setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundImage: `url(../assets/streambox background.jpg)`,
        backgroundSize: "cover",
        background: "#000",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "300px",
          background: "#232121ff",
          padding: "40px",
          borderRadius: "10px",
        }}
      >
        <h2 style={{ color: "#E50914", textAlign: "center" }}>
          StreamBox Login
        </h2>
        {/* ERROR BOX */}
        {error && (
          <div
            style={{
              backgroundColor: "#2a0000",
              border: "1px solid #E50914",
              color: "#fff",
              padding: "12px",
              borderRadius: "6px",
              fontSize: "14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError("")}
              style={{
                background: "transparent",
                border: "none",
                color: "#E50914",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✕
            </button>
          </div>
        )}
        <input
          type="email"
          placeholder="email@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "5px",
            border: "none",
            fontSize: "16px", 
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: "12px",
            borderRadius: "5px",
            border: "none",
            fontSize: "16px",
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px",
            backgroundColor: loading ? "gray" : "#E50914",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            border: "none",
            borderRadius: "5px",
            opacity: loading ? 0.7 : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {loading && (
            <div style={{
              width: '20px',
              height: '20px',
              border: '2px solid #fff',
              borderTop: '2px solid #E50914',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
          )}
          {loading ? "Logging In..." : "Login"}
        </button>
        {message && (
          <p style={{ textAlign: "center", color: "#fff" }}>{message}</p>
        )}

        {/* FORGOTTEN PASSWORD LINK */}
        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
            color: "#aaa",
            fontSize: "14px",
            cursor: "pointer",
          }}
          onClick={() => {
              setLoading(true);
              setTimeout(() => navigate("/forgot-password"), 500);
            }}
        >
          Forgotten password?
        </p>

        {/* SIGN UP LINK */}
        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
            color: "#aaa",
            fontSize: "14px",
          }}
        >
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            style={{ color: "#E50914", cursor: "pointer" }}
          >
            Create account
          </span>
        </p>
      </form>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;
