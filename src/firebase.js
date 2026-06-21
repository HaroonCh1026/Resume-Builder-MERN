// Import the functions you need from the Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // Added for file storage
import { getAnalytics } from "firebase/analytics";
import { getPerformance } from "firebase/performance"; // Added for performance monitoring

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
let app;
let auth;
let db;
let storage;
let analytics = null;
let performance = null;

try {
  app = initializeApp(firebaseConfig);

  // Initialize Firebase services
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app); // For file storage (e.g., profile pictures)

  // Initialize Analytics and Performance only in production
  if (process.env.NODE_ENV === 'production') {
    if (firebaseConfig.measurementId) {
      analytics = getAnalytics(app);
    }
    performance = getPerformance(app);
  }

  console.log("Firebase initialized successfully");
} catch (error) {
  console.error("Firebase initialization error:", error);

  // Fallback initialization (may not work if app failed)
  auth = getAuth();
  db = getFirestore();
  storage = null;
  analytics = null;
  performance = null;
}

// Export all Firebase services
export { auth, db, storage, analytics, performance };
export default app;