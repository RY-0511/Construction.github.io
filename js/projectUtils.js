export function calculateProjectProgress(startDate, contractDays){

const start = new Date(startDate);
const today = new Date();

const diff = Math.floor((today - start)/(1000*60*60*24));

return {
usedDays: diff,
remainingDays: contractDays - diff,
progress: Math.min((diff/contractDays)*100,100)
};

}