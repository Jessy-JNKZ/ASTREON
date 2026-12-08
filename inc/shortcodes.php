<?php
defined('ABSPATH') || exit;

/* [astreon_jouer] */
function astreon_shortcode_jouer($atts) {
    if (!is_user_logged_in()) {
        $lang = astreon_lang();
        $url  = esc_url(home_url('/connexion/'));
        return '<div class="ap-login-required"><p>'
            . ($lang==='fr'
                ? 'Vous devez être <a href="'.$url.'">connecté</a> pour jouer.'
                : 'You must be <a href="'.$url.'">logged in</a> to play.')
            . '</p></div>';
    }
    $tdir = get_template_directory_uri();
    $v    = wp_get_theme()->get('Version');
    wp_enqueue_style('astreon-game-css', $tdir.'/game/styles.css', array(), $v);
    wp_enqueue_script('astreon-base');
    wp_add_inline_style('astreon-game-css', '.shop-item-actions>button .shop-buy-label,.shop-item-actions>button .shop-buy-separator{display:block!important}');
    wp_add_inline_style('astreon-game-css', '.shop-item-actions>button .shop-buy-price.locked,.shop-item-actions>button .shop-buy-price.ready{display:inline-flex!important}');
    wp_add_inline_style('astreon-game-css', '.shop-item-actions>button .shop-buy-price .gold-icon{display:inline-block!important;position:static!important;float:none!important;flex:0 0 auto!important;width:14px!important;height:14px!important;margin:0 0 0 4px!important;vertical-align:middle!important}');
    wp_add_inline_style('astreon-game-css', '.shop-item-actions>button .shop-buy-price{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:6px!important;white-space:nowrap!important}');
    wp_add_inline_style('astreon-game-css', '.shop-item-actions>button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:6px!important}');
    wp_add_inline_style('astreon-game-css', '.shop-item-actions{display:flex!important;align-items:stretch!important;justify-content:center!important}');
    wp_add_inline_style('astreon-game-css', '.volume-control.options-volume.audio-volume-row{display:grid!important;grid-template-columns:minmax(110px,auto) minmax(0,1fr) auto!important;align-items:center!important;gap:12px!important}.volume-control.options-volume.audio-volume-row>span{grid-column:1}.volume-control.options-volume.audio-volume-row>input[type=range]{grid-column:2;min-width:0;width:100%}.volume-control.options-volume.audio-volume-row>button{grid-column:3;justify-self:end}');
    ob_start(); ?>
<div id="astreon-game-wrapper" class="astreon-game-wrapper">
<script>
window.ASTREON_BASE={img:<?php echo json_encode($tdir.'/game/img/'); ?>,music:<?php echo json_encode($tdir.'/game/music/'); ?>};
(function(){
  var B=window.ASTREON_BASE||{},ib=B.img||'',mb=B.music||'';
  function rp(s){if(!s||/^(https?:|data:|blob:|\/)/.test(s))return s;if(s.indexOf('img/')===0)return ib+s.slice(4);if(s.indexOf('music/')===0)return mb+s.slice(6);return s;}
  window.astreonResolvePath=rp;
  var OA=window.Audio;if(OA){window.Audio=function(src){return new OA(rp(src));};window.Audio.prototype=OA.prototype;}
  function patchSrcProto(Ctor){
    if(!Ctor||!Ctor.prototype) return;
    var d=Object.getOwnPropertyDescriptor(Ctor.prototype,'src');
    if(d&&d.set){try{Object.defineProperty(Ctor.prototype,'src',{get:d.get,set:function(v){d.set.call(this,rp(v));},configurable:true});}catch(e){}}
  }
  patchSrcProto(HTMLImageElement);
  patchSrcProto(HTMLAudioElement);
  patchSrcProto(HTMLSourceElement);
  var oldSetAttr=Element.prototype.setAttribute;
  Element.prototype.setAttribute=function(name,value){
    if(name==='src'||name==='href'||name==='poster'){ value = rp(value); }
    return oldSetAttr.call(this,name,value);
  };
  var oldCSS = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function(name, value, priority){
    if((name==='background'||name==='background-image') && typeof value==='string'){
      value = value.replace(/url\((['"]?)(img\/[^)'"]+)\1\)/g, function(_,q,p){ return 'url(' + (q||'') + rp(p) + (q||'') + ')'; });
      value = value.replace(/url\((['"]?)(music\/[^)'"]+)\1\)/g, function(_,q,p){ return 'url(' + (q||'') + rp(p) + (q||'') + ')'; });
    }
    return oldCSS.call(this,name,value,priority);
  };
  ['src','href','poster'].forEach(function(attr){
    var obs=new MutationObserver(function(muts){muts.forEach(function(m){if(m.type==='attributes'&&m.attributeName===attr){var el=m.target,v=el.getAttribute(attr);var nv=rp(v);if(v&&nv!==v) el.setAttribute(attr,nv);}});});
    obs.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:[attr]});
  });
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('#astreon-game-wrapper [src],#astreon-game-wrapper [href],#astreon-game-wrapper [poster]').forEach(function(el){
      ['src','href','poster'].forEach(function(attr){var v=el.getAttribute(attr);var nv=rp(v);if(v&&nv!==v) el.setAttribute(attr,nv);});
    });
    document.body.classList.add('ap-game-page');
    var topbar=document.getElementById('gameTopbar');
    if(topbar){topbar.classList.remove('hidden');topbar.setAttribute('aria-hidden','false');}
  });
})();
</script>
<div id="fpsCounter" class="fps-counter" aria-hidden="true">FPS --</div>
  <div class="app">
    <header class="topbar hidden" id="gameTopbar">
  <div class="topbar-brand">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>logofr.webp" alt="Rune Siege" class="topbar-logo" id="dynamicLogo" decoding="async">
  </div>

      <div class="top-actions" aria-label="Actions du jeu">
        <div id="goldCounter" class="gold-counter" role="status" aria-live="polite" aria-atomic="true"><img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/gold.webp" alt="" class="ui-icon ui-icon-gold" decoding="async" loading="lazy">
  <span>0</span></div>
<button id="shopBtn" type="button" data-i18n="shop" data-i18n-aria-label="openShop">Boutique</button>
<button id="equipmentBtn" type="button" data-i18n="equipment" data-i18n-aria-label="openEquipment">Équipement</button>
<button id="skillsBtn" type="button" data-i18n="skills" data-i18n-aria-label="openSkills">Compétences</button>
<button id="backToMapBtn" type="button" data-i18n="map" data-i18n-aria-label="backToMap">Carte</button>
<button id="helpBtn" type="button" data-i18n-aria-label="openHelp">?</button>
<button id="topbarOptionsBtn" type="button" class="icon-btn settings-btn" data-i18n-aria-label="openOptions">⚙</button>
<button id="fullscreenBtn" type="button" class="fullscreen-btn" data-i18n-aria-label="fullscreen" aria-pressed="false" data-i18n-title="fullscreen">⛶</button>
</div>
    </header>

    <main id="appMain">
<section
  class="screen screen-active main-menu-screen"
  id="mainMenuScreen"
  aria-labelledby="mainMenuTitle"
>
  <div class="wide-panel center-panel compact-center main-menu-shell">

    <h2 class="title-main" id="mainMenuTitle"></h2>

    <section class="main-menu-card">
      <p class="menu-kicker" data-i18n="menuKicker">Puzzle RPG tactique</p>

<div class="main-menu-actions">
  <button id="startBtn" class="primary large-btn start-btn-main" type="button" data-i18n="start">Commencer</button>
  <button id="optionsBtn" class="primary large-btn" type="button" data-i18n="options">Option</button>
  <button id="jukeboxBtn" class="primary large-btn" type="button" data-i18n="music">Musiques</button>
  <button id="menuCodexBtn" class="large-btn" type="button" data-i18n="codex">CODEX</button>
  <button id="menuAchievementsBtn" class="large-btn" type="button" data-i18n="achievements">Succès</button>
  <button id="menuCreditsBtn" class="large-btn" type="button" data-i18n="credits">CRÉDITS</button>
</div>

      <div class="main-menu-footer" aria-label="Caractéristiques du jeu"></div>
    </section>

    <aside class="main-menu-help-home" aria-labelledby="homeHelpTitle">
      <div class="main-menu-help-card">
        <p class="main-menu-help-kicker" data-i18n="quickGuide">Guide rapide</p>
<h3 id="homeHelpTitle" class="main-menu-help-title" data-i18n="helpTitle">Comment jouer</h3>

        <div class="main-menu-help-content">

  <p data-i18n-html="miniGuideObjective">
    <strong>Objectif :</strong> réduis les PV ennemis à 0 avant qu’il ne fasse pareil.
  </p>

  <p data-i18n-html="miniGuideMatch3">
    <strong>Match-3 :</strong> échange 2 runes adjacentes pour créer une ligne de 3+ identiques.
  </p>

  <p data-i18n-html="miniGuideChains">
    <strong>Chaînes :</strong> les combos automatiques après un match déclenchent des réactions en cascade.
  </p>

  <p data-i18n-html="miniGuideMana">
    <strong>Mana :</strong> chaque rune élémentaire alimente les compétences de ton héros.
  </p>

  <p data-i18n-html="miniGuideAffinity">
    <strong>Affinités :</strong> certains héros gagnent plus de mana selon l’élément utilisé.
  </p>

  <p data-i18n-html="miniGuideSkulls">
    <strong>Crânes :</strong> infligent directement des dégâts — plus tu en relies, plus ça frappe fort.
  </p>

  <p data-i18n-html="miniGuideBonus">
    <strong>4+ runes :</strong> donne un <strong>tour bonus</strong> → énorme pour enchaîner.
  </p>

  <p data-i18n-html="miniGuideSkills">
    <strong>Compétences :</strong> utilisent du mana pour attaquer, défendre ou contrôler.
  </p>

  <p data-i18n-html="miniGuideTiming">
    <strong>Timing :</strong> prépare tes coups à l’avance plutôt que jouer au hasard.
  </p>

  <p data-i18n-html="miniGuideTip">
    <strong>Conseil :</strong> vise les setups de combos plutôt que les petits matchs.
  </p>

</div>

<button id="homeHelpBtn" class="large-btn" type="button" data-i18n="helpKicker">Guide complet</button>
      </div>
    </aside>

  </div>
</section>

      <section
  class="screen"
  id="saveSlotsScreen"
  aria-labelledby="saveSlotsTitle"
  aria-hidden="true"
>
  <section class="panel wide-panel compact-panel">
    <h2 id="saveSlotsTitle" data-i18n="saveSlotsTitle">
      Choisir une sauvegarde
    </h2>

    <p class="hint" id="saveSlotsHint" data-i18n="saveSlotsHint">
      Sélectionne l’un des 4 emplacements. Une sauvegarde vide ouvre la création de personnage.
      Une sauvegarde existante charge directement la campagne.
    </p>

    <div
      id="saveSlotsGrid"
      class="save-slots-grid"
      aria-describedby="saveSlotsHint"
    ></div>
  </section>
</section>

<section
  class="screen"
  id="characterScreen"
  aria-labelledby="characterTitle"
  aria-hidden="true"
>
  <section class="panel intro-panel wide-panel compact-panel character-premium-panel">
    <div class="character-premium-shell">
      <header class="hero-selection-header">
        <div class="hero-selection-title-block">
          <p class="selection-eyebrow">Porte-Rune</p>
          <h2 id="characterTitle" data-i18n="characterTitle">
            Création du personnage
          </h2>
          <p class="hint" id="characterHint" data-i18n="characterHint">
            Choisis le héros associé à cette sauvegarde.
          </p>
        </div>
        <div id="trueEndTrackerDynamic" class="hero-selection-progress"></div>
      </header>

      <div
        id="heroCards"
        class="hero-cards hero-cards-premium"
        aria-describedby="characterHint"
      ></div>

      <div class="character-confirm-bar">
        <button
          id="confirmCharacterBtn"
          class="primary large-btn"
          type="button"
          data-i18n="confirmCharacter"
        >
          Valider le personnage
        </button>
      </div>
    </div>
  </section>
</section>

<section
  class="screen"
  id="mapScreen"
  aria-labelledby="mapTitle"
  aria-hidden="true"
>
  <section class="panel map-panel wide-panel compact-panel">
    <div class="map-header">
      <div>
        <h2 id="mapTitle" data-i18n="mapTitle">
          Carte des niveaux
        </h2>

        <p
          id="saveSummary"
          class="hint"
          role="status"
          aria-live="polite"
        ></p>
      </div>

            <div class="save-badges" aria-label="Informations de sauvegarde">
              <span id="saveSlotBadge" class="save-badge"></span>
              <span id="saveHeroBadge" class="save-badge"></span>
            </div>
          </div>

          <div id="levelList" class="level-list" aria-label="Liste des niveaux"></div>
        </section>
      </section>

      <section
        class="screen"
        id="gameScreen"
        aria-labelledby="gameScreenTitle"
        aria-hidden="true"
      >
        <div class="layout battle-layout">
          <section
            class="panel hero-select side-column left-column"
            aria-labelledby="playerPanelTitle"
          >
            <div id="playerBattleView" class="battle-view">
              <h3 id="playerPanelTitle">Joueur</h3>
              <div id="playerPanel"></div>
            </div>
          </section>

          <section class="panel board-panel center-column" aria-labelledby="boardTitle">
            <h3 id="boardTitle" class="sr-only">Plateau de combat</h3>

            <div class="combatants" aria-label="État du combat">
              <section class="combat-card player" aria-labelledby="playerName">
                <h3 id="playerName" class="combat-title">
                  <span class="combat-name" data-i18n="heroes">Héros</span>
                  <span id="playerStatus" class="combat-statuses"></span>
                </h3>

                <div class="hp-bar hp-bar-labeled" aria-label="Points de vie du joueur">
                  <span id="playerHpBar"></span>
                  <em id="playerHpText">PV</em>
                </div>
              </section>

              <section class="combat-card enemy" aria-labelledby="enemyName">
                <h3 id="enemyName" class="combat-title enemy-themed-name">
                  <span class="combat-name" data-i18n="enemy">Ennemi</span>
                  <span id="enemyStatus" class="combat-statuses"></span>
                </h3>

                <div class="hp-bar hp-bar-labeled" aria-label="Points de vie de l’ennemi">
                  <span id="enemyHpBar"></span>
                  <em id="enemyHpText">PV</em>
                </div>
              </section>
            </div>

            <div class="turn-hud" aria-label="Indicateur de tour">
  <div id="turnBanner" class="turn-banner" role="status" aria-live="polite" aria-atomic="true" data-i18n="prepareExpedition">
    Prépare ton expédition
  </div>

  <div class="turn-timeline" aria-hidden="true">
    <span class="turn-dot player-dot" data-i18n="player">Joueur</span>
    <span class="turn-track">
      <span id="turnTimelineFill" class="turn-timeline-fill"></span>
    </span>
    <span class="turn-dot enemy-dot" data-i18n="enemy">Ennemi</span>
  </div>
</div>

            <div class="board-wrap" aria-labelledby="boardTitle">
              <div
                id="board"
                class="board"
                role="grid"
                aria-label="Grille de jeu"
              ></div>
              <div
                id="boardFxLayer"
                class="board-fx-layer"
                aria-hidden="true"
              ></div>
            </div>

            <div class="legend" aria-label="Légende des runes">
  <span class="legend-item">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/fire.webp" alt="" class="legend-icon" decoding="async" loading="lazy">
    <span data-i18n="fire">Feu</span>
  </span>

  <span class="legend-item">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/water.webp" alt="" class="legend-icon" decoding="async" loading="lazy">
    <span data-i18n="water">Eau</span>
  </span>

  <span class="legend-item">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/nature.webp" alt="" class="legend-icon" decoding="async" loading="lazy">
    <span data-i18n="nature">Nature</span>
  </span>

  <span class="legend-item">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/electric.webp" alt="" class="legend-icon" decoding="async" loading="lazy">
    <span data-i18n="electric">Électrique</span>
  </span>

  <span class="legend-item">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/skull.webp" alt="" class="legend-icon" decoding="async" loading="lazy">
    <span data-i18n="damage">Dégâts</span>
  </span>

  <span class="legend-item">
    <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/gold.webp" alt="" class="legend-icon" decoding="async" loading="lazy">
    <span data-i18n="gold">Or</span>
  </span>
</div>
          </section>

          <aside
            class="panel side-panel side-column right-column"
            aria-labelledby="enemyPanelTitle"
          >
            <div id="enemyBattleView" class="battle-view">
              <h3 id="enemyPanelTitle">Ennemi</h3>
              <div id="enemyPanel"></div>

              <section class="journal-wrap" aria-labelledby="battleLogTitle">
                <h3 id="battleLogTitle">Journal</h3>
                <div
                  id="logBattle"
                  class="log"
                  role="log"
                  aria-live="polite"
                  aria-atomic="false"
                  aria-relevant="additions text"
                ></div>
              </section>
            </div>
          </aside>
        </div>
      </section>
    </main>

<div id="itemPreviewOverlay" class="overlay hidden" role="dialog" aria-modal="true" aria-labelledby="itemPreviewTitle" aria-hidden="true">
  <div class="modal-card item-preview-card">
    <div class="shop-topbar">
      <div id="itemPreviewTitle" class="end-title victory" data-i18n="equippedItem">
  Objet équipé
</div>
<button
  id="closeItemPreviewBtn"
  class="primary"
  type="button"
  data-i18n="close"
>
  Fermer
</button>    </div>

    <div id="itemPreviewContent" class="item-preview-content"></div>
  </div>
</div>

<div
  id="quitBattleOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="quitBattleTitle"
  aria-describedby="quitBattleMessage"
  aria-hidden="true"
>
  <div class="modal-card quit-battle-card compact-modal">
    <div class="quit-battle-content">
      <div id="quitBattleTitle" class="end-title danger-title" data-i18n="quitBattleTitle">Quitter le combat</div>
      <p id="quitBattleMessage" class="hint quit-battle-message" data-i18n="quitBattleMessage">
        Êtes-vous sûr de vouloir quitter le combat ?
      </p>
      <div class="quit-battle-actions">
        <button id="confirmQuitBattleBtn" class="primary danger-btn" type="button" data-i18n="quitBattleYes">Oui</button>
        <button id="cancelQuitBattleBtn" type="button" data-i18n="quitBattleNo">Non</button>
      </div>
    </div>
  </div>
</div>

<div
  id="helpOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="helpTitle"
  aria-describedby="helpDescription"
  aria-hidden="true"
>
  <div class="modal-card help-card">

    <div class="help-header">
      <p class="help-kicker" data-i18n="helpKicker">Guide complet</p>
      <h2 id="helpTitle" class="help-title" data-i18n="helpTitle">Comment jouer</h2>
      <p class="help-subtitle" data-i18n="helpSubtitle">
        Maîtrise le plateau, prépare tes chaînes, exploite les runes spéciales et utilise ton mana au bon moment.
      </p>
    </div>

    <div id="helpDescription" class="help-body">
      
      <section class="help-block help-block-goal">
        <h3 data-i18n="helpGoalTitle">Objectif du combat</h3>
        <p data-i18n-html="helpGoalText">
          Réduis les PV de l’ennemi à <strong>0</strong> avant qu’il ne fasse tomber les tiens. Si tes PV atteignent 0, le combat est perdu.
        </p>
      </section>

      <section class="help-grid">
        <article class="help-rule-card">
          <h3 data-i18n="helpBoardTitle">Plateau</h3>
          <p data-i18n-html="helpBoardText1">Échange 2 blocs adjacents uniquement si le déplacement crée une ligne de <strong>3 symboles identiques ou plus</strong>.</p>
          <p data-i18n="helpBoardText2">Un échange invalide est automatiquement annulé.</p>
        </article>

        <article class="help-rule-card">
          <h3 data-i18n="helpChainsTitle">Chaînes</h3>
          <p data-i18n="helpChainsText1">Après un match, les blocs disparaissent, ceux du dessus tombent et de nouveaux blocs arrivent.</p>
          <p data-i18n="helpChainsText2">Si un nouvel alignement apparaît, il est résolu en cascade.</p>
        </article>

        <article class="help-rule-card important">
          <h3 data-i18n="helpBonusTurnTitle">Tour bonus</h3>
          <p data-i18n-html="helpBonusTurnText1">Un alignement de <strong>4 blocs ou plus</strong> accorde un tour bonus.</p>
          <p data-i18n="helpBonusTurnText2">C’est l’une des meilleures façons d’enchaîner sans laisser jouer l’ennemi.</p>
        </article>

        <article class="help-rule-card">
          <h3 data-i18n="helpSkullsTitle">Skulls</h3>
          <p data-i18n="helpSkullsText1">Les têtes de mort infligent directement des dégâts à la cible.</p>
          <p data-i18n="helpSkullsText2">Plus le groupe est grand, plus les dégâts sont élevés.</p>
        </article>
      </section>

      <section class="help-block">
        <h3 data-i18n="helpSpecialRunesTitle">Runes spéciales</h3>
        <p data-i18n="helpSpecialRunesText">
          Les grands alignements peuvent créer des runes spéciales. Elles restent sur le plateau et déclenchent un effet puissant lorsqu’elles sont détruites dans un match ou par une autre explosion.
        </p>

        <div class="help-grid">
          <article class="help-rule-card important">
            <div class="help-rune-title-row">
              <span class="help-special-rune-logo help-special-rune-logo--explosive" aria-hidden="true">✦</span>
              <h3 data-i18n="helpExplosiveRuneTitle">Rune explosive</h3>
            </div>
            <p data-i18n-html="helpExplosiveRuneText1">Créée avec un alignement de <strong>4 blocs</strong>.</p>
            <p data-i18n-html="helpExplosiveRuneText2">Quand elle est détruite, elle détruit <strong>toute sa ligne et sa colonne</strong>.</p>
          </article>

          <article class="help-rule-card important">
            <div class="help-rune-title-row">
              <span class="help-special-rune-logo help-special-rune-logo--major" aria-hidden="true">◆</span>
              <h3 data-i18n="helpMajorRuneTitle">Rune majeure</h3>
            </div>
            <p data-i18n-html="helpMajorRuneText1">Créée avec un alignement de <strong>5 blocs ou plus</strong>.</p>
            <p data-i18n-html="helpMajorRuneText2">Quand elle est détruite, elle détruit <strong>toutes les runes du même type</strong>.</p>
          </article>

          <article class="help-rule-card important">
            <div class="help-rune-title-row">
              <span class="help-special-rune-logo help-special-rune-logo--unstable" aria-hidden="true">!</span>
              <h3 data-i18n="helpUnstableRuneTitle">Rune instable</h3>
            </div>
            <p data-i18n="helpUnstableRuneText1">Elle peut apparaître naturellement sur le plateau après certaines chutes.</p>
            <p data-i18n-html="helpUnstableRuneText2">Elle change régulièrement de nature et détruit les <strong>8 cases autour d’elle</strong> lorsqu’elle est détruite.</p>
          </article>

          <article class="help-rule-card important">
            <div class="help-rune-title-row">
              <span class="help-special-rune-logo help-special-rune-logo--shard" aria-hidden="true">✧</span>
              <h3 data-i18n="helpShardRuneTitle">Rune d’éclat</h3>
            </div>
            <p data-i18n-html="helpShardRuneText1">Créée par un alignement en <strong>T</strong>, en <strong>L</strong> ou en <strong>+</strong>.</p>
            <p data-i18n-html="helpShardRuneText2">Quand elle est détruite, elle brise les <strong>4 cases orthogonales proches</strong>.</p>
          </article>

          <article class="help-rule-card important">
            <div class="help-rune-title-row">
              <span class="help-special-rune-logo help-special-rune-logo--sealed-pouch" aria-hidden="true">☠</span>
              <h3 data-i18n="helpSealedSkullPouchTitle">Bourse-crâne scellée</h3>
            </div>
            <p data-i18n="helpSealedSkullPouchText1">Elle peut apparaître naturellement sur le plateau dans certaines conditions.</p>
            <p data-i18n-html="helpSealedSkullPouchText2">Elle se détruit uniquement dans une ligne de <strong>4 blocs ou plus</strong> avec n’importe quel élément, puis ajoute la bourse à l’inventaire et donne les 3 autres manas.</p>
          </article>

          <article class="help-rule-card">
            <h3 data-i18n="helpChainReactionTitle">Réactions en chaîne</h3>
            <p data-i18n="helpChainReactionText1">Une rune spéciale peut en déclencher une autre.</p>
            <p data-i18n="helpChainReactionText2">Bien placées, elles peuvent nettoyer une grande partie du plateau et générer beaucoup de mana, d’XP ou de dégâts.</p>
          </article>
        </div>
      </section>

      <section class="help-block">
        <h3 data-i18n="helpXpTitle">XP, niveaux & build</h3>
        <p data-i18n-html="helpXpText1">Chaque match te fait gagner de l’<strong>XP</strong>. Les blocs élémentaires donnent de l’expérience, l’or en donne un peu moins, et les <strong>skulls</strong> en donnent davantage.</p>
        <p data-i18n-html="helpXpText2">Les grands matchs sont particulièrement importants : un alignement de <strong>4 blocs</strong> donne un bonus d’XP, et un alignement de <strong>5 blocs ou plus</strong> donne un bonus encore plus fort.</p>
        <p data-i18n-html="helpXpText3">En gagnant assez d’XP, ton héros monte de niveau, jusqu’au <strong>niveau 50</strong>. Chaque niveau gagné donne <strong>1 point de compétence</strong>.</p>
        <p data-i18n="helpXpText4">Ces points servent à débloquer de nouvelles compétences propres à ton héros. Certaines coûtent peu de points, d’autres demandent plus d’investissement mais sont beaucoup plus puissantes.</p>
        <p data-i18n-html="helpXpText5">Tu ne peux équiper que <strong>3 compétences actives</strong> à la fois. Pense donc ton build selon ton style : dégâts directs, contrôle, soin, barrière, génération de mana ou transformation du plateau.</p>
      </section>

      <section class="help-block">
        <h3 data-i18n="helpManaTitle">Mana & compétences en combat</h3>
        <p data-i18n-html="helpManaText1">Les blocs <strong>Feu</strong>, <strong>Eau</strong>, <strong>Nature</strong> et <strong>Électrique</strong> donnent du mana de leur élément. Ce mana sert à lancer les compétences équipées de ton héros.</p>
        <p data-i18n="helpManaText2">Chaque héros possède ses propres affinités : selon le personnage, certains éléments rapportent plus ou moins de mana. Certains passifs peuvent aussi ajouter du mana bonus.</p>
        <p data-i18n="helpManaText3">Les compétences peuvent infliger des dégâts, soigner, donner de la barrière, appliquer un contrôle, renforcer les skulls ou transformer le plateau.</p>
      </section>

      <section class="help-block">
        <h3 data-i18n="helpElementsTitle">Éléments & faiblesses</h3>

        <div class="element-cycle help-element-cycle">
          <span class="element-node">
            <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/fire.webp" alt="Feu" decoding="async" loading="lazy">
            <em data-i18n="fire">Feu</em>
          </span>
          <span class="cycle-arrow">&gt;</span>
          <span class="element-node">
            <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/nature.webp" alt="Nature" decoding="async" loading="lazy">
            <em data-i18n="nature">Nature</em>
          </span>
          <span class="cycle-arrow">&gt;</span>
          <span class="element-node">
            <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/water.webp" alt="Eau" decoding="async" loading="lazy">
            <em data-i18n="water">Eau</em>
          </span>
          <span class="cycle-arrow">&gt;</span>
          <span class="element-node">
            <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/electric.webp" alt="Foudre" decoding="async" loading="lazy">
            <em data-i18n="electric">Foudre</em>
          </span>
          <span class="cycle-arrow">&gt;</span>
          <span class="element-node">
            <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/fire.webp" alt="Feu" decoding="async" loading="lazy">
            <em data-i18n="fire">Feu</em>
          </span>
        </div>

        <div class="help-stats-row">
          <p data-i18n-html="helpWeaknessText"><strong>Faiblesse touchée :</strong> +50 % dégâts.</p>
          <p data-i18n-html="helpResistanceText"><strong>Élément résisté :</strong> -25 % dégâts.</p>
        </div>

        <p data-i18n="helpElementsAdvice">
          Choisis tes compétences selon la faiblesse de la cible : frapper le bon élément peut changer l’issue d’un combat.
        </p>
      </section>

      <section class="help-grid">
        <article class="help-rule-card">
          <h3 data-i18n="helpBarrierTitle">Barrière</h3>
          <p data-i18n="helpBarrierText1">La barrière absorbe les dégâts avant les PV.</p>
          <p data-i18n="helpBarrierText2">Tant qu’elle est active, une partie ou la totalité des dégâts est bloquée.</p>
        </article>

        <article class="help-rule-card">
          <h3 data-i18n="helpStatusTitle">Statuts</h3>
          <p data-i18n-html="helpStatusText1"><strong>Brûlure</strong> et <strong>Poison</strong> infligent des dégâts dans le temps.</p>
          <p data-i18n-html="helpStatusText2"><strong>Stun</strong> fait perdre une action. Certains bonus renforcent les skulls ou réduisent les dégâts reçus.</p>
        </article>

        <article class="help-rule-card">
          <h3 data-i18n="helpTurnsTitle">Tours</h3>
          <p data-i18n="helpTurnsText1">Après ton action, le tour passe à l’ennemi, sauf si tu gagnes un tour bonus.</p>
          <p data-i18n="helpTurnsText2">L’ennemi peut aussi utiliser ses compétences et jouer sur le plateau.</p>
        </article>

        <article class="help-rule-card">
          <h3 data-i18n="helpProgressionTitle">Progression</h3>
          <p data-i18n="helpProgressionText1">Les niveaux de campagne se débloquent dans l’ordre après chaque victoire.</p>
          <p data-i18n="helpProgressionText2">Ton héros conserve son or, son inventaire, son niveau, son XP et ses compétences débloquées.</p>
        </article>
      </section>

      <section class="help-block">
        <h3 data-i18n="helpShopTitle">Or, boutique & inventaire</h3>
        <p data-i18n="helpShopText1">Les pièces gagnées pendant les combats ajoutent de l’or à ta sauvegarde. Sur la carte, cet or sert à acheter des potions, objets et amulettes.</p>
        <p data-i18n-html="helpShopText2">L’inventaire est limité à <strong>3 objets au total</strong>. Les potions sont utilisées manuellement en combat, tandis que les amulettes donnent surtout des effets passifs.</p>
      </section>

      <section class="help-block help-tip">
        <h3 data-i18n="helpTipTitle">Conseil tactique</h3>
        <p data-i18n="helpTipText">Ne joue pas seulement le premier match disponible. Prépare des chaînes, vise les éléments utiles à ton héros, exploite les runes spéciales et garde assez de mana pour lancer une compétence au bon moment.</p>
      </section>
    
    </div>

    <div class="help-footer">
      <button id="closeHelpBtn" class="primary" type="button" data-i18n="close">Fermer</button>
    </div>

  </div>
</div>

<div
  id="achievementsOverlay"
  class="overlay hidden achievements-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="achievementsTitle"
  aria-describedby="achievementsDescription"
  aria-hidden="true"
>
  <div class="modal-card achievements-card">
    <div class="achievements-header">
      <div>
        <p class="achievements-kicker" data-i18n="achievementsKicker">Profil global</p>
        <h2 id="achievementsTitle" data-i18n="achievements">Succès</h2>
        <p id="achievementsDescription" class="hint" data-i18n="achievementsDescription">Les succès sont partagés entre toutes les sauvegardes.</p>
      </div>
      <button id="closeAchievementsBtn" class="primary" type="button" data-i18n="close">Fermer</button>
    </div>
    <div id="achievementsProgress" class="achievements-progress" role="status"></div>
    <div id="achievementsGrid" class="achievements-grid" aria-live="polite"></div>
  </div>
</div>

<div id="achievementToastHost" class="achievement-toast-host" aria-live="polite" aria-atomic="false"></div>

   <div
  id="codexOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="codexTitle"
  aria-describedby="codexDescription"
  aria-hidden="true"
>
<div class="modal-card codex-card codex-modal">

  <div class="codex-header">

    <div class="codex-heading">

      <p class="codex-kicker" data-i18n="codexKicker">
        Archives d’Astron
      </p>

      <h2
        id="codexTitle"
        class="codex-title"
        data-i18n="codex"
      >
        Codex
      </h2>

      <p
        id="codexDescription"
        class="codex-description"
        data-i18n="codexDescription"
      >
        Consulte les héros, les monstres et les niveaux du royaume.
      </p>

    </div>

    <div class="codex-header-actions">

      <button
        id="closeCodexBtn"
        class="primary"
        type="button"
        aria-label="Fermer le codex"
        data-i18n="close"
      >
        Fermer
      </button>

    </div>

  </div>

  <div
    class="codex-tabs"
    role="tablist"
    aria-label="Sections du codex"
  >

    <button
      id="codexTabHeroes"
      class="codex-tab active"
      type="button"
      role="tab"
      aria-selected="true"
      aria-controls="codexPanelHeroes"
      data-codex-tab="heroes"
      data-i18n="heroes"
    >
      Héros
    </button>

    <button
      id="codexTabMonsters"
      class="codex-tab"
      type="button"
      role="tab"
      aria-selected="false"
      aria-controls="codexPanelMonsters"
      data-codex-tab="monsters"
      data-i18n="monsters"
    >
      Monstres
    </button>

    <button
      id="codexTabLevels"
      class="codex-tab"
      type="button"
      role="tab"
      aria-selected="false"
      aria-controls="codexPanelLevels"
      data-codex-tab="levels"
      data-i18n="levels"
    >
      Niveaux
    </button>

  </div>

  <div class="codex-body">

    <section
      id="codexPanelHeroes"
      class="codex-panel active"
      role="tabpanel"
      aria-labelledby="codexTabHeroes"
    >
      <div
        id="codexHeroesGrid"
        class="codex-grid codex-character-grid"
      ></div>
    </section>

    <section
      id="codexPanelMonsters"
      class="codex-panel"
      role="tabpanel"
      aria-labelledby="codexTabMonsters"
      hidden
    >
      <div
        id="codexMonstersGrid"
        class="codex-grid codex-character-grid"
      ></div>
    </section>

    <section
      id="codexPanelLevels"
      class="codex-panel"
      role="tabpanel"
      aria-labelledby="codexTabLevels"
      hidden
    >
      <div
        id="codexLevelsGrid"
        class="codex-grid codex-level-grid"
      ></div>
    </section>

  </div>
</div>
</div>

<div
  id="codexLightboxOverlay"
  class="overlay hidden codex-lightbox-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="codexLightboxTitle"
  aria-hidden="true"
>
  <div class="modal-card codex-lightbox-card">
    <div class="codex-lightbox-topbar">
      <h3 id="codexLightboxTitle" class="codex-lightbox-title">Aperçu du niveau</h3>
      <button
        id="closeCodexLightboxBtn"
        class="primary"
        type="button"
        aria-label="Fermer l’aperçu"
      >
        Fermer
      </button>
    </div>

    <figure class="codex-lightbox-figure">
      <img
        id="codexLightboxImg"
        src=""
        alt=""
        class="codex-lightbox-image"
        loading="lazy"
      decoding="async">
      <figcaption id="codexLightboxCaption" class="codex-lightbox-caption"></figcaption>
    </figure>
  </div>
</div>

<div
  id="codexLoreOverlay"
  class="overlay hidden codex-lore-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="codexLoreTitle"
  aria-hidden="true"
>
  <div class="modal-card codex-lore-card">
    <div class="codex-lore-topbar">
      <div>
        <p id="codexLoreKicker" class="codex-lore-kicker">Archive</p>
        <h2 id="codexLoreTitle">Lore</h2>
      </div>

      <button id="closeCodexLoreBtn" class="primary" type="button" data-i18n="close">
  Fermer
</button>
    </div>

    <div id="codexLoreContent" class="codex-lore-content"></div>
  </div>
</div>

<div
  id="heroLoreOverlay"
  class="overlay hidden hero-lore-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="heroLoreTitle"
  aria-hidden="true"
>
  <div class="modal-card hero-lore-card">
  <div class="hero-lore-topbar">
    <div>

      <p
        class="hero-lore-kicker"
        data-i18n="heroLoreKicker"
      >
        Archive du Porte-Rune
      </p>

      <h2
        id="heroLoreTitle"
        data-i18n="heroLoreTitle"
      >
        Lore du héros
      </h2>
    </div>

    <button
      id="closeHeroLoreBtn"
      class="primary"
      type="button"
      data-i18n="close"
    >
      Fermer
    </button>
  </div>

  <div id="heroLoreContent" class="hero-lore-content"></div>
</div>
</div>

<div
  id="musicRoomOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="musicRoomTitle"
  aria-hidden="true"
>
  <div class="modal-card music-room-card compact-modal">

    <div class="music-room-head">
      <div>

        <div
          id="musicRoomTitle"
          class="end-title victory"
          data-i18n="musicLibrary"
        >
          Bibliothèque musicale
        </div>

      </div>
    </div>

    <div
      id="musicRoomCurrent"
      class="music-room-current"
      role="status"
      aria-live="polite"
      data-i18n="noMusicPlaying"
    >
      Aucune musique en lecture.
    </div>

    <audio
      id="musicRoomPlayer"
      class="music-room-player"
      controls
      preload="none"
    ></audio>

    <div
      id="musicRoomList"
      class="music-room-list"
      aria-label="Liste des musiques des maps"
    ></div>

    <button
      id="closeMusicRoomBtn"
      class="primary"
      type="button"
      data-i18n="close"
    >
      Fermer
    </button>

  </div>
</div>

<div
  id="optionsOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="optionsTitle"
  aria-describedby="optionsDescription"
  aria-hidden="true"
>
  <div class="modal-card options-card">

    <div class="options-header">
      <h2 id="optionsTitle" data-i18n="optionsTitle">Options</h2>
      <p id="optionsDescription" class="options-subtitle" data-i18n="optionsDescription">
        Règle ici les volumes audio et active ou coupe séparément les effets et la musique.
      </p>
    </div>

    <div class="options-body">
      <label class="volume-control options-volume language-control" for="languageSelect">
        <span data-i18n="language">Langue</span>
        <select id="languageSelect" class="language-select" aria-label="Langue">
          <option value="fr">Français</option>
          <option value="en">English</option>
        </select>
      </label>

      <div class="volume-control options-volume audio-volume-row" data-audio-row="sfx">
        <span id="sfxLabel" data-i18n="sfx">SFX</span>
        <input id="sfxVolume" type="range" min="0" max="1" step="0.01" value="0.65" aria-label="Volume des effets sonores">
        <button id="muteSfxBtn" class="audio-icon-toggle" type="button" aria-pressed="false" aria-label="Activer ou couper les effets sonores"><span class="audio-toggle-icon" aria-hidden="true"></span></button>
      </div>

      <div class="volume-control options-volume audio-volume-row" data-audio-row="music">
        <span id="musicLabel" data-i18n="music">Music</span>
        <input id="musicVolume" type="range" min="0" max="1" step="0.01" value="0.35" aria-label="Volume de la musique">
        <button id="muteMusicBtn" class="audio-icon-toggle" type="button" aria-pressed="true" aria-label="Activer ou couper la musique"><span class="audio-toggle-icon" aria-hidden="true"></span></button>
      </div>

      <div class="volume-control options-volume audio-volume-row" data-audio-row="voice">
        <span id="voiceLabel" data-i18n="voices">Voix</span>
        <input id="voiceVolume" type="range" min="0" max="1" step="0.01" value="0.85" aria-label="Volume des voix">
        <button id="muteVoiceBtn" class="audio-icon-toggle" type="button" aria-pressed="false" aria-label="Activer ou couper les voix"><span class="audio-toggle-icon" aria-hidden="true"></span></button>
      </div>

      <div class="volume-control options-volume performance-control performance-slider-row">
        <div class="option-copy">
          <span id="performanceProfileLabel" data-i18n="performanceProfile">Graphismes</span>
          <small id="performanceProfileValue" class="option-hint">Équilibré</small>
        </div>
        <div class="graphism-slider-wrap">
          <input id="performanceProfileRange" class="quality-slider" type="range" min="0" max="2" step="1" value="1" aria-label="Graphismes">
          <div class="quality-slider-labels" aria-hidden="true">
            <span data-i18n="performanceProfilePerformance">Performance</span>
            <span data-i18n="performanceProfileBalanced">Équilibré</span>
            <span data-i18n="performanceProfileQuality">Qualité</span>
          </div>
          <select id="performanceProfileSelect" class="language-select sr-only" aria-label="Profil graphique">
            <option value="performance" data-i18n="performanceProfilePerformance">Performance</option>
            <option value="balanced" data-i18n="performanceProfileBalanced">Équilibré</option>
            <option value="quality" data-i18n="performanceProfileQuality">Qualité</option>
          </select>
        </div>
      </div>

      <label class="volume-control options-volume option-toggle-row" for="toggleHoverPopupsBtn">
        <span id="hoverPopupsLabel" data-i18n="hoverPopups">Popups</span>
        <button id="toggleHoverPopupsBtn" type="button" aria-pressed="true">Popups survol : ON</button>
      </label>

      <label class="volume-control options-volume option-toggle-row" for="toggleFpsBtn">
        <span id="fpsLabel" data-i18n="showFps">FPS</span>
        <button id="toggleFpsBtn" type="button" aria-pressed="false">FPS : OFF</button>
      </label>

      <label class="volume-control options-volume option-toggle-row" for="toggleEnemyPhrasesBtn">
        <span id="enemyPhrasesLabel" data-i18n="enemyPhrases">Chuchottements</span>
        <button id="toggleEnemyPhrasesBtn" type="button" aria-pressed="true">Phrases ennemies : ON</button>
      </label>
    </div>

    <div class="options-footer">
      <button id="closeOptionsBtn" class="primary" type="button">Fermer</button>
    </div>

  </div>
</div>

<div
  id="endOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="endTitle"
  aria-describedby="endMessage"
  aria-hidden="true"
>
  <div class="modal-card end-card compact-modal true-final">
    <div id="endTitle" class="end-title">Victoire</div>
    <p
      id="endMessage"
      class="end-message"
      role="status"
      aria-live="polite"
    ></p>
  </div>
</div>

    <!-- =================================================
          VRAIE FIN → CRÉDITS & REMERCIEMENTS INDÉ + MESSAGE PERSONNEL
    ================================================= -->
<div
  id="trueEndingCreditsOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="creditsTitle"
  aria-describedby="creditsIntro"
  aria-hidden="true"
>
  <div class="modal-card credits-card">

    <div class="credits-header">
      <p class="credits-kicker" data-i18n="trueCreditsKicker">Projet indépendant</p>
      <h2 id="creditsTitle" class="credits-title" data-i18n="trueCreditsTitle">Crédits &amp; remerciements</h2>
    </div>

    <div id="creditsIntro" class="credits-body">

      <div class="credits-intro-block">
        <p data-i18n="trueCreditsIntro1">
          Merci d'avoir joué à Astreon - Le Cœur-Rune et la Nuit de Verre.
        </p>
        <p data-i18n="trueCreditsIntro2">
          Ce jeu est un projet indépendant, créé avec beaucoup de temps,
          d'expérimentations… et surtout de passion.
        </p>
        <p data-i18n="trueCreditsIntro3">
          Que tu aies joué quelques minutes ou que tu sois allé plus loin,
          ça compte énormément.
        </p>
      </div>

      <div class="credits-section">
        <h3 data-i18n="trueCreditsCreationTitle">Création</h3>
        <p data-i18n="trueCreditsCreatedBy"><strong>Développé par :</strong> Jessy JONKISZ</p>
        <p data-i18n="trueCreditsCreationText">
          Game design, programmation, direction artistique,
          équilibrage et interface réalisés en solo.
        </p>
      </div>

      <div class="credits-section">
        <h3 data-i18n="trueCreditsThanksTitle">Remerciements</h3>
        <p data-i18n="trueCreditsThanksText1">
          Merci à toutes les personnes qui ont pris le temps de tester,
          de donner un avis, de remonter un bug ou simplement de lancer le jeu.
        </p>
        <p data-i18n="trueCreditsThanksText2">
          Chaque retour, chaque partie jouée et chaque encouragement
          a contribué à faire avancer le projet.
        </p>
      </div>

      <div class="credits-section">
        <h3 data-i18n="trueCreditsPlayersTitle">Aux joueurs</h3>
        <p data-i18n="trueCreditsPlayersText1">
          Merci d'avoir exploré cet univers, d'avoir essayé,
          recommencé, appris… et continué.
        </p>
        <p data-i18n="trueCreditsPlayersText2">
          C'est grâce à vous que ce projet existe vraiment.
        </p>
      </div>

      <div class="credits-outro-block">
        <p data-i18n="trueCreditsOutro">
          Peut-être qu'on se retrouvera pour une prochaine aventure.
        </p>
      </div>

    </div>

    <div class="credits-footer">
      <button id="closeTrueCreditsBtn" class="primary" type="button" data-i18n="close">
        Fermer
      </button>
    </div>

  </div>
</div>
    <!-- =================================================
          FIN DE LA VRAIE FIN + CRÉDITS
    ================================================= -->


<div
  id="shopVendorOverlay"
  class="overlay hidden shop-vendor-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="shopVendorTitle"
  aria-describedby="shopVendorText"
  aria-hidden="true"
>
  <div class="modal-card shop-vendor-card">
    <div class="shop-vendor-portrait-wrap" aria-hidden="true">
      <img
        src="<?php echo esc_url($tdir . "/game/img/"); ?>pnj/vendeur.webp"
        alt=""
        class="shop-vendor-portrait" decoding="async" loading="lazy">
    </div>

    <div class="shop-vendor-dialogue">
      <p id="shopVendorTitle" class="shop-vendor-kicker" data-i18n="shopVendorTitle">Vendeur véreux</p>
      <p id="shopVendorText" class="shop-vendor-text" data-i18n="shopVendorText">
        Bienvenue dans mon humble boutique
      </p>

      <button id="enterShopBtn" class="primary large-btn shop-vendor-enter" type="button" data-i18n="enterShopBtn">
        Entrer
      </button>
    </div>
  </div>
</div>

<div
  id="shopOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="shopTitle"
  aria-describedby="shopDescription"
  aria-hidden="true"
>
  <div class="modal-card shop-card shop-card-split">
    <div class="shop-topbar">
      <div>
        <h2 id="shopTitle" class="end-title victory"" data-i18n="shop">
          Boutique
        </h2>

        <p id="shopDescription" class="end-message" data-i18n="shopDescription">
          Achète, trie et revends tes objets. Les consommables sont illimités, les passifs sont uniques.
        </p>

        <section class="shop-side-card" aria-labelledby="shopResourcesTitle">
          <h3 id="shopResourcesTitle" data-i18n="resources">Ressources</h3>

          <div id="shopGold" class="shop-gold" role="status" aria-live="polite">
            <img src="<?php echo esc_url($tdir . "/game/img/"); ?>runes/gold.webp" alt="" class="ui-icon ui-icon-gold" decoding="async" loading="lazy">
            <span>0</span>
          </div>
        </section>
      </div>

      <nav class="mobile-overlay-tabs shop-mobile-actions" aria-label="Navigation boutique mobile">
        <button id="shopTabShopBtn" class="mobile-overlay-tab active" type="button" data-mobile-panel="shop" data-i18n="shopTabShop">Boutique</button>
        <button id="shopTabInventoryBtn" class="mobile-overlay-tab" type="button" data-mobile-panel="inventory" data-i18n="shopTabInventory">Inventaire</button>
        <button id="closeShopBtn" class="primary shop-mobile-close" type="button" data-i18n="close">
          Fermer
        </button>
      </nav>
    </div>

    <div class="shop-layout">
      <section class="shop-pane shop-pane-left" aria-labelledby="shopItemsTitle">
        <div class="shop-pane-head">
          <h3 id="shopItemsTitle" data-i18n="shopItemsTitle">Objets en vente</h3>
        </div>

        <div id="shopItems" class="shop-items"></div>
      </section>

      <section class="shop-side-card shop-inventory-card" aria-labelledby="shopInventoryTitle">
        <h3 id="shopInventoryTitle" data-i18n="inventory">Inventaire</h3>
        <div id="shopInventory" class="shop-inventory-list"></div>
      </section>
    </div>
  </div>
</div>

<div
  id="lootboxOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="lootboxTitle"
  aria-describedby="lootboxDescription"
  aria-hidden="true"
>
<div class="modal-card lootbox-modal lootbox-card">
  <div class="shop-topbar">
    <div>
      <div
        id="lootboxTitle"
        class="end-title victory"
        data-i18n="lootboxTitle"
      >
        Serrure runique
      </div>

      <p
        id="lootboxDescription"
        class="end-message lootbox-subtitle"
        data-i18n="lootboxDescription"
      >
        Suis le tracé lumineux : déplace la rune sur chaque point du symbole pour ouvrir le coffre.
      </p>
    </div>

    <button
      id="closeLootboxBtn"
      class="primary"
      type="button"
      data-i18n="close"
    >
      Fermer
    </button>
  </div>

  <div class="lootbox-playfield" aria-label="Interface d'ouverture du coffre">
    <section class="lootbox-left-panel" aria-label="Serrure et choix des runes">
      <div class="lootbox-progress" aria-labelledby="lootboxProgressTitle">
        <h3
          id="lootboxProgressTitle"
          class="sr-only"
          data-i18n="lootboxProgressTitle"
        >
          Symbole runique
        </h3>

        <div id="lootboxProgressRunes" class="lootbox-progress-track"></div>
      </div>

      <div class="lootbox-section" aria-labelledby="lootboxChoicesTitle">
        <h3
          id="lootboxChoicesTitle"
          data-i18n="lootboxChoicesTitle"
        >
          Tracer le symbole
        </h3>

        <div id="lootboxRuneChoices" class="lootbox-rune-choices"></div>
      </div>

      <div class="lootbox-actions">
        <button
          id="lootboxUnlockBtn"
          class="primary large-btn"
          type="button"
          disabled
        >
          <span data-i18n="lootboxUnlock">
            Déverrouiller
          </span>
        </button>
      </div>
    </section>

    <section class="lootbox-right-panel" aria-label="Coffre runique">
      <div id="lootboxChestStage" class="lootbox-chest-stage lootbox-chest-closed" aria-hidden="true">
        <img
          id="lootboxChestImage"
          class="lootbox-chest-image"
          src="<?php echo esc_url($tdir . "/game/img/"); ?>ui/case_close.webp"
          alt="" decoding="async" loading="lazy">
      </div>

      <div id="lootboxResult" class="lootbox-result" aria-live="polite"></div>
    </section>
  </div>

  <!-- Éléments conservés pour compatibilité JS, mais masqués -->
  <div hidden aria-hidden="true">
    <div id="lootboxTargetRunes"></div>
    <div id="lootboxAttempts"></div>
    <div id="lootboxRewardHint"></div>
  </div>
</div>
</div>

<div
  id="equipmentOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="equipmentTitle"
  aria-hidden="true"
>
  <div class="modal-card shop-card shop-card-split equipment-card">

    <div class="shop-topbar">
      <div>

        <div
          id="equipmentTitle"
          class="end-title victory"
          data-i18n="inventoryEquipment"
        >
          Inventaire & équipement
        </div>

        <p
          class="end-message"
          data-i18n="equipmentDescription"
        >
          Équipe tes objets passifs et prépare tes 3 consommables de combat.
        </p>
      </div>

      <nav class="mobile-overlay-tabs" aria-label="Navigation équipement mobile">
        <button id="equipmentTabGearBtn" class="mobile-overlay-tab active" type="button" data-mobile-panel="equipment" data-i18n="equipmentTabGear">Équipement</button>
        <button id="equipmentTabInventoryBtn" class="mobile-overlay-tab" type="button" data-mobile-panel="inventory" data-i18n="equipmentTabInventory">Inventaire</button>
      </nav>

      <button
        id="closeEquipmentBtn"
        class="primary"
        type="button"
        data-i18n="close"
      >
        Fermer
      </button>
    </div>

    <div class="equipment-layout">

      <section class="equipment-pane equipment-pane-left">

        <h3 data-i18n="ownedItems">
          Objets possédés
        </h3>

        <div id="equipmentTabs" class="shop-category-tabs"></div>

        <div
          id="equipmentInventoryList"
          class="equipment-inventory-list"
        ></div>

      </section>

      <aside class="equipment-pane equipment-pane-right">

        <h3 data-i18n="equipment">
          Équipement
        </h3>

        <div class="equipment-paperdoll">
          <div class="paperdoll-silhouette"></div>

          <button
            class="equip-slot equip-slot-earring"
            data-slot="earring"
            type="button"
            data-i18n="slotEarring"
          >
            Boucle oreille
          </button>

          <button
            class="equip-slot equip-slot-necklace"
            data-slot="necklace"
            type="button"
            data-i18n="slotNecklace"
          >
            Collier
          </button>

          <button
            class="equip-slot equip-slot-ring1"
            data-slot="ring-0"
            type="button"
            data-i18n="slotRingLeft"
          >
            Bague G
          </button>

          <button
            class="equip-slot equip-slot-ring2"
            data-slot="ring-1"
            type="button"
            data-i18n="slotRingRight"
          >
            Bague D
          </button>

          <button
            class="equip-slot equip-slot-weapon1"
            data-slot="weapon-0"
            type="button"
            data-i18n="slotWeaponLeft"
          >
            Arme G
          </button>

          <button
            class="equip-slot equip-slot-weapon2"
            data-slot="weapon-1"
            type="button"
            data-i18n="slotWeaponRight"
          >
            Arme D
          </button>

          <button
            class="equip-slot equip-slot-rune"
            data-slot="rune"
            type="button"
            data-i18n="slotRune"
          >
            Rune
          </button>

          <button
            class="equip-slot equip-slot-consumable1"
            data-slot="consumable-0"
            type="button"
            data-i18n="slotConsumable1"
          >
            Consommable 1
          </button>

          <button
            class="equip-slot equip-slot-consumable2"
            data-slot="consumable-1"
            type="button"
            data-i18n="slotConsumable2"
          >
            Consommable 2
          </button>

          <button
            class="equip-slot equip-slot-consumable3"
            data-slot="consumable-2"
            type="button"
            data-i18n="slotConsumable3"
          >
            Consommable 3
          </button>
        </div>
      </aside>
    </div>
  </div>
</div>

    <div
      id="storyOverlay"
      class="overlay hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storyTitle"
      aria-describedby="storyText"
      aria-hidden="true"
    >
      <div class="story-cinematic">
        <div class="story-bg" aria-hidden="true">
          <div class="story-bg-layer story-bg-layer-a is-active"></div>
          <div class="story-bg-layer story-bg-layer-b"></div>
        </div>
        <div class="story-shade" aria-hidden="true"></div>

            <div class="story-rune-glow" aria-hidden="true"></div>


        <div class="story-content">
          <div class="story-kicker">Chroniques d’Astréon</div>
          <h2 id="storyTitle" class="story-title">Le Royaume Brisé</h2>
          <div id="storyText" class="story-text"></div>

          <div class="story-actions">
            <button id="skipStoryBtn" class="primary" type="button">Passer</button>
        <button id="continueStoryBtn" class="primary hidden" type="button">Commencer l’aventure</button>
      </div>
    </div>
  </div>
</div>


<div
  id="levelConfirmOverlay"
  class="overlay hidden level-confirm-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="levelConfirmTitle"
  aria-describedby="levelConfirmQuestion"
  aria-hidden="true"
>
  <div class="modal-card level-confirm-card compact-modal">
    <p class="level-confirm-kicker">Boss</p>
    <h2 id="levelConfirmTitle" class="end-title danger-title">Affrontement imminent</h2>
    <div class="level-confirm-boss">
      <img id="levelConfirmBossImg" class="level-confirm-boss-img" src="" alt="" decoding="async" loading="lazy">
      <strong id="levelConfirmBossName" class="level-confirm-boss-name"></strong>
    </div>
    <p id="levelConfirmQuestion" class="hint level-confirm-message">Es-tu certain de vouloir affronter ce boss ?</p>
    <div class="level-confirm-actions">
      <button id="levelConfirmYesBtn" class="primary danger-btn" type="button">Oui</button>
      <button id="levelConfirmNoBtn" type="button">Non</button>
    </div>
  </div>
</div>

<div
  id="battleIntroOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="battleIntroTitle"
  aria-describedby="battleIntroText"
  aria-hidden="true"
>
  <div class="battle-intro-modal">
    <div class="battle-intro-header">
      <h2 id="battleIntroTitle">Affrontement</h2>
      <button id="skipBattleIntroBtn" class="primary" type="button">Passer</button>
    </div>

    <div class="battle-intro-versus">
  <div class="battle-intro-side player">
    <img id="battleIntroPlayerImg" class="battle-intro-portrait" src="" alt="" decoding="async" loading="lazy">
    <div id="battleIntroPlayerName" class="battle-intro-name"></div>
  </div>

  <div class="battle-intro-dialogue-box">
    <div class="battle-intro-vs">VS</div>
    <div id="battleIntroSpeaker" class="battle-intro-speaker"></div>
    <div id="battleIntroText" class="battle-intro-text"></div>
  </div>

  <div class="battle-intro-side enemy">
    <img id="battleIntroEnemyImg" class="battle-intro-portrait" src="" alt="" decoding="async" loading="lazy">
    <div id="battleIntroEnemyName" class="battle-intro-name"></div>
  </div>
  <div class="battle-intro-actions">
      <button id="battleIntroNextBtn" class="primary" type="button">Suivant</button>
      <button id="battleIntroStartBtn" class="primary hidden" type="button">Commencer le combat</button>
    </div>
</div>
      </div>

    
  </div>
</div>

<div id="deleteSaveOverlay" class="overlay hidden" role="dialog" aria-modal="true" aria-labelledby="deleteSaveTitle" aria-hidden="true">
  <div class="modal-card delete-save-modal">
    <p class="delete-save-kicker">Suppression</p>
    <h2 id="deleteSaveTitle">Supprimer cette sauvegarde ?</h2>

    <div id="deleteSaveDetails" class="delete-save-details"></div>

    <p class="delete-save-warning">
      Cette action est définitive. La sauvegarde ne pourra pas être récupérée.
    </p>

    <div class="delete-save-actions">
      <button id="cancelDeleteSaveBtn" type="button">Annuler</button>
      <button id="confirmDeleteSaveBtn" class="danger-btn" type="button">Supprimer</button>
    </div>
  </div>
</div>

<div
  id="skillsOverlay"
  class="overlay hidden"
  role="dialog"
  aria-modal="true"
  aria-labelledby="skillsTitle"
  aria-hidden="true"
>
  <div class="modal-card shop-card skills-card">

    <h2
      id="skillsTitle"
      class="sr-only"
      data-i18n="skills"
    >
      Compétences
    </h2>

    <p
      id="skillsSubtitle"
      class="sr-only"
      data-i18n="skillsSubtitle"
    >
      Débloque et équipe jusqu’à 3 compétences.
    </p>

    <button
      id="closeSkillsBtn"
      class="primary skills-floating-close"
      type="button"
      data-i18n="close"
      aria-label="Fermer"
    >
      Fermer
    </button>

    <div id="skillsContent" class="skills-content"></div>

  </div>
</div>

  
<link id="dynamicFavicon" rel="icon" type="image/png" href="<?php echo esc_url($tdir . "/game/img/"); ?>logofr.webp">
<div id="globalTileTooltip" class="global-tile-tooltip hidden" aria-hidden="true"></div>
<div id="globalItemHoverTooltip" class="global-item-hover-tooltip hidden" aria-hidden="true"></div>
<div id="premiumGlobalFxLayer" class="premium-global-fx-layer" aria-hidden="true"></div>
<div id="corruptionWhispers" class="corruption-whispers" aria-hidden="true"></div>
<div id="firstRunTutorialOverlay" class="overlay hidden" aria-hidden="true"></div>
<div id="endBattleDialogue" class="end-battle-dialogue"></div>
<button id="endBattleNextBtn" type="button" class="primary hidden">Suivant</button>
<div id="playerSkillsMirror" class="skills-mirror hidden" aria-hidden="true"></div>
<div id="enemySkillsMirror" class="skills-mirror hidden" aria-hidden="true"></div>
<div id="shopConfirmOverlay" class="overlay hidden" aria-hidden="true">
  <section class="modal-card shop-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="shopConfirmTitle">
    <h2 id="shopConfirmTitle"></h2>
    <div id="shopConfirmContent" class="shop-confirm-content"></div>
    <div class="shop-confirm-actions">
      <button id="shopConfirmCancelBtn" type="button">Annuler</button>
      <button id="shopConfirmAcceptBtn" type="button" class="primary">Confirmer</button>
    </div>
  </section>
</div>
<div id="sealedSkullPouchRewardPopin" class="overlay hidden" aria-hidden="true"></div>
<div id="specialTileBadgeOverrides" class="hidden" aria-hidden="true"></div>
<div id="saveGoldBadge" class="save-badge hidden" aria-hidden="true"></div>
<div id="saveItemsBadge" class="save-badge hidden" aria-hidden="true"></div>
<button id="closeEndBtn" type="button" class="primary hidden">Fermer</button>
<div id="musicPlayerVolume" class="hidden" aria-hidden="true"></div>
<button id="muteMusicPlayerBtn" type="button" class="hidden" aria-hidden="true">Mute</button>
<div id="codexHeroesContent" class="hidden" aria-hidden="true"></div>
<div id="codexMonstersContent" class="hidden" aria-hidden="true"></div>
<div id="codexLevelsContent" class="hidden" aria-hidden="true"></div>
<div id="inventoryPanel" class="hidden" aria-hidden="true"></div>
<div id="lootboxDropRates" class="hidden" aria-hidden="true"></div>
<div id="lootboxRewardChest" class="hidden" aria-hidden="true"></div>

<style>
body.ap-game-page::before,
body.ap-game-page::after{display:none!important;content:none!important;}
body.ap-game-page .ap-page-game{background:transparent!important;}
body.ap-game-page #astreon-game-wrapper{background:transparent!important;}
body.ap-game-page #astreon-game-wrapper .topbar.hidden{display:flex!important;visibility:visible!important;opacity:1!important;}
</style>
<style>
body.is-game-page .site-header{display:block!important;}
body.is-game-page .site-footer{display:block!important;}
body.is-game-page .site-header .site-nav{display:none!important;}
body.is-game-page .site-header .nav-toggle{display:none!important;}
body.is-game-page .site-header .btn-play-header{display:none!important;}
body.is-game-page .site-header .header-actions{margin-left:auto!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:var(--s3)!important;flex:1 1 auto!important;min-width:0!important;}
body.is-game-page .site-header .header-actions .top-actions{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:7px!important;flex-wrap:nowrap!important;margin-left:auto!important;}
body.is-game-page .site-header .header-actions .top-actions #backToMapBtn.hidden,
body.is-game-page .site-header .header-actions .top-actions #goldCounter.hidden{display:none!important;}

body.is-game-page .site-header .header-actions .top-actions #goldCounter{display:inline-flex!important;visibility:visible!important;opacity:1!important;}
body.is-game-page .site-header .header-actions .top-actions #backToMapBtn:not(.hidden){display:inline-flex!important;visibility:visible!important;opacity:1!important;}
body.is-game-page #astreon-game-wrapper > .app > #gameTopbar{display:none!important;visibility:hidden!important;pointer-events:none!important;height:0!important;min-height:0!important;overflow:hidden!important;padding:0!important;margin:0!important;border:0!important;}
body.is-game-page .ap-page-game{padding-top:64px!important;}
</style>
<script>
window.addEventListener('load',function(){
  var tries = 0;
  var timer = setInterval(function(){
    tries += 1;
    var headerActions = document.querySelector('.site-header .header-actions');
    var topbar = document.getElementById('gameTopbar');
    var topActions = topbar ? topbar.querySelector('.top-actions') : null;
    if (headerActions && topActions && topActions.children.length) {
      if (!headerActions.contains(topActions)) {
        headerActions.insertBefore(topActions, headerActions.firstChild || null);
      }
      topbar.classList.add('hidden');
      topbar.setAttribute('aria-hidden','true');
      clearInterval(timer);
    }
    if (tries > 40) clearInterval(timer);
  }, 250);
});
</script>
<script src="<?php echo esc_url($tdir . '/game/bridge.js?v=' . $v); ?>"></script>
</div>
<?php return ob_get_clean();
}
add_shortcode('astreon_jouer','astreon_shortcode_jouer');

/* [astreon_boutique] */
function astreon_shortcode_boutique($atts) {
    $lang = astreon_lang();
    $tdir = get_template_directory_uri();
    $cats = array(
        array('key'=>'amulet','fr'=>'Amulettes','en'=>'Amulets','items'=>array('amulet_amethyste','amulet_blood','amulet_earth','amulet_elements','amulet_emeraud','amulet_ice','amulet_lightning','amulet_mirror','amulet_saphir','amulet_shell','amulet_skull','amulet_skulls','amulet_sun','amulet_tooth','amulet_tree')),
        array('key'=>'dagger','fr'=>'Dagues','en'=>'Daggers','items'=>array('dagger1','dagger2','dagger3','dagger4','dagger5','dagger6','dagger7')),
        array('key'=>'potion','fr'=>'Potions','en'=>'Potions','items'=>array('potion_soins1','potion_soins2','potion_soins3','potion_mana','potion_poison1','potion_poison2','potion_lightning','potion_dragon_blue','potion_dragon_green','potion_dragon_red')),
        array('key'=>'ring','fr'=>'Bagues','en'=>'Rings','items'=>array('ring_amethyste','ring_emeraud','ring_gold','ring_rubis','ring_saphir','ring_skull')),
        array('key'=>'runestone','fr'=>'Runestones','en'=>'Runestones','items'=>array('runestone_amethyste','runestone_emeraud','runestone_rubis','runestone_saphir')),
        array('key'=>'misc','fr'=>'Divers','en'=>'Misc','items'=>array('Feather','coin_gold','coin_rubis','coin_skull','key1','key2','tooth','twig','voodoo_doll','totem_Stag','totem_monkey','purse_gold_black','purse_gold_leather')),
    );
    ob_start(); ?>
<div class="ap-boutique">
  <div class="ap-boutique-tabs" role="tablist">
    <?php foreach($cats as $i=>$c): ?>
    <button class="ap-boutique-tab<?php echo $i===0?' is-active':''; ?>"
            onclick="apBoutiqueTab(this,'<?php echo esc_attr($c['key']); ?>')" type="button">
      <?php echo $lang==='fr'?esc_html($c['fr']):esc_html($c['en']); ?>
    </button>
    <?php endforeach; ?>
  </div>
  <?php foreach($cats as $i=>$c): ?>
  <div class="ap-boutique-grid<?php echo $i===0?'':' ap-hidden'; ?>" data-cat="<?php echo esc_attr($c['key']); ?>">
    <?php foreach($c['items'] as $item): ?>
    <div class="ap-boutique-item">
      <img src="<?php echo esc_url($tdir.'/game/img/objets/'.rawurlencode($item).'.webp'); ?>"
           alt="<?php echo esc_attr(str_replace(array('_','-'),' ',$item)); ?>"
           width="64" height="64" loading="lazy"
           onerror="this.style.opacity='.2'">
      <span><?php echo esc_html(ucwords(str_replace(array('_','-'),' ',$item))); ?></span>
    </div>
    <?php endforeach; ?>
  </div>
  <?php endforeach; ?>
</div>
<script>
if(typeof apBoutiqueTab==='undefined'){
  window.apBoutiqueTab=function(btn,cat){
    document.querySelectorAll('.ap-boutique-tab').forEach(function(b){b.classList.remove('is-active');});
    document.querySelectorAll('.ap-boutique-grid').forEach(function(g){g.classList.add('ap-hidden');});
    btn.classList.add('is-active');
    var g=document.querySelector('.ap-boutique-grid[data-cat="'+cat+'"]');
    if(g)g.classList.remove('ap-hidden');
  };
}
</script>
<?php return ob_get_clean();
}
add_shortcode('astreon_boutique','astreon_shortcode_boutique');


if (!function_exists('astreon_render_auth_forms')) {
function astreon_render_auth_forms($mode = 'account') {
    $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
    $is_fr = ($lang === 'fr');
    $user = wp_get_current_user();
    $logged = is_user_logged_in();
    $play_url = home_url('/jouer/');
    $logout_url = wp_logout_url(home_url('/'));
    $theme_uri = get_template_directory_uri();
    ob_start(); ?>
    <div class="aa-shell aa-shell-shortcode mode-<?php echo esc_attr($mode); ?>">
      <?php if (($mode === 'login' || $mode === 'register') && $logged): ?>
        <section class="aa-card aa-hero">
          
          <p class="aa-kicker"><?php echo $is_fr ? 'Déjà connecté' : 'Already connected'; ?></p>
          <h1><?php echo esc_html($user->display_name ?: $user->user_login); ?></h1>
          <p class="aa-muted"><?php echo $is_fr ? 'Votre compte est actif. Vous pouvez lancer le jeu ou ouvrir votre espace joueur.' : 'Your account is active. You can launch the game or open your player area.'; ?></p>
          <div class="aa-actions">
            <a href="<?php echo esc_url($play_url); ?>" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Jouer' : 'Play'; ?></a>
            <a href="<?php echo esc_url(home_url('/compte/')); ?>" class="aa-btn"><?php echo $is_fr ? 'Mon compte' : 'My account'; ?></a>
          </div>
        </section>
      <?php elseif ($mode === 'login'): ?>
        <section class="aa-card aa-hero"><p class="aa-kicker"><?php echo $is_fr ? 'Connexion' : 'Login'; ?></p><h1><?php echo $is_fr ? 'Connecte-toi à Astreon' : 'Sign in to Astreon'; ?></h1><p class="aa-muted"><?php echo $is_fr ? 'Retrouve tes sauvegardes et ton profil joueur.' : 'Get back your saves and your player profile.'; ?></p></section>
        <section class="aa-card aa-auth-card aa-auth-card-login">
          <form id="astreonLoginForm" class="aa-form aa-panel is-active aa-login-form">
            <input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="login"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <div class="aa-auth-head">
              <p class="aa-auth-eyebrow"><?php echo $is_fr ? 'Accès joueur' : 'Player access'; ?></p>
              <p class="aa-auth-copy"><?php echo $is_fr ? 'Connectez-vous pour retrouver votre progression, vos sauvegardes cloud et votre espace Astreon.' : 'Sign in to access your progression, cloud saves, and Astreon space.'; ?></p>
            </div>
            <label><?php echo $is_fr ? "Nom d'utilisateur ou e-mail" : 'Username or email'; ?><input type="text" name="username" required></label>
            <label><?php echo $is_fr ? 'Mot de passe' : 'Password'; ?><input type="password" name="password" required></label>
            <div class="aa-login-row">
              <label class="aa-check"><input type="checkbox" name="remember" value="1"> <?php echo $is_fr ? 'Rester connecté' : 'Remember me'; ?></label>
              <button type="button" class="aa-link-toggle" data-toggle-target="#astreonLostPasswordWrap" aria-expanded="false" aria-controls="astreonLostPasswordWrap"><?php echo $is_fr ? 'Mot de passe oublié ?' : 'Forgot password?'; ?></button>
            </div>
            <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Se connecter' : 'Sign in'; ?></button>
            <p class="aa-feedback"></p>
            <p class="aa-auth-alt"><?php echo $is_fr ? "Vous n'avez pas de compte ?" : "Don't have an account?"; ?> <a href="<?php echo esc_url(home_url('/inscription/')); ?>"><?php echo $is_fr ? 'Créer un compte' : 'Create one'; ?></a></p>
          </form>
          <section id="astreonLostPasswordWrap" class="aa-inline-expand aa-lost-password-panel" hidden>
            <div class="aa-lost-password-head">
              <p class="aa-auth-eyebrow"><?php echo $is_fr ? 'Réinitialisation' : 'Reset'; ?></p>
              <h2><?php echo $is_fr ? 'Recevoir un nouveau lien sécurisé' : 'Receive a new secure link'; ?></h2>
              <p class="aa-auth-copy"><?php echo $is_fr ? 'Saisissez l’adresse e-mail liée à votre compte. Si elle existe, nous vous enverrons un lien de réinitialisation.' : 'Enter the email address linked to your account. If it exists, we will send you a reset link.'; ?></p>
            </div>
            <form id="astreonLostPasswordForm" class="aa-form aa-form-inline" novalidate>
              <input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="lost_password"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
              <label><?php echo $is_fr ? 'E-mail de réinitialisation' : 'Reset email'; ?><input type="email" name="email" required></label>
              <div class="aa-lost-password-actions">
                <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Envoyer le lien' : 'Send reset link'; ?></button>
                <button type="button" class="aa-btn aa-btn-ghost aa-inline-close" data-toggle-target="#astreonLostPasswordWrap" aria-expanded="true" aria-controls="astreonLostPasswordWrap"><?php echo $is_fr ? 'Annuler' : 'Cancel'; ?></button>
              </div>
              <p class="aa-feedback"></p>
            </form>
          </section>
        </section>
      <?php elseif ($mode === 'register'): ?>
        <section class="aa-card aa-hero"><p class="aa-kicker"><?php echo $is_fr ? 'Inscription' : 'Register'; ?></p><h1><?php echo $is_fr ? 'Crée ton compte Astreon' : 'Create your Astreon account'; ?></h1><p class="aa-muted"><?php echo $is_fr ? 'Associe tes sauvegardes du jeu à ton profil WordPress.' : 'Bind your game saves to your WordPress profile.'; ?></p></section>
        <section class="aa-card">
          <form id="astreonRegisterForm" class="aa-form aa-panel is-active">
            <input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="register"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <label><?php echo $is_fr ? 'Nom affiché' : 'Display name'; ?><input type="text" name="display_name" required></label>
            <label><?php echo $is_fr ? "Nom d'utilisateur" : 'Username'; ?><input type="text" name="username" required></label>
            <label><?php echo $is_fr ? 'E-mail' : 'Email'; ?><input type="email" name="email" required></label>
            <label><?php echo $is_fr ? 'Mot de passe' : 'Password'; ?><input type="password" name="password" minlength="8" required></label>
            <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Créer mon compte' : 'Create account'; ?></button>
            <p class="aa-feedback"></p>
          </form>
        </section>
      <?php else: ?>
        <?php if (!$logged): ?>
          <section class="aa-card aa-hero"><p class="aa-kicker"><?php echo $is_fr ? 'Compte joueur' : 'Player account'; ?></p><h1><?php echo $is_fr ? 'Connectez-vous pour accéder à votre compte' : 'Sign in to access your account'; ?></h1><p class="aa-muted"><?php echo $is_fr ? 'Vos données de progression et votre profil de joueur sont liés à votre compte.' : 'Your progression data and player profile are linked to your account.'; ?></p><div class="aa-actions"><a href="<?php echo esc_url(home_url('/connexion/')); ?>" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Connexion' : 'Login'; ?></a><a href="<?php echo esc_url(home_url('/inscription/')); ?>" class="aa-btn"><?php echo $is_fr ? 'Créer un compte' : 'Create an account'; ?></a></div></section>
        <?php else: ?>
          <?php $summary = function_exists('astreon_get_user_save_summary') ? astreon_get_user_save_summary($user->ID) : array('count'=>0,'updated_at'=>'','keys'=>array()); ?>
          <?php $profile = function_exists('astreon_extract_player_profile_from_store') ? astreon_extract_player_profile_from_store($user->ID) : array(); ?>
          <?php $dash = function_exists('astreon_get_account_dashboard_data') ? astreon_get_account_dashboard_data($user->ID) : array('slots'=>array(),'language'=>'','audio'=>array(),'achievements_count'=>0,'last_update'=>''); ?>
          <?php $theme_uri = get_template_directory_uri(); ?>
          <div class="aa-grid">
            <section class="aa-card aa-card-wide aa-account-hub">
              <div class="aa-account-hub-main">
                <div class="aa-account-id">
                  
                  <p class="aa-kicker"><?php echo $is_fr ? 'Espace joueur' : 'Player space'; ?></p>
                  <h1><?php echo esc_html($user->display_name ?: $user->user_login); ?></h1>
                  <p class="aa-muted"><?php echo esc_html($user->user_email); ?></p>
                  <div class="aa-actions"><a href="<?php echo esc_url($play_url); ?>" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Jouer maintenant' : 'Play now'; ?></a><a href="<?php echo esc_url($logout_url); ?>" class="aa-btn"><?php echo $is_fr ? 'Déconnexion' : 'Logout'; ?></a></div>
                </div>
                </div>
              </div>
              <div class="aa-account-hub-side aa-account-forms-grid">
                <form id="astreonProfileForm" class="aa-form aa-form-compact"><input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="profile"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>"><label><?php echo $is_fr ? 'Nom affiché' : 'Display name'; ?><input type="text" name="display_name" value="<?php echo esc_attr($user->display_name); ?>"></label><label><?php echo $is_fr ? 'E-mail' : 'Email'; ?><input type="email" name="email" value="<?php echo esc_attr($user->user_email); ?>"></label><button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Enregistrer' : 'Save changes'; ?></button><p class="aa-feedback"></p></form>
                <form id="astreonPasswordForm" class="aa-form aa-form-compact aa-security-inline"><input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="password"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>"><label><?php echo $is_fr ? 'Nouveau mot de passe' : 'New password'; ?><input type="password" name="password" minlength="8" required></label><button type="submit" class="aa-btn"><?php echo $is_fr ? 'Mettre à jour le mot de passe' : 'Update password'; ?></button><p class="aa-feedback"></p></form>
              </div>
            </section>
            <section class="aa-card aa-card-wide aa-cloud-card">
              <p class="aa-kicker"><?php echo $is_fr ? 'Sauvegardes cloud' : 'Cloud saves'; ?></p>
              <div class="aa-cloud-head">
                <div>
                  <h2><?php echo $is_fr ? 'Sauvegardes cloud Astreon' : 'Astreon cloud saves'; ?></h2>
                  <p class="aa-muted"><?php echo $is_fr ? 'Un salon premium pour vos 4 emplacements : héros, progression, or et état de la campagne, directement liés à votre compte.' : 'A premium hall for your 4 slots: heroes, progression, gold, and campaign state, directly linked to your account.'; ?></p>
                </div>
                <div class="aa-cloud-art-frame">
                  <div class="aa-cloud-art-glow"></div>
                  <img src="<?php echo esc_url($theme_uri . '/game/img/pnj/vendeur.webp'); ?>" alt="Vendeur Astreon" width="112" height="112" loading="lazy">
                </div>
              </div>
              <div class="aa-cloud-ribbon">
                <span><?php echo $is_fr ? '4 slots liés au compte' : '4 account-linked slots'; ?></span>
                <span><?php echo $is_fr ? 'Succès détectés' : 'Detected achievements'; ?> <strong><?php echo esc_html($dash['achievements_count']); ?></strong></span>
                <span><?php echo $is_fr ? 'Langue' : 'Language'; ?> <strong><?php echo esc_html($dash['language'] ?: '—'); ?></strong></span>
              </div>
              <div class="aa-slot-grid">
                <?php foreach (($dash['slots'] ?? array()) as $slot): ?>
                  <article class="aa-slot-card<?php echo !empty($slot['filled']) ? ' is-filled' : ' is-empty'; ?>">
                    <div class="aa-slot-top">
                      <div class="aa-slot-top-left">
                        <div class="aa-slot-portrait">
                          <?php if (!empty($slot['hero_image'])): ?>
                            <img class="aa-slot-hero" src="<?php echo esc_url($theme_uri . '/' . ltrim($slot['hero_image'], '/')); ?>" alt="<?php echo esc_attr($slot['hero_name'] ?: 'Hero'); ?>" width="56" height="56" loading="lazy">
                          <?php else: ?>
                            <img class="aa-slot-icon" src="<?php echo esc_url($theme_uri . '/game/img/runes/gold.webp'); ?>" alt="Rune" width="28" height="28" loading="lazy">
                          <?php endif; ?>
                        </div>
                        <div class="aa-slot-heading">
                          <p class="aa-slot-label"><?php echo ($is_fr ? 'Emplacement' : 'Slot') . ' ' . intval($slot['slot']); ?></p>
                          <h3><?php echo !empty($slot['filled']) ? esc_html($slot['hero_name'] ?: (($is_fr ? 'Héros sans nom' : 'Unnamed hero'))) : ($is_fr ? 'Vide' : 'Empty'); ?></h3>
                          <?php if (!empty($slot['filled'])): ?>
                            <div class="aa-slot-subline">
                              <span><?php echo $is_fr ? 'Niveau' : 'Level'; ?> <strong><?php echo esc_html($slot['player_level'] ?: '—'); ?></strong></span>
                              <span><?php echo $is_fr ? 'XP' : 'XP'; ?> <strong><?php echo esc_html($slot['player_xp'] ?: '0'); ?></strong></span>
                            </div>
                          <?php endif; ?>
                        </div>
                      </div>
                      <?php if (!empty($slot['filled'])): ?>
                        <div class="aa-slot-goldpill">
                          <img src="<?php echo esc_url($theme_uri . '/game/img/runes/gold.webp'); ?>" alt="Gold" width="18" height="18" loading="lazy">
                          <strong><?php echo esc_html($slot['gold'] ?: '0'); ?></strong>
                        </div>
                      <?php endif; ?>
                    </div>
                    <?php if (!empty($slot['filled'])): ?>
                      <div class="aa-slot-meta">
                        <span><?php echo $is_fr ? 'Carte débloquée' : 'Unlocked map'; ?> <strong><?php echo esc_html($slot['unlocked_level'] ?: '1'); ?></strong></span>
                                                <span><?php echo $is_fr ? 'Inventaire' : 'Inventory'; ?> <strong><?php echo esc_html($slot['inventory_count'] ?: '0'); ?></strong></span>
                        <span><?php echo $is_fr ? 'Fragments fin réelle' : 'True end fragments'; ?> <strong><?php echo esc_html($slot['true_end_progress'] ?: '0'); ?>/6</strong></span>
                      </div>
                    <?php else: ?>
                      <p class="aa-slot-empty-text"><?php echo $is_fr ? 'Aucune progression enregistrée sur cet emplacement pour le moment.' : 'No progression saved in this slot yet.'; ?></p>
                    <?php endif; ?>
                    <div class="aa-slot-footer">
                      <span><?php echo $is_fr ? 'Sauvegarde liée au compte' : 'Save linked to your account'; ?></span>
                    </div>
                  </article>
                <?php endforeach; ?>
              </div>
            </section>
            <section class="aa-card aa-card-danger aa-card-wide"><p class="aa-kicker"><?php echo $is_fr ? 'Zone sensible' : 'Danger zone'; ?></p><h2><?php echo $is_fr ? 'Suppression définitive' : 'Permanent deletion'; ?></h2><p class="aa-muted"><?php echo $is_fr ? 'Cette action supprime définitivement le compte WordPress et son accès aux sauvegardes liées.' : 'This action permanently deletes the WordPress account and access to linked saves.'; ?></p><form id="astreonDeleteForm" class="aa-form"><input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="delete_account"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>"><button type="submit" class="aa-btn aa-btn-danger" onclick="return confirm('<?php echo esc_js($is_fr ? 'Supprimer définitivement votre compte ?' : 'Delete your account permanently?'); ?>')"><?php echo $is_fr ? 'Supprimer mon compte' : 'Delete my account'; ?></button><p class="aa-feedback"></p></form></section>
          </div>
        <?php endif; ?>
      <?php endif; ?>
    </div>
    <script>
    (function(){
      const root=document.currentScript.previousElementSibling;
      if(!root) return;
      const ajaxUrl=<?php echo json_encode(admin_url('admin-ajax.php')); ?>;
      async function submitForm(form){
        const feedback=form.querySelector('.aa-feedback');
        if(feedback) feedback.textContent='...';
        const res=await fetch(ajaxUrl,{method:'POST',credentials:'same-origin',body:new FormData(form)});
        const json=await res.json();
        if(json.success){
          if(feedback) feedback.innerHTML=(json.data&&json.data.message)?json.data.message:'OK';
          if(json.data&&json.data.redirect){window.location.href=json.data.redirect;return;}
          setTimeout(()=>window.location.reload(),700);
        } else {
          if(feedback) feedback.innerHTML=(json.data&&json.data.message)?json.data.message:'Erreur';
        }
      }
      root.querySelectorAll('form[id^="astreon"]').forEach(form=>form.addEventListener('submit',function(e){e.preventDefault();submitForm(form);}));
    })();
    </script>
    <?php
    return ob_get_clean();
}}

add_shortcode('astreon_login', function(){ return astreon_render_auth_forms('login'); });
add_shortcode('astreon_register', function(){ return astreon_render_auth_forms('register'); });
add_shortcode('astreon_account', function(){ return astreon_render_auth_forms('account'); });


add_shortcode('astreon_bug_report', function(){
    $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
    $is_fr = ($lang === 'fr');
    $current_user = wp_get_current_user();
    $prefill_name = $current_user && $current_user->exists() ? $current_user->display_name : '';
    $prefill_email = $current_user && $current_user->exists() ? $current_user->user_email : '';
    ob_start(); ?>
    <div class="aa-shell aa-shell-shortcode mode-bug-report">
      <section class="aa-card aa-hero">
        <p class="aa-kicker"><?php echo $is_fr ? 'Support' : 'Support'; ?></p>
        <h1><?php echo $is_fr ? 'Signaler un bug' : 'Report a bug'; ?></h1>
        <p class="aa-muted"><?php echo $is_fr ? 'Décrivez le problème rencontré aussi précisément que possible. Le rapport sera envoyé à l’adresse configurée pour l’envoi SMTP du site.' : 'Describe the issue as precisely as possible. The report will be sent to the address configured for the site SMTP sending.'; ?></p>
      </section>
      <section class="aa-card aa-auth-card">
        <form id="astreonBugReportForm" class="aa-form aa-panel is-active aa-bug-report-form" novalidate>
          <input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="bug_report"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>"><input type="hidden" name="page_url" value=""><input type="hidden" name="user_agent" value="">
          <div class="aa-auth-head">
            <p class="aa-auth-eyebrow"><?php echo $is_fr ? 'Rapport détaillé' : 'Detailed report'; ?></p>
            <p class="aa-auth-copy"><?php echo $is_fr ? 'Indiquez le contexte, les étapes, puis le résultat observé. Cela facilitera le diagnostic.' : 'Provide context, steps, and the observed result. This makes diagnosis easier.'; ?></p>
          </div>
          <div class="aa-bug-grid">
            <label><?php echo $is_fr ? 'Nom' : 'Name'; ?><input type="text" name="name" value="<?php echo esc_attr($prefill_name); ?>" required></label>
            <label><?php echo $is_fr ? 'E-mail' : 'Email'; ?><input type="email" name="email" value="<?php echo esc_attr($prefill_email); ?>" required></label>
          </div>
          <label><?php echo $is_fr ? 'Sujet' : 'Subject'; ?><input type="text" name="subject" required></label>
          <label><?php echo $is_fr ? 'Décrivez le bug' : 'Describe the bug'; ?><textarea name="message" rows="8" required></textarea></label>
          <div class="aa-bug-hints">
            <p><?php echo $is_fr ? 'Conseil : ajoutez les étapes exactes, la page concernée et le résultat attendu.' : 'Tip: include exact steps, the page involved, and the expected result.'; ?></p>
          </div>
          <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Envoyer le signalement' : 'Send report'; ?></button>
          <p class="aa-feedback"></p>
        </form>
      </section>
    </div>
    <script>
    (function(){
      const form=document.getElementById('astreonBugReportForm');
      if(!form) return;
      const ajaxUrl=<?php echo json_encode(admin_url('admin-ajax.php')); ?>;
      const pageField=form.querySelector('input[name="page_url"]');
      const uaField=form.querySelector('input[name="user_agent"]');
      if(pageField) pageField.value=window.location.href;
      if(uaField) uaField.value=navigator.userAgent || '';
      form.addEventListener('submit', async function(e){
        e.preventDefault();
        const feedback=form.querySelector('.aa-feedback');
        if(feedback){feedback.textContent='...'; feedback.classList.remove('is-error','is-success');}
        try{
          const res=await fetch(ajaxUrl,{method:'POST',credentials:'same-origin',body:new FormData(form)});
          const json=await res.json();
          if(json.success){
            if(feedback){feedback.textContent=(json.data&&json.data.message)?json.data.message:'OK'; feedback.classList.add('is-success');}
            form.reset();
            if(pageField) pageField.value=window.location.href;
            if(uaField) uaField.value=navigator.userAgent || '';
          }else{
            if(feedback){feedback.textContent=(json.data&&json.data.message)?json.data.message:'Erreur'; feedback.classList.add('is-error');}
          }
        }catch(err){
          if(feedback){feedback.textContent=<?php echo json_encode($is_fr ? 'Une erreur est survenue.' : 'An error occurred.'); ?>; feedback.classList.add('is-error');}
        }
      });
    })();
    </script>
    <?php
    return ob_get_clean();
});

add_shortcode('astreon_reset_password', function(){
    $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
    $is_fr = ($lang === 'fr');
    $login = isset($_GET['login']) ? sanitize_text_field(wp_unslash($_GET['login'])) : '';
    $key = isset($_GET['key']) ? sanitize_text_field(wp_unslash($_GET['key'])) : '';
    $state_message = '';
    $state_error = false;
    if (!$login || !$key) {
        $state_message = $is_fr ? 'Le lien de réinitialisation est incomplet.' : 'The reset link is incomplete.';
        $state_error = true;
    } else {
        $user = check_password_reset_key($key, $login);
        if (is_wp_error($user)) {
            $state_message = $is_fr ? "Ce lien de réinitialisation a expiré ou n'est plus valide." : 'This reset link has expired or is no longer valid.';
            $state_error = true;
        }
    }
    ob_start(); ?>
    <div class="aa-shell aa-shell-shortcode mode-reset-password">
      <section class="aa-card aa-hero">
        <p class="aa-kicker"><?php echo $is_fr ? 'Sécurité' : 'Security'; ?></p>
        <h1><?php echo $is_fr ? 'Choisissez un nouveau mot de passe' : 'Choose a new password'; ?></h1>
        <p class="aa-muted"><?php echo $is_fr ? 'Utilisez un mot de passe robuste pour sécuriser votre compte Astreon.' : 'Use a strong password to secure your Astreon account.'; ?></p>
      </section>
      <section class="aa-card">
        <?php if ($state_error): ?>
          <p class="aa-feedback is-error"><?php echo esc_html($state_message); ?></p>
          <div class="aa-actions"><a href="<?php echo esc_url(home_url('/connexion/')); ?>" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Retour à la connexion' : 'Back to login'; ?></a></div>
        <?php else: ?>
          <form id="astreonFrontResetPasswordForm" class="aa-form aa-panel is-active">
            <input type="hidden" name="action" value="astreon_auth_action"><input type="hidden" name="auth_action" value="front_reset_password"><input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>"><input type="hidden" name="login" value="<?php echo esc_attr($login); ?>"><input type="hidden" name="key" value="<?php echo esc_attr($key); ?>">
            <label><?php echo $is_fr ? 'Nouveau mot de passe' : 'New password'; ?><input type="password" name="password" minlength="8" required></label>
            <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Réinitialiser le mot de passe' : 'Reset password'; ?></button>
            <p class="aa-feedback"></p>
          </form>
        <?php endif; ?>
      </section>
    </div>
    <script>
    (function(){
      const form=document.getElementById('astreonFrontResetPasswordForm');
      if(!form) return;
      const ajaxUrl=<?php echo json_encode(admin_url('admin-ajax.php')); ?>;
      form.addEventListener('submit', async function(e){
        e.preventDefault();
        const feedback=form.querySelector('.aa-feedback');
        if(feedback){feedback.textContent='...'; feedback.classList.remove('is-error','is-success');}
        try{
          const res=await fetch(ajaxUrl,{method:'POST',credentials:'same-origin',body:new FormData(form)});
          const json=await res.json();
          if(json.success){
            if(feedback){feedback.textContent=(json.data&&json.data.message)?json.data.message:'OK'; feedback.classList.add('is-success');}
            if(json.data&&json.data.redirect){setTimeout(()=>window.location.href=json.data.redirect,900);}
          }else{
            if(feedback){feedback.textContent=(json.data&&json.data.message)?json.data.message:'Erreur'; feedback.classList.add('is-error');}
          }
        }catch(err){
          if(feedback){feedback.textContent=<?php echo json_encode($is_fr ? 'Une erreur est survenue.' : 'An error occurred.'); ?>; feedback.classList.add('is-error');}
        }
      });
    })();
    </script>
    <?php
    return ob_get_clean();
});

add_action('wp_footer', function(){
    if (is_admin()) return;
    ?>
    <script>
    document.addEventListener('DOMContentLoaded', function(){
      document.querySelectorAll('[data-toggle-target]').forEach(function(trigger){
        trigger.addEventListener('click', function(){
          var target = document.querySelector(trigger.getAttribute('data-toggle-target'));
          if(!target) return;
          var isHidden = target.hasAttribute('hidden');
          if (isHidden) {
            target.removeAttribute('hidden');
          } else {
            target.setAttribute('hidden', 'hidden');
          }
          trigger.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        });
      });


    });
    </script>
    <?php
}, 40);
