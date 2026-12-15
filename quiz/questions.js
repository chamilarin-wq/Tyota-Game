// Questions from "Toyota Watch Party_Ars v Man U 20 DEC - Game", slides 5–26.
// Loaded by the big screen only (phones never receive the answer key).
// options are listed in on-screen order: A = top-left, B = top-right, C = bottom-left, D = bottom-right.
// correct = index of the right option (0 = A … 3 = D).
window.QUIZ = {
  title: "แฟนพันธุ์ทน",
  subtitle: "เป็นแฟนพันธุ์ทนจริง จะทนผ่านสิ่งนี้มาได้แล้ว",
  seconds: 20,
  questions: [
    { q: "ลิเวอร์พูลชนะแมนยู 7-0 ที่ Anfield เกิดขึ้นในฤดูกาลไหน?",
      img: ["img/q1.jpg"], options: ["2020/21", "2021/22", "2022/23", "2023/24"], correct: 2 },
    { q: "มหาบุรุษ ดิโอโก้ ดาโลต์ ผ่านแผ่นดินกุนซือผีมาแล้วกี่คน",
      img: ["img/q2.jpg"], options: ["8", "9", "10", "11"], correct: 1 },
    { q: "ใครไม่ใช่มหาเทพของแมนยู",
      img: [], options: ["แดนนี เวลเบก", "เจสซี่ ลินการ์ด", "แพทริค ดอร์กู", "ซลาตัน อิบราฮิโมวิช"], correct: 3 },
    { q: "หลังป๋าวางมือ ต้องทนการเปลี่ยนกุนซือมาแล้วกี่ครั้ง? (นับทั้งถาวรและชั่วคราว)",
      img: ["img/q4.jpg"], options: ["9", "10", "11", "12"], correct: 3 },
    { q: "แฟนปืนต้องทนกี่ปี ก่อนกลับมาได้แชมป์อีกครั้ง ฤดูกาลที่แล้ว",
      img: ["img/q5.jpg"], options: ["21", "22", "23", "24"], correct: 1 },
    { q: "ภาพไหนคือโค้ชคนปัจจุบันของแมนยู",
      img: [], options: ["ภาพ A", "ภาพ B", "ภาพ C", "ภาพ D"],
      optionImg: ["img/q6a.jpg", "img/q6b.jpg", "img/q6c.jpg", "img/q6d.jpg"], correct: 3 },
    { q: "ฤดูกาล 22/23 ปืนเคยนำจ่าฝูงนานที่สุดกี่วัน แล้วดันจบที่ไม่ได้แชมป์ 😭 (นานสุดเป็นสถิติพรีเมียร์ลีก)",
      img: ["img/q7b.jpg", "img/q7a.jpg"], options: ["198", "218", "228", "248"], correct: 3 },
    { q: "แมนยู เคยชนะ อาร์เซนอล เยอะที่สุดสกอร์เท่าไหร่",
      img: ["img/q8.jpg"], options: ["6-1", "7-0", "8-2", "9-2"], correct: 2 },
    { q: "ทีมไหนไม่เคยได้ UCL",
      img: [], options: ["สเตอัว บูคาเรสต์", "สตาร์ เบลเกรด", "แอสตัน วิลล่า", "อาร์เซนอล"], correct: 3 },
    { q: "นักเตะปืน 4 คนนี้ ใครยิงประตูเยอะสุด",
      img: [], options: ["ยาย่า โซโนโก้", "ราฮีม สเตอร์ลิง", "วิลเลียน", "โจเอล แคมป์เบลล์"], correct: 3 },
    { q: "อเดบายอร์ วิ่งไกลแค่ไหน เพื่อมาสไลด์เข่าต่อหน้าแฟนปืน",
      img: ["img/q11.jpg"], options: ["สุดฝั่งแม่น้ำ", "สุดฝั่งทวีป", "สุดขอบทะเล", "สุดสนาม"], correct: 3 },
  ],
};
