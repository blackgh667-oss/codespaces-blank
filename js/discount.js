const T = {
  en: { bad: "Enter a price and a discount between 0 and 100.", final: "Price after discount", saved: "You save" },
  ar: { bad: "اكتب سعرا ونسبة خصم بين 0 و100.", final: "السعر بعد الخصم", saved: "وفّرت" }
}[document.documentElement.lang];

const price = document.getElementById("price");
const disc = document.getElementById("disc");
const out = document.getElementById("result");

const fmt = n => Number(n.toFixed(2)).toString();

function calc() {
  const p = parseFloat(price.value);
  const d = parseFloat(disc.value);
  if (isNaN(p) && isNaN(d)) {
    out.textContent = "";
    return;
  }
  if (isNaN(p) || isNaN(d) || p < 0 || d < 0 || d > 100) {
    out.textContent = T.bad;
    return;
  }
  const finalPrice = p * (1 - d / 100);
  out.innerHTML =
    `<p><strong>${T.final}:</strong> ${fmt(finalPrice)}</p>` +
    `<p><strong>${T.saved}:</strong> ${fmt(p - finalPrice)}</p>`;
}

price.addEventListener("input", calc);
disc.addEventListener("input", calc);