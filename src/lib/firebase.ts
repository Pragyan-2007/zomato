import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const getEnv = (key: string, fallback: string): string => {
  const val = (import.meta as any).env?.[key];
  if (val && typeof val === "string" && val.trim() !== "") {
    return val;
  }
  return fallback;
};

const firebaseConfig = {
  apiKey: getEnv("VITE_FIREBASE_API_KEY", "AIzaSyAW8fU6C-eKWEOtasR9z7KhpXSf74R4dCY"),
  authDomain: getEnv("VITE_FIREBASE_AUTH_DOMAIN", "zomato-80582.firebaseapp.com"),
  projectId: getEnv("VITE_FIREBASE_PROJECT_ID", "zomato-80582"),
  storageBucket: getEnv("VITE_FIREBASE_STORAGE_BUCKET", "zomato-80582.firebasestorage.app"),
  messagingSenderId: getEnv("VITE_FIREBASE_MESSAGING_SENDER_ID", "219624095317"),
  appId: getEnv("VITE_FIREBASE_APP_ID", "1:219624095317:web:b150e390bae853047bdedc")
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const databaseId = getEnv("VITE_FIREBASE_DATABASE_ID", "ai-studio-fooddeliveryandd-f94a0528-2bc5-41b2-94d6-174e70e62801");

export const auth = getAuth(app);
export const db = getFirestore(app, databaseId);
export default app;
