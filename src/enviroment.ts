// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBs8b25rT-ksnsgYVQpp3u7V4Lb52z_luU",
  authDomain: "uco-challange.firebaseapp.com",
  projectId: "uco-challange",
  storageBucket: "uco-challange.firebasestorage.app",
  messagingSenderId: "546233695481",
  appId: "1:546233695481:web:d90bf31c2cac24e829b628",
  measurementId: "G-99DM22S075"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);