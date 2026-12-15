const T = {
  en: { bad: "Please enter valid numbers.", res: "Result" },
  ar: { bad: "اكتب أرقام صحيحة.", res: "النتيجة" }
}[document.documentElement.lang];

const fmt = n => Number(n.toFixed(4)).toString();

function run(btnId, aId, bId, outId, fn, suffix) {
  document.getElementById(btnId).addEventListener("click", () => {
    const a = parseFloat(document.getElementById(aId).value);
    const b = parseFloat(document.getElementById(bId).value);
    const out = document.getElementById(outId);
    if (isNaN(a) || isNaN(b)) {
      out.textContent = T.bad;
      return;
    }
    const r = fn(a, b);
    out.textContent = isFinite(r) ? `${T.res}: ${fmt(r)}${suffix}` : T.bad;
  });
}

run("go1", "a1", "b1", "r1", (a, b) => (a / 100) * b, "");
run("go2", "a2", "b2", "r2", (a, b) => (a / b) * 100, "%");
run("go3", "a3", "b3", "r3", (a, b) => ((b - a) / a) * 100, "%");