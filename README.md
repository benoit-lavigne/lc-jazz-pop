# LC Jazz Pop

Site du comité de parents du programme Jazz Pop de l'école secondaire Le Carrefour, à Varennes. Projet à approuver par l'école avant la mise en ligne.

- `logo/` : logo officiel (instruments blancs pour fond foncé, noirs pour fond pâle).
- `demo/` : première page d'accueil, style non retenu. Modifier `corps.html`, `style.css` ou `script.js`, puis assembler :
  `cd demo && python3 assembler.py ../logo/LogoFondTransparent_InstrumentsNoirs.svg`
- `propositions/` : deux propositions de style (A « Montez le son », B « Ça va swinguer »). Assembler avec `sh propositions/construire.sh`.
- `accueil/` : page d'accueil retenue. Modifier `corps.html`, `style.css` ou `script.js`, puis `cd accueil && python3 assembler.py`. Les phrases d'ouverture sont dans `script.js` ; il en vient une autre à chaque chargement.
- `theme/` : à venir, thème WordPress par blocs.

Polices : Archivo, Outfit et Shrikhand (licence libre OFL).
