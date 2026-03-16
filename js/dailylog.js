import { db } from "./firebase.js";

import {
doc,
setDoc,
getDocs,
collection
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
calculateProjectProgress
} from "./projectUtils.js";


const params = new URLSearchParams(window.location.search);
const projectId = params.get("project");

const saveBtn = document.getElementById("saveLogBtn");



saveBtn.onclick = async ()=>{

const date = document.getElementById("date").value;

const weather = document.getElementById("weather").value;
const work = document.getElementById("work").value;
const notes = document.getElementById("notes").value;

const labor = [
{
name:"工人",
days:1,
price:1500
}
];

const materials = [
{
name:"水泥",
qty:10,
price:120
}
];

await setDoc(
doc(db,"projects",projectId,"logs",date),
{
date,
weather,
work,
notes,
labor,
materials
}
);

alert("施工日誌已儲存");

loadLogs();

};



async function loadLogs(){

const list = document.getElementById("logList");

list.innerHTML="";

const snapshot = await getDocs(
collection(db,"projects",projectId,"logs")
);

snapshot.forEach(docu=>{

const data = docu.data();

const div = document.createElement("div");

div.className="card";

div.innerHTML=`

<b>${data.date}</b>

<p>天氣：${data.weather}</p>

<p>${data.work}</p>

`;

list.appendChild(div);

});

}

loadLogs();

async function loadProjectSelect(){

const snapshot = await getDocs(collection(db,"projects"));

const select = document.getElementById("projectSelect");

snapshot.forEach(docu=>{

const data = docu.data();

const option = document.createElement("option");

option.value = docu.id;
option.textContent = data.name;

select.appendChild(option);

});

}

loadProjectSelect();

async function loadMaterials(projectId){

const snapshot = await getDocs(
collection(db,"projects",projectId,"materials")
);

const div = document.getElementById("materialCheckbox");

snapshot.forEach(docu=>{

const data = docu.data();

div.innerHTML += `

<label>

<input type="checkbox" value="${docu.id}">

${data.name}

</label>

`;

});

}

async function loadMaterials(projectId){

const snapshot = await getDocs(
collection(db,"projects",projectId,"materials")
);

const div = document.getElementById("materialCheckbox");

snapshot.forEach(docu=>{

const data = docu.data();

div.innerHTML += `

<label>

<input type="checkbox" value="${docu.id}">

${data.name}

</label>

`;

});

}