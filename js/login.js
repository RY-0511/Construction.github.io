import { auth } from "./firebase.js";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const provider = new GoogleAuthProvider();

const loginBtn = document.getElementById("googleLoginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
        await signInWithPopup(auth, provider);
    });
}

onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = "index.html";
    }
});