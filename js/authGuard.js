import { auth } from "./firebase.js";
import { onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { loadProjects } from "./project.js";

let initialized = false;

onAuthStateChanged(auth, (user) => {

    if (initialized) return;   // 🔥 防止重複執行
    initialized = true;

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // 顯示使用者名稱
    const userInfo = document.getElementById("userInfo");
    if (userInfo) {
        userInfo.innerText = "登入者：" + user.displayName;
    }

    // 載入工程
    loadProjects();
});