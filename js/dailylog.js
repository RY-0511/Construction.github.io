import { db } from "./firebase.js";

import {
collection,
getDocs,
doc,
getDoc,
setDoc,
query,
orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import { generateDailyReport } from "./pdfTemplate.js";


const projectSelect = document.getElementById("projectSelect");
const projectInfo = document.getElementById("projectInfo");
const materialList = document.getElementById("materialList");
const logList = document.getElementById("logList");

const saveBtn = document.getElementById("saveLogBtn");
const pdfBtn = document.getElementById("exportPDFBtn");

let currentProject = null;


/* ========= 載入工程 ========= */

async function loadProjects(){

const snapshot = await getDocs(collection(db,"projects"));

projectSelect.innerHTML="<option value=''>選擇工程</option>";

snapshot.forEach(docu=>{
const data = docu.data();

const option = document.createElement("option");
option.value = docu.id;
option.textContent = data.name;

projectSelect.appendChild(option);
});

}

if(projectSelect) loadProjects();


/* ========= 選擇工程 ========= */

if(projectSelect){
projectSelect.onchange = async ()=>{

currentProject = projectSelect.value;

if(!currentProject) return;

await loadProjectInfo(currentProject);
await loadMaterials(currentProject);
await loadLogs(currentProject);

};
}


/* ========= 工程資料 ========= */

async function loadProjectInfo(id){

const snap = await getDoc(doc(db,"projects",id));
const data = snap.data();

const start = new Date(data.startDate);
const end = new Date(data.endDate);
const today = new Date();

const total = Math.floor((end-start)/(1000*60*60*24));
const used = (today-start)/(1000*60*60*24);

const progress = Math.min((used/total)*100,100);
const remain = Math.floor(total-used);

projectInfo.innerHTML=`
<p>開工日：${data.startDate}</p>
<p>竣工日：${data.endDate}</p>
<p>工期：${data.contractDays} 天</p>
<p>工程項目：${data.items}</p>
<p><b>完成度：${Math.floor(progress)}%</b></p>
<p>剩餘天數：${remain}</p>
`;
}


/* ========= 材料 ========= */

async function loadMaterials(id){

const snapshot = await getDocs(
collection(db,"projects",id,"materials")
);

materialList.innerHTML="";

snapshot.forEach(docu=>{
const data = docu.data();

materialList.innerHTML += `
<label>
<input type="checkbox" value="${data.name}">
${data.name}
</label>
`;
});
}


/* ========= 儲存日誌 ========= */

if(saveBtn){
saveBtn.onclick = async ()=>{

if(!currentProject){
alert("請先選擇工程");
return;
}

const date = document.getElementById("date").value;

const data = {
date,
weather: document.getElementById("weather").value,
work: document.getElementById("work").value,
notes: document.getElementById("notes").value,
materials: []
};

document
.querySelectorAll("#materialList input:checked")
.forEach(el=>{
data.materials.push(el.value);
});

await setDoc(
doc(db,"projects",currentProject,"logs",date),
data
);

alert("施工日誌已儲存");

loadLogs(currentProject);

};
}


/* ========= 載入日誌 ========= */

async function loadLogs(id){

logList.innerHTML="";

const q = query(
collection(db,"projects",id,"logs"),
orderBy("date","desc")
);

const snapshot = await getDocs(q);

snapshot.forEach(docu=>{
const d = docu.data();

const div = document.createElement("div");
div.className="card";

div.innerHTML=`
<b>${d.date}</b>
<p>天氣：${d.weather}</p>
<p>${d.work}</p>
`;

logList.appendChild(div);

});
}


/* ========= PDF ========= */

if(pdfBtn){
pdfBtn.onclick = ()=>{

const data = {

project: projectSelect.options[projectSelect.selectedIndex]?.text || "",
date: document.getElementById("date").value,
weather: document.getElementById("weather").value,
contractItem: document.getElementById("contractItem")?.value || "",
workContent: document.getElementById("work").value,
labor: "",
machine: "",
materials: "",
notes: document.getElementById("notes").value

};

generateDailyReport(data);

};
}