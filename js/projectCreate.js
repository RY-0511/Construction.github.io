import { db } from "./firebase.js";

import {
collection,
addDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


const createBtn = document.getElementById("createProjectBtn");

createBtn.onclick = async () => {

const name = document.getElementById("name").value;
const startDate = document.getElementById("startDate").value;
const endDate = document.getElementById("endDate").value;
const contractDays = document.getElementById("contractDays").value;
const items = document.getElementById("items").value;


if(!name){
alert("請輸入工程名稱");
return;
}


await addDoc(
collection(db,"projects"),
{
name,
startDate,
endDate,
contractDays:Number(contractDays),
items
}
);

alert("工程新增成功");

location.href="index.html";

if(!name || !startDate || !endDate){
alert("請填寫完整資料");
return;
}

};

