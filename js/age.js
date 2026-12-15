const T = {
  en: {
    pick: "Please choose your birth date.",
    future: "That date is in the future.",
    age: "Your age",
    y: "years", m: "months", d: "days",
    total: "Total days lived",
    next: "Days until your next birthday"
  },
  ar: {
    pick: "اختار تاريخ ميلادك.",
    future: "هذا التاريخ في المستقبل.",
    age: "عمرك",
    y: "سنة", m: "شهر", d: "يوم",
    total: "مجموع الأيام اللي عشتها",
    next: "الأيام الباقية لعيد ميلادك"
  }
}[document.documentElement.lang];

const birth = document.getElementById("birth");
const calc = document.getElementById("calc");
const out = document.getElementById("result");

calc.addEventListener("click", () => {
  if (!birth.value) {
    out.textContent = T.pick;
    return;
  }
  const b = new Date(birth.value + "T00:00:00");
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (b > today) {
    out.textContent = T.future;
    return;
  }
  let y = today.getFullYear() - b.getFullYear();
  let m = today.getMonth() - b.getMonth();
  let d = today.getDate() - b.getDate();
  if (d < 0) {
    m--;
    d += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y--;
    m += 12;
  }
  const total = Math.floor((today - b) / 86400000);
  let next = new Date(today.getFullYear(), b.getMonth(), b.getDate());
  if (next < today) {
    next = new Date(today.getFullYear() + 1, b.getMonth(), b.getDate());
  }
  const left = Math.round((next - today) / 86400000);
  out.innerHTML =
    `<p><strong>${T.age}:</strong> ${y} ${T.y}, ${m} ${T.m}, ${d} ${T.d}</p>` +
    `<p><strong>${T.total}:</strong> ${total}</p>` +
    `<p><strong>${T.next}:</strong> ${left}</p>`;
});