const lang = document.documentElement.lang;
const T = {
  en: {
    pick: "Please choose a date.",
    bad: "Please enter a valid Hijri year (1300-1600), month (1-12) and day (1-30).",
    none: "That Hijri date does not exist.",
    note: "Based on the Umm al-Qura calendar. It may differ by a day from local moon sighting.",
    locH: "en-u-ca-islamic-umalqura",
    locG: "en-GB"
  },
  ar: {
    pick: "اختر تاريخا.",
    bad: "اكتب سنة هجرية صحيحة (1300 إلى 1600) وشهرا (1 إلى 12) ويوما (1 إلى 30).",
    none: "هذا التاريخ الهجري غير موجود.",
    note: "حسب تقويم أم القرى. قد يختلف بيوم واحد عن رؤية الهلال في بلدك.",
    locH: "ar-SA-u-ca-islamic-umalqura-nu-latn",
    locG: "ar-u-nu-latn"
  }
}[lang];

const numFmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" });
const hijriFmt = new Intl.DateTimeFormat(T.locH, { day: "numeric", month: "long", year: "numeric" });
const gregFmt = new Intl.DateTimeFormat(T.locG, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

function hijriParts(d) {
  const o = {};
  numFmt.formatToParts(d).forEach(p => {
    if (p.type === "day" || p.type === "month" || p.type === "year") o[p.type] = parseInt(p.value, 10);
  });
  return o;
}

function hijriToGregorian(hy, hm, hd) {
  const gy = Math.floor(hy * 0.970229 + 621.5744);
  let d = new Date(gy - 1, 5, 1);
  for (let i = 0; i < 1000; i++) {
    const p = hijriParts(d);
    if (p.year === hy && p.month === hm && p.day === hd) return d;
    d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  }
  return null;
}

const gDate = document.getElementById("g-date");
const gGo = document.getElementById("g-go");
const gOut = document.getElementById("g-out");
const hYear = document.getElementById("h-year");
const hMonth = document.getElementById("h-month");
const hDay = document.getElementById("h-day");
const hGo = document.getElementById("h-go");
const hOut = document.getElementById("h-out");

gGo.addEventListener("click", () => {
  if (!gDate.value) {
    gOut.textContent = T.pick;
    return;
  }
  const [y, m, d] = gDate.value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  gOut.innerHTML = `${hijriFmt.format(date)}<br><small>${T.note}</small>`;
});

hGo.addEventListener("click", () => {
  const hy = parseInt(hYear.value, 10);
  const hm = parseInt(hMonth.value, 10);
  const hd = parseInt(hDay.value, 10);
  if (!(hy >= 1300 && hy <= 1600) || !(hm >= 1 && hm <= 12) || !(hd >= 1 && hd <= 30)) {
    hOut.textContent = T.bad;
    return;
  }
  const found = hijriToGregorian(hy, hm, hd);
  hOut.innerHTML = found ? `${gregFmt.format(found)}<br><small>${T.note}</small>` : T.none;
});