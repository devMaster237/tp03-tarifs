## Exercice 1 - Valider et empaqueter le code en local
- Manipulation : npm install, npm ci, npm run lint, npm test, npm run build, tar -tzf
- Attendu : trois groupes de tests verts, archive npm produite (package/package.json, package/src/tarif.js)
- Observé : à compléter.
- Explication : à compléter.
- Preuve : sortie des commandes, contenu de l'archive

## Exercice 2 - Exécuter les mêmes contrôles sur GitHub
- Manipulation : push sur main, consultation Actions > CI tarifs
- Attendu : job validation vert, deux artefacts (paquet-tarif, rapport-tests)
- Observé : nom du job, étape d'installation, artefacts disponibles
- Explication : rôle de npm ci, du cache, du contrôle avant fusion
- Preuve : liens vers les artefacts, rapport TAP téléchargé

## Exercice 3 - Provoquer une régression puis la corriger
- Manipulation : branche feature/tarif-borne, modification opérateur <= en <, PR, run rouge, correction, run vert, fusion
- Attendu : run rouge (1000g → 1500 FCFA au lieu de 1000), pas de paquet-tarif, présence rapport-tests, run vert après correction
- Observé : valeur d'entrée, résultat attendu, résultat calculé, ordre des runs
- Explication : pourquoi changer l'aurait assertion masqué la régression
- Preuve : liens runs rouge et vert, paquet .tgz du run vert, rapport TAP du run rouge

## Exercice complémentaire - Exiger un contrôle avant fusion
- Manipulation : règle de protection de branche, Require status checks, nouvelle PR
- Attendu : fusion bloquée avant run vert, autorisée après
- Observé : statuts avant/après run réussi
- Explication : rôle de la règle
- Preuve : captures d'écran ou description des statuts