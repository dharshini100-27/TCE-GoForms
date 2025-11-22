// config.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBo6s4_nAGMXUOeS5PxR1_AOqEjCHAunnk",
  authDomain: "tce-goforms.firebaseapp.com",
  projectId: "tce-goforms",
  storageBucket: "tce-goforms.appspot.com",
  messagingSenderId: "789263115436",
  appId: "1:789263115436:web:8a2267727ef5fa93cf2b09",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// Export services
export { auth, db };
