<?php
defined('ABSPATH') || exit;

/* [astreon_jouer] */
function astreon_shortcode_jouer($atts) {
    if (!is_user_logged_in()) {
        $lang = astreon_lang();
        $url  = esc_url(wp_login_url(get_permalink()));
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
    ob_start(); ?>
<div id="astreon-game-wrapper" class="astreon-game-wrapper">
<script>
window.ASTREON_BASE={img:<?php echo json_encode($tdir.'/game/img/'); ?>,music:<?php echo json_encode($tdir.'/game/music/'); ?>};
(function(){
  var B=window.ASTREON_BASE||{},ib=B.img||'',mb=B.music||'';
  function rp(s){
    if(!s||typeof s!=='string') return s;
    if(/^(https?:|data:|blob:|\/)/.test(s)) return s;
    if(s.indexOf('img/')===0) return ib+s.slice(4);
    if(s.indexOf('./img/')===0) return ib+s.slice(6);
    if(s.indexOf('music/')===0) return mb+s.slice(6);
    if(s.indexOf('./music/')===0) return mb+s.slice(8);
    return s;
  }
  function cssrp(v){
    if(!v||typeof v!=='string') return v;
    v = v.replace(/url\((['"]?)(\.?\/?img\/[^)'"]+)\1\)/g,function(_,q,p){return 'url('+(q||'')+rp(p)+(q||'')+')';});
    v = v.replace(/url\((['"]?)(\.?\/?music\/[^)'"]+)\1\)/g,function(_,q,p){return 'url('+(q||'')+rp(p)+(q||'')+')';});
    return v;
  }
  function patchEl(el){
    if(!el||!el.getAttribute) return;
    ['src','href','poster'].forEach(function(attr){
      var v=el.getAttribute(attr),nv=rp(v);
      if(v&&nv!==v) el.setAttribute(attr,nv);
    });
    if(el.hasAttribute&&el.hasAttribute('style')){
      var sv=el.getAttribute('style'),nsv=cssrp(sv);
      if(sv&&nsv!==sv) el.setAttribute('style',nsv);
    }
  }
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
    if(name==='style'){ value = cssrp(value); }
    return oldSetAttr.call(this,name,value);
  };
  var oldCSS = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function(name, value, priority){
    if(typeof value==='string' && /background|background-image|mask|content/i.test(name)){
      value = cssrp(value);
    }
    return oldCSS.call(this,name,value,priority);
  };
  try{
    var bgd = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype,'backgroundImage');
    if(bgd && bgd.set){
      Object.defineProperty(CSSStyleDeclaration.prototype,'backgroundImage',{
        get:bgd.get,
        set:function(v){ bgd.set.call(this, cssrp(v)); },
        configurable:true
      });
    }
    var bgd2 = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype,'background');
    if(bgd2 && bgd2.set){
      Object.defineProperty(CSSStyleDeclaration.prototype,'background',{
        get:bgd2.get,
        set:function(v){ bgd2.set.call(this, cssrp(v)); },
        configurable:true
      });
    }
  }catch(e){}
  var obs=new MutationObserver(function(muts){
    muts.forEach(function(m){
      if(m.type==='attributes') patchEl(m.target);
      if(m.type==='childList' && m.addedNodes){
        m.addedNodes.forEach(function(node){
          if(node&&node.nodeType===1){
            patchEl(node);
            if(node.querySelectorAll) node.querySelectorAll('[src],[href],[poster],[style]').forEach(patchEl);
          }
        });
      }
    });
  });
  obs.observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['src','href','poster','style'],childList:true});
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('#astreon-game-wrapper [src],#astreon-game-wrapper [href],#astreon-game-wrapper [poster],#astreon-game-wrapper [style]').forEach(patchEl);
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
      <label class="volume-control options-volume" for="sfxVolume">
        <span>SFX</span>
        <input id="sfxVolume" type="range" min="0" max="1" step="0.01" value="0.65" aria-label="Volume des effets sonores">
      </label>

      <label class="volume-control options-volume" for="musicVolume">
        <span>Music</span>
        <input id="musicVolume" type="range" min="0" max="1" step="0.01" value="0.35" aria-label="Volume de la musique">
      </label>

      <label class="volume-control options-volume" for="voiceVolume">
        <span>Voices</span>
        <input id="voiceVolume" type="range" min="0" max="1" step="0.01" value="0.85" aria-label="Volume des voix">
      </label>

      <label class="volume-control options-volume performance-control" for="performanceProfileSelect">
        <span id="performanceProfileLabel" data-i18n="performanceProfile">Profil graphique</span>
        <select id="performanceProfileSelect" class="language-select" aria-label="Profil graphique">
          <option value="performance" data-i18n="performanceProfilePerformance">Performance</option>
          <option value="balanced" data-i18n="performanceProfileBalanced">Équilibré</option>
          <option value="quality" data-i18n="performanceProfileQuality">Qualité</option>
        </select>
      </label>

      <label class="volume-control options-volume option-toggle-row" for="toggleHoverPopupsBtn">
        <span id="hoverPopupsLabel" data-i18n="hoverPopups">Popups au survol</span>
        <button id="toggleHoverPopupsBtn" type="button" aria-pressed="true">Popups survol : ON</button>
      </label>

      <label class="volume-control options-volume option-toggle-row" for="toggleFpsBtn">
        <span id="fpsLabel" data-i18n="showFps">Afficher les FPS</span>
        <button id="toggleFpsBtn" type="button" aria-pressed="false">FPS : OFF</button>
      </label>

      <div class="options-actions">
        <button id="muteSfxBtn" type="button" aria-pressed="false" aria-label="Activer ou couper les effets sonores">SFX ON</button>
        <button id="muteMusicBtn" type="button" aria-pressed="true" aria-label="Activer ou couper la musique">Music OFF</button>
        <button id="muteVoiceBtn" type="button" aria-pressed="false" aria-label="Activer ou couper les voix">Voices ON</button>
      </div>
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
<div id="shopConfirmOverlay" class="overlay hidden" aria-hidden="true"></div>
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
body.is-game-page .site-header .header-actions{display:none!important;}
body.is-game-page .site-header.is-game-header .header-inner > .top-actions{margin-left:auto;display:flex;align-items:center;gap:7px;flex-wrap:nowrap;height:64px;white-space:nowrap;}
body.is-game-page.screen-map-active .site-header.is-game-header .header-inner > .top-actions #goldCounter,body.is-game-page.screen-game-active .site-header.is-game-header .header-inner > .top-actions #goldCounter{display:inline-flex!important;align-items:center!important;}body.is-game-page.screen-mainmenu-active .site-header.is-game-header .header-inner > .top-actions #goldCounter,body.is-game-page.screen-saveslots-active .site-header.is-game-header .header-inner > .top-actions #goldCounter,body.is-game-page.screen-character-active .site-header.is-game-header .header-inner > .top-actions #goldCounter{display:none!important;}
body.is-game-page .site-header.is-game-header .header-inner > .top-actions #backToMapBtn:not(.hidden){display:inline-flex!important;align-items:center!important;}
body.is-game-page .site-header.is-game-header .header-inner > .top-actions #backToMapBtn.hidden{display:none!important;}
body.is-game-page #astreon-game-wrapper > .app > #gameTopbar{display:none!important;visibility:hidden!important;pointer-events:none!important;height:0!important;min-height:0!important;overflow:hidden!important;padding:0!important;margin:0!important;border:0!important;}
body.is-game-page .ap-page-game{padding-top:64px!important;}
body.admin-bar.is-game-page .ap-page-game{padding-top:96px!important;}
@media(max-width:782px){body.admin-bar.is-game-page .ap-page-game{padding-top:110px!important;}}
</style>
<script>
window.addEventListener('load',function(){
  var tries = 0;
  var timer = setInterval(function(){
    tries += 1;
    var headerInner = document.querySelector('.site-header .header-inner');
    var topbar = document.getElementById('gameTopbar');
    var topActions = topbar ? topbar.querySelector('.top-actions') : null;
    if (headerInner && topActions && topActions.children.length) {
      if (!headerInner.contains(topActions)) {
        headerInner.appendChild(topActions);
      }
      var goldCounter = document.getElementById('goldCounter');
      if (goldCounter && topActions && !topActions.contains(goldCounter)) {
        topActions.insertBefore(goldCounter, topActions.firstChild);
      }
      topbar.classList.add('hidden');
      topbar.setAttribute('aria-hidden','true');
      clearInterval(timer);
    }
    if (tries > 40) clearInterval(timer);
  }, 250);
});
</script>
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
