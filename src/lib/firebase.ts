// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "studio-6497842262-1de98.firebaseapp.com",
  projectId: "studio-6497842262-1de98",
  storageBucket: "studio-6497842262-1de98.appspot.com",
  messagingSenderId: "369110424099",
  appId: "1:369110424099:web:aa04972596e490ef8cef96",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
