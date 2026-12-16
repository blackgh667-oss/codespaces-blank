const T = {
  en: { copy: "Copy", copied: "Copied!" },
  ar: { copy: "نسخ", copied: "تم النسخ!" }
}[document.documentElement.lang];

const text = document.getElementById("text");
const copy = document.getElementById("copy");

const ops = {
  upper: s => s.toUpperCase(),
  lower: s => s.toLowerCase(),
  title: s => s.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()),
  spaces: s => s.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim(),
  tashkeel: s => s.replace(/[\u064B-\u065F\u0670\u0640]/g, "")
};

document.querySelectorAll("[data-op]").forEach(b => {
  b.addEventListener("click", () => {
    text.value = ops[b.dataset.op](text.value);
  });
});

copy.addEventListener("click", () => {
  if (!text.value) return;
  navigator.clipboard.writeText(text.value);
  copy.textContent = T.copied;
  setTimeout(() => { copy.textContent = T.copy; }, 1500);
});