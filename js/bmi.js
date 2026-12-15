const T = {
  en: {
    bad: "Please enter a valid weight and height.",
    bmi: "Your BMI",
    cat: "Category",
    under: "Underweight",
    normal: "Normal weight",
    over: "Overweight",
    obese: "Obesity",
    note: "This is a general indicator only and not medical advice."
  },
  ar: {
    bad: "اكتب وزن وطول صحيحين.",
    bmi: "مؤشرك",
    cat: "الفئة",
    under: "نحافة",
    normal: "وزن طبيعي",
    over: "زيادة في الوزن",
    obese: "سمنة",
    note: "هذا مؤشر عام فقط وليس نصيحة طبية."
  }
}[document.documentElement.lang];

const weight = document.getElementById("weight");
const height = document.getElementById("height");
const go = document.getElementById("go");
const out = document.getElementById("result");

go.addEventListener("click", () => {
  const kg = parseFloat(weight.value);
  const cm = parseFloat(height.value);
  if (!(kg >= 2 && kg <= 500) || !(cm >= 50 && cm <= 250)) {
    out.textContent = T.bad;
    return;
  }
  const m = cm / 100;
  const bmi = kg / (m * m);
  let cat = T.obese;
  if (bmi < 18.5) cat = T.under;
  else if (bmi < 25) cat = T.normal;
  else if (bmi < 30) cat = T.over;
  out.innerHTML =
    `<p><strong>${T.bmi}:</strong> ${bmi.toFixed(1)}</p>` +
    `<p><strong>${T.cat}:</strong> ${cat}</p>` +
    `<p>${T.note}</p>`;
});