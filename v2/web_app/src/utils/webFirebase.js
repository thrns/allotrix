// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_WEB_API_KEY,
  authDomain: "allotrix-3f348.firebaseapp.com",
  projectId: "allotrix-3f348",
  storageBucket: "allotrix-3f348.appspot.com",
  messagingSenderId: "485301413574",
  appId: "1:485301413574:web:5d26c15dec3330fe3bd9c7",
  measurementId: "G-W1GT9HY2YE"
};

const allotrixWeb = initializeApp(firebaseConfig, "allotrixWeb");
const webAuth = getAuth(allotrixWeb);
const webDb = getFirestore(allotrixWeb);
const webStorage = getStorage(allotrixWeb);

export { allotrixWeb, webAuth, webDb, webStorage };