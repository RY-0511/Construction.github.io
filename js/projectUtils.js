export function calculateProjectProgress(startDate, contractDays){

const start = new Date(startDate);
const today = new Date();

const diff = Math.floor(
(today - start) / (1000*60*60*24)
);

const percent = (diff / contractDays) * 100;

return {
usedDays: diff,
remainingDays: contractDays - diff,
progress: Math.min(percent,100)
};

}



export function calculateLaborCost(laborList){

let total = 0;

laborList.forEach(l=>{
total += l.days * l.price;
});

return total;

}



export function calculateMaterialCost(materialList){

let total = 0;

materialList.forEach(m=>{
total += m.qty * m.price;
});

return total;

}

export function calcProgress(startDate,endDate){

const start = new Date(startDate);
const end = new Date(endDate);
const today = new Date();

const total = (end-start)/(1000*60*60*24);

const used = (today-start)/(1000*60*60*24);

const percent = (used/total)*100;

return Math.min(percent,100);

}

const progress = calcProgress(data.startDate,data.endDate);

progressDiv.innerHTML=`

進度 ${Math.floor(progress)} %

`;
