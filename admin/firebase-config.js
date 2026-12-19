// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDW0TxLAgmFPYn_W5MdH21ioopJRn-r3VY",
  authDomain: "personal-portfolio-48094.firebaseapp.com",
  projectId: "personal-portfolio-48094",
  storageBucket: "personal-portfolio-48094.firebasestorage.app",
  messagingSenderId: "480427035905",
  appId: "1:480427035905:web:11d531cd515fab72aa9f00",
  measurementId: "G-EFCK8Z7XC9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);