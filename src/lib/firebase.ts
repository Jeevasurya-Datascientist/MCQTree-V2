// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0PSAZRJA9nrDj6U3F-9sRv0Bco1QQSVw",
  authDomain: "mcq-tree.firebaseapp.com",
  projectId: "mcq-tree",
  storageBucket: "mcq-tree.appspot.com",
  messagingSenderId: "262514375022",
  appId: "1:262514375022:web:0fe2b047146ddd776fe97f",
  measurementId: "G-8BSCW8DDH2"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
