# Dossier /game/

Placez ici : index.html, app-3.js, styles-2.css (vos fichiers de jeu)

## Intégrer la sauvegarde WordPress

Dans index.html avant </body> :
  <script src="bridge.js"></script>

Dans le JS du jeu :
  AstreonBridge.save(saveObj);           // sauvegarder
  AstreonBridge.load().then(d => {...}); // charger

## Structure recommandée
game/
  index.html, app-3.js, styles-2.css, bridge.js

Les dossiers img/ et music/ se placent à la RACINE du thème.
