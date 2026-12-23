const test = require("node:test");
const assert = require("node:assert");
const { convert } = require("./converter.js");

test("36.6 °C переводится в 97.88 °F и 309.75 K", () => {
  const r = convert(36.6, "C");
  assert.strictEqual(r.F.toFixed(2), "97.88");
  assert.strictEqual(r.K.toFixed(2), "309.75");
});

test("32 °F равно 0 °C", () => {
  assert.strictEqual(convert(32, "F").C, 0);
});

test("0 K равно -273.15 °C", () => {
  assert.strictEqual(convert(0, "K").C, -273.15);
});

test("температура ниже абсолютного нуля отклоняется", () => {
  assert.strictEqual(convert(-300, "C"), null);
});

test("неизвестная шкала отклоняется", () => {
  assert.strictEqual(convert(10, "X"), null);
});
