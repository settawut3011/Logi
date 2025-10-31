// 1.แก้โจทย์โดยการเขียนโค้ด
// 2.สร้างฟังก์ชัน ที่รับค่า params/args
// 3.return ผลลัพธ์
// หน่วนเป็น ซม.

// ขนาด container
const widthContainer = 1;
const lenghtContainer = 3;
const heightContainer = 2;
const sizeContainer = widthContainer * lenghtContainer * heightContainer;

// ขนาดกล่องแต่ละใบ
const box1 = 1 * 1 * 1;
const box2 = 20 * 30 * 40;
const box3 = 30 * 10 * 30;

// ฟังก์ชันเครื่องมือตรวจสอบขนาด box ว่าใส่ใน container ได้หรือไหม ?
function checkbox(sizebox) {
  return sizeContainer > sizebox;
}

// ตรวจสอบขนาด box แต่ละชิ้น ว่าใส่ใน container ได้หรือไหม ?
checkbox(box1);
checkbox(box2);
checkbox(box3);

// แสดงผลลัพธ์
console.log(checkbox(box1));
console.log(checkbox(box2));
console.log(checkbox(box3));
