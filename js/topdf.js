const T = {
  en: { pick: "Please choose at least one image.", done: "Done! Your PDF is downloading." },
  ar: { pick: "اختار صورة وحدة على الأقل.", done: "تم! ملف PDF يتحمّل الآن." }
}[document.documentElement.lang];

const files = document.getElementById("files");
const make = document.getElementById("make");
const msg = document.getElementById("msg");

function load(f) {
  return new Promise(res => {
    const i = new Image();
    i.onload = () => res(i);
    i.src = URL.createObjectURL(f);
  });
}

make.addEventListener("click", async () => {
  const list = [...files.files];
  if (!list.length) { msg.textContent = T.pick; return; }
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  const pw = pdf.internal.pageSize.getWidth();
  const ph = pdf.internal.pageSize.getHeight();
  for (let i = 0; i < list.length; i++) {
    const img = await load(list[i]);
    const r = Math.min(pw / img.naturalWidth, ph / img.naturalHeight);
    const w = img.naturalWidth * r, h = img.naturalHeight * r;
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0);
    if (i > 0) pdf.addPage();
    pdf.addImage(c.toDataURL("image/jpeg", 0.9), "JPEG", (pw - w) / 2, (ph - h) / 2, w, h);
  }
  pdf.save("images.pdf");
  msg.textContent = T.done;
});