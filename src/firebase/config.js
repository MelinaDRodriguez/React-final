
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCf3fm0LrCys8lqgT54PuHJPuYDVB0e9Mw",
  authDomain: "myproject-66904.firebaseapp.com",
  projectId: "myproject-66904",
  storageBucket: "myproject-66904.firebasestorage.app",
  messagingSenderId: "394618400443",
  appId: "1:394618400443:web:947faebb250a6835fe839e"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export { db, auth };