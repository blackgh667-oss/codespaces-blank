const lang = document.documentElement.lang;
try { localStorage.setItem("lang", lang); } catch (e) {}

const page = location.pathname.split("/").pop().replace(".html", "") || "index";

const DESC = {
  en: {
    "compress-image": "Compress images online for free. Reduce JPG and PNG file size right in your browser. Nothing is uploaded.",
    "images-to-pdf": "Convert one or more images to a single PDF file for free. Works in your browser, no upload and no sign-up.",
    "qr-code": "Create a free QR code for any link or text and download it as an image. No sign-up.",
    "word-counter": "Count the words, characters, sentences and reading time of any text instantly. Free online word counter.",
    "password-generator": "Generate strong random passwords online for free. Choose the length and characters. Nothing is sent to a server.",
    "age-calculator": "Calculate your exact age in years, months and days from your birth date. Free online age calculator.",
    "percentage-calculator": "Free percentage calculator: find a percentage of a number, what percent one number is of another, and percentage change.",
    "about": "About this website: free online tools that run in your browser.",
    "privacy": "Privacy policy of our free online tools website."
  },
  ar: {
    "compress-image": "صغّر حجم الصور مجانا على الإنترنت. قلّل حجم صور JPG وPNG داخل متصفحك دون رفعها إلى أي خادم.",
    "images-to-pdf": "حوّل صورة أو عدة صور إلى ملف PDF واحد مجانا. يعمل داخل متصفحك وبدون تسجيل.",
    "qr-code": "أنشئ رمز QR مجانا لأي رابط أو نص وحمّله كصورة. بدون تسجيل.",
    "word-counter": "اعرف عدد الكلمات والحروف والجمل ووقت القراءة لأي نص فورا. عدّاد كلمات مجاني.",
    "password-generator": "أنشئ كلمات سر قوية وعشوائية مجانا. اختر الطول والرموز. لا يتم إرسال أي شيء إلى خادم.",
    "age-calculator": "احسب عمرك بدقة بالسنوات والشهور والأيام من تاريخ ميلادك. حاسبة عمر مجانية.",
    "percentage-calculator": "حاسبة نسبة مئوية مجانية: احسب نسبة من رقم، وكم تمثل نسبة رقم من آخر، ونسبة التغيّر.",
    "about": "من نحن: أدوات مجانية على الإنترنت تعمل داخل متصفحك.",
    "privacy": "سياسة الخصوصية لموقع الأدوات المجانية."
  }
};

if (!document.querySelector('meta[name="description"]') && DESC[lang] && DESC[lang][page]) {
  const m = document.createElement("meta");
  m.name = "description";
  m.content = DESC[lang][page];
  document.head.appendChild(m);
}

const L = {
  en: { about: "About", privacy: "Privacy Policy", contact: "Contact" },
  ar: { about: "من نحن", privacy: "سياسة الخصوصية", contact: "اتصل بنا" }
}[lang];

const footer = document.createElement("footer");
footer.innerHTML =
  `<a href="about.html">${L.about}</a> · <a href="privacy.html">${L.privacy}</a> · <a href="contact.html">${L.contact}</a>`;
document.body.appendChild(footer);