import { initializeApp } from "firebase/app";
import { getAuth, signInWithRedirect, GoogleAuthProvider, getRedirectResult, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBXmXSaa-tm9kXRUaX8-U01bQ-E2M48o88",
  authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID || "datasending-99c84"}.firebaseapp.com`,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "datasending-99c84",
  storageBucket: `${import.meta.env.VITE_FIREBASE_PROJECT_ID || "datasending-99c84.firebasestorage.app"}.firebasestorage.app`,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1033696008238:web:2508cdd7a230640ff1a7bf",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Stub functions for Firebase auth
export function loginWithGoogle() {
  console.log("Firebase Google login - stubbed for now");
  // signInWithRedirect(auth, provider);
}

export function handleRedirect() {
  console.log("Firebase redirect handling - stubbed for now");
  // getRedirectResult(auth)
  //   .then((result) => {
  //     if (result) {
  //       const user = result.user;
  //       console.log("User signed in:", user);
  //     }
  //   })
  //   .catch((error) => {
  //     console.error("Auth error:", error);
  //   });
}

export function logOut() {
  console.log("Firebase logout - stubbed for now");
  // return signOut(auth);
}

export function loginWithEmail(email: string, password: string) {
  console.log("Firebase email login - stubbed for now", { email });
  // Stub implementation - in real app would use signInWithEmailAndPassword
  return Promise.resolve({
    user: {
      uid: "stub-user-id",
      email,
      displayName: email.split("@")[0],
    }
  });
}

export function signupWithEmail(email: string, password: string, displayName: string) {
  console.log("Firebase email signup - stubbed for now", { email, displayName });
  // Stub implementation - in real app would use createUserWithEmailAndPassword
  return Promise.resolve({
    user: {
      uid: "stub-user-id",
      email,
      displayName,
    }
  });
}
