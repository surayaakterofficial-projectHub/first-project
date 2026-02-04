// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfyq0JUXzDpoHwxilkZXj-753iVPHleD8",
  authDomain: "mybook-53d14.firebaseapp.com",
  projectId: "mybook-53d14",
  storageBucket: "mybook-53d14.firebasestorage.app",
  messagingSenderId: "113541196124",
  appId: "1:113541196124:web:de51b7439b1d0c6fe9b999",
  measurementId: "G-CRKS3K37ZQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);