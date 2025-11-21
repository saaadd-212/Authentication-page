// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6ZV3xgX3HfT_rbGGl7IRSunt3NBvHCPA",
  authDomain: "log-auth-940e5.firebaseapp.com",
  projectId: "log-auth-940e5",
  storageBucket: "log-auth-940e5.firebasestorage.app",
  messagingSenderId: "1004899645424",
  appId: "1:1004899645424:web:568b4faf18753aaae94f35",
  measurementId: "G-6Y0Z5F4N0G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth=getAuth();
export const db=getFirestore(app);
export default app;