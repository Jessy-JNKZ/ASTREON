<?php
defined('ABSPATH') || exit;
get_header();

$lang = astreon_lang();
$play_url = home_url('/jouer/');
$is_logged = is_user_logged_in();
$account_url = home_url('/connexion/');

$lbl_kicker   = ($lang === 'fr') ? 'Puzzle RPG Tactique'                     : 'Tactical Puzzle RPG';
$lbl_sub      = ($lang === 'fr') ? 'Reconstruis les sceaux brises. Maitrise les runes. Affronte les gardiens dechus.'
                                 : 'Rebuild the broken seals. Master the runes. Face the fallen guardians.';
$lbl_play     = ($lang === 'fr') ? 'Commencer l&#39;aventure'                 : 'Begin the Adventure';
$lbl_lore_btn = ($lang === 'fr') ? 'Decouvrir le lore'                        : 'Explore the Lore';
$lbl_world    = ($lang === 'fr') ? 'L&#39;Univers'                            : 'The World';
$lbl_kingdom  = ($lang === 'fr') ? 'Le Royaume Brise'                         : 'The Broken Kingdom';
$lbl_p1       = ($lang === 'fr')
    ? 'Avant la chute, Astreon vivait au rythme des runes. Puis vint la <strong>Nuit de Verre</strong> — le ciel se fissura, les sceaux exploserent, et le Coeur-Rune se tut.'
    : 'Before the fall, Astreon thrived by the rhythm of runes. Then came the <strong>Night of Glass</strong> — the sky cracked, the seals shattered, and the Rune-Heart fell silent.';
$lbl_p2       = ($lang === 'fr')
    ? 'Tu incarnes un <strong>Porte-Rune</strong>, l&#39;un des derniers heritiers capables de reactiver les sceaux anciens.'
    : 'You play as a <strong>Rune-Bearer</strong>, one of the last heirs able to reactivate the ancient seals.';
$lbl_howto    = ($lang === 'fr') ? 'Comment jouer'    : 'How to Play';
$lbl_heroes   = ($lang === 'fr') ? 'Personnages'      : 'Characters';
$lbl_choose   = ($lang === 'fr') ? 'Choisir ton Heros': 'Choose Your Hero';
$lbl_awaits   = ($lang === 'fr') ? 'Le Coeur-Rune t&#39;attend.' : 'The Rune-Heart awaits.';
$lbl_cta_sub  = ($lang === 'fr')
    ? 'Lance-toi dans la campagne et restaure les sceaux brises d&#39;Astreon.'
    : 'Dive into the campaign and restore the broken seals of Astreon.';
$lbl_play_now = ($lang === 'fr') ? 'Jouer maintenant' : 'Play Now';

$elements = array(
    array('key' => 'fire',     'fr' => 'Feu',    'en' => 'Fire',      'color' => '#ff673f'),
    array('key' => 'water',    'fr' => 'Eau',    'en' => 'Water',     'color' => '#28caff'),
    array('key' => 'nature',   'fr' => 'Nature', 'en' => 'Nature',    'color' => '#58e76f'),
    array('key' => 'electric', 'fr' => 'Foudre', 'en' => 'Lightning', 'color' => '#ffe16a'),
    array('key' => 'skull',    'fr' => 'Crane',  'en' => 'Skull',     'color' => '#a35cff'),
    array('key' => 'gold',     'fr' => 'Or',     'en' => 'Gold',      'color' => '#f0c46b'),
);

$features = array(
    array(
        'el'   => 'fire',
        'fr_t' => 'Match-3 Tactique',
        'en_t' => 'Tactical Match-3',
        'fr_d' => 'Echange 2 runes pour creer une ligne de 3+ symboles identiques. Un alignement de 4+ octroie un tour bonus.',
        'en_d' => 'Swap 2 runes to create a line of 3+ matching symbols. A 4+ match grants a bonus turn.',
    ),
    array(
        'el'   => 'skull',
        'fr_t' => 'Runes Speciales',
        'en_t' => 'Special Runes',
        'fr_d' => 'Explosive, Majeure, Instable, Eclat — chaque rune speciale reshape le plateau de maniere unique.',
        'en_d' => 'Explosive, Major, Unstable, Shard — each special rune reshapes the board uniquely.',
    ),
    array(
        'el'   => 'water',
        'fr_t' => '6 Heros Uniques',
        'en_t' => '5 Unique Heroes',
        'fr_d' => 'Affinites elementaires, competences actives, passif unique. Jusqu&#39;a 3 competences equipees simultanement.',
        'en_d' => 'Elemental affinities, active skills, unique passive. Up to 3 skills equipped at once.',
    ),
    array(
        'el'   => 'electric',
        'fr_t' => 'Competences et Build',
        'en_t' => 'Skills and Build',
        'fr_d' => 'Debloque des competences avec des points de niveau (jusqu&#39;au Nv.50). Construis ton propre style de jeu.',
        'en_d' => 'Unlock skills with level-up points (up to Lv.50). Build your own playstyle.',
    ),
    array(
        'el'   => 'nature',
        'fr_t' => 'Campagne 8 Niveaux',
        'en_t' => '10-Level Campaign',
        'fr_d' => 'Traverse les regions corrompues et affronte les gardiens dechus avec leurs competences uniques.',
        'en_d' => 'Cross corrupted regions and face fallen guardians with unique skills.',
    ),
    array(
        'el'   => 'gold',
        'fr_t' => 'Loot et Inventaire',
        'en_t' => 'Loot and Inventory',
        'fr_d' => 'Collecte des objets Commun vers Legendaire. Ouvre des Bourses-Crane Scellees via un mini-jeu runique.',
        'en_d' => 'Collect Common to Legendary items. Open Sealed Skull Pouches via a runic tracing mini-game.',
    ),
);

$heroes = array(
    array('id' => 'runeblade',      'fr' => 'Runeblade',        'en' => 'Runeblade',       'el' => 'fire',     'frs' => 'Guerrier du Feu',      'ens' => 'Fire Warrior',     'color' => '#ff673f',
          'fr_d' => 'Attaquant agressif maitrisant le feu. Specialise dans les degats directs et combos explosion.',
          'en_d' => 'Aggressive attacker mastering fire runes. Specialized in direct damage and explosion combos.'),
    array('id' => 'azure_arcanist', 'fr' => 'Arcaniste Azur',   'en' => 'Azure Arcanist',  'el' => 'water',    'frs' => 'Mage des Eaux',        'ens' => 'Water Mage',       'color' => '#28caff',
          'fr_d' => 'Controleur utilisant l&#39;eau pour ralentir et submerger ses ennemis.',
          'en_d' => 'Versatile controller using water to slow and overwhelm enemies.'),
    array('id' => 'moss_oracle',    'fr' => 'Oracle de Mousse',  'en' => 'Moss Oracle',     'el' => 'nature',   'frs' => 'Oracle de la Nature',  'ens' => 'Nature Oracle',    'color' => '#58e76f',
          'fr_d' => 'Guerisseur tenace specialise dans le poison et la regeneration progressive.',
          'en_d' => 'Tenacious healer specialized in poison and progressive regeneration.'),
    array('id' => 'storm_savant',   'fr' => 'Savant des Orages', 'en' => 'Storm Savant',    'el' => 'electric', 'frs' => 'Maitre de la Foudre',  'ens' => 'Lightning Master', 'color' => '#ffe16a',
          'fr_d' => 'Technicien de la foudre enchainant stuns et reactions en cascade.',
          'en_d' => 'Lightning technician chaining stuns and cascade reactions.'),
    array('id' => 'silver_broker',  'fr' => 'Courtier Argent',   'en' => 'Silver Broker',   'el' => 'gold',     'frs' => 'Marchand de l’Ombre', 'ens' => 'Shadow Merchant', 'color' => '#f0c46b',
          'fr_d' => 'Stratege economique transformant l&#39;or en puissance de combat.',
          'en_d' => 'Economic strategist converting gold into formidable combat power.'),
    array('id' => 'amber_guard',    'fr' => 'Gardienne d’Ambre', 'en' => 'Amber Guardian', 'el' => 'nature', 'frs' => 'Sentinelle de l’Ambre', 'ens' => 'Amber Sentinel', 'color' => '#d7a95c',
          'fr_d' => 'Protectrice ancestrale liee a la nature, specialisee dans la barriere et le soin.',
          'en_d' => 'Ancestral protector bound to nature, specializing in barrier and healing.'),
);

$tdir = get_template_directory_uri();
$visit_count = function_exists('astreon_get_home_visit_count') ? astreon_get_home_visit_count() : 0;
$visit_label = ($lang === 'fr') ? 'visites' : 'visits';
?>
<main class="ap-home" id="main">

<!-- HERO -->
<section class="ap-hero" id="apHero">
  <div class="ap-hero-bg" aria-hidden="true" style="background-image: linear-gradient(rgba(7, 10, 18, 0.48), rgba(7, 10, 18, 0.72)), url('<?php echo esc_url($tdir.'/game/img/background.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
    <div class="ap-hero-glow ap-hero-glow--1"></div>
    <div class="ap-hero-glow ap-hero-glow--2"></div>
    <div class="ap-particles" id="apParticles"></div>
  </div>
  <div class="ap-hero-content">
    <div class="ap-kicker ap-reveal"><?php echo $lbl_kicker; ?></div>
    <div class="ap-hero-brand ap-reveal ap-reveal--d1">
      <img class="ap-hero-brand-logo" src="<?php echo esc_url($tdir . '/game/img/' . ($lang === 'fr' ? 'logofr.webp' : 'logoen.webp')); ?>" alt="Astreon" width="600" height="400" loading="eager" decoding="async">
    </div>
    <p class="ap-hero-sub ap-reveal ap-reveal--d2"><?php echo $lbl_sub; ?></p>

    <div class="ap-visit-counter ap-reveal ap-reveal--d3" aria-label="<?php echo esc_attr(($lang === 'fr') ? 'Compteur de visites' : 'Visit counter'); ?>">
      <span class="ap-visit-counter-label"><?php echo ($lang === 'fr') ? 'Site launch' : 'Site launch'; ?></span>
      <strong class="ap-visit-counter-value"><?php echo esc_html(number_format_i18n($visit_count)); ?></strong>
      <span class="ap-visit-counter-meta"><?php echo esc_html($visit_label); ?></span>
    </div>

    <div class="ap-elements ap-reveal ap-reveal--d4">
      <?php foreach ($elements as $el) : ?>
      <button class="ap-element-orb" type="button"
              style="--el-color:<?php echo esc_attr($el['color']); ?>"
              onclick="apShowEl('<?php echo esc_attr($el['key']); ?>')"
              aria-label="<?php echo ($lang === 'fr') ? esc_attr($el['fr']) : esc_attr($el['en']); ?>">
        <img src="<?php echo esc_url($tdir . '/game/img/element/' . $el['key'] . '.webp'); ?>"
             alt="" width="36" height="36" loading="lazy">
        <span><?php echo ($lang === 'fr') ? $el['fr'] : $el['en']; ?></span>
      </button>
      <?php endforeach; ?>
    </div>
  </div>
  <div class="ap-scroll-hint" aria-hidden="true"><span></span><span></span><span></span></div>
</section>

<!-- LORE -->
<section class="ap-section ap-lore" style="background-image: linear-gradient(rgba(7, 10, 18, 0.74), rgba(7, 10, 18, 0.86)), url('<?php echo esc_url($tdir.'/game/img/map/tutorial_arena.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker"><?php echo ($lang==='fr')?'Histoire':'Story'; ?></p>
      <h2 class="ap-section-title"><?php echo ($lang==='fr')?'Le Monde d&#39;Astreon':'The World of Astreon'; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr')?'Tourne les pages du codex pour d&#233;couvrir les origines du royaume, la Nuit de Verre et les forces encore &#224; l&#39;oeuvre.' : 'Turn the codex pages to uncover the kingdom\'s origins, the Night of Glass, and the forces still at work.'; ?></p>
    </div>

    <div class="ap-lore-book ap-reveal" id="apLoreBook">
      <div class="ap-lore-book-top">
        <p class="ap-lore-book-kicker"><?php echo ($lang==='fr')?'Codex d&#39;Astreon':'Astreon Codex'; ?></p>
        <div class="ap-lore-book-controls" aria-label="<?php echo ($lang==='fr')?'Navigation du livre':'Book navigation'; ?>">
          <button class="ap-lore-nav" type="button" data-lore-prev aria-label="<?php echo ($lang==='fr')?'Page pr&#233;c&#233;dente':'Previous page'; ?>">&#8592;</button>
          <div class="ap-lore-progress"><span data-lore-current>1</span>/<span data-lore-total>6</span></div>
          <button class="ap-lore-nav" type="button" data-lore-next aria-label="<?php echo ($lang==='fr')?'Page suivante':'Next page'; ?>">&#8594;</button>
        </div>
      </div>

      <div class="ap-lore-book-shell">
        <article class="ap-lore-page is-active" data-lore-page="1" style="background-image: linear-gradient(rgba(13, 10, 8, 0.66), rgba(18, 12, 8, 0.78)), url('<?php echo esc_url($tdir.'/game/img/chronique/2.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <span class="ap-lore-page-number">01</span>
          <h3 class="ap-lore-block-title"><?php echo ($lang==='fr')?'Le C&#339;ur-Rune':'The Rune-Heart'; ?></h3>
          <p class="ap-lore-block-text"><?php echo ($lang==='fr')?'Relique ancienne enfouie sous le royaume, le <strong>C&#339;ur-Rune</strong> alimentait toutes les cit&#233;s d&#39;Astreon. Depuis la Nuit de Verre, il s&#39;est tu. Les sceaux qui le prot&#233;geaient ont explos&#233; un &#224; un.' : 'An ancient relic buried beneath the kingdom, the <strong>Rune-Heart</strong> powered all of Astreon\'s cities. Since the Night of Glass, it has fallen silent. The seals protecting it shattered one by one.'; ?></p>
        </article>
        <article class="ap-lore-page" data-lore-page="2" style="background-image: linear-gradient(rgba(13, 10, 8, 0.66), rgba(18, 12, 8, 0.78)), url('<?php echo esc_url($tdir.'/game/img/chronique/3.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <span class="ap-lore-page-number">02</span>
          <h3 class="ap-lore-block-title"><?php echo ($lang==='fr')?'Les Veilleurs du Sceau':'The Seal Watchers'; ?></h3>
          <p class="ap-lore-block-text"><?php echo ($lang==='fr')?'Ordre ancien charg&#233; de veiller sur les sanctuaires runiques, les <strong>Veilleurs du Sceau</strong> maintenaient l&#39;&#233;quilibre entre les cit&#233;s et le C&#339;ur-Rune. Leur disparition a laiss&#233; les sceaux sans gardiens.' : 'An ancient order tasked with guarding the runic sanctuaries, the <strong>Seal Watchers</strong> maintained the balance between the cities and the Rune-Heart. Their disappearance left the seals unguarded.'; ?></p>
        </article>
        <article class="ap-lore-page" data-lore-page="3" style="background-image: linear-gradient(rgba(13, 10, 8, 0.66), rgba(18, 12, 8, 0.78)), url('<?php echo esc_url($tdir.'/game/img/chronique/4.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <span class="ap-lore-page-number">03</span>
          <h3 class="ap-lore-block-title"><?php echo ($lang==='fr')?'La Nuit de Verre':'The Night of Glass'; ?></h3>
          <p class="ap-lore-block-text"><?php echo ($lang==='fr')?'En une seule nuit, le ciel s&#39;est fissur&#233; comme du cristal. Les braseros des sanctuaires se sont &#233;teints. Les <strong>Veilleurs du Sceau</strong> ont disparu. Seuls quelques Porte-Runes ont surv&#233;cu.' : 'In a single night, the sky cracked like crystal. The sanctuary braziers went dark. The <strong>Seal Watchers</strong> vanished. Only a handful of Rune-Bearers survived.'; ?></p>
        </article>
        <article class="ap-lore-page" data-lore-page="4" style="background-image: linear-gradient(rgba(13, 10, 8, 0.66), rgba(18, 12, 8, 0.78)), url('<?php echo esc_url($tdir.'/game/img/chronique/5.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <span class="ap-lore-page-number">04</span>
          <h3 class="ap-lore-block-title"><?php echo ($lang==='fr')?'La corruption':'The Corruption'; ?></h3>
          <p class="ap-lore-block-text"><?php echo ($lang==='fr')?'Lorsque le C&#339;ur-Rune s&#39;est tu, une corruption lente a gagn&#233; les terres, les sanctuaires et ceux qui juraient de les prot&#233;ger. Elle d&#233;forme la mati&#232;re, les runes et la volont&#233; des vivants.' : 'When the Rune-Heart fell silent, a slow corruption spread through the lands, the sanctuaries, and those sworn to protect them. It twists matter, runes, and the will of the living.'; ?></p>
        </article>
        <article class="ap-lore-page" data-lore-page="5" style="background-image: linear-gradient(rgba(13, 10, 8, 0.66), rgba(18, 12, 8, 0.78)), url('<?php echo esc_url($tdir.'/game/img/chronique/6.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <span class="ap-lore-page-number">05</span>
          <h3 class="ap-lore-block-title"><?php echo ($lang==='fr')?'Les Gardiens D&#233;chus':'The Fallen Guardians'; ?></h3>
          <p class="ap-lore-block-text"><?php echo ($lang==='fr')?'Les anciens protecteurs des r&#233;gions ont &#233;t&#233; corrompus par le silence du C&#339;ur-Rune. Ils gardent d&#233;sormais les sceaux bris&#233;s. Chacun d&#233;tient une partie de la cl&#233; pour rouvrir le chemin vers le tr&#244;ne.' : 'The former protectors of each region were corrupted by the Rune-Heart\'s silence. They now guard the broken seals. Each holds part of the key to reopening the path to the throne.'; ?></p>
        </article>
        <article class="ap-lore-page" data-lore-page="6" style="background-image: linear-gradient(rgba(13, 10, 8, 0.66), rgba(18, 12, 8, 0.78)), url('<?php echo esc_url($tdir.'/game/img/chronique/10.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <span class="ap-lore-page-number">06</span>
          <h3 class="ap-lore-block-title"><?php echo ($lang==='fr')?'Les Porte-Runes':'The Rune-Bearers'; ?></h3>
          <p class="ap-lore-block-text"><?php echo ($lang==='fr')?'H&#233;ritiers d&#39;un don ancien, les <strong>Porte-Runes</strong> peuvent percevoir et manipuler les runes l&#224; o&#249; les autres ne voient que des pierres. Leur ma&#238;trise des &#233;l&#233;ments d&#233;termine leur style de combat.' : 'Heirs to an ancient gift, <strong>Rune-Bearers</strong> can perceive and manipulate runes where others see only stones. Their mastery of elements defines their fighting style.'; ?></p>
        </article>
      </div>
    </div>
  </div>
</section>

<!-- FEATURES -->
<section class="ap-section ap-features" id="apGameplay" style="background-image: linear-gradient(rgba(7, 10, 18, 0.74), rgba(7, 10, 18, 0.86)), url('<?php echo esc_url($tdir.'/game/img/map/sentier_cendres_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker">Gameplay</p>
      <h2 class="ap-section-title"><?php echo $lbl_howto; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr') ? 'Observe un tour de jeu type : s&#233;lectionne une rune, d&#233;clenche un alignement, puis suis les gains, les cascades et la cr&#233;ation d&#39;une rune sp&#233;ciale.' : 'Watch a typical turn: select a rune, trigger a match, then follow the gains, cascades, and special rune creation.'; ?></p>
    </div>

    <div class="ap-gameplay-showcase ap-reveal" id="apGameplayShowcase">
      <div class="ap-board-stage">
        <div class="ap-board-topbar">
          <div class="ap-board-badges">
            <span><?php echo ($lang==='fr') ? 'Plateau 8x8' : '8x8 board'; ?></span>
            <span><?php echo ($lang==='fr') ? 'Tour d&#233;mo' : 'Demo turn'; ?></span>
          </div>
          <button class="ap-board-reset" type="button" id="apBoardReset"><?php echo ($lang==='fr') ? 'Relancer la d&#233;mo' : 'Replay demo'; ?></button>
        </div>

        <div class="ap-board-shell">
          <div class="ap-board-grid" id="apBoardGrid" aria-label="<?php echo ($lang==='fr') ? 'D&#233;monstration du plateau' : 'Board demonstration'; ?>"></div>
          <div class="ap-board-overlay" id="apBoardOverlay"></div>
          <button class="ap-board-next" type="button" id="apBoardNext" disabled><?php echo ($lang==='fr') ? 'Suivant' : 'Next'; ?></button>
        </div>

        <div class="ap-board-legend">
          <span><img src="<?php echo esc_url($tdir.'/game/img/runes/fire.webp'); ?>" alt="" width="18" height="18" loading="lazy"> <?php echo ($lang==='fr') ? 'Feu' : 'Fire'; ?></span>
          <span><img src="<?php echo esc_url($tdir.'/game/img/runes/water.webp'); ?>" alt="" width="18" height="18" loading="lazy"> <?php echo ($lang==='fr') ? 'Eau' : 'Water'; ?></span>
          <span><img src="<?php echo esc_url($tdir.'/game/img/runes/nature.webp'); ?>" alt="" width="18" height="18" loading="lazy"> <?php echo ($lang==='fr') ? 'Nature' : 'Nature'; ?></span>
          <span><img src="<?php echo esc_url($tdir.'/game/img/runes/electric.webp'); ?>" alt="" width="18" height="18" loading="lazy"> <?php echo ($lang==='fr') ? '&#201;lectrique' : 'Electric'; ?></span>
          <span><img src="<?php echo esc_url($tdir.'/game/img/runes/skull.webp'); ?>" alt="" width="18" height="18" loading="lazy"> <?php echo ($lang==='fr') ? 'Skull' : 'Skull'; ?></span>
          <span><img src="<?php echo esc_url($tdir.'/game/img/runes/gold.webp'); ?>" alt="" width="18" height="18" loading="lazy"> <?php echo ($lang==='fr') ? 'Or' : 'Gold'; ?></span>
        </div>
      </div>

      <aside class="ap-gameplay-panel" id="apGameplayPanel">
        <div class="ap-gameplay-arrow" id="apGameplayArrow" aria-hidden="true">&#10148;</div>
        <p class="ap-gameplay-panel-kicker"><?php echo ($lang==='fr') ? 'Lecture du tour' : 'Turn breakdown'; ?></p>
        <h3 id="apGameplayTitle"><?php echo ($lang==='fr') ? '1. S&#233;lectionne une rune' : '1. Select a rune'; ?></h3>
        <p id="apGameplayText"><?php echo ($lang==='fr') ? 'Clique une rune marqu&#233;e pour lancer la d&#233;monstration. Le board montre un &#233;change valide qui d&#233;clenche un alignement.' : 'Click a highlighted rune to start the demonstration. The board shows a valid swap that triggers a match.'; ?></p>

        <ul class="ap-gameplay-mana-list">
          <li><span><?php echo ($lang==='fr') ? 'Feu' : 'Fire'; ?></span><strong id="apGameplayManaFire">0</strong></li>
          <li><span><?php echo ($lang==='fr') ? 'Eau' : 'Water'; ?></span><strong id="apGameplayManaWater">0</strong></li>
          <li><span><?php echo ($lang==='fr') ? 'Nature' : 'Nature'; ?></span><strong id="apGameplayManaNature">0</strong></li>
          <li><span><?php echo ($lang==='fr') ? '&#201;lectrique' : 'Electric'; ?></span><strong id="apGameplayManaElectric">0</strong></li>
        </ul>

        <ol class="ap-gameplay-steps" id="apGameplaySteps">
          <li class="is-active"><?php echo ($lang==='fr') ? 'S&#233;lection de la rune source.' : 'Select the source rune.'; ?></li>
          <li><?php echo ($lang==='fr') ? '&#201;change avec une case adjacente.' : 'Swap with an adjacent cell.'; ?></li>
          <li><?php echo ($lang==='fr') ? 'R&#233;solution du match et gains.' : 'Resolve the match and gains.'; ?></li>
          <li><?php echo ($lang==='fr') ? 'Chute des blocs et stabilisation.' : 'Blocks fall and board stabilizes.'; ?></li>
        </ol>
      </aside>
    </div>
  </div>
</section>

<!-- HEROES -->
<section class="ap-section ap-heroes" id="apHeroes" style="background-image: linear-gradient(rgba(7, 10, 18, 0.74), rgba(7, 10, 18, 0.86)), url('<?php echo esc_url($tdir.'/game/img/map/marais_verre_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker"><?php echo $lbl_heroes; ?></p>
      <h2 class="ap-section-title"><?php echo $lbl_choose; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr') ? 'Découvre les Porte-Runes d’Astréon, leurs affinités élémentaires et leur rôle au combat. Sélectionne un héros pour ouvrir sa fiche complète.' : 'Discover Astreon\'s Runebearers, their elemental affinities, and their combat roles. Select a hero to open the full profile.'; ?></p>
    </div>

    <div class="ap-heroes-strip ap-reveal">
      <?php foreach ($heroes as $hero) : ?>
      <button class="ap-hero-card" type="button"
              style="--hero-color:<?php echo esc_attr($hero['color']); ?>"
              onclick="apShowHero('<?php echo esc_attr($hero['id']); ?>')"
              aria-label="<?php echo ($lang === 'fr') ? esc_attr($hero['fr']) : esc_attr($hero['en']); ?>">
        <div class="ap-hero-portrait">
          <img src="<?php echo esc_url($tdir . '/game/img/heroes/' . $hero['id'] . '.webp'); ?>"
               alt="<?php echo ($lang === 'fr') ? esc_attr($hero['fr']) : esc_attr($hero['en']); ?>"
               width="200" height="280" loading="lazy">
          <div class="ap-hero-glow"></div>
          <span class="ap-hero-element-pill">
            <img src="<?php echo esc_url($tdir . '/game/img/element/' . $hero['el'] . '.webp'); ?>" alt="" width="16" height="16" loading="lazy">
            
          </span>
        </div>
        <div class="ap-hero-info">
          <strong><?php echo ($lang === 'fr') ? $hero['fr'] : $hero['en']; ?></strong>
          <span><?php echo ($lang === 'fr') ? $hero['frs'] : $hero['ens']; ?></span>
          <em><?php echo ($lang==='fr') ? 'Ouvrir la fiche' : 'Open profile'; ?></em>
        </div>
      </button>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- CTA -->



<!-- ══════════════════════════════════════════
     NIVEAUX / CAMPAGNE
     ══════════════════════════════════════════ -->
<section class="ap-section ap-levels" id="apLevels" style="background-image: linear-gradient(rgba(7, 10, 18, 0.72), rgba(7, 10, 18, 0.88)), url('<?php echo esc_url($tdir.'/game/img/map/bastion_orages_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker"><?php echo ($lang==='fr')?'Campagne':'Campaign'; ?></p>
      <h2 class="ap-section-title"><?php echo ($lang==='fr')?'8 Niveaux &#224; Conqu&#233;rir':'8 Levels to Conquer'; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr')?'Chaque r&#233;gion corrompue cache un gardien d&#233;chu. Restaure les sceaux pour avancer vers la v&#233;rit&#233;.':'Each corrupted region hides a fallen guardian. Restore the seals to advance toward the truth.'; ?></p>
    </div>
    <?php
    $levels_data = array(
      array('num'=>'00','fr'=>'Ar&#232;ne Tutoriel',       'en'=>'Tutorial Arena',      'img'=>'tutorial_arena',          'diff_fr'=>'Initiation',   'diff_en'=>'Initiation',  'desc_fr'=>'Apprends les bases du match-3 runique face &#224; la Sentinelle.',                      'desc_en'=>'Learn runic match-3 basics against the Sentinel.'),
      array('num'=>'01','fr'=>'Sentier des Cendres',        'en'=>'Path of Ashes',       'img'=>'sentier_cendres_board',   'diff_fr'=>'Facile',       'diff_en'=>'Easy',        'desc_fr'=>'Ancienne route sacr&#233;e couverte de suie froide. Les pierres gardent encore la chaleur.','desc_en'=>'Ancient sacred road covered in cold soot. The stones still hold the heat.'),
      array('num'=>'02','fr'=>'Marais de Verre',            'en'=>'Glass Marsh',         'img'=>'marais_verre_board',      'diff_fr'=>'Facile',       'diff_en'=>'Easy',        'desc_fr'=>'Les eaux corrompues refl&#232;tent un ciel qui n&#39;existe plus.',                     'desc_en'=>'Corrupted waters reflect a sky that no longer exists.'),
      array('num'=>'03','fr'=>'Bastion des Orages',         'en'=>'Storm Bastion',       'img'=>'bastion_orages_board',    'diff_fr'=>'Normal',       'diff_en'=>'Normal',      'desc_fr'=>'Forteresse &#233;lectrique hant&#233;e par les foudres permanentes.',                   'desc_en'=>'Electric fortress haunted by permanent lightning.'),
      array('num'=>'04','fr'=>'Crypte des Bobines',         'en'=>'Coil Crypt',          'img'=>'crypte_bobines_board',    'diff_fr'=>'Normal',       'diff_en'=>'Normal',      'desc_fr'=>'Les archives runiques de l&#39;ancien ordre, d&#233;sormais corrompues.',              'desc_en'=>'The runic archives of the old order, now corrupted.'),
      array('num'=>'05','fr'=>'March&#233; des Ombres',     'en'=>'Shadow Market',       'img'=>'marche_ombres_board',     'diff_fr'=>'Normal',       'diff_en'=>'Normal',      'desc_fr'=>'Un march&#233; maudit o&#249; les dettes ne s&#39;effacent jamais.',                    'desc_en'=>'A cursed market where debts never fade.'),
      array('num'=>'06','fr'=>'Citadelle du Tonnerre',      'en'=>'Thunder Citadel',     'img'=>'citadelle_tonnerre_board','diff_fr'=>'Difficile',    'diff_en'=>'Hard',        'desc_fr'=>'Le mar&#233;chal fulminant r&#232;gne sur des &#233;clairs p&#233;trifi&#233;s.',      'desc_en'=>'The fulminant marshal rules over petrified lightning.'),
      array('num'=>'07','fr'=>'Palais des Comptes',         'en'=>'Palace of Accounts',  'img'=>'palais_comptes_board',    'diff_fr'=>'Difficile',    'diff_en'=>'Hard',        'desc_fr'=>'L&#39;usurier spectral r&#233;clame une dette que personne ne se souvient avoir contract&#233;e.','desc_en'=>'The spectral usurer claims a debt no one remembers incurring.'),
      array('num'=>'08','fr'=>'Tr&#244;ne du Dragon',       'en'=>'Dragon Throne',       'img'=>'trone_dragon_board',      'diff_fr'=>'Tr&#232;s difficile','diff_en'=>'Very Hard','desc_fr'=>'La chaleur du drake runique fond les runes avant m&#234;me qu&#39;elles ne touchent le sol.','desc_en'=>'The runic drake\'s heat melts runes before they touch the ground.'),
    );
    ?>
    <div class="ap-levels-grid">
      <?php foreach($levels_data as $lv): ?>
      <div class="ap-level-card ap-reveal">
        <img class="ap-level-card-img"
             src="<?php echo esc_url($tdir.'/game/img/map/'.$lv['img'].'.webp'); ?>"
             alt="<?php echo ($lang==='fr')?$lv['fr']:$lv['en']; ?>"
             width="280" height="160" loading="lazy">
        <div class="ap-level-card-body">
          <p class="ap-level-num"><?php echo ($lang==='fr')?'Niveau':'Level'; ?> <?php echo $lv['num']; ?></p>
          <h3 class="ap-level-name"><?php echo ($lang==='fr')?$lv['fr']:$lv['en']; ?></h3>
          <span class="ap-level-diff"><?php echo ($lang==='fr')?$lv['diff_fr']:$lv['diff_en']; ?></span>
          <p class="ap-level-desc"><?php echo ($lang==='fr')?$lv['desc_fr']:$lv['desc_en']; ?></p>
        </div>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════
     ENNEMIS
     ══════════════════════════════════════════ -->
<section class="ap-section ap-enemies" id="apEnemies" style="background-image: linear-gradient(rgba(7, 10, 18, 0.76), rgba(7, 10, 18, 0.9)), url('<?php echo esc_url($tdir.'/game/img/map/citadelle_tonnerre_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker"><?php echo ($lang==='fr')?'Bestiaire':'Bestiary'; ?></p>
      <h2 class="ap-section-title"><?php echo ($lang==='fr')?'Les Gardiens D&#233;chus':'The Fallen Guardians'; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr')?'Chacun veille sur un sceau bris&#233;. Chacun d&#233;tient une part du secret.':'Each guards a broken seal. Each holds a piece of the secret.'; ?></p>
    </div>
    <?php
    $enemies_data = array(
      array('id'=>'tutorial_sentinel',    'fr'=>'Sentinelle',              'en'=>'Sentinel',            'el'=>'skull'),
      array('id'=>'gobelin_braise_fer',   'fr'=>'Gobelin Braise-de-Fer',   'en'=>'Iron-Ember Goblin',   'el'=>'fire'),
      array('id'=>'necromancienne_marais','fr'=>'N&#233;cro. des Marais',   'en'=>'Marsh Necromancer',   'el'=>'nature'),
      array('id'=>'templier_orages',      'fr'=>'Templier des Orages',      'en'=>'Storm Templar',       'el'=>'electric'),
      array('id'=>'archiviste_voltique',  'fr'=>'Archiviste Voltique',      'en'=>'Voltaic Archivist',   'el'=>'electric'),
      array('id'=>'usurier_spectral',     'fr'=>'Usurier Spectral',         'en'=>'Spectral Usurer',     'el'=>'nature'),
      array('id'=>'marechal_fulminant',   'fr'=>'Mar&#233;chal Fulminant',  'en'=>'Fulminant Marshal',   'el'=>'electric'),
      array('id'=>'chancelier_obsidienne','fr'=>'Chancelier d&#39;Obsidienne','en'=>'Obsidian Chancellor','el'=>'nature'),
      array('id'=>'drake_runique',        'fr'=>'Drake Runique',           'en'=>'Runic Drake',         'el'=>'fire'),
    );
    $el_names = array('fire'=>array('fr'=>'Feu','en'=>'Fire'),'water'=>array('fr'=>'Eau','en'=>'Water'),'electric'=>array('fr'=>'Foudre','en'=>'Lightning'),'skull'=>array('fr'=>'Cr&#226;ne','en'=>'Skull'),'gold'=>array('fr'=>'Or','en'=>'Gold'),'nature'=>array('fr'=>'Nature','en'=>'Nature'));
    ?>
    <div class="ap-enemies-grid">
      <?php foreach($enemies_data as $en): ?>
      <div class="ap-enemy-card ap-reveal">
        <img src="<?php echo esc_url($tdir.'/game/img/enemies/'.$en['id'].'.webp'); ?>"
             alt="<?php echo ($lang==='fr')?$en['fr']:$en['en']; ?>"
             width="200" height="180" loading="lazy">
        <div class="ap-enemy-card-body">
          <p class="ap-enemy-name"><?php echo ($lang==='fr')?$en['fr']:$en['en']; ?></p>
          <span class="ap-enemy-el">
            <img src="<?php echo esc_url($tdir.'/game/img/element/'.$en['el'].'.webp'); ?>" alt="" width="16" height="16" loading="lazy">
            <?php echo ($lang==='fr')?$el_names[$en['el']]['fr']:$el_names[$en['el']]['en']; ?>
          </span>
        </div>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- ══════════════════════════════════════════
     SKILLS
     ══════════════════════════════════════════ -->





<section class="ap-section ap-skills-section" id="apSkills" style="background-image: linear-gradient(rgba(7, 10, 18, 0.76), rgba(7, 10, 18, 0.9)), url('<?php echo esc_url($tdir.'/game/img/map/crypte_bobines_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker"><?php echo ($lang==='fr') ? 'Compétences' : 'Skills'; ?></p>
      <h2 class="ap-section-title"><?php echo ($lang==='fr') ? 'Maîtrise des Runes' : 'Rune Mastery'; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr') ? 'Chaque héros possède 3 compétences de base, 1 passif et des déblocages avancés.' : 'Each hero has 3 base skills, 1 passive, and advanced unlocks.'; ?></p>
    </div>

    <?php
    $allskills = [
      ["heroId"=>"runeblade","heroFr"=>"Lame-Runique","heroEn"=>"Runeblade",
        "base"=>[
          ["img"=>"runeblade_frappe_runique","fr"=>"Frappe Runique","en"=>"Runic Strike","frd"=>"Inflige 16 dégâts de feu.","end"=>"Deals 16 fire damage."],
          ["img"=>"runeblade_marque","fr"=>"Marque","en"=>"Mark","frd"=>"8 dégâts + brûlure légère.","end"=>"8 damage + light burn."],
          ["img"=>"runeblade_cri","fr"=>"Cri","en"=>"Shout","frd"=>"+2 dégâts skull (2 tours) et étourdit 1 tour.","end"=>"+2 skull damage for 2 turns and stuns for 1 turn."],
        ],
        "passive"=>["img"=>"runeblade_brasier_runique","fr"=>"Brasier Runique","en"=>"Runic Blaze","frd"=>"+25% dégâts sur ennemis brûlés.","end"=>"+25% damage on burning enemies."],
        "unlocks"=>[
          ["img"=>"runeblade_riposte_ardente","fr"=>"Riposte ardente","en"=>"Burning Riposte","frd"=>"Inflige 10 dégâts feu et gagne 6 barrière.","end"=>"Deals 10 fire damage and gains 6 barrier.","sp"=>1],
          ["img"=>"runeblade_etincelle_de_sang","fr"=>"Étincelle de sang","en"=>"Bloodspark","frd"=>"Sacrifie 4 PV pour infliger 26 dégâts feu.","end"=>"Sacrifices 4 HP to deal 26 fire damage.","sp"=>2],
          ["img"=>"runeblade_execution_de_cendre","fr"=>"Exécution de cendres","en"=>"Cinder Execution","frd"=>"Inflige 34 dégâts feu. Très puissant.","end"=>"Deals 34 fire damage. Very powerful.","sp"=>3],
          ["img"=>"runeblade_serment_du_phenix","fr"=>"Serment du Phénix","en"=>"Phoenix Oath","frd"=>"Inflige 22 dégâts feu, soigne 18 PV et donne Puissance 2 tours.","end"=>"Deals 22 fire damage, heals 18 HP, and grants Power for 2 turns.","sp"=>4],
        ]],
      ["heroId"=>"amber_guard","heroFr"=>"Gardienne d'Ambre","heroEn"=>"Amber Guardian",
        "base"=>[
          ["img"=>"amber_guard_egide","fr"=>"Égide","en"=>"Aegis","frd"=>"10 barrière.","end"=>"Gain 10 barrier."],
          ["img"=>"amber_guard_soin","fr"=>"Soin","en"=>"Heal","frd"=>"Soigne 20.","end"=>"Heals 20 HP."],
          ["img"=>"amber_guard_entrave","fr"=>"Entrave","en"=>"Snare","frd"=>"Stun 3 tour.","end"=>"Stuns for 3 turn."],
        ],
        "passive"=>["img"=>"amber_guard_rampart_d_ambre","fr"=>"Rempart d’ambre","en"=>"Amber Bulwark","frd"=>"Commence chaque combat avec 5 de barrière.","end"=>"Starts each battle with 5 barrier."],
        "unlocks"=>[
          ["img"=>"amber_guard_mur-d-epines","fr"=>"Mur d’épines","en"=>"Thorn Wall","frd"=>"Gagne 14 barrière et empoisonne 2 tours.","end"=>"Gains 14 barrier and poisons for 2 turns.","sp"=>1],
          ["img"=>"amber_guard_renouveau","fr"=>"Renouveau","en"=>"Renewal","frd"=>"Soigne 32 PV.","end"=>"Heals 32 HP.","sp"=>2],
          ["img"=>"amber_guard_bastion_vivant","fr"=>"Bastion vivant","en"=>"Living Bastion","frd"=>"Double ta barrière actuelle, minimum +18.","end"=>"Doubles your current barrier, minimum +18.","sp"=>3],
          ["img"=>"amber_guard_derniere_graine","fr"=>"Dernière graine","en"=>"Last Seed","frd"=>"Soigne 25 PV, gagne 20 barrière et Protection 2 tours.","end"=>"Heals 25 HP, gains 20 barrier, and grants Protection for 2 turns.","sp"=>4],
        ]],
      ["heroId"=>"azure_arcanist","heroFr"=>"Arcaniste Azur","heroEn"=>"Azure Arcanist",
        "base"=>[
          ["img"=>"azure_arcanist_vague","fr"=>"Vague","en"=>"Wave","frd"=>"18 dégâts.","end"=>"Deals 18 damage."],
          ["img"=>"azure_arcanist_arc","fr"=>"Arc","en"=>"Arc","frd"=>"10 dégâts.","end"=>"Deals 10 damage."],
          ["img"=>"azure_arcanist_conversion","fr"=>"Conversion","en"=>"Conversion","frd"=>"Transforme 5 gemmes en eau.","end"=>"Transforms 5 gems into water."],
        ],
        "passive"=>["img"=>"azure_arcanist_maree_interieure","fr"=>"Marée intérieure","en"=>"Inner Tide","frd"=>"Gagne 1 mana eau au début de chaque tour.","end"=>"Gains 1 water mana at the start of each turn."],
        "unlocks"=>[
          ["img"=>"azure_arcanist_torrent","fr"=>"Torrent","en"=>"Torrent","frd"=>"Inflige 22 dégâts eau.","end"=>"Deals 22 water damage.","sp"=>1],
          ["img"=>"azure_arcanist_deluge","fr"=>"Déluge","en"=>"Deluge","frd"=>"Transforme 7 gemmes en eau.","end"=>"Transforms 7 gems into water.","sp"=>2],
          ["img"=>"azure_arcanist_maree-mirroire","fr"=>"Marée miroir","en"=>"Mirror Tide","frd"=>"Inflige 16 dégâts eau et gagne autant de barrière que la moitié des dégâts infligés.","end"=>"Deals 16 water damage and gains barrier equal to half the damage dealt.","sp"=>3],
          ["img"=>"azure_arcanist_zero_absolu","fr"=>"Zéro absolu","en"=>"Absolute Zero","frd"=>"Inflige 24 dégâts eau et étourdit 2 tours.","end"=>"Deals 24 water damage and stuns for 2 turns.","sp"=>4],
        ]],
      ["heroId"=>"moss_oracle","heroFr"=>"Oracle des Mousses","heroEn"=>"Moss Oracle",
        "base"=>[
          ["img"=>"moss_oracle_poison","fr"=>"Poison","en"=>"Poison","frd"=>"Poison 3 tours.","end"=>"Poisons for 3 turns."],
          ["img"=>"moss_oracle_germination","fr"=>"Germination","en"=>"Germination","frd"=>"3 transformations + soin 8.","end"=>"3 transformations + heals 8 HP."],
          ["img"=>"moss_oracle_brume","fr"=>"Brume","en"=>"Mist","frd"=>"-30% dégâts reçus pendant 2 tours.","end"=>"-30% damage taken for 2 turns."],
        ],
        "passive"=>["img"=>"moss_oracle_venin_des_racines","fr"=>"Venin des racines","en"=>"Root Venom","frd"=>"Les poisons appliqués infligent le double de dégâts.","end"=>"Applied poisons deal double damage."],
        "unlocks"=>[
          ["img"=>"moss_oracle_floraison_toxique","fr"=>"Floraison toxique","en"=>"Toxic Bloom","frd"=>"Poison puissant pendant 4 tours.","end"=>"Powerful poison for 4 turns.","sp"=>1],
          ["img"=>"moss_oracle_racines-anciennes","fr"=>"Racines anciennes","en"=>"Ancient Roots","frd"=>"Stun 1 tour et gagne 10 de barrière.","end"=>"Stuns for 1 turn and gains 10 barrier.","sp"=>2],
          ["img"=>"moss_oracle_dette_de_spores","fr"=>"Dette de spores","en"=>"Spore Debt","frd"=>"Applique 3 poisons faibles séparés.","end"=>"Applies 3 separate weak poisons.","sp"=>3],
          ["img"=>"moss_oracle_racine_monde","fr"=>"Racine-monde","en"=>"Worldroot","frd"=>"Soigne 20 PV, transforme 8 gemmes en nature et empoisonne 4 tours.","end"=>"Heals 20 HP, transforms 8 gems into nature, and poisons for 4 turns.","sp"=>4],
        ]],
      ["heroId"=>"storm_savant","heroFr"=>"Savant des Tempêtes","heroEn"=>"Storm Savant",
        "base"=>[
          ["img"=>"storm_savant_eclair","fr"=>"Éclair","en"=>"Lightning Bolt","frd"=>"12 dégâts + mini stun.","end"=>"Deals 12 damage + minor stun."],
          ["img"=>"storm_savant_paralysie","fr"=>"Paralysie","en"=>"Paralysis","frd"=>"Stun 2 tours.","end"=>"Stuns for 2 turns."],
          ["img"=>"storm_savant_charge","fr"=>"Charge","en"=>"Charge","frd"=>"+9 mana électrique.","end"=>"+9 electric mana."],
        ],
        "passive"=>["img"=>"storm_savant_siphon_orageux","fr"=>"Siphon orageux","en"=>"Storm Siphon","frd"=>"Chaque tour de stun ennemi lui retire 1 mana aléatoire.","end"=>"Each enemy stun turn removes 1 random mana from the enemy."],
        "unlocks"=>[
          ["img"=>"storm_savant_surcharge","fr"=>"Surcharge","en"=>"Overload","frd"=>"Gagne +15 mana électrique.","end"=>"Gains +15 electric mana.","sp"=>1],
          ["img"=>"storm_savant_chaine_d_eclairs","fr"=>"Chaîne d'éclairs","en"=>"Chain Lightning","frd"=>"Inflige 20 dégâts électriques et stun 1 tour.","end"=>"Deals 20 electric damage and stuns for 1 turn.","sp"=>2],
          ["img"=>"storm_savant_champ_statique","fr"=>"Champ statique","en"=>"Static Field","frd"=>"Stun 1 tour et transforme 5 gemmes en électrique.","end"=>"Stuns for 1 turn and transforms 5 gems into electric.","sp"=>3],
          ["img"=>"storm_savant_jugement_du_tonnerre","fr"=>"Jugement du tonnerre","en"=>"Thunder Trial","frd"=>"Inflige 30 dégâts électriques, +12 si la cible est stun.","end"=>"Deals 30 electric damage, +12 if the target is stunned.","sp"=>4],
        ]],
      ["heroId"=>"silver_broker","heroFr"=>"Courtier d'Argent","heroEn"=>"Silver Broker",
        "base"=>[
          ["img"=>"silver_broker_frappe","fr"=>"Frappe","en"=>"Strike","frd"=>"12 dégâts nature.","end"=>"Deals 12 nature damage."],
          ["img"=>"silver_broker_taxe","fr"=>"Taxe","en"=>"Tax","frd"=>"Vole 6 mana.","end"=>"Steals 6 mana."],
          ["img"=>"silver_broker_corruption","fr"=>"Corruption","en"=>"Corruption","frd"=>"Stun 2 tours.","end"=>"Stuns for 2 turns."],
        ],
        "passive"=>["img"=>"silver_broker_retour_sur_investissement","fr"=>"Retour sur investissement","en"=>"Return on investment","frd"=>"Gagne 2 or au début de chaque tour.","end"=>"Gains 2 gold at the start of each turn."],
        "unlocks"=>[
          ["img"=>"silver_broker_contrat_noir","fr"=>"Contrat noir","en"=>"Black Contract","frd"=>"Inflige 22 dégâts nature.","end"=>"Deals 22 nature damage.","sp"=>1],
          ["img"=>"silver_broker_chaine_de_dette","fr"=>"Chaîne de dette","en"=>"Debt Chain","frd"=>"Vole du mana et stun 1 tour.","end"=>"Steals mana and stuns for 1 turn.","sp"=>2],
          ["img"=>"silver_broker_taux_d_interet","fr"=>"Taux d'intérêt","en"=>"Interest Rate","frd"=>"Inflige 12 dégâts nature +1 par or gagné ce combat. L’or est consommé.","end"=>"Deals 12 nature damage +1 per gold earned this battle. Gold is consumed.","sp"=>3],
          ["img"=>"silver_broker_banqueroute","fr"=>"Banqueroute","en"=>"Bankruptcy","frd"=>"Inflige 18 dégâts nature. Dépense tout l’or restant : +1 dégât par 10 or.","end"=>"Deals 18 nature damage. Spends all remaining gold: +1 damage per 10 gold.","sp"=>4],
        ]],
    ];
    ?>

    <?php foreach ($allskills as $hs): ?>
      <section class="ap-skills-hero-block ap-reveal">
        <div class="ap-skills-hero-head">
          <h3 class="ap-skills-hero-title"><?php echo ($lang==='fr') ? $hs['heroFr'] : $hs['heroEn']; ?></h3>
        </div>

        <div class="ap-skill-passive-card">
          <div class="ap-skill-section-label"><?php echo ($lang==='fr') ? 'Passif' : 'Passive'; ?></div>
          <div class="ap-skill-card ap-skill-card--passive">
            <img src="<?php echo esc_url($tdir . '/game/img/skills/' . $hs['passive']['img'] . '.webp'); ?>" alt="<?php echo esc_attr(($lang==='fr') ? $hs['passive']['fr'] : $hs['passive']['en']); ?>" width="64" height="64" loading="lazy">
            <div class="ap-skill-info">
              <p class="ap-skill-name"><?php echo ($lang==='fr') ? $hs['passive']['fr'] : $hs['passive']['en']; ?></p>
              <p class="ap-skill-desc"><?php echo ($lang==='fr') ? $hs['passive']['frd'] : $hs['passive']['end']; ?></p>
            </div>
          </div>
          <?php if (!$is_logged): ?>
            <p class="ap-login-note"><?php echo ($is_fr ?? false) ? 'Un compte est requis pour lancer le jeu et synchroniser les sauvegardes avec votre profil WordPress.' : 'An account is required to launch the game and sync saves with your WordPress profile.'; ?></p>
          <?php endif; ?>
        </div>

        <div class="ap-skill-group">
          <div class="ap-skill-section-label"><?php echo ($lang==='fr') ? 'Compétences de base' : 'Base skills'; ?></div>
          <div class="ap-hero-skills-grid ap-hero-skills-grid--base">
            <?php foreach ($hs['base'] as $sk): ?>
              <div class="ap-skill-card ap-skill-card--base">
                <img src="<?php echo esc_url($tdir . '/game/img/skills/' . $sk['img'] . '.webp'); ?>" alt="<?php echo esc_attr(($lang==='fr') ? $sk['fr'] : $sk['en']); ?>" width="56" height="56" loading="lazy">
                <div class="ap-skill-info">
                  <p class="ap-skill-name"><?php echo ($lang==='fr') ? $sk['fr'] : $sk['en']; ?></p>
                  <p class="ap-skill-desc"><?php echo ($lang==='fr') ? $sk['frd'] : $sk['end']; ?></p>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
          <?php if (!$is_logged): ?>
            <p class="ap-login-note"><?php echo ($is_fr ?? false) ? 'Un compte est requis pour lancer le jeu et synchroniser les sauvegardes avec votre profil WordPress.' : 'An account is required to launch the game and sync saves with your WordPress profile.'; ?></p>
          <?php endif; ?>
        </div>

        <div class="ap-skill-group">
          <div class="ap-skill-section-label"><?php echo ($lang==='fr') ? 'Déblocages avancés' : 'Advanced unlocks'; ?></div>
          <div class="ap-hero-skills-grid ap-hero-skills-grid--unlock">
            <?php foreach ($hs['unlocks'] as $sk): ?>
              <div class="ap-skill-card ap-skill-card--unlock">
                <span class="ap-skill-sp">SP <?php echo intval($sk['sp']); ?></span>
                <img src="<?php echo esc_url($tdir . '/game/img/skills/' . $sk['img'] . '.webp'); ?>" alt="<?php echo esc_attr(($lang==='fr') ? $sk['fr'] : $sk['en']); ?>" width="56" height="56" loading="lazy">
                <div class="ap-skill-info">
                  <p class="ap-skill-name"><?php echo ($lang==='fr') ? $sk['fr'] : $sk['en']; ?></p>
                  <p class="ap-skill-desc"><?php echo ($lang==='fr') ? $sk['frd'] : $sk['end']; ?></p>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
          <?php if (!$is_logged): ?>
            <p class="ap-login-note"><?php echo ($is_fr ?? false) ? 'Un compte est requis pour lancer le jeu et synchroniser les sauvegardes avec votre profil WordPress.' : 'An account is required to launch the game and sync saves with your WordPress profile.'; ?></p>
          <?php endif; ?>
        </div>
      </section>
    <?php endforeach; ?>
  </div>
</section>






<!-- Images renommées en convention underscore: hero_skill_name / item_type_name -->

<!-- ══════════════════════════════════════════
     ÉQUIPEMENT / BOUTIQUE
     ══════════════════════════════════════════ -->



<section class="ap-section ap-equipment" id="apEquipment" style="background-image: linear-gradient(rgba(7, 10, 18, 0.78), rgba(7, 10, 18, 0.92)), url('<?php echo esc_url($tdir.'/game/img/map/palais_comptes_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-container">
    <div class="ap-section-header ap-reveal">
      <p class="ap-section-kicker"><?php echo ($lang==='fr') ? 'Inventaire' : 'Inventory'; ?></p>
      <h2 class="ap-section-title"><?php echo ($lang==='fr') ? 'Équipement & Boutique' : 'Equipment & Shop'; ?></h2>
      <p class="ap-section-body"><?php echo ($lang==='fr') ? "Explore tout l'arsenal d'Astréon via une galerie premium par catégories. Clique sur un objet pour afficher ses statistiques détaillées." : "Browse Astreon\'s full arsenal through a premium category gallery. Click an item to view its detailed stats."; ?></p>
    </div>

    <?php
    $shop_categories = [
      "consumable" => ["fr"=>"Consommables","en"=>"Consumables"],
      "spell" => ["fr"=>"Sorts","en"=>"Spells"],
      "ring" => ["fr"=>"Bagues","en"=>"Rings"],
      "necklace" => ["fr"=>"Colliers","en"=>"Necklaces"],
      "earring" => ["fr"=>"Boucles d'oreille","en"=>"Earrings"],
      "rune" => ["fr"=>"Runes","en"=>"Runes"],
      "weapon" => ["fr"=>"Armes","en"=>"Weapons"],
    ];

    $shop_items = [
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion de soins I","nameEn"=>"Healing Potion I","img"=>"potion_soins1","price"=>58,"statsFr"=>"Rend 18 PV immédiatement.","statsEn"=>"Restores 18 HP immediately."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion de soins II","nameEn"=>"Healing Potion II","img"=>"potion_soins2","price"=>116,"statsFr"=>"Rend 34 PV immédiatement.","statsEn"=>"Restores 34 HP immediately."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion de soins III","nameEn"=>"Healing Potion III","img"=>"potion_soins3","price"=>188,"statsFr"=>"Rend 56 PV immédiatement.","statsEn"=>"Restores 56 HP immediately."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion de mana","nameEn"=>"Mana Potion","img"=>"potion_mana","price"=>101,"statsFr"=>"Donne 4 mana à chaque élément.","statsEn"=>"Grants 4 mana to each element."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion de foudre","nameEn"=>"Lightning Potion","img"=>"potion_lightning","price"=>108,"statsFr"=>"Donne 10 mana électrique.","statsEn"=>"Grants 10 electric mana."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion draconique rouge","nameEn"=>"Red Draconic Potion","img"=>"potion_dragon_red","price"=>55,"statsFr"=>"Donne 9 mana feu et inflige 6 dégâts à l'ennemi.","statsEn"=>"Grants 9 fire mana and deals 6 damage to the enemy."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion draconique bleue","nameEn"=>"Blue Draconic Potion","img"=>"potion_dragon_blue","price"=>55,"statsFr"=>"Donne 9 mana eau et 10 PV.","statsEn"=>"Grants 9 water mana and restores 10 HP."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Potion draconique verte","nameEn"=>"Green Draconic Potion","img"=>"potion_dragon_green","price"=>55,"statsFr"=>"Donne 9 mana nature et 6 de barrière.","statsEn"=>"Grants 9 nature mana and 6 barrier."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Fiole de poison I","nameEn"=>"Poison Vial I","img"=>"potion_poison1","price"=>77,"statsFr"=>"Empoisonne l'ennemi pendant 3 tours (2 dégâts).","statsEn"=>"Poisons the enemy for 3 turns (2 damage)."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Fiole de poison II","nameEn"=>"Poison Vial II","img"=>"potion_poison2","price"=>140,"statsFr"=>"Empoisonne l'ennemi pendant 5 tours (4 dégâts).","statsEn"=>"Poisons the enemy for 5 turns (4 damage)."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Parchemin d'étincelle","nameEn"=>"Spark Scroll","img"=>"parchemin1","price"=>32,"statsFr"=>"Inflige 12 dégâts électriques.","statsEn"=>"Deals 12 electric damage."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Parchemin de marée","nameEn"=>"Tide Scroll","img"=>"parchemin2","price"=>32,"statsFr"=>"Rend 16 PV et donne 4 mana eau.","statsEn"=>"Restores 16 HP and grants 4 water mana."],
      ["cat"=>"consumable","rarity"=>"Common","nameFr"=>"Parchemin racinaire","nameEn"=>"Rootbound Scroll","img"=>"parchemin3","price"=>38,"statsFr"=>"Donne 10 de barrière.","statsEn"=>"Grants 10 barrier."],

      ["cat"=>"earring","rarity"=>"Common","nameFr"=>"Boucle du Crâne","nameEn"=>"Skull Earring","img"=>"earring_skull","price"=>96,"statsFr"=>"Passif : les matchs de skull infligent +2 dégâts.","statsEn"=>"Passive: skull matches deal +2 damage."],
      ["cat"=>"earring","rarity"=>"Common","nameFr"=>"Boucle du Soleil d'Argent","nameEn"=>"Silver Sun Earring","img"=>"earring_silversun","price"=>74,"statsFr"=>"Passif : commence chaque combat avec 8 de barrière.","statsEn"=>"Passive: start each battle with 8 barrier."],
      ["cat"=>"earring","rarity"=>"Common","nameFr"=>"Boucle Double Lune","nameEn"=>"Twin Moon Earring","img"=>"earring_doobleluna","price"=>110,"statsFr"=>"Passif : gagne 1 mana eau au début de ton tour.","statsEn"=>"Passive: gain 1 water mana at the start of your turn."],

      ["cat"=>"necklace","rarity"=>"Common","nameFr"=>"Collier solaire","nameEn"=>"Sun Amulet","img"=>"amulet_sun","price"=>70,"statsFr"=>"Passif : commence chaque combat avec 6 de barrière.","statsEn"=>"Passive: start each battle with 6 barrier."],
      ["cat"=>"necklace","rarity"=>"Common","nameFr"=>"Collier miroir","nameEn"=>"Mirror Amulet","img"=>"amulet_mirror","price"=>72,"statsFr"=>"Passif : réduit les dégâts subis de 1.","statsEn"=>"Passive: reduce incoming damage by 1."],
      ["cat"=>"necklace","rarity"=>"Common","nameFr"=>"Collier d'orage","nameEn"=>"Storm Amulet","img"=>"amulet_lightning","price"=>110,"statsFr"=>"Passif : gagne 1 mana électrique au début de ton tour.","statsEn"=>"Passive: gain 1 electric mana at the start of your turn."],
      ["cat"=>"necklace","rarity"=>"Common","nameFr"=>"Collier de sang","nameEn"=>"Blood Amulet","img"=>"amulet_blood","price"=>91,"statsFr"=>"Passif : +14 PV max.","statsEn"=>"Passive: +14 max HP."],
      ["cat"=>"necklace","rarity"=>"Common","nameFr"=>"Collier sylvestre","nameEn"=>"Sylvan Amulet","img"=>"amulet_tree","price"=>110,"statsFr"=>"Passif : gagne 1 mana nature au début de ton tour.","statsEn"=>"Passive: gain 1 nature mana at the start of your turn."],

      ["cat"=>"ring","rarity"=>"Common","nameFr"=>"Bague d'améthyste","nameEn"=>"Amethyst Ring","img"=>"ring_amethyste","price"=>125,"statsFr"=>"Passif : +2 puissance sur les sorts consommables.","statsEn"=>"Passive: +2 power on consumable spells."],
      ["cat"=>"ring","rarity"=>"Common","nameFr"=>"Bague d'émeraude","nameEn"=>"Emerald Ring","img"=>"ring_emeraud","price"=>130,"statsFr"=>"Passif : +2 mana nature au début du tour.","statsEn"=>"Passive: +2 nature mana at the start of the turn."],
      ["cat"=>"ring","rarity"=>"Common","nameFr"=>"Bague dorée","nameEn"=>"Golden Ring","img"=>"ring_gold","price"=>127,"statsFr"=>"Passif : +2 or au début du tour.","statsEn"=>"Passive: +2 gold at the start of the turn."],
      ["cat"=>"ring","rarity"=>"Common","nameFr"=>"Bague de rubis","nameEn"=>"Ruby Ring","img"=>"ring_rubis","price"=>130,"statsFr"=>"Passif : +2 mana feu au début du tour.","statsEn"=>"Passive: +2 fire mana at the start of the turn."],
      ["cat"=>"ring","rarity"=>"Common","nameFr"=>"Bague de saphir","nameEn"=>"Sapphire Ring","img"=>"ring_saphir","price"=>130,"statsFr"=>"Passif : +2 mana eau au début du tour.","statsEn"=>"Passive: +2 water mana at the start of the turn."],
      ["cat"=>"ring","rarity"=>"Common","nameFr"=>"Bague du crâne","nameEn"=>"Skull Ring","img"=>"ring_skull","price"=>129,"statsFr"=>"Passif : les skulls infligent +3 dégâts.","statsEn"=>"Passive: skulls deal +3 damage."],

      ["cat"=>"spell","rarity"=>"Common","nameFr"=>"Grimoire noir","nameEn"=>"Black Grimoire","img"=>"book_black","price"=>147,"statsFr"=>"Inflige 26 dégâts et applique poison 3 tours.","statsEn"=>"Deals 26 damage and applies poison for 3 turns."],
      ["cat"=>"spell","rarity"=>"Common","nameFr"=>"Grimoire vert","nameEn"=>"Verdant Grimoire","img"=>"book_green","price"=>139,"statsFr"=>"Soigne 24 PV et donne 12 de barrière.","statsEn"=>"Heals 24 HP and grants 12 barrier."],
      ["cat"=>"spell","rarity"=>"Common","nameFr"=>"Manuel de cuir","nameEn"=>"Leather Tome","img"=>"book_leather","price"=>150,"statsFr"=>"Donne 6 mana à tous les éléments.","statsEn"=>"Grants 6 mana to all elements."],
      ["cat"=>"spell","rarity"=>"Common","nameFr"=>"Grimoire violet","nameEn"=>"Violet Grimoire","img"=>"book_violet","price"=>150,"statsFr"=>"Inflige 30 dégâts électriques et stun 1 tour.","statsEn"=>"Deals 30 electric damage and stuns for 1 turn."],
      ["cat"=>"spell","rarity"=>"Common","nameFr"=>"Grand grimoire violet","nameEn"=>"Grand Violet Grimoire","img"=>"book_violet2","price"=>139,"statsFr"=>"Répartit 22 dégâts entre le feu, l'eau, la nature et la foudre.","statsEn"=>"Splits 22 damage between fire, water, nature, and lightning."],

      ["cat"=>"rune","rarity"=>"Common","nameFr"=>"Rune d'améthyste","nameEn"=>"Amethyst Runestone","img"=>"runestone_amethyste","price"=>861,"statsFr"=>"Passif majeur : +6 puissance sur les sorts.","statsEn"=>"Major passive: +6 spell power."],
      ["cat"=>"rune","rarity"=>"Common","nameFr"=>"Rune d'émeraude","nameEn"=>"Emerald Runestone","img"=>"runestone_emeraud","price"=>834,"statsFr"=>"Passif majeur : +30 PV max.","statsEn"=>"Major passive: +30 max HP."],
      ["cat"=>"rune","rarity"=>"Common","nameFr"=>"Rune de rubis","nameEn"=>"Ruby Runestone","img"=>"runestone_rubis","price"=>900,"statsFr"=>"Passif majeur : +6 dégâts sur les compétences.","statsEn"=>"Major passive: +6 skill damage."],
      ["cat"=>"rune","rarity"=>"Common","nameFr"=>"Rune de saphir","nameEn"=>"Sapphire Runestone","img"=>"runestone_saphir","price"=>897,"statsFr"=>"Passif majeur : réduit les dégâts subis de 3.","statsEn"=>"Major passive: reduce incoming damage by 3."],

      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Dague rituelle III","nameEn"=>"Ritual Dagger III","img"=>"dagger3","price"=>148,"statsFr"=>"Passif : les skulls infligent +1 dégât.","statsEn"=>"Passive: skulls deal +1 damage."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Dague rituelle IV","nameEn"=>"Ritual Dagger IV","img"=>"dagger4","price"=>150,"statsFr"=>"Passif : +2 dégâts sur les attaques de compétences.","statsEn"=>"Passive: +2 damage on skill attacks."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Dague des braises","nameEn"=>"Ember Dagger","img"=>"dagger5","price"=>124,"statsFr"=>"Passif : gagne 1 mana feu au début de ton tour.","statsEn"=>"Passive: gain 1 fire mana at the start of your turn."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Dague du traqueur","nameEn"=>"Tracker's Dagger","img"=>"dagger6","price"=>142,"statsFr"=>"Passif : la première attaque du combat inflige +6 dégâts.","statsEn"=>"Passive: the first attack of the battle deals +6 damage."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Dague noire runique","nameEn"=>"Runic Black Dagger","img"=>"dagger7","price"=>134,"statsFr"=>"Passif : gagne 1 or au début de ton tour.","statsEn"=>"Passive: gain 1 gold at the start of your turn."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Totem du Père","nameEn"=>"Father Totem","img"=>"totem_father","price"=>114,"statsFr"=>"Passif : commence avec 10 de barrière.","statsEn"=>"Passive: start with 10 barrier."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Totem illuminé","nameEn"=>"Illuminated Totem","img"=>"totem_illuminati","price"=>126,"statsFr"=>"Passif : +2 mana électrique au début du tour.","statsEn"=>"Passive: +2 electric mana at the start of the turn."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Totem du Singe","nameEn"=>"Monkey Totem","img"=>"totem_monkey","price"=>112,"statsFr"=>"Passif : +2 or au début du tour.","statsEn"=>"Passive: +2 gold at the start of the turn."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Totem du Cerf","nameEn"=>"Stag Totem","img"=>"totem_Stag","price"=>120,"statsFr"=>"Passif : +2 mana nature au début du tour.","statsEn"=>"Passive: +2 nature mana at the start of the turn."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Croc entier","nameEn"=>"Full Fang","img"=>"tooth","price"=>150,"statsFr"=>"Passif : la première attaque inflige +8 dégâts.","statsEn"=>"Passive: the first attack deals +8 damage."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Croc brisé","nameEn"=>"Broken Fang","img"=>"tooth_break","price"=>149,"statsFr"=>"Passif : les skulls infligent +2 dégâts.","statsEn"=>"Passive: skulls deal +2 damage."],
      ["cat"=>"weapon","rarity"=>"Common","nameFr"=>"Poupée vaudou","nameEn"=>"Voodoo Doll","img"=>"voodoo_doll","price"=>137,"statsFr"=>"Passif : +4 dégâts sur les compétences.","statsEn"=>"Passive: +4 skill damage."],
    ];
    ?>

    <div class="ap-shop-tabs ap-reveal" role="tablist" aria-label="<?php echo ($lang==='fr') ? "Catégories d'objets" : 'Item categories'; ?>">
      <?php $firstTab = true; foreach ($shop_categories as $catKey => $catLabel): ?>
        <button class="ap-shop-tab <?php echo $firstTab ? 'is-active' : ''; ?>" type="button" role="tab" aria-selected="<?php echo $firstTab ? 'true' : 'false'; ?>" data-shop-tab="<?php echo esc_attr($catKey); ?>">
          <?php echo ($lang==='fr') ? esc_html($catLabel['fr']) : esc_html($catLabel['en']); ?>
        </button>
      <?php $firstTab = false; endforeach; ?>
    </div>

    <div class="ap-shop-showcase ap-reveal">
      <aside class="ap-shop-merchant-card">
        <img src="<?php echo esc_url($tdir.'/game/img/pnj/vendeur.webp'); ?>" alt="<?php echo esc_attr(($lang==='fr') ? 'Vendeur d’Astréon' : 'Astreon merchant'); ?>" width="220" height="260" loading="lazy">
        <div class="ap-shop-merchant-copy">
          <h3><?php echo ($lang==='fr') ? 'Vendeur Véreux' : 'Shady Merchant'; ?></h3>
          <p><?php echo ($lang==='fr') ? "Bienvenue jeune voyageur... approche sans crainte. J’ai toujours un objet rare à céder, pour peu que ta bourse soit assez lourde." : "Welcome, young traveler... come closer. I always have a rare item to sell, provided your purse is heavy enough."; ?></p>
        </div>
      </aside>

      <div class="ap-shop-browser">
    <?php foreach ($shop_categories as $catKey => $catLabel): ?>
      <div class="ap-shop-panel" data-shop-panel="<?php echo esc_attr($catKey); ?>" <?php echo $catKey !== 'consumable' ? 'hidden' : ''; ?>>
        <div class="ap-premium-shop-grid">
          <?php foreach ($shop_items as $item): if ($item['cat'] !== $catKey) continue; ?>
            <button
              class="ap-item-tile ap-reveal"
              type="button"
              data-item-name="<?php echo esc_attr(($lang==='fr') ? $item['nameFr'] : $item['nameEn']); ?>"
              data-item-rarity="<?php echo esc_attr($item['rarity']); ?>"
              data-item-price="<?php echo esc_attr($item['price']); ?>"
              data-item-stats="<?php echo esc_attr(($lang==='fr') ? $item['statsFr'] : $item['statsEn']); ?>"
              data-item-category="<?php echo esc_attr(($lang==='fr') ? $shop_categories[$item['cat']]['fr'] : $shop_categories[$item['cat']]['en']); ?>"
              data-item-image="<?php echo esc_url($tdir . '/game/img/objets/' . $item['img'] . '.webp'); ?>"
            >
              <span class="ap-item-rarity ap-rarity-<?php echo strtolower(esc_attr($item['rarity'])); ?>"><?php echo esc_html($item['rarity']); ?></span>
              <img class="ap-item-art" src="<?php echo esc_url($tdir . '/game/img/objets/' . $item['img'] . '.webp'); ?>" alt="<?php echo esc_attr(($lang==='fr') ? $item['nameFr'] : $item['nameEn']); ?>" width="112" height="112" loading="lazy">
              <span class="ap-item-name"><?php echo ($lang==='fr') ? esc_html($item['nameFr']) : esc_html($item['nameEn']); ?></span>
            </button>
          <?php endforeach; ?>
        </div>
      </div>
    <?php endforeach; ?>
      </div>
    </div>

    <div class="ap-item-modal" id="apItemModal" hidden>
      <div class="ap-item-modal__backdrop" data-item-close></div>
      <div class="ap-item-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="apItemModalTitle">
        <button class="ap-item-modal__close" type="button" data-item-close aria-label="<?php echo ($lang==='fr') ? 'Fermer' : 'Close'; ?>">×</button>
        <div class="ap-item-modal__media">
          <img id="apItemModalImage" src="" alt="" width="160" height="160">
        </div>
        <div class="ap-item-modal__content">
          <p class="ap-item-modal__category" id="apItemModalCategory"></p>
          <h3 id="apItemModalTitle"></h3>
          <div class="ap-item-modal__meta">
            <span id="apItemModalRarity"></span>
            <span id="apItemModalPrice"></span>
          </div>
          <p class="ap-item-modal__stats" id="apItemModalStats"></p>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
.ap-shop-showcase{display:grid;grid-template-columns:260px minmax(0,1fr);gap:18px;align-items:start;margin:0 auto 24px;max-width:1200px}
.ap-shop-browser{min-width:0}
.ap-shop-merchant-card{position:sticky;top:110px;display:grid;gap:14px;justify-items:center;padding:16px;border-radius:22px;border:1px solid rgba(232,201,106,.12);background:linear-gradient(180deg,rgba(18,24,40,.96),rgba(8,12,22,.98));box-shadow:0 18px 40px rgba(0,0,0,.34);text-align:center}
.ap-shop-merchant-card img{width:200px;height:236px;object-fit:contain;filter:drop-shadow(0 14px 30px rgba(0,0,0,.42))}
.ap-shop-merchant-kicker{margin:0;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:#f0c46b}
.ap-shop-merchant-copy h3{margin:0 0 8px;font-family:'Cinzel',serif;font-size:1.28rem;color:#f4e6b1}
.ap-shop-merchant-copy p{margin:0;color:#d8def0;line-height:1.6;max-width:30ch}
.ap-shop-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 18px;justify-content:flex-start}
.ap-shop-tab{padding:6px 10px;border:1px solid rgba(232,201,106,.22);border-radius:999px;background:rgba(255,255,255,.04);color:#d8def0;font-weight:700;font-size:.74rem;letter-spacing:.01em}
.ap-shop-tab.is-active,.ap-shop-tab:hover{background:linear-gradient(180deg,rgba(232,201,106,.22),rgba(232,201,106,.08));border-color:rgba(232,201,106,.6);box-shadow:0 0 0 1px rgba(232,201,106,.28) inset,0 12px 32px rgba(0,0,0,.32),0 0 28px rgba(232,201,106,.12)}
.ap-premium-shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}
.ap-item-tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:144px;padding:9px 7px;border-radius:13px;border:1px solid rgba(232,201,106,.14);background:radial-gradient(circle at top,rgba(232,201,106,.12),transparent 38%),linear-gradient(180deg,rgba(18,24,40,.96),rgba(8,12,22,.98));box-shadow:0 10px 18px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.04);text-align:center;transition:transform .22s ease, box-shadow .22s ease, border-color .22s ease}
.ap-item-tile:hover{transform:translateY(-4px) scale(1.015);border-color:rgba(232,201,106,.42);box-shadow:0 22px 48px rgba(0,0,0,.48),0 0 36px rgba(232,201,106,.14)}
.ap-item-art{width:54px;height:54px;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(0,0,0,.32))}
.ap-item-name{font-family:'Cinzel',serif;font-size:.7rem;line-height:1.15;color:#f4e6b1}
.ap-item-rarity{position:absolute;top:5px;right:5px;padding:2px 5px;border-radius:999px;font-size:.5rem;font-weight:800;letter-spacing:.03em;text-transform:uppercase}
.ap-rarity-common{background:rgba(255,255,255,.09);color:#d9deea}
.ap-rarity-rare{background:rgba(71,148,255,.16);color:#8cc3ff}
.ap-rarity-epic{background:rgba(171,105,255,.18);color:#d2a7ff}
.ap-rarity-legendary{background:rgba(232,201,106,.18);color:#f3d982}
.ap-item-modal[hidden]{display:none}
.ap-item-modal{position:fixed;inset:0;z-index:1200}
.ap-item-modal__backdrop{position:absolute;inset:0;background:rgba(4,7,14,.72);backdrop-filter:blur(8px)}
.ap-item-modal__dialog{position:relative;z-index:2;display:grid;grid-template-columns:180px 1fr;gap:24px;max-width:720px;margin:10vh auto 0;padding:28px;border-radius:28px;border:1px solid rgba(232,201,106,.2);background:linear-gradient(180deg,rgba(14,18,30,.98),rgba(8,11,20,.98));box-shadow:0 24px 80px rgba(0,0,0,.55),0 0 40px rgba(232,201,106,.08)}
.ap-item-modal__media{display:flex;align-items:center;justify-content:center;padding:18px;border-radius:22px;background:radial-gradient(circle at top,rgba(232,201,106,.14),transparent 45%),rgba(255,255,255,.03)}
.ap-item-modal__content h3{font-family:'Cinzel',serif;font-size:1.75rem;color:#f4e6b1;margin:6px 0 10px}
.ap-item-modal__category{color:#8ea0cb;text-transform:uppercase;letter-spacing:.08em;font-size:.78rem}
.ap-item-modal__meta{display:flex;gap:12px;flex-wrap:wrap;margin:0 0 16px}
.ap-item-modal__meta span{padding:8px 12px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(232,201,106,.16);color:#dbe3fb}
.ap-item-modal__stats{font-size:1rem;line-height:1.7;color:#d3dbef;max-width:52ch}
.ap-item-modal__close{position:absolute;top:14px;right:14px;width:42px;height:42px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(232,201,106,.18);color:#fff;font-size:1.4rem}
@media (max-width: 980px){.ap-shop-showcase{grid-template-columns:1fr}.ap-shop-merchant-card{position:relative;top:auto}.ap-shop-merchant-copy p{max-width:62ch}}
@media (max-width: 760px){.ap-shop-merchant-card img{width:180px;height:220px}.ap-item-modal__dialog{grid-template-columns:1fr;margin:6vh 16px 0;padding:22px}.ap-premium-shop-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ap-item-tile{min-height:148px;padding:9px 7px}}

.ap-heroes-strip{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;align-items:stretch;margin-top:22px}
.ap-hero-card{position:relative;display:flex;flex-direction:column;gap:0;padding:10px;border-radius:18px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,rgba(16,20,34,.96),rgba(8,11,19,.98));box-shadow:0 14px 28px rgba(0,0,0,.24);text-align:left;overflow:hidden;transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease;min-width:0}
.ap-hero-card:hover{transform:translateY(-4px);border-color:color-mix(in srgb,var(--hero-color) 50%, rgba(255,255,255,.16));box-shadow:0 18px 34px rgba(0,0,0,.3),0 0 18px color-mix(in srgb,var(--hero-color) 18%, transparent)}
.ap-hero-portrait{position:relative;min-height:190px;display:flex;align-items:flex-end;justify-content:center;border-radius:14px;background:radial-gradient(circle at top,color-mix(in srgb,var(--hero-color) 18%, transparent),transparent 58%),linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.01));overflow:hidden}
.ap-hero-portrait img{width:100%;max-width:132px;height:174px;object-fit:contain;position:relative;z-index:2}
.ap-hero-glow{position:absolute;inset:auto 20% 6px;height:20px;border-radius:999px;background:color-mix(in srgb,var(--hero-color) 65%, transparent);filter:blur(14px);opacity:.65}
.ap-hero-element-pill{position:absolute;top:8px;left:8px;display:grid;place-items:center;width:26px;height:26px;padding:0;border-radius:999px;background:rgba(8,12,22,.74);border:1px solid rgba(255,255,255,.1);z-index:3}
.ap-hero-element-pill img{width:14px;height:14px;max-width:none;object-fit:contain}
.ap-hero-info{display:grid;gap:4px;padding:10px 2px 2px}
.ap-hero-info strong{font-family:'Cinzel',serif;font-size:.92rem;color:#f4e6b1;line-height:1.15}
.ap-hero-info span{color:#d6deef;font-size:.72rem;line-height:1.35;min-height:2.7em}
.ap-hero-info em{color:#f0c46b;font-style:normal;font-size:.64rem;letter-spacing:.06em;text-transform:uppercase}
@media (max-width: 1180px){.ap-heroes-strip{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width: 640px){.ap-heroes-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ap-hero-card{padding:9px;border-radius:16px}.ap-hero-portrait{min-height:180px}.ap-hero-portrait img{max-width:124px;height:164px}.ap-hero-info strong{font-size:.86rem}.ap-hero-info span{font-size:.7rem}}


.ap-lore-book{margin-top:24px;padding:22px;border:1px solid rgba(255,255,255,.08);border-radius:28px;background:linear-gradient(180deg,rgba(32,22,14,.78),rgba(13,9,7,.88));box-shadow:0 22px 60px rgba(0,0,0,.28)}
.ap-lore-book-top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:18px}
.ap-lore-book-kicker{margin:0;font-size:.82rem;letter-spacing:.14em;text-transform:uppercase;color:#f0c46b}
.ap-lore-book-controls{display:flex;align-items:center;gap:10px}
.ap-lore-nav{display:grid;place-items:center;width:44px;height:44px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#f4e6b1;font-size:1.2rem}
.ap-lore-nav[disabled]{opacity:.4;cursor:not-allowed}
.ap-lore-progress{min-width:64px;text-align:center;color:#e9dcc0;font-size:.9rem;letter-spacing:.08em}
.ap-lore-book-shell{position:relative;min-height:470px;perspective:2200px}
.ap-lore-page{position:absolute;inset:0;display:grid;align-content:end;gap:14px;padding:34px 34px 38px;border-radius:24px;border:1px solid rgba(255,248,229,.16);overflow:hidden;background-color:#201610;box-shadow:inset 0 0 0 1px rgba(255,255,255,.04),0 16px 36px rgba(0,0,0,.28);transform-origin:left center;transform:rotateY(-92deg) scale(.98);opacity:0;pointer-events:none;transition:transform .8s cubic-bezier(.22,.61,.36,1),opacity .45s ease,filter .45s ease;filter:blur(6px)}
.ap-lore-page::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(244,230,177,.18),transparent 18%,transparent 82%,rgba(0,0,0,.18)),linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.38));pointer-events:none}
.ap-lore-page::after{content:'';position:absolute;top:0;bottom:0;left:14px;width:2px;background:linear-gradient(180deg,rgba(255,235,186,.05),rgba(120,77,32,.45),rgba(255,235,186,.05));opacity:.8}
.ap-lore-page.is-active{transform:rotateY(0deg) scale(1);opacity:1;pointer-events:auto;filter:none;z-index:3}
.ap-lore-page.is-prev{transform:rotateY(-168deg) translateX(-24px) scale(.96);opacity:0;z-index:1}
.ap-lore-page.is-next{transform:rotateY(20deg) translateX(12px) scale(.985);opacity:.22;z-index:2;filter:blur(1px)}
.ap-lore-page-number{position:absolute;top:22px;right:24px;font-family:'Cinzel',serif;font-size:.84rem;letter-spacing:.16em;color:#f0c46b}
.ap-lore .ap-lore-block-title{position:relative;z-index:1;margin:0;font-family:'Cinzel',serif;font-size:clamp(1.5rem,2.4vw,2.15rem);color:#f8ebc7;max-width:12ch}
.ap-lore .ap-lore-block-text{position:relative;z-index:1;margin:0;max-width:56ch;color:#f4ead4;line-height:1.75;font-size:1rem}
@media (max-width: 900px){.ap-lore-book{padding:16px}.ap-lore-book-top{flex-direction:column;align-items:flex-start}.ap-lore-book-shell{min-height:520px}.ap-lore-page{padding:28px 24px 30px}}
@media (max-width: 640px){.ap-lore-book-shell{min-height:560px}.ap-lore-page{padding:24px 18px 24px;border-radius:20px}.ap-lore-nav{width:42px;height:42px}.ap-lore .ap-lore-block-text{font-size:.94rem;line-height:1.66}}


.ap-gameplay-showcase{display:grid;grid-template-columns:minmax(0,1.2fr) 360px;gap:20px;align-items:stretch;margin-top:22px}
.ap-board-stage,.ap-gameplay-panel{border:1px solid rgba(255,255,255,.08);border-radius:28px;background:linear-gradient(180deg,rgba(12,16,28,.94),rgba(8,11,19,.98));box-shadow:0 20px 48px rgba(0,0,0,.28)}
.ap-board-stage{padding:18px}
.ap-board-topbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
.ap-board-badges{display:flex;gap:8px;flex-wrap:wrap}.ap-board-badges span,.ap-board-reset{display:inline-flex;align-items:center;min-height:36px;padding:8px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#f3e6bf;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase}
.ap-board-reset:hover{background:rgba(240,196,107,.14);border-color:rgba(240,196,107,.42)}
.ap-board-shell{position:relative;padding:18px;border-radius:24px;background:radial-gradient(circle at top,rgba(240,196,107,.08),transparent 56%),linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015))}
.ap-board-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;aspect-ratio:1/1}
.ap-board-tile{position:relative;display:grid;place-items:center;border-radius:18px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,rgba(26,34,52,.96),rgba(16,21,34,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.05);cursor:pointer;transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease,opacity .2s ease}
.ap-board-tile img{width:62%;height:62%;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(0,0,0,.3))}
.ap-board-tile.is-marked{border-color:rgba(240,196,107,.65);box-shadow:0 0 0 2px rgba(240,196,107,.18),0 0 24px rgba(240,196,107,.14)}
.ap-board-tile.is-selected{transform:translateY(-4px) scale(1.03);border-color:#f0c46b}
.ap-board-tile.is-target{border-color:#69d1ff;box-shadow:0 0 0 2px rgba(105,209,255,.16)}
.ap-board-tile.is-match{animation:apMatchFlash .55s ease;border-color:#9ef58d;box-shadow:0 0 0 2px rgba(158,245,141,.18),0 0 26px rgba(158,245,141,.18)}
.ap-board-tile.is-cleared{opacity:.15;transform:scale(.84)}
.ap-board-tile.is-fall{animation:apTileFall .5s cubic-bezier(.2,.9,.2,1)}
.ap-board-tile.is-special::after{content:'✦';position:absolute;top:6px;right:8px;font-size:.82rem;color:#ffe59a;text-shadow:0 0 10px rgba(255,229,154,.45)}
.ap-board-overlay{position:absolute;inset:18px;pointer-events:none}
.ap-board-overlay .ap-swap-line{position:absolute;height:3px;border-radius:999px;background:linear-gradient(90deg,rgba(240,196,107,.15),rgba(240,196,107,.9),rgba(105,209,255,.9));transform-origin:left center;box-shadow:0 0 18px rgba(240,196,107,.36)}
.ap-board-next{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) scale(.96);z-index:4;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 20px;border-radius:999px;border:1px solid rgba(240,196,107,.45);background:linear-gradient(180deg,rgba(255,244,183,.96),rgba(240,196,107,.86));color:#3b2406;font-weight:800;letter-spacing:.04em;box-shadow:0 12px 28px rgba(0,0,0,.32),0 0 22px rgba(240,196,107,.24);opacity:0;pointer-events:none;transition:opacity .22s ease,transform .22s ease}.ap-board-next.is-visible{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}.ap-board-next:hover:not(:disabled){background:linear-gradient(180deg,rgba(255,248,205,.98),rgba(245,206,111,.92));border-color:rgba(240,196,107,.72)}.ap-board-next:disabled{opacity:0;pointer-events:none}.ap-board-legend{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.ap-board-legend span{display:inline-flex;align-items:center;gap:8px;color:#d5def0;font-size:.84rem}.ap-board-legend img{width:18px;height:18px;max-width:none}
.ap-gameplay-panel{position:relative;padding:22px;display:grid;align-content:start;gap:14px;border:2px solid rgba(240,196,107,.48);box-shadow:0 0 0 1px rgba(240,196,107,.18),0 20px 48px rgba(0,0,0,.28)}.ap-gameplay-panel.is-reading{border-color:#f0c46b;box-shadow:0 0 0 1px rgba(240,196,107,.28),0 0 28px rgba(240,196,107,.16),0 20px 48px rgba(0,0,0,.28)}.ap-gameplay-arrow{position:absolute;left:-86px;top:36px;display:grid;place-items:center;width:72px;height:72px;border-radius:999px;background:radial-gradient(circle at 30% 30%,#fff4b7,#f0c46b 55%,#ac7517 100%);color:#2a1704;font-size:2rem;font-weight:900;box-shadow:0 0 24px rgba(240,196,107,.45),0 10px 24px rgba(0,0,0,.28);opacity:0;transform:translateX(14px) scale(.92);transition:opacity .25s ease,transform .25s ease}.ap-gameplay-arrow.is-visible{opacity:1;transform:translateX(0) scale(1)}
.ap-gameplay-panel-kicker{margin:0;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:#f0c46b}
.ap-gameplay-panel h3{margin:0;font-family:'Cinzel',serif;font-size:1.5rem;color:#f4e6b1}.ap-gameplay-panel p{margin:0;color:#d8def0;line-height:1.65}
.ap-gameplay-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.ap-gameplay-stats--mana{grid-template-columns:1fr}.ap-gameplay-stat{padding:12px;border-radius:18px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03)}.ap-gameplay-mana-list{display:grid;gap:8px;list-style:none;margin:0;padding:0}.ap-gameplay-mana-list li{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:14px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.025);color:#d7deee}.ap-gameplay-mana-list strong{font-family:'Cinzel',serif;color:#f4e6b1}
.ap-gameplay-stat span{display:block;color:#9fabc6;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}.ap-gameplay-stat strong{font-family:'Cinzel',serif;font-size:1.15rem;color:#f4e6b1}
.ap-gameplay-steps{display:grid;gap:8px;margin:0;padding:0;list-style:none;counter-reset:gp}.ap-gameplay-steps li{position:relative;padding:12px 14px 12px 46px;border-radius:16px;border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.025);color:#cfd8eb}.ap-gameplay-steps li::before{counter-increment:gp;content:counter(gp);position:absolute;left:12px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:24px;height:24px;border-radius:999px;background:rgba(255,255,255,.06);color:#f0c46b;font-size:.78rem;font-weight:700}.ap-gameplay-steps li.is-active{border-color:rgba(240,196,107,.4);background:rgba(240,196,107,.08);color:#f5eed8}
@keyframes apMatchFlash{0%,100%{transform:scale(1)}35%{transform:scale(1.08)}}@keyframes apTileFall{0%{transform:translateY(-22px);opacity:.2}100%{transform:translateY(0);opacity:1}}
@media (max-width: 1100px){.ap-gameplay-showcase{grid-template-columns:1fr}.ap-gameplay-panel{order:2}.ap-gameplay-arrow{left:auto;right:18px;top:-38px;transform:translateY(12px) rotate(90deg)}.ap-gameplay-arrow.is-visible{transform:translateY(0) rotate(90deg)}}
@media (max-width: 640px){.ap-board-stage,.ap-gameplay-panel{padding:14px;border-radius:22px}.ap-board-grid{gap:6px}.ap-board-tile{border-radius:14px}.ap-gameplay-stats,.ap-gameplay-stats--mana{grid-template-columns:1fr}.ap-board-next{top:43%;padding:11px 18px;min-height:44px;font-size:.92rem}}

</style>

<script>
document.addEventListener('DOMContentLoaded', function(){
  const tabs = Array.from(document.querySelectorAll('[data-shop-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-shop-panel]'));
  const modal = document.getElementById('apItemModal');
  const closeButtons = Array.from(document.querySelectorAll('[data-item-close]'));
  const tiles = Array.from(document.querySelectorAll('.ap-item-tile'));
  const title = document.getElementById('apItemModalTitle');
  const category = document.getElementById('apItemModalCategory');
  const rarity = document.getElementById('apItemModalRarity');
  const price = document.getElementById('apItemModalPrice');
  const stats = document.getElementById('apItemModalStats');
  const image = document.getElementById('apItemModalImage');

  tabs.forEach(tab => {
    tab.addEventListener('click', function(){
      const key = this.getAttribute('data-shop-tab');
      tabs.forEach(t => { t.classList.toggle('is-active', t === this); t.setAttribute('aria-selected', t === this ? 'true' : 'false'); });
      panels.forEach(panel => {
        const match = panel.getAttribute('data-shop-panel') === key;
        panel.hidden = !match;
      });
    });
  });

  tiles.forEach(tile => {
    tile.addEventListener('click', function(){
      title.textContent = this.dataset.itemName || '';
      category.textContent = this.dataset.itemCategory || '';
      rarity.textContent = this.dataset.itemRarity || '';
      price.textContent = (this.dataset.itemPrice || '') + ' or';
      stats.textContent = this.dataset.itemStats || '';
      image.src = this.dataset.itemImage || '';
      image.alt = this.dataset.itemName || '';
      modal.hidden = false;
      document.body.classList.add('ap-modal-open');
    });
  });

  closeButtons.forEach(btn => btn.addEventListener('click', function(){
    modal.hidden = true;
    document.body.classList.remove('ap-modal-open');
  }));

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal && !modal.hidden){
      modal.hidden = true;
      document.body.classList.remove('ap-modal-open');
    }
  });
});
</script>




</main>

<!-- POPUP LORE -->
<div id="apLorePopup" class="ap-overlay" role="dialog" aria-modal="true" aria-labelledby="apLoreTitle" hidden>
  <div class="ap-modal ap-modal--wide">
    <button class="ap-modal-close" type="button" onclick="apClose('apLorePopup')" aria-label="Fermer / Close">&#10005;</button>
    <p class="ap-modal-kicker">Lore</p>
    <h2 id="apLoreTitle" class="ap-modal-title"><?php echo $lbl_kingdom; ?></h2>
    <div class="ap-modal-body">
      <?php if ($lang === 'fr') : ?>
        <p>Avant la chute, Astreon etait un royaume vivant au rythme des runes. Les grandes cites tiraient leur pouvoir du <strong>Coeur-Rune</strong>, une relique ancienne enfouie sous le royaume.</p>
        <p>Pour proteger ce pouvoir, un ordre fut cree : les <strong>Veilleurs du Sceau</strong>. Pendant des siecles, la paix dura. Puis vint la <strong>Nuit de Verre</strong>. Le ciel se fissura. Les sceaux exploserent. Et le Coeur-Rune se tut.</p>
        <p>Tu incarnes un <strong>Porte-Rune</strong>, l&#39;un des derniers heritiers capables de reactiver les sceaux anciens.</p>
      <?php else : ?>
        <p>Before the fall, Astreon was a kingdom that lived by the rhythm of runes. Its cities drew power from the <strong>Rune-Heart</strong>, an ancient relic buried beneath the kingdom.</p>
        <p>To protect it, an order was founded: the <strong>Seal Watchers</strong>. For centuries, peace endured. Then came the <strong>Night of Glass</strong>. The sky cracked. The seals shattered. And the Rune-Heart fell silent.</p>
        <p>You play as a <strong>Rune-Bearer</strong>, one of the last heirs capable of reactivating the ancient seals.</p>
      <?php endif; ?>
    </div>
    <div class="ap-modal-footer">
      <a href="<?php echo esc_url($is_logged ? $play_url : $account_url); ?>" class="ap-btn ap-btn--primary"><?php echo $lbl_play; ?></a>
    </div>
  </div>
</div>

<!-- POPUP ELEMENT -->
<div id="apElPopup" class="ap-overlay" role="dialog" aria-modal="true" aria-labelledby="apElTitle" hidden>
  <div class="ap-modal">
    <button class="ap-modal-close" type="button" onclick="apClose('apElPopup')" aria-label="Close">&#10005;</button>
    <div class="ap-modal-icon" id="apElIcon"></div>
    <p class="ap-modal-kicker" id="apElKicker"></p>
    <h2 id="apElTitle" class="ap-modal-title"></h2>
    <div class="ap-modal-body" id="apElBody"></div>
  </div>
</div>

<!-- POPUP HERO -->
<div id="apHeroPopup" class="ap-overlay" role="dialog" aria-modal="true" aria-labelledby="apHTitle" hidden>
  <div class="ap-modal ap-modal--hero">
    <button class="ap-modal-close" type="button" onclick="apClose('apHeroPopup')" aria-label="Close">&#10005;</button>
    <div class="ap-hero-portrait-popup" id="apHPortrait"></div>
    <div class="ap-hero-popup-details">
      <p class="ap-modal-kicker" id="apHSub"></p>
      <h2 id="apHTitle" class="ap-modal-title"></h2>
      <div class="ap-modal-body" id="apHBody"></div>
      <a href="<?php echo esc_url($is_logged ? $play_url : $account_url); ?>" class="ap-btn ap-btn--primary">
        <?php echo ($lang === 'fr') ? 'Jouer avec ce heros' : 'Play this hero'; ?>
      </a>
    </div>
  </div>
</div>

<!-- POPUP FEATURE -->
<div id="apFeatPopup" class="ap-overlay" role="dialog" aria-modal="true" aria-labelledby="apFTitle" hidden>
  <div class="ap-modal">
    <button class="ap-modal-close" type="button" onclick="apClose('apFeatPopup')" aria-label="Close">&#10005;</button>
    <div class="ap-modal-icon" id="apFIcon"></div>
    <div id="apFMedia" class="ap-modal-media" style="display:flex;align-items:center;justify-content:center;margin-bottom:16px;"></div>
    <h2 id="apFTitle" class="ap-modal-title"></h2>
    <div class="ap-modal-body" id="apFBody"></div>
  </div>
</div>

<?php
$js_lang    = json_encode($lang);
$js_tdir    = json_encode($tdir);
$js_el_data = array();
foreach ($elements as $el) {
    $el_desc_fr = array(
        'fire'     => 'Inflige des degats directs. Faiblesse : Eau.',
        'water'    => 'Controle et ralentit. Faiblesse : Nature.',
        'nature'   => 'Soin et regeneration. Faiblesse : Foudre.',
        'electric' => 'Stun et enchainement. Faiblesse : Feu.',
        'skull'    => 'Degats directs. Plus le groupe est grand, plus ca frappe.',
        'gold'     => "Genere de l'or pour acheter des objets sur la carte.",
    );
    $el_desc_en = array(
        'fire'     => 'Deals direct damage. Weakness: Water.',
        'water'    => 'Controls and slows. Weakness: Nature.',
        'nature'   => 'Healing and regen. Weakness: Lightning.',
        'electric' => 'Stun and chaining. Weakness: Fire.',
        'skull'    => 'Direct target damage. Larger group = more damage.',
        'gold'     => 'Generates gold used to buy items on the map.',
    );
    $js_el_data[$el['key']] = array(
        'fr'   => $el['fr'],
        'en'   => $el['en'],
        'c'    => $el['color'],
        'fr_d' => $el_desc_fr[$el['key']],
        'en_d' => $el_desc_en[$el['key']],
    );
}
$js_hero_data = array();
foreach ($heroes as $h) {
    $js_hero_data[$h['id']] = array(
        'fr'   => $h['fr'],  'en'  => $h['en'],
        'frs'  => $h['frs'], 'ens' => $h['ens'],
        'el'   => $h['el'],  'c'   => $h['color'],
        'fr_d' => $h['fr_d'],'en_d'=> $h['en_d'],
    );
}
$js_feat_data = array();
foreach ($features as $f) {
    $js_feat_data[] = array(
        'el'   => $f['el'],
        'fr_t' => $f['fr_t'], 'en_t' => $f['en_t'],
        'fr_d' => $f['fr_d'], 'en_d' => $f['en_d'],
    );
}
?>
<script>
(function () {
    var L  = <?php echo $js_lang; ?>;
    var T  = <?php echo $js_tdir; ?>;
    var EL = <?php echo json_encode($js_el_data); ?>;
    
    // Patch v4: skills data (partial, based on app.js hero blocks)
    
    // Patch v4: objects data (partial, based on app.js item blocks)
    var ALL_OBJECTS = [
      {
        name: { fr: 'Lame Brumale', en: 'Mist Edge' },
        stats: { fr: 'D Man: +12, PV: +20', en: 'Dmg: +12, HP: +20' },
        desc: { fr: "Une dague legere qui gagne de la puissance quand l ennemi est mouille.", en: 'A light dagger that gains power when the enemy is wet.' },
        type: 'arme',
        rarity: 'rare'
      },
      {
        name: { fr: 'Runstone Rubis', en: 'Runstone Ruby' },
        stats: { fr: 'Passif: Brulure +2', en: 'Passive: Burn +2' },
        desc: { fr: "Rubis enchante qui ajoute une decoration de brulure a chaque attaque.", en: 'Enchanted ruby that adds a burn decoration to every attack.' },
        type: 'runestone',
        rarity: 'rare'
      },
      {
        name: { fr: 'Bourse Crane Scellie', en: 'Sealed Skull Pouch' },
        stats: { fr: 'Mini-jeu runique', en: 'Runic mini-game' },
        desc: { fr: "Ouvre via un mini-jeu de tracé¨© runique pour obtenir des objets au hasard.", en: 'Open via a runic tracing mini-game to get random items.' },
        type: 'pouch',
        rarity: 'sealed'
      }
    ];

    
    // Patch v5: full hero skills data from app.js
    
    // Patch v6: skill image mapping from app.js
    
    // Patch v7: full shop items data from app.js
    var SHOP_ITEMS_DATA = [{"id": "potion_soins_1", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion de soins I", "en": "Healing Potion I"}, "icon": "img/objets/potion_soins1.webp", "price": 58, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "soin", "consommable"], "desc": {"fr": "Rend 18 PV immédiatement.", "en": "Restores 18 HP immediately."}}, {"id": "potion_soins_2", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion de soins II", "en": "Healing Potion II"}, "icon": "img/objets/potion_soins2.webp", "price": 116, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "soin", "consommable"], "desc": {"fr": "Rend 34 PV immédiatement.", "en": "Restores 34 HP immediately."}}, {"id": "potion_soins_3", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion de soins III", "en": "Healing Potion III"}, "icon": "img/objets/potion_soins3.webp", "price": 188, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "soin", "consommable"], "desc": {"fr": "Rend 56 PV immédiatement.", "en": "Restores 56 HP immediately."}}, {"id": "potion_mana", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion de mana", "en": "Mana Potion"}, "icon": "img/objets/potion_mana.webp", "price": 101, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "mana", "consommable"], "desc": {"fr": "Donne 4 mana à chaque élément.", "en": "Grants 4 mana to each element."}}, {"id": "potion_lightning", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion de foudre", "en": "Lightning Potion"}, "icon": "img/objets/potion_lightning.webp", "price": 108, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "foudre", "consommable"], "desc": {"fr": "Donne 10 mana électrique.", "en": "Grants 10 electric mana."}}, {"id": "potion_dragon_red", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion draconique rouge", "en": "Red Draconic Potion"}, "icon": "img/objets/potion_dragon_red.webp", "price": 55, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "feu", "dragon", "consommable"], "desc": {"fr": "Donne 9 mana feu et inflige 6 dégâts à l'ennemi.", "en": "Grants 9 fire mana and deals 6 damage to the enemy."}}, {"id": "potion_dragon_blue", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion draconique bleue", "en": "Blue Draconic Potion"}, "icon": "img/objets/potion_dragon_blue.webp", "price": 55, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "eau", "dragon", "consommable"], "desc": {"fr": "Donne 9 mana eau et 10 PV.", "en": "Grants 9 water mana and restores 10 HP."}}, {"id": "potion_dragon_green", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Potion draconique verte", "en": "Green Draconic Potion"}, "icon": "img/objets/potion_dragon_green.webp", "price": 55, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "nature", "dragon", "consommable"], "desc": {"fr": "Donne 9 mana nature et 6 de barrière.", "en": "Grants 9 nature mana and 6 barrier."}}, {"id": "potion_poison_1", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Fiole de poison I", "en": "Poison Vial I"}, "icon": "img/objets/potion_poison1.webp", "price": 77, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "poison", "consommable"], "desc": {"fr": "Empoisonne l'ennemi pendant 3 tours (2 dégâts).", "en": "Poisons the enemy for 3 turns (2 damage)."}}, {"id": "potion_poison_2", "category": "consumables", "type": "consumable", "subtype": "potion", "rarity": "common", "name": {"fr": "Fiole de poison II", "en": "Poison Vial II"}, "icon": "img/objets/potion_poison2.webp", "price": 140, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["potion", "poison", "consommable"], "desc": {"fr": "Empoisonne l'ennemi pendant 5 tours (4 dégâts).", "en": "Poisons the enemy for 5 turns (4 damage)."}}, {"id": "parchemin_1", "category": "consumables", "type": "consumable", "subtype": "scroll", "rarity": "common", "name": {"fr": "Parchemin d'étincelle", "en": "Spark Scroll"}, "icon": "img/objets/parchemin1.webp", "price": 32, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["parchemin", "foudre", "consommable"], "desc": {"fr": "Inflige 12 dégâts électriques.", "en": "Deals 12 electric damage."}}, {"id": "parchemin_2", "category": "consumables", "type": "consumable", "subtype": "scroll", "rarity": "common", "name": {"fr": "Parchemin de marée", "en": "Tide Scroll"}, "icon": "img/objets/parchemin2.webp", "price": 32, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["parchemin", "eau", "consommable"], "desc": {"fr": "Rend 16 PV et donne 4 mana eau.", "en": "Restores 16 HP and grants 4 water mana."}}, {"id": "parchemin_3", "category": "consumables", "type": "consumable", "subtype": "scroll", "rarity": "common", "name": {"fr": "Parchemin racinaire", "en": "Rootbound Scroll"}, "icon": "img/objets/parchemin3.webp", "price": 38, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["parchemin", "nature", "consommable"], "desc": {"fr": "Donne 10 de barrière.", "en": "Grants 10 barrier."}}, {"id": "earring_skull", "category": "earrings", "type": "passive", "subtype": "earring", "rarity": "common", "name": {"fr": "Boucle du Crâne", "en": "Skull Earring"}, "icon": "img/objets/earring_skull.webp", "price": 96, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skull_bonus_flat", "passiveValue": 2, "tags": ["boucle d'oreilles", "crâne", "passif"], "desc": {"fr": "Passif : les matchs de skull infligent +2 dégâts.", "en": "Passive: skull matches deal +2 damage."}}, {"id": "earring_silversun", "category": "earrings", "type": "passive", "subtype": "earring", "rarity": "common", "name": {"fr": "Boucle du Soleil d'Argent", "en": "Silver Sun Earring"}, "icon": "img/objets/earring_silversun.webp", "price": 74, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "start_barrier", "passiveValue": 8, "tags": ["boucle d'oreilles", "soleil", "passif"], "desc": {"fr": "Passif : commence chaque combat avec 8 de barrière.", "en": "Passive: start each battle with 8 barrier."}}, {"id": "earring_doubleluna", "category": "earrings", "type": "passive", "subtype": "earring", "rarity": "common", "name": {"fr": "Boucle Double Lune", "en": "Twin Moon Earring"}, "icon": "img/objets/earring_doobleluna.webp", "price": 110, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "water_turn_gain", "passiveValue": 1, "tags": ["boucle d'oreilles", "lune", "eau", "passif"], "desc": {"fr": "Passif : gagne 1 mana eau au début de ton tour.", "en": "Passive: gain 1 water mana at the start of your turn."}}, {"id": "amulet_sun", "category": "necklaces", "type": "passive", "subtype": "necklace", "rarity": "common", "name": {"fr": "Collier solaire", "en": "Sun Amulet"}, "icon": "img/objets/amulet_sun.webp", "price": 70, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "start_barrier", "passiveValue": 6, "tags": ["collier", "amulette", "soleil", "passif"], "desc": {"fr": "Passif : commence chaque combat avec 6 de barrière.", "en": "Passive: start each battle with 6 barrier."}}, {"id": "amulet_mirror", "category": "necklaces", "type": "passive", "subtype": "necklace", "rarity": "common", "name": {"fr": "Collier miroir", "en": "Mirror Amulet"}, "icon": "img/objets/amulet_mirror.webp", "price": 72, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "damage_reduction", "passiveValue": 1, "tags": ["collier", "amulette", "miroir", "passif"], "desc": {"fr": "Passif : réduit les dégâts subis de 1.", "en": "Passive: reduce incoming damage by 1."}}, {"id": "amulet_lightning", "category": "necklaces", "type": "passive", "subtype": "necklace", "rarity": "common", "name": {"fr": "Collier d'orage", "en": "Storm Amulet"}, "icon": "img/objets/amulet_lightning.webp", "price": 110, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "electric_turn_gain", "passiveValue": 1, "tags": ["collier", "amulette", "foudre", "passif"], "desc": {"fr": "Passif : gagne 1 mana électrique au début de ton tour.", "en": "Passive: gain 1 electric mana at the start of your turn."}}, {"id": "amulet_blood", "category": "necklaces", "type": "passive", "subtype": "necklace", "rarity": "common", "name": {"fr": "Collier de sang", "en": "Blood Amulet"}, "icon": "img/objets/amulet_blood.webp", "price": 91, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "max_hp_bonus", "passiveValue": 14, "tags": ["collier", "amulette", "sang", "passif"], "desc": {"fr": "Passif : +14 PV max.", "en": "Passive: +14 max HP."}}, {"id": "amulet_tree", "category": "necklaces", "type": "passive", "subtype": "necklace", "rarity": "common", "name": {"fr": "Collier sylvestre", "en": "Sylvan Amulet"}, "icon": "img/objets/amulet_tree.webp", "price": 110, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "nature_turn_gain", "passiveValue": 1, "tags": ["collier", "amulette", "nature", "passif"], "desc": {"fr": "Passif : gagne 1 mana nature au début de ton tour.", "en": "Passive: gain 1 nature mana at the start of your turn."}}, {"id": "ring_amethyste", "category": "rings", "type": "passive", "subtype": "ring", "rarity": "common", "name": {"fr": "Bague d'améthyste", "en": "Amethyst Ring"}, "icon": "img/objets/ring_amethyste.webp", "price": 125, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "spell_power_bonus", "passiveValue": 2, "tags": ["bague", "améthyste", "passif"], "desc": {"fr": "Passif : +2 puissance sur les sorts consommables.", "en": "Passive: +2 power on consumable spells."}}, {"id": "ring_emeraud", "category": "rings", "type": "passive", "subtype": "ring", "rarity": "common", "name": {"fr": "Bague d'émeraude", "en": "Emerald Ring"}, "icon": "img/objets/ring_emeraud.webp", "price": 130, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "nature_turn_gain", "passiveValue": 2, "tags": ["bague", "émeraude", "nature", "passif"], "desc": {"fr": "Passif : +2 mana nature au début du tour.", "en": "Passive: +2 nature mana at the start of the turn."}}, {"id": "ring_gold", "category": "rings", "type": "passive", "subtype": "ring", "rarity": "common", "name": {"fr": "Bague dorée", "en": "Golden Ring"}, "icon": "img/objets/ring_gold.webp", "price": 127, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "gold_on_turn", "passiveValue": 2, "tags": ["bague", "or", "passif"], "desc": {"fr": "Passif : +2 or au début du tour.", "en": "Passive: +2 gold at the start of the turn."}}, {"id": "ring_rubis", "category": "rings", "type": "passive", "subtype": "ring", "rarity": "common", "name": {"fr": "Bague de rubis", "en": "Ruby Ring"}, "icon": "img/objets/ring_rubis.webp", "price": 130, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "fire_turn_gain", "passiveValue": 2, "tags": ["bague", "rubis", "feu", "passif"], "desc": {"fr": "Passif : +2 mana feu au début du tour.", "en": "Passive: +2 fire mana at the start of the turn."}}, {"id": "ring_saphir", "category": "rings", "type": "passive", "subtype": "ring", "rarity": "common", "name": {"fr": "Bague de saphir", "en": "Sapphire Ring"}, "icon": "img/objets/ring_saphir.webp", "price": 130, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "water_turn_gain", "passiveValue": 2, "tags": ["bague", "saphir", "eau", "passif"], "desc": {"fr": "Passif : +2 mana eau au début du tour.", "en": "Passive: +2 water mana at the start of the turn."}}, {"id": "ring_skull", "category": "rings", "type": "passive", "subtype": "ring", "rarity": "common", "name": {"fr": "Bague du crâne", "en": "Skull Ring"}, "icon": "img/objets/ring_skull.webp", "price": 129, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skull_bonus_flat", "passiveValue": 3, "tags": ["bague", "crâne", "passif"], "desc": {"fr": "Passif : les skulls infligent +3 dégâts.", "en": "Passive: skulls deal +3 damage."}}, {"id": "spell_black_book", "category": "spells", "type": "consumable", "subtype": "spellbook", "rarity": "common", "name": {"fr": "Grimoire noir", "en": "Black Grimoire"}, "icon": "img/objets/book_black.webp", "price": 147, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["sort", "grimoire", "ombre", "consommable"], "desc": {"fr": "Inflige 26 dégâts et applique poison 3 tours.", "en": "Deals 26 damage and applies poison for 3 turns."}}, {"id": "spell_green_book", "category": "spells", "type": "consumable", "subtype": "spellbook", "rarity": "common", "name": {"fr": "Grimoire vert", "en": "Verdant Grimoire"}, "icon": "img/objets/book_green.webp", "price": 139, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["sort", "grimoire", "nature", "consommable"], "desc": {"fr": "Soigne 24 PV et donne 12 de barrière.", "en": "Heals 24 HP and grants 12 barrier."}}, {"id": "spell_leather_book", "category": "spells", "type": "consumable", "subtype": "spellbook", "rarity": "common", "name": {"fr": "Manuel de cuir", "en": "Leather Tome"}, "icon": "img/objets/book_leather.webp", "price": 150, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["sort", "grimoire", "tactique", "consommable"], "desc": {"fr": "Donne 6 mana à tous les éléments.", "en": "Grants 6 mana to all elements."}}, {"id": "spell_violet_book", "category": "spells", "type": "consumable", "subtype": "spellbook", "rarity": "common", "name": {"fr": "Grimoire violet", "en": "Violet Grimoire"}, "icon": "img/objets/book_violet.webp", "price": 150, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["sort", "grimoire", "foudre", "consommable"], "desc": {"fr": "Inflige 30 dégâts électriques et stun 1 tour.", "en": "Deals 30 electric damage and stuns for 1 turn."}}, {"id": "spell_violet_book_2", "category": "spells", "type": "consumable", "subtype": "spellbook", "rarity": "common", "name": {"fr": "Grand grimoire violet", "en": "Grand Violet Grimoire"}, "icon": "img/objets/book_violet2.webp", "price": 139, "stackable": true, "maxOwned": "∞", "combatUse": true, "tags": ["sort", "grimoire", "arcane", "consommable"], "desc": {"fr": "Répartit 22 dégâts entre le feu, l’eau, la nature et la foudre.", "en": "Splits 22 damage between fire, water, nature, and lightning."}}, {"id": "runestone_amethyste", "category": "runes", "type": "passive", "subtype": "runestone", "rarity": "common", "name": {"fr": "Rune d\'améthyste", "en": "Amethyst Runestone"}, "icon": "img/objets/runestone_amethyste.webp", "price": 861, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "spell_power_bonus", "passiveValue": 6, "tags": ["rune", "améthyste", "passif", "rare"], "desc": {"fr": "Passif majeur : +6 puissance sur les sorts.", "en": "Major passive: +6 spell power."}}, {"id": "runestone_emeraud", "category": "runes", "type": "passive", "subtype": "runestone", "rarity": "common", "name": {"fr": "Rune d'émeraude", "en": "Emerald Runestone"}, "icon": "img/objets/runestone_emeraud.webp", "price": 834, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "max_hp_bonus", "passiveValue": 30, "tags": ["rune", "émeraude", "passif", "rare"], "desc": {"fr": "Passif majeur : +30 PV max.", "en": "Major passive: +30 max HP."}}, {"id": "runestone_rubis", "category": "runes", "type": "passive", "subtype": "runestone", "rarity": "common", "name": {"fr": "Rune de rubis", "en": "Ruby Runestone"}, "icon": "img/objets/runestone_rubis.webp", "price": 900, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skill_damage_bonus", "passiveValue": 6, "tags": ["rune", "rubis", "passif", "rare"], "desc": {"fr": "Passif majeur : +6 dégâts sur les compétences.", "en": "Major passive: +6 skill damage."}}, {"id": "runestone_saphir", "category": "runes", "type": "passive", "subtype": "runestone", "rarity": "common", "name": {"fr": "Rune de saphir", "en": "Sapphire Runestone"}, "icon": "img/objets/runestone_saphir.webp", "price": 897, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "damage_reduction", "passiveValue": 3, "tags": ["rune", "saphir", "passif", "rare"], "desc": {"fr": "Passif majeur : réduit les dégâts subis de 3.", "en": "Major passive: reduce incoming damage by 3."}}, {"id": "dagger_3", "category": "weapons", "type": "passive", "subtype": "dagger", "rarity": "common", "name": {"fr": "Dague rituelle III", "en": "Ritual Dagger III"}, "icon": "img/objets/dagger3.webp", "price": 148, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skull_bonus_flat", "passiveValue": 1, "tags": ["arme", "dague", "passif"], "desc": {"fr": "Passif : les skulls infligent +1 dégât.", "en": "Passive: skulls deal +1 damage."}}, {"id": "dagger_4", "category": "weapons", "type": "passive", "subtype": "dagger", "rarity": "common", "name": {"fr": "Dague rituelle IV", "en": "Ritual Dagger IV"}, "icon": "img/objets/dagger4.webp", "price": 150, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skill_damage_bonus", "passiveValue": 2, "tags": ["arme", "dague", "passif"], "desc": {"fr": "Passif : +2 dégâts sur les attaques de compétences.", "en": "Passive: +2 damage on skill attacks."}}, {"id": "dagger_5", "category": "weapons", "type": "passive", "subtype": "dagger", "rarity": "common", "name": {"fr": "Dague des braises", "en": "Ember Dagger"}, "icon": "img/objets/dagger5.webp", "price": 124, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "fire_turn_gain", "passiveValue": 1, "tags": ["arme", "dague", "feu", "passif"], "desc": {"fr": "Passif : gagne 1 mana feu au début de ton tour.", "en": "Passive: gain 1 fire mana at the start of your turn."}}, {"id": "dagger_6", "category": "weapons", "type": "passive", "subtype": "dagger", "rarity": "common", "name": {"fr": "Dague du traqueur", "en": "Tracker's Dagger"}, "icon": "img/objets/dagger6.webp", "price": 142, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "first_strike_bonus", "passiveValue": 6, "tags": ["arme", "dague", "assassin", "passif"], "desc": {"fr": "Passif : la première attaque du combat inflige +6 dégâts.", "en": "Passive: the first attack of the battle deals +6 damage."}}, {"id": "dagger_7", "category": "weapons", "type": "passive", "subtype": "dagger", "rarity": "common", "name": {"fr": "Dague noire runique", "en": "Runic Black Dagger"}, "icon": "img/objets/dagger7.webp", "price": 134, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "gold_on_turn", "passiveValue": 1, "tags": ["arme", "dague", "rune", "or", "passif"], "desc": {"fr": "Passif : gagne 1 or au début de ton tour.", "en": "Passive: gain 1 gold at the start of your turn."}}, {"id": "totem_father", "category": "weapons", "type": "passive", "subtype": "totem", "rarity": "common", "name": {"fr": "Totem du Père", "en": "Father Totem"}, "icon": "img/objets/totem_father.webp", "price": 114, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "start_barrier", "passiveValue": 10, "tags": ["arme", "totem", "passif"], "desc": {"fr": "Passif : commence avec 10 de barrière.", "en": "Passive: start with 10 barrier."}}, {"id": "totem_illuminati", "category": "weapons", "type": "passive", "subtype": "totem", "rarity": "common", "name": {"fr": "Totem illuminé", "en": "Illuminated Totem"}, "icon": "img/objets/totem_illuminati.webp", "price": 126, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "electric_turn_gain", "passiveValue": 2, "tags": ["arme", "totem", "foudre", "passif"], "desc": {"fr": "Passif : +2 mana électrique au début du tour.", "en": "Passive: +2 electric mana at the start of the turn."}}, {"id": "totem_monkey", "category": "weapons", "type": "passive", "subtype": "totem", "rarity": "common", "name": {"fr": "Totem du Singe", "en": "Monkey Totem"}, "icon": "img/objets/totem_monkey.webp", "price": 112, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "gold_on_turn", "passiveValue": 2, "tags": ["arme", "totem", "or", "passif"], "desc": {"fr": "Passif : +2 or au début du tour.", "en": "Passive: +2 gold at the start of the turn."}}, {"id": "totem_stag", "category": "weapons", "type": "passive", "subtype": "totem", "rarity": "common", "name": {"fr": "Totem du Cerf", "en": "Stag Totem"}, "icon": "img/objets/totem_Stag.webp", "price": 120, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "nature_turn_gain", "passiveValue": 2, "tags": ["arme", "totem", "nature", "passif"], "desc": {"fr": "Passif : +2 mana nature au début du tour.", "en": "Passive: +2 nature mana at the start of the turn."}}, {"id": "tooth", "category": "weapons", "type": "passive", "subtype": "fang", "rarity": "common", "name": {"fr": "Croc entier", "en": "Full Fang"}, "icon": "img/objets/tooth.webp", "price": 150, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "first_strike_bonus", "passiveValue": 8, "tags": ["arme", "croc", "passif"], "desc": {"fr": "Passif : la première attaque inflige +8 dégâts.", "en": "Passive: the first attack deals +8 damage."}}, {"id": "tooth_break", "category": "weapons", "type": "passive", "subtype": "fang", "rarity": "common", "name": {"fr": "Croc brisé", "en": "Broken Fang"}, "icon": "img/objets/tooth_break.webp", "price": 149, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skull_bonus_flat", "passiveValue": 2, "tags": ["arme", "croc", "crâne", "passif"], "desc": {"fr": "Passif : les skulls infligent +2 dégâts.", "en": "Passive: skulls deal +2 damage."}}, {"id": "voodoo_doll", "category": "weapons", "type": "passive", "subtype": "curse", "rarity": "common", "name": {"fr": "Poupée vaudou", "en": "Voodoo Doll"}, "icon": "img/objets/voodoo_doll.webp", "price": 137, "stackable": false, "maxOwned": 1, "combatUse": false, "passiveKey": "skill_damage_bonus", "passiveValue": 4, "tags": ["arme", "malédiction", "poupée", "passif"], "desc": {"fr": "Passif : +4 dégâts sur les compétences.", "en": "Passive: +4 skill damage."}}];
var SKILL_IMAGE_BY_ID = {
      runeblade_base_0: 'img/skills/runeblade_frappe_runique.webp',
      runeblade_base_1: 'img/skills/runeblade_marque.webp',
      runeblade_base_2: 'img/skills/runeblade_cri.webp',
      runeblade_flame_riposte: 'img/skills/runeblade_riposte_ardente.webp',
      runeblade_bloodspark: 'img/skills/runeblade_etincelle_de_sang.webp',
      runeblade_cinder_execution: 'img/skills/runeblade_execution_de_cendre.webp',
      runeblade_phoenix_oath: 'img/skills/runeblade_serment_du_phenix.webp',

      amber_guard_base_0: 'img/skills/amber_guard_egide.webp',
      amber_guard_base_1: 'img/skills/amber_guard_soin.webp',
      amber_guard_base_2: 'img/skills/amber_guard_entrave.webp',
      amber_guard_thorn_wall: 'img/skills/amber_guard_mur-d-epines.webp',
      amber_guard_renewal: 'img/skills/amber_guard_renouveau.webp',
      amber_guard_living_bastion: 'img/skills/amber_guard_bastion_vivant.webp',
      amber_guard_last_seed: 'img/skills/amber_guard_derniere_graine.webp',

      azure_arcanist_base_0: 'img/skills/azure_arcanist_vague.webp',
      azure_arcanist_base_1: 'img/skills/azure_arcanist_arc.webp',
      azure_arcanist_base_2: 'img/skills/azure_arcanist_conversion.webp',
      azure_arcanist_torrent: 'img/skills/azure_arcanist_torrent.webp',
      azure_arcanist_flood: 'img/skills/azure_arcanist_deluge.webp',
      azure_arcanist_mirror_tide: 'img/skills/azure_arcanist_maree-mirroire.webp',
      azure_arcanist_absolute_zero: 'img/skills/azure_arcanist_zero_absolu.webp',

      moss_oracle_base_0: 'img/skills/moss_oracle_poison.webp',
      moss_oracle_base_1: 'img/skills/moss_oracle_germination.webp',
      moss_oracle_base_2: 'img/skills/moss_oracle_brume.webp',
      moss_oracle_toxic_bloom: 'img/skills/moss_oracle_floraison_toxique.webp',
      moss_oracle_old_roots: 'img/skills/moss_oracle_racines-anciennes.webp',
      moss_oracle_spore_debt: 'img/skills/moss_oracle_dette_de_spores.webp',
      moss_oracle_worldroot: 'img/skills/moss_oracle_racine_monde.webp',

      storm_savant_base_0: 'img/skills/storm_savant_eclair.webp',
      storm_savant_base_1: 'img/skills/storm_savant_paralysie.webp',
      storm_savant_base_2: 'img/skills/storm_savant_charge.webp',
      storm_savant_overload: 'img/skills/storm_savant_surcharge.webp',
      storm_savant_chain_lightning: 'img/skills/storm_savant_chaine_d_eclairs.webp',
      storm_savant_static_field: 'img/skills/storm_savant_champ_statique.webp',
      storm_savant_thunder_trial: 'img/skills/storm_savant_jugement_du_tonnerre.webp',

      silver_broker_base_0: 'img/skills/silver_broker_frappe.webp',
      silver_broker_base_1: 'img/skills/silver_broker_taxe.webp',
      silver_broker_base_2: 'img/skills/silver_broker_corruption.webp',
      silver_broker_black_contract: 'img/skills/silver_broker_contrat_noir.webp',
      silver_broker_debt_chain: 'img/skills/silver_broker_chaine_de_dette.webp',
      silver_broker_interest_rate: 'img/skills/silver_broker_taux_d_interet.webp',
      silver_broker_bankruptcy: 'img/skills/silver_broker_banqueroute.webp'
    };

    var ALL_SKILLS = [
      { hero:'runeblade', tier:'base', name:{fr:'Frappe runique',en:'Runic Strike'}, cost:{fire:18}, desc:{fr:'Inflige 16 dégâts.',en:'Deals 16 damage.'} },
      { hero:'runeblade', tier:'base', name:{fr:'Marque',en:'Mark'}, cost:{fire:14}, desc:{fr:'8 dégâts + brûlure légère.',en:'8 damage + light burn.'} },
      { hero:'runeblade', tier:'base', name:{fr:'Cri',en:'Shout'}, cost:{electric:12}, desc:{fr:'+2 dégâts skull (2 tours) et étourdit 1 tour.',en:'+2 skull damage for 2 turns and stuns for 1 turn.'} },
      { hero:'runeblade', tier:'passive', name:{fr:'Brasier runique',en:'Runic Blaze'}, cost:{}, desc:{fr:'Les dégâts infligés aux ennemis brûlés sont augmentés de 25%.',en:'Damage dealt to burning enemies is increased by 25%.'} },
      { hero:'runeblade', tier:'unlock', sp:1, name:{fr:'Riposte ardente',en:'Burning Riposte'}, cost:{fire:14,electric:7}, desc:{fr:'Inflige 10 dégâts feu et gagne 6 barrière.',en:'Deals 10 fire damage and gains 6 barrier.'} },
      { hero:'runeblade', tier:'unlock', sp:2, name:{fr:'Étincelle de sang',en:'Bloodspark'}, cost:{fire:18}, desc:{fr:'Sacrifie 4 PV pour infliger 26 dégâts feu.',en:'Sacrifices 4 HP to deal 26 fire damage.'} },
      { hero:'runeblade', tier:'unlock', sp:3, name:{fr:'Exécution de cendres',en:'Cinder Execution'}, cost:{fire:29}, desc:{fr:'Inflige 34 dégâts feu. Très puissant.',en:'Deals 34 fire damage. Very powerful.'} },
      { hero:'runeblade', tier:'unlock', sp:4, name:{fr:'Serment du Phénix',en:'Phoenix Oath'}, cost:{fire:33,electric:18}, desc:{fr:'Inflige 22 dégâts feu, soigne 18 PV et donne Puissance 2 tours.',en:'Deals 22 fire damage, heals 18 HP, and grants Power for 2 turns.'} },

      { hero:'amber_guard', tier:'base', name:{fr:'Égide',en:'Aegis'}, cost:{nature:12}, desc:{fr:'10 barrière.',en:'Gain 10 barrier.'} },
      { hero:'amber_guard', tier:'base', name:{fr:'Soin',en:'Heal'}, cost:{nature:16}, desc:{fr:'Soigne 20.',en:'Heals 20 HP.'} },
      { hero:'amber_guard', tier:'base', name:{fr:'Entrave',en:'Snare'}, cost:{nature:10}, desc:{fr:'Stun 3 tour.',en:'Stuns for 3 turn.'} },
      { hero:'amber_guard', tier:'passive', name:{fr:'Rempart d’ambre',en:'Amber Bulwark'}, cost:{}, desc:{fr:'Commence chaque combat avec 5 de barrière.',en:'Starts each battle with 5 barrier.'} },
      { hero:'amber_guard', tier:'unlock', sp:1, name:{fr:'Mur d’épines',en:'Thorn Wall'}, cost:{nature:18}, desc:{fr:'Gagne 14 barrière et empoisonne 2 tours.',en:'Gains 14 barrier and poisons for 2 turns.'} },
      { hero:'amber_guard', tier:'unlock', sp:2, name:{fr:'Renouveau',en:'Renewal'}, cost:{nature:22,water:9}, desc:{fr:'Soigne 32 PV.',en:'Heals 32 HP.'} },
      { hero:'amber_guard', tier:'unlock', sp:3, name:{fr:'Bastion vivant',en:'Living Bastion'}, cost:{nature:27,gold:9}, desc:{fr:'Double ta barrière actuelle, minimum +18.',en:'Doubles your current barrier, minimum +18.'} },
      { hero:'amber_guard', tier:'unlock', sp:4, name:{fr:'Dernière graine',en:'Last Seed'}, cost:{nature:36,water:18}, desc:{fr:'Soigne 25 PV, gagne 20 barrière et Protection 2 tours.',en:'Heals 25 HP, gains 20 barrier, and grants Protection for 2 turns.'} },

      { hero:'azure_arcanist', tier:'base', name:{fr:'Vague',en:'Wave'}, cost:{water:16}, desc:{fr:'18 dégâts.',en:'Deals 18 damage.'} },
      { hero:'azure_arcanist', tier:'base', name:{fr:'Arc',en:'Arc'}, cost:{water:10}, desc:{fr:'10 dégâts.',en:'Deals 10 damage.'} },
      { hero:'azure_arcanist', tier:'base', name:{fr:'Conversion',en:'Conversion'}, cost:{fire:4}, desc:{fr:'Transforme 5 gemmes en eau.',en:'Transforms 5 gems into water.'} },
      { hero:'azure_arcanist', tier:'passive', name:{fr:'Marée intérieure',en:'Inner Tide'}, cost:{}, desc:{fr:'Gagne 1 mana eau au début de chaque tour.',en:'Gains 1 water mana at the start of each turn.'} },
      { hero:'azure_arcanist', tier:'unlock', sp:1, name:{fr:'Torrent',en:'Torrent'}, cost:{water:22}, desc:{fr:'Inflige 22 dégâts eau.',en:'Deals 22 water damage.'} },
      { hero:'azure_arcanist', tier:'unlock', sp:2, name:{fr:'Déluge',en:'Deluge'}, cost:{fire:7,electric:7}, desc:{fr:'Transforme 7 gemmes en eau.',en:'Transforms 7 gems into water.'} },
      { hero:'azure_arcanist', tier:'unlock', sp:3, name:{fr:'Marée miroir',en:'Mirror Tide'}, cost:{water:17,electric:9}, desc:{fr:'Inflige 16 dégâts eau et gagne autant de barrière que la moitié des dégâts infligés.',en:'Deals 16 water damage and gains barrier equal to half the damage dealt.'} },
      { hero:'azure_arcanist', tier:'unlock', sp:4, name:{fr:'Zéro absolu',en:'Absolute Zero'}, cost:{water:26,electric:16}, desc:{fr:'Inflige 24 dégâts eau et étourdit 2 tours.',en:'Deals 24 water damage and stuns for 2 turns.'} },

      { hero:'moss_oracle', tier:'base', name:{fr:'Poison',en:'Poison'}, cost:{nature:10}, desc:{fr:'Poison 3 tours.',en:'Poisons for 3 turns.'} },
      { hero:'moss_oracle', tier:'base', name:{fr:'Germination',en:'Germination'}, cost:{nature:8}, desc:{fr:'3 transformations + soin 8.',en:'3 transformations + heals 8 HP.'} },
      { hero:'moss_oracle', tier:'base', name:{fr:'Brume',en:'Mist'}, cost:{water:12}, desc:{fr:'-30% dégâts reçus (2 tours).',en:'-30% damage taken for 2 turns.'} },
      { hero:'moss_oracle', tier:'passive', name:{fr:'Venin des racines',en:'Root Venom'}, cost:{}, desc:{fr:'Les poisons que Nalya applique infligent le double de dégâts.',en:'Poisons applied by Nalya deal double damage.'} },
      { hero:'moss_oracle', tier:'unlock', sp:1, name:{fr:'Floraison toxique',en:'Toxic Bloom'}, cost:{nature:16}, desc:{fr:'Poison puissant pendant 4 tours.',en:'Powerful poison for 4 turns.'} },
      { hero:'moss_oracle', tier:'unlock', sp:2, name:{fr:'Racines anciennes',en:'Ancient Roots'}, cost:{nature:18,water:7}, desc:{fr:'Stun 1 tour et gagne 10 barrière.',en:'Stuns for 1 turn and gains 10 barrier.'} },
      { hero:'moss_oracle', tier:'unlock', sp:3, name:{fr:'Dette de spores',en:'Spore Debt'}, cost:{nature:27}, desc:{fr:'Applique 3 poisons faibles séparés.',en:'Applies 3 separate weak poisons.'} },
      { hero:'moss_oracle', tier:'unlock', sp:4, name:{fr:'Racine-monde',en:'Worldroot'}, cost:{nature:36,water:14}, desc:{fr:'Soigne 20 PV, transforme 8 gemmes en nature et empoisonne 4 tours.',en:'Heals 20 HP, transforms 8 gems into nature, and poisons for 4 turns.'} },

      { hero:'storm_savant', tier:'base', name:{fr:'Éclair',en:'Lightning Bolt'}, cost:{electric:16}, desc:{fr:'12 dégâts + mini stun.',en:'Deals 12 damage + minor stun.'} },
      { hero:'storm_savant', tier:'base', name:{fr:'Paralysie',en:'Paralysis'}, cost:{electric:12}, desc:{fr:'Stun 2 tour.',en:'Stuns for 2 turn.'} },
      { hero:'storm_savant', tier:'base', name:{fr:'Charge',en:'Charge'}, cost:{water:12}, desc:{fr:'+9 mana électrique.',en:'+9 electric mana.'} },
      { hero:'storm_savant', tier:'passive', name:{fr:'Siphon orageux',en:'Storm Siphon'}, cost:{}, desc:{fr:'À chaque tour d’étourdissement ennemi, l’ennemi perd 1 mana aléatoire.',en:'Each enemy stun turn makes the enemy lose 1 random mana.'} },
      { hero:'storm_savant', tier:'unlock', sp:1, name:{fr:'Surcharge',en:'Overload'}, cost:{fire:10,water:10}, desc:{fr:'Gagne +15 mana électrique.',en:'Gains +15 electric mana.'} },
      { hero:'storm_savant', tier:'unlock', sp:2, name:{fr:'Chaîne d’éclairs',en:'Chain Lightning'}, cost:{electric:27}, desc:{fr:'Inflige 20 dégâts électriques et stun 1 tour.',en:'Deals 20 electric damage and stuns for 1 turn.'} },
      { hero:'storm_savant', tier:'unlock', sp:3, name:{fr:'Champ statique',en:'Static Field'}, cost:{electric:12,water:9}, desc:{fr:'Stun 1 tour et transforme 5 gemmes en électrique.',en:'Stuns for 1 turn and transforms 5 gems into electric.'} },
      { hero:'storm_savant', tier:'unlock', sp:4, name:{fr:'Jugement du tonnerre',en:'Thunder Trial'}, cost:{electric:40}, desc:{fr:'Inflige 30 dégâts électriques. Si la cible est stun, inflige 12 dégâts bonus.',en:'Deals 30 electric damage. If the target is stunned, deals 12 bonus damage.'} },

      { hero:'silver_broker', tier:'base', name:{fr:'Frappe',en:'Strike'}, cost:{gold:20}, desc:{fr:'12 dégâts.',en:'Deals 12 damage.'} },
      { hero:'silver_broker', tier:'base', name:{fr:'Taxe',en:'Tax'}, cost:{gold:12}, desc:{fr:'Vole 6 mana.',en:'Steals 6 mana.'} },
      { hero:'silver_broker', tier:'base', name:{fr:'Corruption',en:'Corruption'}, cost:{gold:8}, desc:{fr:'Stun 2 tour.',en:'Stuns for 2 turn.'} },
      { hero:'silver_broker', tier:'passive', name:{fr:'Retour sur investissement',en:'Return on investment'}, cost:{}, desc:{fr:'Gagne 2 or au début de chaque tour.',en:'Gains 2 gold at the start of each turn.'} },
      { hero:'silver_broker', tier:'unlock', sp:1, name:{fr:'Contrat noir',en:'Black Contract'}, cost:{gold:27}, desc:{fr:'Inflige 22 dégâts nature.',en:'Deals 22 nature damage.'} },
      { hero:'silver_broker', tier:'unlock', sp:2, name:{fr:'Chaîne de dette',en:'Debt Chain'}, cost:{gold:20}, desc:{fr:'Vole du mana et stun 1 tour.',en:'Steals mana and stuns for 1 turn.'} },
      { hero:'silver_broker', tier:'unlock', sp:3, name:{fr:'Taux d’intérêt',en:'Interest Rate'}, cost:{gold:31,electric:9}, desc:{fr:'Inflige 12 dégâts nature +1 par or gagné ce combat. L’or est consommé.',en:'Deals 12 nature damage +1 per gold earned this battle. Gold is consumed.'} },
      { hero:'silver_broker', tier:'unlock', sp:4, name:{fr:'Banqueroute',en:'Bankruptcy'}, cost:{gold:44,electric:10}, desc:{fr:'Inflige 18 dégâts nature. Dépense tout l’or restant : +1 dégât par 10 or.',en:'Deals 18 nature damage. Spends all remaining gold: +1 damage per 10 gold.'} }
    ];


    var HR = <?php echo json_encode($js_hero_data); ?>;
    var FT = <?php echo json_encode($js_feat_data); ?>;

    window.apOpen = function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.hidden = false;
        el.removeAttribute('hidden');
        requestAnimationFrame(function () { el.classList.add('is-open'); });
        document.body.style.overflow = 'hidden';
        var c = el.querySelector('.ap-modal-close');
        if (c) { setTimeout(function () { c.focus(); }, 60); }
        el.addEventListener('click', function (e) { if (e.target === el) { apClose(id); } }, { once: true });
    };

    window.apClose = function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('is-open');
        setTimeout(function () { el.hidden = true; document.body.style.overflow = ''; }, 300);
    };

    window.apShowEl = function (k) {
        var d = EL[k]; if (!d) return;
        var p = document.getElementById('apElPopup');
        p.style.setProperty('--popup-accent', d.c);
        document.getElementById('apElIcon').innerHTML  = '<img src="' + T + '/game/img/element/' + k + '.webp" alt="" width="72" height="72">';
        document.getElementById('apElKicker').textContent = (L === 'fr') ? 'Element' : 'Element';
        document.getElementById('apElTitle').textContent  = (L === 'fr') ? d.fr : d.en;
        document.getElementById('apElBody').innerHTML     = '<p>' + ((L === 'fr') ? d.fr_d : d.en_d) + '</p>';
        apOpen('apElPopup');
    };

    window.apShowHero = function (id) {
        var d = HR[id]; if (!d) return;
        var p = document.getElementById('apHeroPopup');
        p.style.setProperty('--popup-accent', d.c);
        document.getElementById('apHPortrait').innerHTML = '<img src="' + T + '/game/img/heroes/' + id + '.webp" alt="" loading="lazy"><img src="' + T + '/game/img/element/' + d.el + '.webp" class="hero-el-badge" alt="" loading="lazy">';
        document.getElementById('apHSub').textContent   = (L === 'fr') ? d.frs : d.ens;
        document.getElementById('apHTitle').textContent = (L === 'fr') ? d.fr  : d.en;
        document.getElementById('apHBody').innerHTML    = '<p>' + ((L === 'fr') ? d.fr_d : d.en_d) + '</p>';
        apOpen('apHeroPopup');
    };

    window.apShowFeat = function (i) {
        var d = FT[i]; if (!d) return;
        document.getElementById('apFIcon').innerHTML = '';
        const featureMedia = document.getElementById('apFMedia');
        const featureCard = document.querySelector('.ap-feature-card[data-feature-index="' + i + '"]');
        const featureSource = featureCard ? featureCard.querySelector('.ap-feature-media-source') : null;
        featureMedia.innerHTML = featureSource ? featureSource.outerHTML : '';
        document.getElementById('apFTitle').textContent = (L === 'fr') ? d.fr_t : d.en_t;
        document.getElementById('apFBody').innerHTML    = '<p>' + ((L === 'fr') ? d.fr_d : d.en_d) + '</p>';
        apOpen('apFeatPopup');
    };

    window.apShowObj = function (name, stats, desc) {
        document.getElementById('apObjKicker').textContent = name;
        document.getElementById('apObjTitle').textContent = stats;
        document.getElementById('apObjBody').innerHTML = '<p>'+desc+'</p>';
        apOpen('apObjPopup');
    };

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        ['apLorePopup', 'apElPopup', 'apHeroPopup', 'apFeatPopup'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el && !el.hidden) { apClose(id); }
        });
    });

    if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
        }, { threshold: 0.1 });
        document.querySelectorAll('.ap-reveal').forEach(function (el) { obs.observe(el); });
    }

    
    
    



    
    


    
    
    




    (function(){
      var loreBook = document.getElementById('apLoreBook');
      if (!loreBook) return;
      var pages = Array.prototype.slice.call(loreBook.querySelectorAll('[data-lore-page]'));
      var prevBtn = loreBook.querySelector('[data-lore-prev]');
      var nextBtn = loreBook.querySelector('[data-lore-next]');
      var currentEl = loreBook.querySelector('[data-lore-current]');
      var totalEl = loreBook.querySelector('[data-lore-total]');
      var index = 0;
      if (totalEl) totalEl.textContent = pages.length;
      function renderLoreBook(){
        pages.forEach(function(page, i){
          page.classList.remove('is-active','is-prev','is-next');
          if (i < index) page.classList.add('is-prev');
          else if (i === index) page.classList.add('is-active');
          else if (i === index + 1) page.classList.add('is-next');
        });
        if (currentEl) currentEl.textContent = String(index + 1);
        if (prevBtn) prevBtn.disabled = index === 0;
        if (nextBtn) nextBtn.disabled = index === pages.length - 1;
      }
      if (prevBtn) prevBtn.addEventListener('click', function(){ if (index > 0) { index -= 1; renderLoreBook(); }});
      if (nextBtn) nextBtn.addEventListener('click', function(){ if (index < pages.length - 1) { index += 1; renderLoreBook(); }});
      loreBook.addEventListener('keydown', function(e){
        if (e.key === 'ArrowRight' && index < pages.length - 1) { index += 1; renderLoreBook(); }
        if (e.key === 'ArrowLeft' && index > 0) { index -= 1; renderLoreBook(); }
      });
      loreBook.setAttribute('tabindex', '0');
      renderLoreBook();
    }());

    (function(){
      var showcase = document.getElementById('apGameplayShowcase');
      if (!showcase) return;
      var grid = document.getElementById('apBoardGrid');
      var overlay = document.getElementById('apBoardOverlay');
      var resetBtn = document.getElementById('apBoardReset');
      var nextBtn = document.getElementById('apBoardNext');
      var title = document.getElementById('apGameplayTitle');
      var textNode = document.getElementById('apGameplayText');
      var manaFireNode = document.getElementById('apGameplayManaFire');
      var manaWaterNode = document.getElementById('apGameplayManaWater');
      var manaNatureNode = document.getElementById('apGameplayManaNature');
      var manaElectricNode = document.getElementById('apGameplayManaElectric');
      var stepNodes = Array.prototype.slice.call(document.querySelectorAll('#apGameplaySteps li'));
      var panel = document.getElementById('apGameplayPanel');
      var arrow = document.getElementById('apGameplayArrow');
      var langFr = L === 'fr';
      var runeMap = {
        fire: T + '/game/img/runes/fire.webp',
        water: T + '/game/img/runes/water.webp',
        nature: T + '/game/img/runes/nature.webp',
        electric: T + '/game/img/runes/electric.webp',
        skull: T + '/game/img/runes/skull.webp',
        gold: T + '/game/img/runes/gold.webp'
      };
      var baseBoard = [
        'water','gold','electric','skull','nature','gold','water','electric',
        'fire','water','nature','gold','skull','nature','electric','gold',
        'skull','fire','water','electric','gold','water','nature','skull',
        'gold','nature','fire','water','nature','nature','gold','nature',
        'electric','skull','gold','electric','fire','nature','nature','gold',
        'nature','gold','skull','nature','gold','fire','water','electric',
        'water','electric','gold','skull','nature','gold','electric','water',
        'skull','nature','water','gold','electric','water','gold','fire'
      ];
      var state = [];
      var demoStep = 0;
      var sourceIndex = 28;
      var targetIndex = 36;
      var matchIndexes = [36,37,38];
      var timers = [];
      function clearTimers(){ timers.forEach(clearTimeout); timers = []; }
      function setNextEnabled(enabled){ if (!nextBtn) return; nextBtn.disabled = !enabled; nextBtn.classList.toggle('is-visible', !!enabled); }
      function setNextLabel(mode){
        if (!nextBtn) return;
        nextBtn.textContent = mode === 'play' ? (langFr ? 'Tester le jeu' : 'Test the game') : (langFr ? 'Suivant' : 'Next');
        const boardTargetUrl = "<?php echo esc_url($is_logged ? $play_url : $account_url); ?>";
        nextBtn.dataset.mode = mode;
      }
      function setPanel(step, mana, reading){
        var titles = langFr ? ['1. Sélectionne une rune','2. Échange validé','3. Match résolu','4. Rune spéciale créée'] : ['1. Select a rune','2. Valid swap','3. Match resolved','4. Special rune created'];
        var texts = langFr ? [
          'Clique d’abord la rune mise en avant, puis clique la case cible adjacente pour lancer le déplacement de démonstration.',
          'Le mouvement démarre lorsque la case cible est cliquée : la rune Feu monte d’une case et la résolution de la ligne ciblée s’enchaîne.',
          'Les runes Nature de la ligne résolue se brisent, ajoutent du mana Nature, puis libèrent les colonnes concernées pour la chute des blocs supérieurs.',
          'Tous les blocs situés au-dessus des cases détruites tombent colonne par colonne avec une animation courte, puis le plateau se stabilise proprement.'
        ] : [
          'First click the highlighted rune, then click the adjacent target cell to trigger the demonstration move.',
          'The move starts when the target cell is clicked: the Fire rune moves upward and the targeted row resolution follows.',
          'The Nature runes on the resolved row shatter, add Nature mana, then free the impacted columns for a short falling-block animation.',
          'All blocks above the cleared cells fall column by column with a short animation, then the board stabilizes cleanly.'
        ];
        title.textContent = titles[step];
        textNode.textContent = texts[step];
        manaFireNode.textContent = (mana.fire || 0).toString();
        manaWaterNode.textContent = (mana.water || 0).toString();
        manaNatureNode.textContent = (mana.nature || 0).toString();
        manaElectricNode.textContent = (mana.electric || 0).toString();
        stepNodes.forEach(function(node, i){ node.classList.toggle('is-active', i === step); });
        if (panel) panel.classList.toggle('is-reading', !!reading);
        if (arrow) arrow.classList.toggle('is-visible', !!reading);
      }
      function pauseStep(step, mana, delay, next){
        setPanel(step, mana, true);
        timers.push(setTimeout(function(){
          setPanel(step, mana, false);
          if (typeof next === 'function') next();
        }, delay));
      }
      function buildTile(type, index){
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ap-board-tile';
        btn.dataset.index = index;
        var img = document.createElement('img');
        img.src = runeMap[type];
        img.alt = type;
        btn.appendChild(img);
        return btn;
      }
      function renderBoard(){
        grid.innerHTML = '';
        state.forEach(function(type, index){ grid.appendChild(buildTile(type, index)); });
      }
      function getTile(i){ return grid.querySelector('.ap-board-tile[data-index="' + i + '"]'); }
      function drawSwapLine(){
        overlay.innerHTML = '';
        var a = getTile(sourceIndex), b = getTile(targetIndex); if (!a || !b) return;
        var ar = a.getBoundingClientRect(), br = b.getBoundingClientRect(), pr = overlay.getBoundingClientRect();
        var x1 = ar.left + ar.width/2 - pr.left, y1 = ar.top + ar.height/2 - pr.top;
        var x2 = br.left + br.width/2 - pr.left, y2 = br.top + br.height/2 - pr.top;
        var line = document.createElement('div');
        var len = Math.hypot(x2-x1, y2-y1), angle = Math.atan2(y2-y1, x2-x1) * 180 / Math.PI;
        line.className = 'ap-swap-line';
        line.style.width = len + 'px';
        line.style.left = x1 + 'px';
        line.style.top = y1 + 'px';
        line.style.transform = 'rotate(' + angle + 'deg)';
        overlay.appendChild(line);
      }
      function markStart(){
        renderBoard();
        overlay.innerHTML = '';
        getTile(sourceIndex).classList.add('is-marked');
        getTile(targetIndex).classList.add('is-target');
        setPanel(0, {fire:0,water:0,nature:0,electric:0}, false);
        setNextLabel('next');
        setNextEnabled(false);
      }
      function replay(){
        clearTimers();
        awaitingTarget = false;
        demoStep = 0;
        setNextLabel('next');
        state = baseBoard.slice();
        markStart();
      }
      var awaitingTarget = false;
      function startDemo(){
        clearTimers();
        var source = getTile(sourceIndex), target = getTile(targetIndex);
        if (!source || !target) return;
        source.classList.add('is-selected');
        target.classList.add('is-target');
        drawSwapLine();
        var tmp = state[sourceIndex]; state[sourceIndex] = state[targetIndex]; state[targetIndex] = tmp;
        renderBoard();
        drawSwapLine();
        var moved = getTile(targetIndex); if (moved) moved.classList.add('is-selected');
        setPanel(1, {fire:0,water:0,nature:0,electric:0}, false);
        demoStep = 2;
        setNextEnabled(true);
      }
      function applyDemoStep(){
        if (demoStep === 2){
          overlay.innerHTML = '';
          matchIndexes.forEach(function(i){ var tile = getTile(i); if (tile) tile.classList.add('is-match'); });
          setPanel(2, {fire:0,water:0,nature:3,electric:0}, true);
          demoStep = 3;
          return;
        }
        if (demoStep === 3){
          matchIndexes.forEach(function(i){ var tile = getTile(i); if (tile) tile.classList.add('is-cleared'); });
          state[36] = 'water'; state[37] = 'electric'; state[38] = 'gold';
          state[28] = 'fire'; state[29] = 'water'; state[30] = 'nature';
          state[20] = 'gold'; state[21] = 'nature'; state[22] = 'skull';
          state[12] = 'electric'; state[13] = 'gold'; state[14] = 'water';
          state[4] = 'nature'; state[5] = 'skull'; state[6] = 'fire';
          renderBoard();
          [4,5,6,12,13,14,20,21,22,28,29,30,36,37,38].forEach(function(i){ var tile = getTile(i); if (tile) tile.classList.add('is-fall'); });
          setPanel(3, {fire:0,water:0,nature:3,electric:0}, true);
          demoStep = 4;
          setNextLabel('play');
          setNextEnabled(true);
        }
      }
      grid.addEventListener('click', function(e){
        var tile = e.target.closest('.ap-board-tile');
        if (!tile) return;
        var index = Number(tile.dataset.index);
        if (index === sourceIndex){
          awaitingTarget = true;
          var source = getTile(sourceIndex), target = getTile(targetIndex);
          if (source) source.classList.add('is-selected');
          if (target) target.classList.add('is-target');
          drawSwapLine();
          setPanel(0, {fire:0,water:0,nature:0,electric:0}, false);
          return;
        }
        if (awaitingTarget && index === targetIndex){
          awaitingTarget = false;
          startDemo();
        }
      });
      if (resetBtn) resetBtn.addEventListener('click', replay);
      if (nextBtn) nextBtn.addEventListener('click', function(){
        if (nextBtn.dataset.mode === 'play') {
          window.location.href = <?php echo json_encode($is_logged ? $play_url : $account_url); ?>;
          return;
        }
        applyDemoStep();
      });
      replay();
    }());

    (function spawnParticles() {
        var h = document.getElementById('apParticles'); if (!h) return;
        var runes = ['fire', 'water', 'nature', 'electric', 'skull', 'gold'];
        function spawn() {
            var img = document.createElement('img');
            img.src = T + '/game/img/runes/' + runes[Math.floor(Math.random() * 6)] + '.webp';
            img.alt = '';
            img.className = 'ap-particle';
            img.style.cssText = 'left:' + (5 + Math.random() * 90) + '%;animation-duration:' + (7 + Math.random() * 9) + 's;animation-delay:' + (Math.random() * 3) + 's;width:' + (18 + Math.random() * 22) + 'px;opacity:' + (0.08 + Math.random() * 0.22) + ';';
            h.appendChild(img);
            setTimeout(function () { img.remove(); }, 18000);
        }
        for (var i = 0; i < 12; i++) { spawn(); }
        setInterval(spawn, 1500);
    }());
}());
</script>
<?php include get_template_directory() . '/inc/content-sections.php'; ?>




<div id="apObjPopup" class="ap-overlay" role="dialog" aria-modal="true" aria-labelledby="apObjTitle" hidden>
  <div class="ap-modal">
    <button class="ap-modal-close" type="button" onclick="apClose('apObjPopup')" aria-label="Close">&#10005;</button>
    <p class="ap-modal-kicker" id="apObjKicker"></p>
    <h2 id="apObjTitle" class="ap-modal-title"></h2>
    <div class="ap-modal-body" id="apObjBody"></div>
  </div>
</div>









<style>
.ap-skills-hero-block{display:grid;gap:20px;padding:24px;border:1px solid rgba(255,255,255,.08);border-radius:24px;background:rgba(10,14,24,.66);backdrop-filter:blur(8px);margin-bottom:24px;}
.ap-skills-hero-head{display:flex;align-items:center;justify-content:space-between;gap:12px;}
.ap-skills-hero-title{font-size:1.35rem;margin:0;color:#fff;}
.ap-skill-group,.ap-skill-passive-card{display:grid;gap:14px;}
.ap-skill-section-label{font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;color:#f0c46b;opacity:.95;}
.ap-hero-skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;}
.ap-hero-skills-grid--base{grid-template-columns:repeat(3,minmax(0,1fr));}
.ap-hero-skills-grid--unlock{grid-template-columns:repeat(auto-fit,minmax(240px,1fr));}
.ap-skill-card{position:relative;display:grid;grid-template-columns:56px 1fr;gap:14px;align-items:start;padding:16px;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:rgba(18,20,30,.78);min-height:100%;}
.ap-skill-card--passive{grid-template-columns:64px 1fr;padding:18px;background:linear-gradient(180deg,rgba(240,196,107,.14),rgba(18,20,30,.82));border-color:rgba(240,196,107,.28);}
.ap-skill-card--base{background:rgba(26,30,44,.82);border-color:rgba(120,170,255,.16);}
.ap-skill-card--unlock{background:rgba(18,20,30,.72);}
.ap-skill-card img{width:56px;height:56px;object-fit:contain;border-radius:14px;background:rgba(255,255,255,.04);padding:8px;}
.ap-skill-card--passive img{width:64px;height:64px;padding:10px;background:rgba(240,196,107,.12);}
.ap-skill-name{font-weight:700;margin:0 0 6px;color:#fff;}
.ap-skill-desc{margin:0;color:rgba(255,255,255,.82);line-height:1.5;}
.ap-skill-sp{position:absolute;top:12px;right:12px;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#140f08;background:#f0c46b;padding:4px 8px;border-radius:999px;}
@media (max-width: 900px){.ap-hero-skills-grid--base{grid-template-columns:1fr;}}
.ap-shop-toolbar{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;}
.ap-filter-chip{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;padding:.55rem .85rem;border-radius:999px;cursor:pointer;font-size:.88rem;line-height:1;}
.ap-filter-chip.is-active{background:#f0c46b;color:#140f08;border-color:#f0c46b;}
.ap-shop-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;align-items:stretch;}
.ap-shop-card{display:grid;grid-template-columns:56px 1fr;gap:10px;align-items:start;padding:12px;border-radius:16px;background:rgba(18,20,30,.72);border:1px solid rgba(255,255,255,.08);height:100%;}
.ap-shop-thumb,.ap-obj-pop-thumb{width:56px;height:56px;object-fit:contain;border-radius:12px;background:rgba(255,255,255,.04);padding:6px;border:1px solid rgba(255,255,255,.08);}
.ap-shop-meta{font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;opacity:.78;}
.ap-shop-price{font-weight:700;color:#f0c46b;font-size:.9rem;}
.ap-shop-card .ap-shop-name{font-size:.96rem;line-height:1.25;margin:0 0 4px;color:#fff;}
.ap-shop-card .ap-shop-desc{font-size:.84rem;line-height:1.4;color:rgba(255,255,255,.78);margin:0;}
.ap-shop-card .ap-shop-body{display:grid;gap:4px;min-width:0;}
@media (max-width:640px){.ap-shop-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.ap-shop-card{grid-template-columns:48px 1fr;padding:10px;}.ap-shop-thumb{width:48px;height:48px;padding:5px;}}
</style>




<section class="ap-section ap-cta" style="background-image: linear-gradient(rgba(7, 10, 18, 0.72), rgba(7, 10, 18, 0.88)), url('<?php echo esc_url($tdir.'/game/img/map/trone_dragon_board.webp'); ?>'); background-size: cover; background-position: center; background-repeat: no-repeat;">
  <div class="ap-cta-bg" aria-hidden="true"></div>
  <div class="ap-container">
    <div class="ap-cta-content ap-reveal">
      <h2 class="ap-cta-title"><?php echo $lbl_awaits; ?></h2>
      <p class="ap-cta-sub"><?php echo $lbl_cta_sub; ?></p>
      <div class="ap-cta-actions">
        <a href="<?php echo esc_url($play_url); ?>" class="ap-btn ap-btn--primary">
          <?php echo ($lang === 'fr') ? 'Lancez-vous' : 'Start Your Journey'; ?>
        </a>
      </div>
    </div>
  </div>
</section>










<?php get_footer(); ?>