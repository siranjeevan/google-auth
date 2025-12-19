import React, { useState } from "react";
import { auth, facebookProvider } from "../Firebase";
import { signInWithPopup, signOut } from "firebase/auth";

export default function FacebookSignInButton() {

  const handleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, facebookProvider);
    } catch (err) {
      if (err.code !== 'auth/cancelled-popup-request') {
        console.error("Sign-in error:", err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      console.log("Signed out");
    } catch (err) {
      console.error("Sign-out error:", err);
    }
  };

  return (
    <div>
      <button onClick={handleSignIn}>
        Signing in...
      </button>
      <button onClick={handleSignOut}>Sign out</button>
    </div>
  );
}