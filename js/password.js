const T = {
  en: { copy: "Copy", copied: "Copied!" },
  ar: { copy: "نسخ", copied: "تم النسخ!" }
}[document.documentElement.lang];

const len = document.getElementById("len");
const lv = document.getElementById("lv");
const upper = document.getElementById("upper");
const lower = document.getElementById("lower");
const digits = document.getElementById("digits");
const symbols = document.getElementById("symbols");
const out = document.getElementById("out");
const gen = document.getElementById("gen");
const copy = document.getElementById("copy");

function generate() {
  let chars = "";
  if (upper.checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lower.checked) chars += "abcdefghijklmnopqrstuvwxyz";
  if (digits.checked) chars += "0123456789";
  if (symbols.checked) chars += "!@#$%^&*()-_=+[]{};:,.?";
  if (!chars) {
    out.value = "";
    return;
  }
  const n = Number(len.value);
  const buf = new Uint32Array(n);
  crypto.getRandomValues(buf);
  out.value = Array.from(buf, x => chars[x % chars.length]).join("");
}

len.addEventListener("input", () => {
  lv.textContent = len.value;
  generate();
});
[upper, lower, digits, symbols].forEach(el => el.addEventListener("change", generate));
gen.addEventListener("click", generate);

copy.addEventListener("click", () => {
  if (!out.value) return;
  navigator.clipboard.writeText(out.value);
  copy.textContent = T.copied;
  setTimeout(() => { copy.textContent = T.copy; }, 1500);
});

generate();