
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "fir-67629.firebaseapp.com",
  projectId: "fir-67629",
  storageBucket: "fir-67629.firebasestorage.app",
  messagingSenderId: "1086755735294",
  appId: "1:1086755735294:web:f3a2c6e54e61f1551947af"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}