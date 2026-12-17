// Car quiz: Toyota Hilux Travo Z Edition (1–5) and Land Cruiser FJ (6–10), in the order of the Q&A slide.
// Loaded by the big screen only (phones never receive the answer key).
// options are in on-screen order: A = top-left, B = top-right, C = bottom-left, D = bottom-right.
// correct = index of the right option (0 = A … 3 = D). note = shown on the big screen after the reveal.
window.QUIZ = {
  title: "รถพันธุ์ทน",
  subtitle: "Hilux Travo Z Edition × Land Cruiser FJ",
  seconds: 20,
  questions: [
    // ---- TOYOTA HILUX TRAVO Z EDITION ----
    { q: "ไฮลักซ์ ทราโว่ แซด อิดิชั่น มี tagline ว่า “ทรงแซด สาย…” อะไร?",
      img: ["img/hx-road.jpg"], options: ["สายหล่อ", "สายลุย", "สายซิ่ง", "สายแกร่ง"], correct: 0 },
    { q: "ในเครื่องยนต์ GD Super Power มีหัวฉีดอะไรที่ทำให้รถประหยัดน้ำมัน?",
      img: ["img/hx-cabin.jpg"], options: ["หัวฉีด D-4D", "หัวฉีด VVT-i", "หัวฉีด i-ART (ไอ-อาร์ท)", "หัวฉีด Eco-Jet"], correct: 2 },
    { q: "เครื่องยนต์ GD Super Power สามารถรองรับน้ำมัน B20 ได้หรือไม่?",
      img: ["img/hilux.jpg"], options: ["ไม่ได้", "ได้เฉพาะ B7", "ต้องดัดแปลงเครื่องก่อน", "ได้"], correct: 3 },
    { q: "หน้าจอของไฮลักซ์ ทราโว่ แซด อิดิชั่น มีขนาดกี่นิ้ว?",
      img: ["img/hx-carplay.jpg"], options: ["7 นิ้ว", "8 นิ้ว", "9 นิ้ว", "10.25 นิ้ว"], correct: 1 },
    { q: "ดีไซน์ด้านหน้าของไฮลักซ์ ทราโว่ แซด อิดิชั่น มีชื่อเรียกว่าอะไร?",
      img: ["img/hx-front.jpg"], options: ["Z-Blade", "Hammer Head", "Cyber Arrow", "Sharp Edge"], correct: 2 },
    // ---- TOYOTA LAND CRUISER FJ ----
    { q: "แลนด์ครุยเซอร์ เอฟเจ (LC FJ) มี tagline ว่าอะไร?",
      img: ["img/lcfj.jpg"], options: ["Born to Explore", "Bold & Unbound", "Built for Adventure", "Tough & Free"], correct: 1,
      note: "เป็นให้ชัด ไปให้สุด" },
    { q: "LC FJ มีดีไซน์ที่โดดเด่นและเป็นเอกลักษณ์อย่างไร?",
      img: ["img/lc-front.jpg"], options: ["ทรงสี่เหลี่ยมขอบมุมตัด สไตล์ลูกเต๋า", "ทรงโค้งมน สไตล์หยดน้ำ", "ทรงลิ่มเตี้ย สไตล์สปอร์ตคูเป้", "ทรงยาวลาด สไตล์ซีดาน"], correct: 0,
      note: "ผสานความสนุกและความแข็งแกร่ง" },
    { q: "กล้องมองรอบคันของ LC FJ มีฟังก์ชั่นอะไร ที่ช่วยรองรับการขับขี่ออฟโรด?",
      img: ["img/lc-offroad.jpg"], options: ["Night Vision มองเห็นในที่มืด", "Auto Parking ช่วยจอดอัตโนมัติ", "Rain Mode ไล่หยดน้ำบนเลนส์", "Off-road mode แสดงภาพพื้นใต้ท้องรถ"], correct: 3 },
    { q: "LC FJ มีฟังก์ชั่นอะไรที่ช่วยลดอาการล้อหมุนฟรี ช่วยการออกตัวบนพื้นที่ลื่น?",
      img: ["img/lc-dash.jpg"], options: ["Sport Mode", "Eco Mode", "2nd Start Mode", "Launch Control"], correct: 2 },
    { q: "Land Cruiser เป็นตำนานในเรื่องความแข็งแกร่งและสมรรถนะการขับขี่มากว่ากี่ปี?",
      img: ["img/lc-cabin.jpg"], options: ["50 ปี", "60 ปี", "70 ปี", "75 ปี"], correct: 3,
      note: "พิธีกร: tie-in โปรโมชั่นครบรอบ 75 ปี Land Cruiser" },
  ],
};
