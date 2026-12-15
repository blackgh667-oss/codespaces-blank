const T = {
  en: { empty: "Please type a link or text first." },
  ar: { empty: "اكتب رابط أو نص الأول." }
}[document.documentElement.lang];

const text = document.getElementById("text");
const make = document.getElementById("make");
const box = document.getElementById("qr");
const dl = document.getElementById("download");
const msg = document.getElementById("msg");

make.addEventListener("click", () => {
  const value = text.value.trim();
  if (!value) {
    msg.textContent = T.empty;
    return;
  }
  msg.textContent = "";
  box.innerHTML = "";
  box.style.cssText = "background:#fff;padding:16px;display:inline-block";
  new QRCode(box, { text: value, width: 256, height: 256 });
  setTimeout(() => {
    const canvas = box.querySelector("canvas");
    if (canvas) {
      dl.href = canvas.toDataURL("image/png");
      dl.hidden = false;
    }
  }, 150);
});