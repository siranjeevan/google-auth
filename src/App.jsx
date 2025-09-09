// src/App.jsx
import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import GoogleSignInButton from "./components/GoogleSignInButton";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return unsubscribe;
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Google Auth</h1>

      {user ? (
        <div>
          <p>Welcome, {user.displayName}</p>
          {/* <img
            src={user.photoURL}
            alt="profile"
            style={{ borderRadius: "50%", marginTop: "10px" }}
          /> */}
          <p>Email: {user.email}</p>
          <GoogleSignInButton />
        </div>
      ) : (
        <GoogleSignInButton />
      )}
    </div>
  );
}

export default App;
