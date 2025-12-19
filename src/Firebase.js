import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCgmXJdXEI1hbelR0zKDp3n7MCO8UIuvLg",
  authDomain: "reactauth-924ac.firebaseapp.com",
  projectId: "reactauth-924ac",
  storageBucket: "reactauth-924ac.firebasestorage.app",
  messagingSenderId: "131522137313",
  appId: "1:131522137313:web:6ef8632ad154496350fba0"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
facebookProvider.addScope("public_profile");

export { auth, googleProvider, facebookProvider };
