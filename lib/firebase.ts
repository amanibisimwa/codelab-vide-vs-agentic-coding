// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUGB5-EtVWHl13Wt1E_Vcw88i6eLGORXI",
  authDomain: "vibe-and-agentic-coding.firebaseapp.com",
  projectId: "vibe-and-agentic-coding",
  storageBucket: "vibe-and-agentic-coding.firebasestorage.app",
  messagingSenderId: "228211303772",
  appId: "1:228211303772:web:2570f74c6f316bd1524d99"
};

// Initialize Firebase (prevent re-initialization in Next.js development)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
