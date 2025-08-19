import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAOVxfQJmF6bdNiSDNMhDHzB6RyCf_K2cA",
  authDomain: "examplify-nam30.firebaseapp.com",
  projectId: "examplify-nam30",
  storageBucket: "examplify-nam30.firebasestorage.app",
  messagingSenderId: "841146582368",
  appId: "1:841146582368:web:b588cb57a2da79b5f64a05"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };
