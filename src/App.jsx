// src/App.jsx
import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./Firebase";
import GoogleSignInButton from "./components/GoogleSignInButton";
import FacebookSignInButton from "./components/FacebookSignInButton";
import EmailPasswordAuth from "./components/EmailPasswordAuth";
import EmailLinkAuth from "./components/EmailLinkAuth";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return unsubscribe;
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Social + Email Link Auth</h1>

      {user ? (
        <div>
          <p>✅ Welcome, {user.displayName || user.email}</p>
          <p>Email: {user.email}</p>
          <button onClick={() => signOut(auth)}>Logout</button>
        </div>
      ) : (
        <div>
          <EmailPasswordAuth />
          <EmailLinkAuth />
          <GoogleSignInButton />
          <FacebookSignInButton />
        </div>
      )}
    </div>
  );
}

export default App;
