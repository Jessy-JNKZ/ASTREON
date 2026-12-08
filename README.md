# Astreon — Theme WordPress v2.0.0

## Installation
1. Copier astreon-wp/ dans wp-content/themes/
2. Copier game/img/ et game/music/ depuis votre projet dans wp-content/themes/astreon-wp/game/
   Renommer app-3.js -> game/app.js et styles-2.css -> game/styles.css
3. Activer le theme dans WordPress > Apparence > Themes
4. Creer une page avec le template "Jeu Astreon" (slug /jouer/ ou /play/)
5. Reglages > Lecture > Page statique > selectionner la homepage

## Compatibilite
- PHP 8.0+, WordPress 6.0+
- Compatible Polylang / WPML (detection automatique FR/EN)
- Chemins img/ et music/ resolus automatiquement via le shim dans templates/game.php
