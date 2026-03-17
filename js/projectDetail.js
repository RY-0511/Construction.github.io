import { db } from "./firebase.js";

import {
doc,
getDoc,
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


const params = new URLSearchParams(window.location.search);

const projectId = params.get("id");

const info = document.getElementById("projectInfo");

const logList = document.getElementById("logList");


async function loadProject(){

const snap = await getDoc(doc(db,"projects",projectId));

const snapshot = await getDocs(
collection(db,"projects",projectId,"logs")
);

const data = snap.data();

info.innerHTML = `

<p><b>工程名稱：</b> ${data.name}</p>
<p><b>開工日：</b> ${data.startDate}</p>
<p><b>竣工日：</b> ${data.endDate}</p>
<p><b>契約工期：</b> ${data.contractDays} 天</p>
<p><b>工程項目：</b> ${data.items}</p>

`;

}


async function loadLogs(){

logList.innerHTML="";

const snapshot = await getDocs(
collection(db,"projects",projectId,"logs")
);

snapshot.forEach(docu=>{

const data = docu.data();

const div = document.createElement("div");

div.className="card";

div.innerHTML = `

<b>${data.date}</b>

<p>天氣：${data.weather}</p>

<p>${data.work}</p>

`;

logList.appendChild(div);

});

}


loadProject();

loadLogs();

import {
updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const editBtn = document.getElementById("editProjectBtn");

editBtn.onclick = async ()=>{

const newName = prompt("工程名稱", "");
const newStart = prompt("開工日", "");
const newEnd = prompt("竣工日", "");
const newDays = prompt("工期", "");
const newItems = prompt("工程項目", "");

await updateDoc(doc(db,"projects",projectId),{

name: newName,
startDate: newStart,
endDate: newEnd,
contractDays: Number(newDays),
items: newItems

});

alert("更新成功");

loadProject();

};