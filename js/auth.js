import { auth } from "./firebase.js";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const provider = new GoogleAuthProvider();

const loginBtn = document.getElementById("googleLoginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            alert(error.message);
        }
    });
}

onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = "index.html";
    }
});

export async function logout(){
    await signOut(auth);
    window.location.href = "login.html";
}