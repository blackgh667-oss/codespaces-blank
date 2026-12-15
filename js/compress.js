const T = {
  en: { before: "Before", after: "After", saved: "saved" },
  ar: { before: "قبل", after: "بعد", saved: "وفّرت" }
}[document.documentElement.lang];

const file = document.getElementById("file");
const quality = document.getElementById("quality");
const qv = document.getElementById("qv");
const info = document.getElementById("info");
const preview = document.getElementById("preview");
const dl = document.getElementById("download");
let img = null, originalSize = 0;

const kb = n => Math.round(n / 1024) + " KB";

file.addEventListener("change", () => {
  const f = file.files[0];
  if (!f) return;
  originalSize = f.size;
  img = new Image();
  img.onload = compress;
  img.src = URL.createObjectURL(f);
});

quality.addEventListener("input", () => {
  qv.textContent = quality.value;
  if (img) compress();
});

function compress() {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0);
  c.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    preview.src = url;
    dl.href = url;
    dl.hidden = false;
    const pct = Math.round((1 - blob.size / originalSize) * 100);
    info.textContent = `${T.before}: ${kb(originalSize)} → ${T.after}: ${kb(blob.size)} (${T.saved} ${pct}%)`;
  }, "image/jpeg", quality.value / 100);
}