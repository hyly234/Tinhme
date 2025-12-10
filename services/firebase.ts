// --- FIREBASE CONFIGURATION ---
// To use Firebase, you need to create a project at console.firebase.google.com
// and replace the configuration below with your own keys.

// Uncomment the lines below when you are ready to switch from Mock Data to Real Data

/*
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, doc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Example of how to swap the Mock Service with Firebase Service:
// You would implement the same methods (getProducts, login, etc.) using Firebase SDK
// and export them to be used in App.tsx
*/

export const isFirebaseEnabled = false;
