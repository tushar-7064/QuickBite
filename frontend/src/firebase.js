import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD7tBS3966xRjkmfXNt_0GXJKBimjbpVY0",
  authDomain: "quickbite-15fdc.firebaseapp.com",
  projectId: "quickbite-15fdc",
  storageBucket: "quickbite-15fdc.firebasestorage.app",
  messagingSenderId: "130762463810",
  appId: "1:130762463810:web:bf03bae8ff9b1f04176bdb",
  measurementId: "G-FNN9PYHJBK",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const analytics = getAnalytics(app);

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7tBS3966xRjkmfXNt_0GXJKBimjbpVY0",
  authDomain: "quickbite-15fdc.firebaseapp.com",
  projectId: "quickbite-15fdc",
  storageBucket: "quickbite-15fdc.firebasestorage.app",
  messagingSenderId: "130762463810",
  appId: "1:130762463810:web:bf03bae8ff9b1f04176bdb",
  measurementId: "G-FNN9PYHJBK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);