const lang = document.documentElement.lang;

const CATS = {
  length: { en: "Length", ar: "الطول", units: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, ft: 0.3048, in: 0.0254, yd: 0.9144 } },
  weight: { en: "Weight", ar: "الوزن", units: { kg: 1, g: 0.001, mg: 0.000001, t: 1000, lb: 0.45359237, oz: 0.028349523125 } },
  volume: { en: "Volume", ar: "الحجم", units: { l: 1, ml: 0.001, gal: 3.785411784, cup: 0.2365882365 } },
  temp: { en: "Temperature", ar: "الحرارة", units: { c: 1, f: 1, k: 1 } }
};

const NAMES = {
  en: {
    m: "Meters", km: "Kilometers", cm: "Centimeters", mm: "Millimeters", mi: "Miles", ft: "Feet", in: "Inches", yd: "Yards",
    kg: "Kilograms", g: "Grams", mg: "Milligrams", t: "Metric tons", lb: "Pounds", oz: "Ounces",
    l: "Liters", ml: "Milliliters", gal: "Gallons (US)", cup: "Cups (US)",
    c: "Celsius", f: "Fahrenheit", k: "Kelvin"
  },
  ar: {
    m: "متر", km: "كيلومتر", cm: "سنتيمتر", mm: "ملّيمتر", mi: "ميل", ft: "قدم", in: "بوصة", yd: "ياردة",
    kg: "كيلوغرام", g: "غرام", mg: "ميلّيغرام", t: "طن", lb: "رطل (باوند)", oz: "أونصة",
    l: "لتر", ml: "ملّيلتر", gal: "غالون (أمريكي)", cup: "كوب (أمريكي)",
    c: "سيلسيوس", f: "فهرنهايت", k: "كلفن"
  }
}[lang];

const cat = document.getElementById("cat");
const val = document.getElementById("val");
const from = document.getElementById("from");
const to = document.getElementById("to");
const out = document.getElementById("result");
const swap = document.getElementById("swap");

function toCelsius(v, u) {
  if (u === "c") return v;
  if (u === "f") return (v - 32) * 5 / 9;
  return v - 273.15;
}

function fromCelsius(c, u) {
  if (u === "c") return c;
  if (u === "f") return c * 9 / 5 + 32;
  return c + 273.15;
}

function convert() {
  const v = parseFloat(val.value);
  if (isNaN(v)) {
    out.textContent = "";
    return;
  }
  let r;
  if (cat.value === "temp") {
    r = fromCelsius(toCelsius(v, from.value), to.value);
  } else {
    const u = CATS[cat.value].units;
    r = v * u[from.value] / u[to.value];
  }
  out.textContent = `${v} ${NAMES[from.value]} = ${Number(r.toPrecision(10))} ${NAMES[to.value]}`;
}

function fillUnits() {
  const keys = Object.keys(CATS[cat.value].units);
  [from, to].forEach(sel => {
    sel.innerHTML = "";
    keys.forEach(k => sel.add(new Option(NAMES[k], k)));
  });
  to.selectedIndex = Math.min(1, keys.length - 1);
  convert();
}

Object.keys(CATS).forEach(k => cat.add(new Option(CATS[k][lang], k)));

cat.addEventListener("change", fillUnits);
[val, from, to].forEach(el => el.addEventListener("input", convert));
swap.addEventListener("click", () => {
  const t = from.value;
  from.value = to.value;
  to.value = t;
  convert();
});

fillUnits();