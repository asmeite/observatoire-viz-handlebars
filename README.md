# observatoire-viz-handlebars

Code generique des charts Handlebars de l Observatoire des Territoires (Superset). Le chart ne garde qu une petite iframe : elle charge le script du depot et lui passe ses parametres.

- `src/tableau.js` : `DGOM.tableau(id, donnees, options)`, tableau croise (lignes x colonnes), police Marianne, style DGOM.
- `fonts/` : sous-ensembles Marianne 400 et 700 (latin + accents francais).
- `build.py` : produit `dist/dgom-tableau.js` (police en base64, car la CSP de Superset n autorise les polices que depuis `self` et `data:`).
- `tests/test_tableau.py` : test de rendu avec quickjs (`pip install quickjs`).
- `snippet_tableau_defm.html` : le chart Handlebars a coller dans Superset.
- `snippet_test_csp.html` : a coller d abord pour verifier que la CSP autorise jsdelivr.

## Publier une version
1. `python3 build.py && python3 tests/test_tableau.py`
2. commit puis tag : `git tag v1.0.1 && git push --tags`
3. dans le snippet, changer `@v1.0.0` en `@v1.0.1`. Ne jamais utiliser `@main` (cache de plusieurs heures, et toute modification casserait tous les dashboards).

## Regles du snippet colle dans Superset (srcdoc entre apostrophes)
Pas d apostrophe, pas de commentaire `//`, pas de `%` litteral, pas de regex. Les libelles des options s ecrivent sans apostrophe ni accent : la comparaison ignore casse, accents et ponctuation (`Taux devolution annuelle` correspond a `Taux d evolution annuelle (%)`).

## Depot public
jsdelivr ne sert que des depots publics : n y mettre ni donnee, ni identifiant, ni URL interne.
