import { db, auth } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { logout } from "./auth.js";

/* ------------------------------
   初始化事件（只跑一次）
------------------------------ */

document.addEventListener("DOMContentLoaded", () => {

    // 登出
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

    // 顯示新增表單
    const showCreateBtn = document.getElementById("showCreateBtn");
    if (showCreateBtn) {
        showCreateBtn.addEventListener("click", () => {
            document.getElementById("createProjectForm")
                .style.display = "block";
        });
    }

    // 建立工程
    const createBtn = document.getElementById("createBtn");
    if (createBtn) {
        createBtn.addEventListener("click", createProject);
    }

});


/* ------------------------------
   建立工程
------------------------------ */

async function createProject() {

    const name = document.getElementById("p_name").value;
    const start = document.getElementById("p_start").value;
    const days = parseInt(document.getElementById("p_days").value);

    if (!name || !start || !days) {
        alert("請填寫完整資料");
        return;
    }

    await addDoc(collection(db, "projects"), {
        name: name,
        startDate: start,
        contractDays: days,
        totalContractQty: 100,   // 先示範
        totalDoneQty: 0,
        owner: auth.currentUser.uid,
        createdAt: new Date()
    });

    alert("工程建立成功");

    document.getElementById("createProjectForm").style.display = "none";

    loadProjects();
}


/* ------------------------------
   載入工程
------------------------------ */

export async function loadProjects() {

    const querySnapshot = await getDocs(collection(db, "projects"));
    let html = "";

    querySnapshot.forEach(doc => {

        const data = doc.data();

        let progress = 0;

        if (data.totalContractQty > 0) {
            progress =
                (data.totalDoneQty / data.totalContractQty) * 100;
        }

        if (progress > 100) {
            progress = 100;
        }

        html += `
        <div class="card">
            <h3>${data.name}</h3>
            開工日: ${data.startDate}<br>
            工期: ${data.contractDays} 天<br>
            進度: ${progress.toFixed(2)} %

            <div class="progress-bar">
                <div class="progress-fill"
                     style="width:${progress}%">
                </div>
            </div>
        </div>
        `;
    });

    document.getElementById("projectList").innerHTML = html;
}