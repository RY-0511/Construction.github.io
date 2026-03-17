import { auth, db } from "./firebase.js";

import {
createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", ()=>{
const btn = document.getElementById("createUserBtn");
if(!btn) return;
/* ========= 權限控制 ========= */

const role = localStorage.getItem("role");

if(role !== "主管"){
btn.style.display = "none";
}

/* ========= 建立帳號 ========= */

btn.onclick = async ()=>{

const email = document.getElementById("u_email").value;
const password = document.getElementById("u_password").value;
const role = document.getElementById("u_role").value;

const result = await createUserWithEmailAndPassword(auth,email,password);

await setDoc(doc(db,"users",result.user.uid),{

email:email,
role:role

});

alert("帳號建立成功");


};

});