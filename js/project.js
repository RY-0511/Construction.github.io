import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
calculateProjectProgress
} from "./projectUtils.js";

const list = document.getElementById("projectList");

async function loadProjects(){

list.innerHTML = ""; // ⭐ 必加

const snapshot = await getDocs(collection(db,"projects"));

snapshot.forEach(docu=>{

const data = docu.data();

const result = calculateProjectProgress(
data.startDate,
data.contractDays
);

const card = document.createElement("div");

card.className="card";

card.innerHTML = `

<h3>${data.name}</h3>

<p>剩餘工期 ${result.remainingDays} 天</p>

<div class="progress-bar">
<div class="progress-fill"
style="width:${result.progress}%"></div>
</div>

<p>${Math.floor(result.progress)} %</p>

`;

card.onclick = ()=>{
location.href=`projectDetail.html?id=${docu.id}`;
};

list.appendChild(card);

});

}

loadProjects();