const T = {
  en: { words: "Words", chars: "Characters", noSpace: "Characters (no spaces)", sentences: "Sentences", read: "Reading time (minutes)" },
  ar: { words: "الكلمات", chars: "الحروف", noSpace: "الحروف (بدون فراغات)", sentences: "الجمل", read: "وقت القراءة (دقائق)" }
}[document.documentElement.lang];

const text = document.getElementById("text");
const stats = document.getElementById("stats");

function update() {
  const v = text.value;
  const words = v.trim() ? v.trim().split(/\s+/).length : 0;
  const chars = v.length;
  const noSpace = v.replace(/\s/g, "").length;
  const sentences = (v.match(/[^.!?؟]+[.!?؟]+/g) || []).length;
  const minutes = Math.ceil(words / 200);
  stats.innerHTML =
    `<li>${T.words}: ${words}</li>` +
    `<li>${T.chars}: ${chars}</li>` +
    `<li>${T.noSpace}: ${noSpace}</li>` +
    `<li>${T.sentences}: ${sentences}</li>` +
    `<li>${T.read}: ${minutes}</li>`;
}

text.addEventListener("input", update);
update();