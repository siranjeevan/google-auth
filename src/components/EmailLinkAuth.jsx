import React, { useState, useEffect } from "react";
import { auth } from "../Firebase";
import { sendSignInLinkToEmail, signInWithEmailLink, isSignInWithEmailLink } from "firebase/auth";

export default function EmailLinkAuth() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = localStorage.getItem('emailForSignIn');
      if (!email) {
        email = window.prompt('Enter your email to complete sign in');
      }
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(() => {
            localStorage.removeItem('emailForSignIn');
            setMessage("✅ Successfully signed in!");
          })
          .catch((error) => {
            setMessage("❌ Error: " + error.message);
          });
      }
    }
  }, []);

  const handleSendLink = async (e) => {
    e.preventDefault();
    setLoading(true);

    const actionCodeSettings = {
      url: window.location.origin,
      handleCodeInApp: true,
    };

    try {
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      localStorage.setItem('emailForSignIn', email);
      setMessage("✅ Check your email for the login link!");
      setEmail("");
    } catch (error) {
      setMessage("❌ Error: " + error.message);
      console.error('Email link error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: "50px" }}>
      <h2>Email Link Authentication</h2>
      <form onSubmit={handleSendLink}>
        <input
          type="email"
          placeholder="user@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Login Link"}
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
