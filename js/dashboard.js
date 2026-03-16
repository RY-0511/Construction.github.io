import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const dashboard=document.getElementById("dashboard");

async function loadDashboard(){

const projects=await getDocs(collection(db,"projects"));

dashboard.innerHTML=`

工程數量：${projects.size}

`;

}

loadDashboard();