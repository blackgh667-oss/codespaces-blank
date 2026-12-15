const lang = document.documentElement.lang;
localStorage.setItem("lang", lang);

const L = {
  en: { about: "About", privacy: "Privacy Policy" },
  ar: { about: "من نحن", privacy: "سياسة الخصوصية" }
}[lang];

const footer = document.createElement("footer");
footer.innerHTML = `<a href="about.html">${L.about}</a> · <a href="privacy.html">${L.privacy}</a>`;
document.body.appendChild(footer);