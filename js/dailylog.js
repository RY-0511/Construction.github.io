function calculateProgress(items){
    let totalContract = 0;
    let totalDone = 0;

    items.forEach(item=>{
        totalContract += item.contractQty;
        totalDone += item.totalDone;
    });

    let progress = (totalDone / totalContract) * 100;

    if(progress > 100){
        alert("⚠ 進度已超過100%");
    }

    return progress.toFixed(2);
}