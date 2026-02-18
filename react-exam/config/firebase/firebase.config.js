// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbETxbVMJe1FIL1NG3d5liTLgSrtF7cmA",
  authDomain: "fir-basic-project-2bda7.firebaseapp.com",
  projectId: "fir-basic-project-2bda7",
  storageBucket: "fir-basic-project-2bda7.firebasestorage.app",
  messagingSenderId: "244927764639",
  appId: "1:244927764639:web:b3e8611b72843abed0aaaa"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);