const T = {
  en: { before: "Original", after: "Converted", unsupported: "Your browser does not support this format. Try JPG or PNG." },
  ar: { before: "الأصلي", after: "المحوّل", unsupported: "متصفحك لا يدعم هذه الصيغة. جرّب JPG أو PNG." }
}[document.documentElement.lang];

const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

const file = document.getElementById("file");
const fmt = document.getElementById("fmt");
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
  img.onload = convert;
  img.src = URL.createObjectURL(f);
});

fmt.addEventListener("change", convert);
quality.addEventListener("input", () => {
  qv.textContent = quality.value;
  convert();
});

function convert() {
  if (!img) return;
  const type = fmt.value;
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d");
  if (type === "image/jpeg") {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
  }
  ctx.drawImage(img, 0, 0);
  c.toBlob(blob => {
    if (!blob || blob.type !== type) {
      info.textContent = T.unsupported;
      dl.hidden = true;
      return;
    }
    const url = URL.createObjectURL(blob);
    preview.src = url;
    dl.href = url;
    dl.download = "converted." + EXT[type];
    dl.hidden = false;
    info.textContent = `${T.before}: ${kb(originalSize)} → ${T.after}: ${kb(blob.size)}`;
  }, type, quality.value / 100);
}