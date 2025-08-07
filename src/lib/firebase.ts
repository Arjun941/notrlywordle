import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "lexisolve-3wd9i",
  appId: "1:266270690574:web:a7c50667e6fc4e9d9f9b5f",
  storageBucket: "lexisolve-3wd9i.firebasestorage.app",
  apiKey: "AIzaSyDVBRPy5tYTQAklZ7RM_ZKcSWRcMTdRFLU",
  authDomain: "lexisolve-3wd9i.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "266270690574",
};

// Initialize Firebase
const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
