import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";

export default function FinishSignIn() {
  const [message, setMessage] = useState("Completing sign-in...");

  useEffect(() => {
    async function completeSignIn() {
      if (isSignInWithEmailLink(auth, window.location.href)) {
        let email = window.localStorage.getItem("emailForSignIn");
        if (!email) {
          // user open different browser
          email = window.prompt("Enter your email to confirm login");
        }

        try {
          await signInWithEmailLink(auth, email, window.location.href);
          window.localStorage.removeItem("emailForSignIn");
          setMessage("✅ Successfully logged in as " + email);
        } catch (error) {
          setMessage("❌ Error: " + error.message);
        }
      } else {
        setMessage("❌ Invalid or expired link");
      }
    }
    completeSignIn();
  }, []);

  return (
    <div style={{ margin: "50px" }}>
      <h2>{message}</h2>
    </div>
  );
}
