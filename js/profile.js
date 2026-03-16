import { auth } from "./firebase.js";

import {
updatePassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const btn = document.getElementById("changePasswordBtn");

btn.onclick = async ()=>{

const newPass = document.getElementById("newPassword").value;

try{

await updatePassword(auth.currentUser,newPass);

alert("密碼更新成功");

}catch(e){

alert(e.message);

}

};