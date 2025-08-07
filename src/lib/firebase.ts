
import { initializeApp, getApps, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
  projectId: "lexisolve-3wd9i",
  appId: "1:266270690574:web:a7c50667e6fc4e9d9f9b5f",
  storageBucket: "lexisolve-3wd9i.firebasestorage.app",
  apiKey: "AIzaSyDVBRPy5tYTQAklZ7RM_ZKcSWRcMTdRFLU",
  authDomain: "lexisolve-3wd9i.firebaseapp.com",
  messagingSenderId: "266270690574",
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const auth = getAuth(app);
