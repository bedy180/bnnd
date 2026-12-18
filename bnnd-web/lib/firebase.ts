import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2ICoYy5TX9ANvsF0I5ojv3DInaucYHOE",
  authDomain: "bnnd-bnnd.firebaseapp.com",
  projectId: "bnnd-bnnd",
  storageBucket: "bnnd-bnnd.firebasestorage.app",
  messagingSenderId: "45239060931",
  appId: "1:45239060931:web:b4b743a348f0af2f345576",
  measurementId: "G-YK261SSYB8",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Analytics is only loaded in a supported browser. It is not initialized during
// server rendering, which keeps the Next.js App Router safe to render on the server.
export async function initializeAnalytics() {
  if (typeof window === "undefined") return null;
  const { getAnalytics, isSupported } = await import("firebase/analytics");
  if (!(await isSupported())) return null;
  return getAnalytics(app);
}
