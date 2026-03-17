import { jsPDF } from "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/+esm";

export function generateDailyReport(data){

const pdf = new jsPDF("p","mm","a4");

let y = 20;

/* 標題 */

pdf.setFontSize(16);
pdf.text("公共工程施工日誌",105,y,{align:"center"});

y += 10;

/* 工程資料 */

pdf.setFontSize(11);

pdf.text(`工程名稱：${data.project}`,20,y);
y+=6;

pdf.text(`日期：${data.date}`,20,y);
pdf.text(`天氣：${data.weather}`,120,y);

y+=8;

/* 契約項目 */

pdf.text("施工項次：",20,y);
pdf.text(data.contractItem,50,y);

y+=10;

/* 施工內容 */

pdf.text("今日施工內容：",20,y);
y+=6;

const lines = pdf.splitTextToSize(data.workContent,170);
pdf.text(lines,20,y);

y += lines.length * 6 + 4;

/* 人力機具 */

pdf.text(`人力：${data.labor}`,20,y);
pdf.text(`機具：${data.machine}`,100,y);

y+=8;

/* 材料 */

pdf.text("材料使用：",20,y);
y+=6;

const materialLines = pdf.splitTextToSize(data.materials,170);
pdf.text(materialLines,20,y);

y += materialLines.length * 6 + 4;

/* 備註 */

pdf.text("備註：",20,y);
y+=6;

const noteLines = pdf.splitTextToSize(data.notes,170);
pdf.text(noteLines,20,y);

y+=20;

/* 簽名 */

pdf.text("工地主任：_________________",20,y);
pdf.text("監造：_________________",110,y);

pdf.save(`施工日誌_${data.date}.pdf`);

}
