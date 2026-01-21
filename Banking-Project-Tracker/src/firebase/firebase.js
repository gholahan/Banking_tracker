// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth';
import {getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBInZdecjW__VhrQ4nuHksK0BZ2kFm6vIs",
  authDomain: "react-auth-b416c.firebaseapp.com",
  projectId: "react-auth-b416c",
  storageBucket: "react-auth-b416c.firebasestorage.app",
  messagingSenderId: "265370293232",
  appId: "1:265370293232:web:02f2d5f1c086fb32ccc335",
  measurementId: "G-PR3VY0GJWK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db  =getFirestore(app)
export default app