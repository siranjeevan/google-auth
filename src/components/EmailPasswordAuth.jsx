import React, { useState } from "react";
import { auth } from "../Firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export default function EmailPasswordAuth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("✅ Account created successfully!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("✅ Signed in successfully!");
      }
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error('Auth error:', error);
      if (error.code === 'auth/operation-not-allowed') {
        setMessage("❌ Email/Password authentication is not enabled in Firebase Console");
      } else {
        setMessage("❌ Error: " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: "20px", padding: "20px", border: "1px solid #ccc" }}>
      <h3>{isSignUp ? "Sign Up" : "Sign In"} with Email</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ margin: "5px", padding: "8px", width: "200px" }}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ margin: "5px", padding: "8px", width: "200px" }}
        />
        <br />
        <button type="submit" disabled={loading} style={{ margin: "10px", padding: "8px" }}>
          {loading ? "Processing..." : (isSignUp ? "Sign Up" : "Sign In")}
        </button>
      </form>
      <button onClick={() => setIsSignUp(!isSignUp)} style={{ margin: "5px" }}>
        {isSignUp ? "Already have account? Sign In" : "Need account? Sign Up"}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}