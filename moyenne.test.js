"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { calculerMoyenne } = require("./moyenne.js");

test("calcule une moyenne simple", () => {
  assert.deepEqual(
    calculerMoyenne([
      { note: 10, coefficient: 1 },
      { note: 14, coefficient: 1 },
    ]),
    { ok: true, moyenne: 12 },
  );
});

test("calcule une moyenne pondérée", () => {
  assert.deepEqual(
    calculerMoyenne([
      { note: "10", coefficient: "1" },
      { note: "15", coefficient: "3" },
    ]),
    { ok: true, moyenne: 13.75 },
  );
});

test("accepte la virgule décimale et arrondit à deux décimales", () => {
  assert.deepEqual(
    calculerMoyenne([
      { note: "12,5", coefficient: 1 },
      { note: "13,34", coefficient: 1 },
    ]),
    { ok: true, moyenne: 12.92 },
  );
});

test("arrondit les demi-centièmes vers le haut", () => {
  assert.deepEqual(calculerMoyenne([
    { note: "1.90", coefficient: 1 },
    { note: "2.45", coefficient: 1 },
  ]), { ok: true, moyenne: 2.18 });
});

test("arrondit correctement toutes les paires de notes proches", () => {
  for (let a = 0; a <= 20.000001; a += 0.05) {
    for (let b = a; b <= Math.min(20, a + 0.60) + 0.000001; b += 0.05) {
      const aCentièmes = Math.round(a * 100);
      const bCentièmes = Math.round(b * 100);
      const attendu = Math.floor((aCentièmes + bCentièmes + 1) / 2) / 100;
      const resultat = calculerMoyenne([
        { note: a.toFixed(2), coefficient: 1 },
        { note: b.toFixed(2), coefficient: 1 },
      ]);
      assert.deepEqual(resultat, { ok: true, moyenne: attendu }, `a=${a.toFixed(2)}, b=${b.toFixed(2)}`);
    }
  }
});

test("accepte les notes limites 0 et 20", () => {
  assert.deepEqual(calculerMoyenne([
    { note: 0, coefficient: 2 },
    { note: 20, coefficient: 2 },
  ]), { ok: true, moyenne: 10 });
});

test("accepte un coefficient décimal strictement positif", () => {
  assert.deepEqual(
    calculerMoyenne([{ note: 8, coefficient: "0,5" }]),
    { ok: true, moyenne: 8 },
  );
});

test("rejette un tableau vide ou non fourni", () => {
  for (const lignes of [[], null, undefined, {}]) {
    const resultat = calculerMoyenne(lignes);
    assert.equal(resultat.ok, false);
    assert.equal(typeof resultat.erreur, "string");
  }
});

test("rejette une note vide, non numérique ou non finie", () => {
  for (const note of ["", "   ", "abc", NaN, Infinity, null]) {
    assert.equal(calculerMoyenne([{ note, coefficient: 1 }]).ok, false);
  }
});

test("rejette une note inférieure à 0 ou supérieure à 20", () => {
  for (const note of [-0.01, 20.01, "21"]) {
    assert.equal(calculerMoyenne([{ note, coefficient: 1 }]).ok, false);
  }
});

test("rejette un coefficient vide, non numérique ou non fini", () => {
  for (const coefficient of ["", "   ", "abc", NaN, Infinity, null]) {
    assert.equal(calculerMoyenne([{ note: 10, coefficient }]).ok, false);
  }
});

test("rejette un coefficient nul ou négatif", () => {
  for (const coefficient of [0, -1, "0", "-0,5"]) {
    assert.equal(calculerMoyenne([{ note: 10, coefficient }]).ok, false);
  }
});

test("rejette les lignes mal formées et les chaînes numériques invalides", () => {
  assert.equal(calculerMoyenne([null]).ok, false);
  assert.equal(calculerMoyenne([{ note: "1,2,3", coefficient: 1 }]).ok, false);
  assert.equal(calculerMoyenne([{ note: 10, coefficient: "0x10" }]).ok, false);
});

test("rejette la notation scientifique saisie", () => {
  assert.equal(calculerMoyenne([{ note: "1e-99999999", coefficient: 1 }]).ok, false);
  assert.equal(calculerMoyenne([{ note: 10, coefficient: "1e1" }]).ok, false);
});
