import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBPakOWg6JeMiBMlUR7gPWGQ6Skg7lG7f0",
  authDomain: "fs-c-collection.firebaseapp.com",
  projectId: "fs-c-collection",
  storageBucket: "fs-c-collection.firebasestorage.app",
  messagingSenderId: "110234470823",
  appId: "1:110234470823:web:25222553402e47d595ce82"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);