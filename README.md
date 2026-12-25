# Calculateur de moyenne pondérée

Une petite page web pour calculer une moyenne sur 20 à partir de notes et de coefficients. Elle fonctionne en ligne ou hors connexion, sans installation, et vos notes restent sur votre appareil.

**[Utiliser le calculateur en ligne](https://eljah-ops.github.io/calculateur-moyenne-ponderee/)**

![Le calculateur affichant une moyenne de 12,79 sur 20 pour trois matières](docs/capture.png)

## Utilisation

Le plus simple est d'ouvrir la [version en ligne](https://eljah-ops.github.io/calculateur-moyenne-ponderee/). Pour l'utiliser sans connexion :

1. Téléchargez le projet : bouton **Code**, puis **Download ZIP**, ou :

   ```bash
   git clone https://github.com/eljah-ops/calculateur-moyenne-ponderee.git
   ```

2. Ouvrez `index.html` dans votre navigateur.
3. Saisissez les notes et les coefficients, puis cliquez sur **Calculer la moyenne**.

## Fonctionnalités

- Ajout et suppression de matières
- Virgule ou point pour les décimales : `12,5` et `12.5` sont acceptés
- Arrondi au centième, demi-centième vers le haut : `2,175` donne `2,18`
- Message qui indique la ligne à corriger en cas d'erreur
- Affichage adapté au téléphone et à l'ordinateur
- Utilisable au clavier, avec des champs étiquetés pour les lecteurs d'écran

## Règles de calcul

```text
moyenne = somme(note × coefficient) / somme(coefficients)
```

| Saisie | Valeurs acceptées |
|---|---|
| Note | De 0 à 20 |
| Coefficient | Strictement supérieur à 0 |

Le calcul se fait sur des entiers, pas sur des nombres à virgule flottante. Cela évite les erreurs d'arrondi comme `2,17` au lieu de `2,18`.

## Utiliser la fonction dans votre code

```js
const { calculerMoyenne } = require("./moyenne.js");

calculerMoyenne([
  { note: "12,5", coefficient: 2 },
  { note: 8, coefficient: 1 },
]);
// { ok: true, moyenne: 11 }

calculerMoyenne([{ note: 25, coefficient: 1 }]);
// { ok: false, erreur: "La note de la ligne 1 doit être comprise entre 0 et 20." }
```

Dans une page web, chargez `moyenne.js` avec une balise `<script>` : la fonction `calculerMoyenne` devient disponible partout.

## Tests

Les tests demandent [Node.js](https://nodejs.org/) 20 ou plus récent. Il n'y a aucune dépendance à installer.

```bash
node --test
```

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page : structure, styles et interactions |
| `moyenne.js` | Le calcul et la validation des saisies |
| `moyenne.test.js` | Les tests automatisés |
