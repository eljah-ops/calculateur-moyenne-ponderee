(function (root) {
  "use strict";

  function lireNombre(valeur) {
    if (typeof valeur === "number") {
      return Number.isFinite(valeur) ? valeur : null;
    }

    if (typeof valeur !== "string") {
      return null;
    }

    const texte = valeur.trim();
    if (texte === "") {
      return null;
    }

    const normalise = texte.replace(",", ".");
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalise)) {
      return null;
    }

    const nombre = Number(normalise);
    return Number.isFinite(nombre) ? nombre : null;
  }

  function partiesDecimales(valeur) {
    const texte = String(valeur).trim().replace(",", ".");
    const correspondance = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(texte);
    if (!correspondance) return null;
    const signe = correspondance[1] === "-" ? -1n : 1n;
    const entier = correspondance[2] || "0";
    const fraction = correspondance[3] || "";
    const exposant = Number(correspondance[4] || 0);
    return { mantisse: signe * BigInt((entier + fraction) || "0"), echelle: fraction.length - exposant };
  }

  function entierAEchelle(partie, echelle) {
    return partie.mantisse * (10n ** BigInt(echelle - partie.echelle));
  }

  function calculerMoyenne(lignes) {
    if (!Array.isArray(lignes) || lignes.length === 0) {
      return { ok: false, erreur: "Ajoutez au moins une note." };
    }

    const valeurs = [];
    let echelle = 0;

    for (let index = 0; index < lignes.length; index += 1) {
      const ligne = lignes[index];
      const numero = index + 1;

      if (ligne === null || typeof ligne !== "object") {
        return { ok: false, erreur: `La ligne ${numero} est invalide.` };
      }

      const note = lireNombre(ligne.note);
      if (note === null) {
        return { ok: false, erreur: `La note de la ligne ${numero} doit être un nombre.` };
      }
      if (note < 0 || note > 20) {
        return { ok: false, erreur: `La note de la ligne ${numero} doit être comprise entre 0 et 20.` };
      }

      const coefficient = lireNombre(ligne.coefficient);
      if (coefficient === null) {
        return { ok: false, erreur: `Le coefficient de la ligne ${numero} doit être un nombre.` };
      }
      if (coefficient <= 0) {
        return { ok: false, erreur: `Le coefficient de la ligne ${numero} doit être supérieur à 0.` };
      }

      const noteExacte = partiesDecimales(ligne.note);
      const coefficientExact = partiesDecimales(ligne.coefficient);
      echelle = Math.max(echelle, noteExacte.echelle, coefficientExact.echelle);
      valeurs.push({ note: noteExacte, coefficient: coefficientExact });
    }

    let totalPondere = 0n;
    let totalCoefficients = 0n;
    for (const ligne of valeurs) {
      const note = entierAEchelle(ligne.note, echelle);
      const coefficient = entierAEchelle(ligne.coefficient, echelle);
      totalPondere += note * coefficient;
      totalCoefficients += coefficient;
    }
    const denominateur = totalCoefficients * (10n ** BigInt(echelle));
    const centiemes = (totalPondere * 100n * 2n + denominateur) / (denominateur * 2n);
    return {
      ok: true,
      moyenne: Number(centiemes) / 100,
    };
  }

  root.calculerMoyenne = calculerMoyenne;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { calculerMoyenne };
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
