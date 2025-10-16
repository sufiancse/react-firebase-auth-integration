// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCedDFegzmBVFJqGyEZZ0LHJRGbQpv-xAE",
  authDomain: "react-firebase-auth-e9928.firebaseapp.com",
  projectId: "react-firebase-auth-e9928",
  storageBucket: "react-firebase-auth-e9928.firebasestorage.app",
  messagingSenderId: "199971398577",
  appId: "1:199971398577:web:c2498d1039689278555390"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)