// Перевод температуры между шкалами C, F и K (как в КР3, вариант 9)
const ABS_ZERO_C = -273.15;

function toCelsius(value, scale) {
  if (scale === "C") return value;
  if (scale === "F") return (value - 32) * 5 / 9;
  if (scale === "K") return value - 273.15;
  return null;
}

function convert(value, scale) {
  if (typeof value !== "number" || Number.isNaN(value)) return null;
  const c = toCelsius(value, scale);
  if (c === null || c < ABS_ZERO_C) return null;
  return { C: c, F: c * 9 / 5 + 32, K: c + 273.15 };
}

if (typeof module !== "undefined") {
  module.exports = { toCelsius, convert };
}

if (typeof document !== "undefined") {
  document.getElementById("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = parseFloat(document.getElementById("value").value.replace(",", "."));
    const scale = document.getElementById("scale").value;
    const r = convert(value, scale);
    const out = document.getElementById("result");
    out.textContent = r === null
      ? "Ошибка: введите число не ниже абсолютного нуля"
      : `${r.C.toFixed(2)} °C = ${r.F.toFixed(2)} °F = ${r.K.toFixed(2)} K`;
  });
}
