import { auth } from "./firebase.js";

import {
signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const btn = document.getElementById("logoutBtn");

btn.onclick = async () => {

await signOut(auth);

alert("已登出");

window.location.href="login.html";

};