const mail = document.getElementById("mail");
const email = (window.SITE && window.SITE.email) || "";
mail.href = "mailto:" + email;
mail.textContent = email;