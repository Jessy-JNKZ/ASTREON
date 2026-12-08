/* Safari / itch.io viewport fix
   Keeps the game height aligned with the real visible viewport on Safari/macOS/iOS
   and exposes --app-height / --visual-viewport-height for CSS fallback rules. */
(function setupSafariViewportFix() {
  const ua = navigator.userAgent || "";
  const isSafari = /^((?!chrome|android|crios|fxios|edgios).)*safari/i.test(ua);
  const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || ua);

  if (isSafari || isApple) {
    document.documentElement.classList.add("safari-viewport-fix");
  }

  function updateViewportVars() {
    const viewport = window.visualViewport;
    const height = Math.round(viewport && viewport.height ? viewport.height : window.innerHeight);
    const width = Math.round(viewport && viewport.width ? viewport.width : window.innerWidth);

    document.documentElement.style.setProperty("--app-height", `${height}px`);
    document.documentElement.style.setProperty("--visual-viewport-height", `${height}px`);
    document.documentElement.style.setProperty("--visual-viewport-width", `${width}px`);
  }

  let viewportUpdateRaf = 0;
  function scheduleViewportUpdate(delay = 0) {
    if (delay > 0) {
      window.setTimeout(scheduleViewportUpdate, delay);
      return;
    }
    if (viewportUpdateRaf) return;
    viewportUpdateRaf = window.requestAnimationFrame(() => {
      viewportUpdateRaf = 0;
      updateViewportVars();
    });
  }

  updateViewportVars();
  window.addEventListener("resize", scheduleViewportUpdate, { passive: true });
  window.addEventListener("orientationchange", () => scheduleViewportUpdate(250), { passive: true });

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleViewportUpdate, { passive: true });
    window.visualViewport.addEventListener("scroll", scheduleViewportUpdate, { passive: true });
  }
})();



/* Desktop auto scale
   Simulates a safe browser zoom-out on small PC screens while leaving mobile layout untouched. */
(function setupDesktopAutoScale() {
  const MIN_DESKTOP_SCALE = 0.75;
  const DESIGN_WIDTH = 1440;
  const DESIGN_HEIGHT = 1024;

  function isMobileLike() {
    return window.matchMedia && (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 899px)').matches
    );
  }

  function updateDesktopScale() {
    const gameScreenActive = document.getElementById('gameScreen')?.classList.contains('screen-active');

    // Pas de scale global pendant les combats : la grille utilise des mesures réelles
    // pour les cases, les FX et les interactions. Un transform global crée des zones vides.
    if (isMobileLike() || gameScreenActive) {
      document.documentElement.classList.remove('desktop-auto-scale');
      document.documentElement.style.setProperty('--desktop-ui-scale', '1');
      return;
    }

    const viewport = window.visualViewport;
    const width = viewport && viewport.width ? viewport.width : window.innerWidth;
    const height = viewport && viewport.height ? viewport.height : window.innerHeight;
    const rawScale = Math.min(1, width / DESIGN_WIDTH, height / DESIGN_HEIGHT);
    const scale = Math.max(MIN_DESKTOP_SCALE, Math.min(1, rawScale));

    document.documentElement.classList.toggle('desktop-auto-scale', scale < 0.999);
    document.documentElement.style.setProperty('--desktop-ui-scale', scale.toFixed(3));
  }

  window.updateDesktopAutoScale = updateDesktopScale;

  let desktopScaleRaf = 0;
  function scheduleDesktopScaleUpdate(delay = 0) {
    if (delay > 0) {
      window.setTimeout(scheduleDesktopScaleUpdate, delay);
      return;
    }
    if (desktopScaleRaf) return;
    desktopScaleRaf = window.requestAnimationFrame(() => {
      desktopScaleRaf = 0;
      updateDesktopScale();
    });
  }

  updateDesktopScale();
  window.addEventListener('resize', scheduleDesktopScaleUpdate, { passive: true });
  window.addEventListener('orientationchange', () => scheduleDesktopScaleUpdate(150), { passive: true });

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', scheduleDesktopScaleUpdate, { passive: true });
  }
})();

/* Mobile combat performance mode
   Reduces non-essential skill/item VFX on phones while preserving gameplay and desktop visuals. */
(function setupMobileCombatPerformanceMode() {
  function isMobilePerfDevice() {
    return !!(
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      window.innerWidth <= 760
    );
  }

  function updateMobilePerfClass() {
    document.documentElement.classList.toggle('mobile-combat-lite', isMobilePerfDevice());
  }

  window.isMobileCombatLite = isMobilePerfDevice;
  updateMobilePerfClass();
  window.addEventListener('resize', updateMobilePerfClass, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(updateMobilePerfClass, 150), { passive: true });
})();

const LANGUAGE_KEY = "astreon_language_v1";

function updateLanguageLogo(lang) {
  const logoPath = lang === "en" ? "/wp-content/themes/astreon-theme/game/img/logoen.webp" : "/wp-content/themes/astreon-theme/game/img/logofr.webp";

  document.documentElement.style.setProperty("--brand-logo-url", `url("${logoPath}")`);

  const logo = document.getElementById("dynamicLogo");
  if (logo) {
    logo.src = logoPath;
  }

  const titleLogo = document.getElementById("mainMenuTitle");
  if (titleLogo) {
    titleLogo.setAttribute("aria-label", lang === "en" ? "Astreon" : "Astréon");
  }

  const favicon = document.getElementById("dynamicFavicon");
  if (favicon) {
    favicon.href = logoPath;
  }
}


const I18N = {
  fr: {
storyKicker: "Chroniques d’Astréon",
storyTitle: "Le Royaume Brisé",
skip: "Passer",
continueAdventure: "Commencer l’aventure",
battleIntroTitle: "Affrontement",
next: "Suivant",
startFight: "Commencer le combat",

storyLore: `Avant la chute, Astréon était un royaume vivant au rythme des runes.

Les grandes cités, les sanctuaires et même les routes sacrées tiraient leur pouvoir du Cœur-Rune, une relique ancienne enfouie sous le royaume.

Le Cœur-Rune n’était pas une arme.
Il était l’équilibre même d’Astréon.

Ses pulsations alimentaient les sceaux qui contenaient les failles du monde, repoussaient les créatures des profondeurs et maintenaient l’harmonie entre les éléments.

Pour protéger ce pouvoir, un ordre fut créé :
les Veilleurs du Sceau.

Des gardiens capables de manier les runes sacrées et de surveiller les anciens verrous dispersés à travers le royaume.

Pendant des siècles, la paix dura.

Puis vint la Nuit de Verre.

Le ciel se fissura comme du crystal.
Une lumière blanche traversa Astréon.
Les sceaux explosèrent les uns après les autres.

Et le Cœur-Rune se tut.

Sans son pouvoir, les runes devinrent instables.
Les terres furent corrompues.
Les mers changèrent de couleur.
Les forêts se mirent à murmurer.
Et les anciens gardiens sombrèrent dans la folie.

Ceux qui protégeaient le royaume devinrent les geôliers de ses ruines.

Depuis cette nuit, Astréon agonise.

Les routes sont brisées.
Les survivants vivent cachés derrière des murs de pierre et de cendres.
Et dans les profondeurs du royaume, quelque chose continue de grandir autour du Cœur-Rune mourant.

Tu incarnes un Porte-Rune,
l’un des derniers héritiers capables de réactiver les sceaux anciens.

Guidé par les derniers Veilleurs encore lucides, tu devras traverser les régions corrompues d’Astréon, affronter les gardiens déchus et retrouver les fragments runiques dispersés après la catastrophe.

Chaque gardien vaincu libérera une partie du royaume.
Chaque sceau restauré ralentira la corruption.
Et chaque fragment retrouvé rapprochera Astréon de son dernier espoir.

Car si le Cœur-Rune s’éteint définitivement…

Astréon disparaîtra avec lui.

Ta campagne commence maintenant.`,

    menuKicker: "Puzzle RPG tactique",
    start: "Commencer",
    options: "Option",
    music: "Musiques",
    voices: "Voix",
    codex: "CODEX",
    credits: "CRÉDITS",
    achievements: "Succès",
    achievementsKicker: "Profil global",
    achievementsDescription: "Les succès sont partagés entre toutes les sauvegardes.",

    shop: "Boutique",
    shopVendorTitle: "Vendeur véreux",
    shopVendorText: "Bienvenue dans mon humble boutique",
    enterShopBtn: "Entrer",
    equipment: "Équipement",
    skills: "Compétences",
    map: "Carte",

    language: "Langue",
    sfx: "SFX",
    optionsTitle: "Options",
    optionsDescription: "Ajuste les volumes, les graphismes et les aides visuelles depuis une interface plus lisible.",
    performanceProfile: "Graphismes",
    performanceProfilePerformance: "Performance",
    performanceProfileBalanced: "Équilibré",
    performanceProfileQuality: "Qualité",
    hoverPopups: "Popups",
    hoverPopupsOn: "ON",
    hoverPopupsOff: "OFF",
    close: "Fermer",

    openShop: "Ouvrir la boutique",
    openEquipment: "Ouvrir l'inventaire et l'équipement",
    openSkills: "Ouvrir les compétences",
    backToMap: "Retourner à la carte",
    quitBattle: "Quitter",
    quitBattleTitle: "Quitter le combat",
    quitBattleMessage: "Êtes-vous sûr de vouloir quitter le combat ?",
    quitBattleYes: "Oui",
    quitBattleNo: "Non",
    openHelp: "Ouvrir l’aide",
    openOptions: "Ouvrir les options",
    enemyPhrases: "Chuchotement",
    enemyPhrasesOn: "ON",
    enemyPhrasesOff: "OFF",
    fullscreen: "Passer en plein écran",

    fire: "Feu",
    water: "Eau",
    nature: "Nature",
    electric: "Foudre",
    skull: "Crâne",
    gold: "Or",

    player: "Joueur",
    enemy: "Ennemi",
    journal: "Journal",
    hp: "PV",

          creditsTitle: "CRÉDITS",
creditsSubtitle: "Rune Siege — Projet indépendant",

creditsDesign: "Game Design",
creditsProgramming: "Programmation",
creditsArt: "Direction artistique",
creditsMusic: "Musiques & audio",
creditsWriting: "Écriture & univers",
creditsSpecialThanks: "Remerciements",

creditsDesignValue: "Daryziel",
creditsProgrammingValue: "Daryziel",
creditsArtValue: "Daryziel",
creditsMusicValue: "Compositeurs libres / créations originales",
creditsWritingValue: "Daryziel",
creditsSpecialThanksValue: "Merci à tous les joueurs et testeurs.",

closeCredits: "Fermer",

trueCreditsKicker: "Projet indépendant",
trueCreditsTitle: "Crédits & remerciements",
trueCreditsIntro1: "Merci d’avoir joué à Astreon - Le Cœur-Rune et la Nuit de Verre.",
trueCreditsIntro2: "Ce jeu a été entièrement créé de manière indépendante, avec passion, patience et énormément de travail.",
trueCreditsIntro3: "Développement, musiques, univers, équilibrage, interface… chaque partie du projet a été réalisée en solo.",
trueCreditsCreationTitle: "Création",
trueCreditsCreatedBy: "Créé par : Jessy JONKISZ",
trueCreditsCreationText: "Game design, programmation, direction artistique, écriture, musiques originales, sound design, interface et équilibrage réalisés indépendamment.",
trueCreditsThanksTitle: "Remerciements",
trueCreditsThanksText1: "Merci à toutes les personnes qui ont pris le temps de jouer, de tester le jeu, de partager un avis ou simplement d’encourager le projet.",
trueCreditsThanksText2: "Chaque retour, chaque message et chaque session de jeu a réellement aidé ce projet indépendant à avancer.",
trueCreditsPlayersTitle: "Aux joueurs",
trueCreditsPlayersText1: "Merci d’avoir exploré cet univers et d’avoir donné une place à cette aventure indépendante.",
trueCreditsPlayersText2: "Sans vous, ce projet resterait seulement une idée. Merci sincèrement pour votre soutien.",
trueCreditsOutro: "À bientôt pour une prochaine aventure.",

helpKicker: "Guide complet",
helpTitle: "Comment jouer",
helpSubtitle: "Maîtrise le plateau, prépare tes chaînes, exploite les runes spéciales et utilise ton mana au bon moment.",

helpGoalTitle: "Objectif du combat",
helpGoalText: "Réduis les PV de l’ennemi à <strong>0</strong> avant qu’il ne fasse tomber les tiens. Si tes PV atteignent 0, le combat est perdu.",

helpBoardTitle: "Plateau",
helpBoardText1: "Échange 2 blocs adjacents uniquement si le déplacement crée une ligne de <strong>3 symboles identiques ou plus</strong>.",
helpBoardText2: "Un échange invalide est automatiquement annulé.",

helpChainsTitle: "Chaînes",
helpChainsText1: "Après un match, les blocs disparaissent, ceux du dessus tombent et de nouveaux blocs arrivent.",
helpChainsText2: "Si un nouvel alignement apparaît, il est résolu en cascade.",

helpBonusTurnTitle: "Tour bonus",
helpBonusTurnText1: "Un alignement de <strong>4 blocs ou plus</strong> accorde un tour bonus.",
helpBonusTurnText2: "C’est l’une des meilleures façons d’enchaîner sans laisser jouer l’ennemi.",

helpSkullsTitle: "Skulls",
helpSkullsText1: "Les têtes de mort infligent directement des dégâts à la cible.",
helpSkullsText2: "Plus le groupe est grand, plus les dégâts sont élevés.",

helpSpecialRunesTitle: "Runes spéciales",
helpSpecialRunesText: "Les grands alignements peuvent créer des runes spéciales. Elles restent sur le plateau et déclenchent un effet puissant lorsqu’elles sont détruites dans un match ou par une autre explosion.",

helpExplosiveRuneTitle: "Rune explosive",
helpExplosiveRuneText1: "Créée avec un alignement de <strong>4 blocs</strong>.",
helpExplosiveRuneText2: "Quand elle est détruite, elle détruit <strong>toute sa ligne et sa colonne</strong>.",

helpMajorRuneTitle: "Rune majeure",
helpMajorRuneText1: "Créée avec un alignement de <strong>5 blocs ou plus</strong>.",
helpMajorRuneText2: "Quand elle est détruite, elle détruit <strong>toutes les runes du même type</strong>.",

helpUnstableRuneTitle: "Rune instable",
helpUnstableRuneText1: "Elle peut apparaître naturellement sur le plateau après certaines chutes.",
helpUnstableRuneText2: "Elle change régulièrement de nature et détruit les <strong>8 cases autour d’elle</strong> lorsqu’elle est détruite.",

helpShardRuneTitle: "Rune d’éclat",
helpShardRuneText1: "Créée par un alignement en <strong>T</strong>, en <strong>L</strong> ou en <strong>+</strong>.",
helpShardRuneText2: "Quand elle est détruite, elle brise les <strong>4 cases orthogonales proches</strong>.",

helpSealedSkullPouchTitle: "Bourse-crâne scellée",
helpSealedSkullPouchText1: "Elle peut apparaître naturellement sur le plateau dans certaines conditions.",
helpSealedSkullPouchText2: "Elle se détruit uniquement dans une ligne de <strong>4 blocs ou plus</strong> avec n’importe quel élément, puis ajoute la bourse à l’inventaire et donne les 3 autres manas.",

helpChainReactionTitle: "Réactions en chaîne",
helpChainReactionText1: "Une rune spéciale peut en déclencher une autre.",
helpChainReactionText2: "Bien placées, elles peuvent nettoyer une grande partie du plateau et générer beaucoup de mana, d’XP ou de dégâts.",

helpXpTitle: "XP, niveaux & build",
helpXpText1: "Chaque match te fait gagner de l’<strong>XP</strong>. Les blocs élémentaires donnent de l’expérience, l’or en donne un peu moins, et les <strong>skulls</strong> en donnent davantage.",
helpXpText2: "Les grands matchs sont particulièrement importants : un alignement de <strong>4 blocs</strong> donne un bonus d’XP, et un alignement de <strong>5 blocs ou plus</strong> donne un bonus encore plus fort.",
helpXpText3: "En gagnant assez d’XP, ton héros monte de niveau, jusqu’au <strong>niveau 50</strong>. Chaque niveau gagné donne <strong>1 point de compétence</strong>.",
helpXpText4: "Ces points servent à débloquer de nouvelles compétences propres à ton héros. Certaines coûtent peu de points, d’autres demandent plus d’investissement mais sont beaucoup plus puissantes.",
helpXpText5: "Tu ne peux équiper que <strong>3 compétences actives</strong> à la fois. Pense donc ton build selon ton style : dégâts directs, contrôle, soin, barrière, génération de mana ou transformation du plateau.",

helpManaTitle: "Mana & compétences en combat",
helpManaText1: "Les blocs <strong>Feu</strong>, <strong>Eau</strong>, <strong>Nature</strong> et <strong>Électrique</strong> donnent du mana de leur élément. Ce mana sert à lancer les compétences équipées de ton héros.",
helpManaText2: "Chaque héros possède ses propres affinités : selon le personnage, certains éléments rapportent plus ou moins de mana. Certains passifs peuvent aussi ajouter du mana bonus.",
helpManaText3: "Les compétences peuvent infliger des dégâts, soigner, donner de la barrière, appliquer un contrôle, renforcer les skulls ou transformer le plateau.",

helpElementsTitle: "Éléments & faiblesses",
helpWeaknessText: "<strong>Faiblesse touchée :</strong> +50 % dégâts.",
helpResistanceText: "<strong>Élément résisté :</strong> -25 % dégâts.",
helpElementsAdvice: "Choisis tes compétences selon la faiblesse de la cible : frapper le bon élément peut changer l’issue d’un combat.",

helpBarrierTitle: "Barrière",
helpBarrierText1: "La barrière absorbe les dégâts avant les PV.",
helpBarrierText2: "Tant qu’elle est active, une partie ou la totalité des dégâts est bloquée.",

helpStatusTitle: "Statuts",
helpStatusText1: "<strong>Brûlure</strong> et <strong>Poison</strong> infligent des dégâts dans le temps.",
helpStatusText2: "<strong>Stun</strong> fait perdre une action. Certains bonus renforcent les skulls ou réduisent les dégâts reçus.",

helpTurnsTitle: "Tours",
helpTurnsText1: "Après ton action, le tour passe à l’ennemi, sauf si tu gagnes un tour bonus.",
helpTurnsText2: "L’ennemi peut aussi utiliser ses compétences et jouer sur le plateau.",

helpProgressionTitle: "Progression",
helpProgressionText1: "Les niveaux de campagne se débloquent dans l’ordre après chaque victoire.",
helpProgressionText2: "Ton héros conserve son or, son inventaire, son niveau, son XP et ses compétences débloquées.",

helpShopTitle: "Or, boutique & inventaire",
helpShopText1: "Les pièces gagnées pendant les combats ajoutent de l’or à ta sauvegarde. Sur la carte, cet or sert à acheter des potions, objets et amulettes.",
helpShopText2: "L’inventaire est limité à <strong>3 objets au total</strong>. Les potions sont utilisées manuellement en combat, tandis que les amulettes donnent surtout des effets passifs.",

helpTipTitle: "Conseil tactique",
helpTipText: "Ne joue pas seulement le premier match disponible. Prépare des chaînes, vise les éléments utiles à ton héros, exploite les runes spéciales et garde assez de mana pour lancer une compétence au bon moment.",

miniGuideObjective: "<strong>Objectif :</strong> réduis les PV ennemis à 0 avant qu’il ne fasse pareil.",
miniGuideMatch3: "<strong>Match-3 :</strong> échange 2 runes adjacentes pour créer une ligne de 3+ identiques.",
miniGuideChains: "<strong>Chaînes :</strong> les combos automatiques après un match déclenchent des réactions en cascade.",
miniGuideMana: "<strong>Mana :</strong> chaque rune élémentaire alimente les compétences de ton héros.",
miniGuideAffinity: "<strong>Affinités :</strong> certains héros gagnent plus de mana selon l’élément utilisé.",
miniGuideSkulls: "<strong>Crânes :</strong> infligent directement des dégâts — plus tu en relies, plus ça frappe fort.",
miniGuideBonus: "<strong>4+ runes :</strong> donne un <strong>tour bonus</strong> → énorme pour enchaîner.",
miniGuideSkills: "<strong>Compétences :</strong> utilisent du mana pour attaquer, défendre ou contrôler.",
miniGuideTiming: "<strong>Timing :</strong> prépare tes coups à l’avance plutôt que jouer au hasard.",
miniGuideTip: "<strong>Conseil :</strong> vise les setups de combos plutôt que les petits matchs.",

quickGuide: "Guide rapide",

saveSlotsTitle: "Choisir une sauvegarde",
saveSlotsHint: "Sélectionne l’un des 4 emplacements. Une sauvegarde vide ouvre la création de personnage. Une sauvegarde existante charge directement la campagne.",
characterTitle: "Création du personnage",
characterHint: "Choisis le héros associé à cette sauvegarde.",
confirmCharacter: "Valider le personnage",
mapTitle: "Carte des niveaux",

next: "Suivant",

lootboxTitle: "Serrure runique",
lootboxDescription: "Suis le tracé lumineux : déplace la rune sur chaque point du symbole pour ouvrir le coffre.",
lootboxProgressTitle: "Symbole runique",
lootboxChoicesTitle: "Tracer le symbole",
lootboxUnlock: "Déverrouiller",

codexKicker: "Archives d’Astron",
codexDescription: "Consulte les héros, les monstres et les niveaux du royaume.",

heroes: "Héros",
monsters: "Monstres",
levels: "Niveaux",

heroLoreKicker: "Archive du Porte-Rune",
heroLoreTitle: "Lore du héros",

musicLibrary: "Bibliothèque musicale",
noMusicPlaying: "Aucune musique en lecture.",

inventoryEquipment: "Inventaire & équipement",
equipmentDescription: "Équipe tes objets passifs et prépare tes 3 consommables de combat.",

ownedItems: "Objets possédés",
equipment: "Équipement",

slotEarring: "Boucle oreille",
slotNecklace: "Collier",

slotRingLeft: "Bague G",
slotRingRight: "Bague D",

slotWeaponLeft: "Arme G",
slotWeaponRight: "Arme D",

slotRune: "Rune",

slotConsumable1: "Consommable 1",
slotConsumable2: "Consommable 2",
slotConsumable3: "Consommable 3",

shopDescription: "Achète, trie et revends tes objets. Les consommables sont illimités, les passifs sont uniques.",
resources: "Ressources",
shopItemsTitle: "Objets en vente",
inventory: "Inventaire",

skillsSubtitle: "Débloque et équipe jusqu’à 3 compétences.",
skillsPassiveTitle: "Passif du héros",
skillsPassiveFallback: "Aucun passif disponible.",

noDescriptionAvailable: "Aucune description disponible.",
unknown: "Inconnu",

attack: "Attaque",
weakTo: "Faible à",
strongAgainst: "Fort à",
barrier: "Barrière",

codexName: "Nom",
codexAge: "Âge",
codexTitle: "Titre",
codexYearsOld: "ans",
codexStory: "Histoire",
codexDarkFragment: "Fragment obscur",
codexCombatProfile: "Profil de combat",


shopTabShop: "Boutique",
shopTabInventory: "Inventaire",
shopTabPromos: "Promos",
shopTabAlteredRarity: "Raretés altérées",
equipmentTabGear: "Équipement",
equipmentTabInventory: "Inventaire",
category_all: "Tous",
category_consumables: "Consommables",
category_spells: "Sorts",
category_earrings: "Boucles d’oreilles",
category_necklaces: "Colliers",
category_rings: "Bagues",
category_weapons: "Armes",
category_runes: "Runes",
category_lootboxes: "Coffres",
inventoryCount: "Inventaire",
itemPlural: "objet(s)",
emptyCategory: "Aucun objet dans cette catégorie.",
noEquippedConsumable: "Aucun consommable équipé",
use: "Utiliser",
open: "Ouvrir",
equip: "Équiper",
slot: "slot",
leftRing: "bague G",
rightRing: "bague D",
leftWeapon: "arme G",
rightWeapon: "arme D",
price: "Prix",
buy: "Acheter",
unavailable: "Indisponible",
limitReached: "Limite atteinte",
tagPotion: "potion",
tagHeal: "soin",
tagConsumable: "consommable",
tagMana: "mana",
tagLightning: "foudre",
tagFire: "feu",
tagWater: "eau",
tagNature: "nature",
tagDragon: "dragon",
tagPoison: "poison",
tagScroll: "parchemin",
tagEarring: "boucle d’oreilles",
tagSkull: "crâne",
tagPassive: "passif",
tagSun: "soleil",
tagMoon: "lune",
tagNecklace: "collier",
tagAmulet: "amulette",
tagMirror: "miroir",
tagBlood: "sang",
tagRing: "bague",
tagAmethyst: "améthyste",
tagEmerald: "émeraude",
tagGold: "or",
tagRuby: "rubis",
tagSapphire: "saphir",
tagSpell: "sort",
tagGrimoire: "grimoire",
tagShadow: "ombre",
tagTactic: "tactique",
tagArcane: "arcane",
tagRune: "rune",
tagRare: "rare",
tagWeapon: "arme",
tagDagger: "dague",
tagAssassin: "assassin",
tagTotem: "totem",
tagFang: "croc",
tagCurse: "malédiction",
tagDoll: "poupée",
tagChest: "coffre",
tagLootbox: "lootbox",
tagReward: "récompense",

emptyInventory: "Aucun objet dans l’inventaire.",
shopSellSelectionSummary: "{count} sélectionné{plural} • {total} {gold}",
shopSellSelectItems: "Sélectionne des objets à vendre",
shopSellSelectionButton: "Vendre la sélection",
shopSellButton: "Vendre",
equipped: "Équipé",
sellFor: "Revendre pour",
resale: "Revente",
manaCost: "Coût",
skillPointCost: "Prix",
skillPointAbbrev: "PC",
skillEquipped: "Équipée",
skillUnlocked: "Débloquée",
skillLocked: "Verrouillée",
level: "Niveau",
prepareExpedition: "Prépare ton expédition",
damage: "Dégâts",
truthFragments: "Fragments de vérité",

equippedItem: "Objet équipé",
sellEquippedTitle: "Objet équipé",
sellEquippedBody: "Cet objet est actuellement équipé. Déséquipez-le d'abord avant de le vendre.",
sellEquippedBtn: "Compris",

// --- Logs de combat ---
logBase: "Base",
logAffinity: "Affinité neutre",
logWeakness: "Faiblesse touchée",
logResistance: "Résistance élémentaire",
logBurningBonus: "ennemi brûlé",
logDmgReduction: "Réduction dégâts",
logWardActive: "Protection active ÷2",
logBarrierAbsorbed: "Barrière absorbée",
logDamageDealt: "Dégâts infligés",
logDmgOnTarget: "Dégâts sur",
logSuffersBurn: "Subit Brûlure",
logSuffersPoison: "Subit Poison",
logTurnsLeft: "encore",
logLastTurn: "dernier tour",
logHpUnit: "PV",
logStartPassives: "Passifs de début de tour",
logTotalBeforeAffinity: "Total avant affinité",
logEquipped: "équipé",
},

  en: {

storyKicker: "Chronicles of Astreon",
storyTitle: "The Broken Kingdom",
skip: "Skip",
continueAdventure: "Begin the Adventure",
battleIntroTitle: "Encounter",
next: "Next",
startFight: "Start Battle",

storyLore: `Before the fall, Astreon was a kingdom that lived by the rhythm of the runes.

The great cities, sanctuaries, and even the sacred roads drew their power from the Rune-Heart, an ancient relic buried beneath the kingdom.

The Rune-Heart was not a weapon.
It was the balance of Astreon itself.

Its pulses powered the seals that contained the cracks of the world, pushed back the creatures from the depths, and preserved harmony between the elements.

To protect this power, an order was created:
the Seal Watchers.

Guardians able to wield sacred runes and watch over the ancient locks scattered across the kingdom.

For centuries, peace endured.

Then came the Night of Glass.

The sky cracked like crystal.
A white light crossed Astreon.
The seals shattered one after another.

And the Rune-Heart fell silent.

Without its power, the runes became unstable.
The lands were corrupted.
The seas changed color.
The forests began to whisper.
And the ancient guardians sank into madness.

Those who once protected the kingdom became the jailers of its ruins.

Since that night, Astreon has been dying.

The roads are broken.
The survivors hide behind walls of stone and ash.
And deep beneath the kingdom, something continues to grow around the dying Rune-Heart.

You are a Rune-Bearer,
one of the last heirs capable of reactivating the ancient seals.

Guided by the last Watchers who remain lucid, you must cross the corrupted regions of Astreon, face the fallen guardians, and recover the rune fragments scattered after the catastrophe.

Each guardian defeated will free part of the kingdom.
Each seal restored will slow the corruption.
And each fragment recovered will bring Astreon closer to its final hope.

Because if the Rune-Heart dies completely…

Astreon will vanish with it.

Your campaign begins now.`,

    menuKicker: "Tactical Puzzle RPG",
    start: "Start",
    options: "Options",
    music: "Music",
    voices: "Voix",
    codex: "CODEX",
    credits: "CREDITS",
    achievements: "Achievements",
    achievementsKicker: "Global Profile",
    achievementsDescription: "Achievements are shared across all save files.",

    shop: "Shop",
    shopVendorTitle: "Shady Vendor",
    shopVendorText: "Welcome to my humble shop",
    enterShopBtn: "Enter",
    equipment: "Equipment",
    skills: "Skills",
    map: "Map",

    language: "Language",
    sfx: "SFX",
    optionsTitle: "Options",
    optionsDescription: "Adjust volume, graphics quality, and visual helpers from a cleaner control panel.",
    performanceProfile: "Graphics",
    performanceProfilePerformance: "Performance",
    performanceProfileBalanced: "Balanced",
    performanceProfileQuality: "Quality",
    hoverPopups: "Popups",
    hoverPopupsOn: "ON",
    hoverPopupsOff: "OFF",
    close: "Close",

    openShop: "Open shop",
    openEquipment: "Open inventory and equipment",
    openSkills: "Open skills",
    backToMap: "Return to map",
    quitBattle: "Quit",
    quitBattleTitle: "Quit battle",
    quitBattleMessage: "Are you sure you want to quit the battle?",
    quitBattleYes: "Yes",
    quitBattleNo: "No",
    openHelp: "Open help",
    openOptions: "Open options",
    enemyPhrases: "Whispers",
    enemyPhrasesOn: "ON",
    enemyPhrasesOff: "OFF",
    fullscreen: "Enter fullscreen",

    fire: "Fire",
    water: "Water",
    nature: "Nature",
    electric: "Lightning",
    skull: "Skull",
    gold: "Gold",

    player: "Player",
    enemy: "Enemy",
    journal: "Log",
    hp: "HP",

    creditsTitle: "CREDITS",
creditsSubtitle: "Rune Siege — Indie Project",

creditsDesign: "Game Design",
creditsProgramming: "Programming",
creditsArt: "Art Direction",
creditsMusic: "Music & Audio",
creditsWriting: "Writing & Lore",
creditsSpecialThanks: "Special Thanks",

creditsDesignValue: "Daryziel",
creditsProgrammingValue: "Daryziel",
creditsArtValue: "Daryziel",
creditsMusicValue: "Free composers / original creations",
creditsWritingValue: "Daryziel",
creditsSpecialThanksValue: "Thanks to all players and testers.",

closeCredits: "Close",

trueCreditsKicker: "Independent Project",
trueCreditsTitle: "Credits & Thanks",
trueCreditsIntro1: "Thank you for playing Astreon - The Rune-Heart and the Night of Glass.",
trueCreditsIntro2: "This game is an independent project, created with a lot of time, experimentation… and above all, passion.",
trueCreditsIntro3: "Whether you played for a few minutes or went much further, it means a lot.",
trueCreditsCreationTitle: "Creation",
trueCreditsCreatedBy: "Developed by: Jessy JONKISZ",
trueCreditsCreationText: "Game design, programming, art direction, balancing, and interface created solo.",
trueCreditsThanksTitle: "Thanks",
trueCreditsThanksText1: "Thank you to everyone who took the time to test, share feedback, report a bug, or simply launch the game.",
trueCreditsThanksText2: "Every piece of feedback, every playthrough, and every encouragement helped move the project forward.",
trueCreditsPlayersTitle: "To the Players",
trueCreditsPlayersText1: "Thank you for exploring this world, for trying, starting over, learning… and continuing.",
trueCreditsPlayersText2: "Thanks to you, this project truly exists.",
trueCreditsOutro: "Maybe we will meet again for another adventure.",

helpKicker: "Complete Guide",
helpTitle: "How to Play",
helpSubtitle: "Master the board, prepare your chains, exploit special runes, and use your mana wisely.",

helpGoalTitle: "Battle Objective",
helpGoalText: "Reduce the enemy’s HP to <strong>0</strong> before they defeat you. If your HP reaches 0, the battle is lost.",

helpBoardTitle: "Board",
helpBoardText1: "Swap 2 adjacent blocks only if the move creates a line of <strong>3 matching symbols or more</strong>.",
helpBoardText2: "Invalid swaps are automatically canceled.",

helpChainsTitle: "Chains",
helpChainsText1: "After a match, blocks disappear, upper blocks fall down, and new blocks appear.",
helpChainsText2: "If a new alignment appears, it resolves in a cascade.",

helpBonusTurnTitle: "Bonus Turn",
helpBonusTurnText1: "A match of <strong>4 blocks or more</strong> grants a bonus turn.",
helpBonusTurnText2: "It is one of the best ways to chain actions without letting the enemy play.",

helpSkullsTitle: "Skulls",
helpSkullsText1: "Skull tiles deal direct damage to the target.",
helpSkullsText2: "The larger the group, the higher the damage.",

helpSpecialRunesTitle: "Special Runes",
helpSpecialRunesText: "Large matches can create special runes. They remain on the board and unleash powerful effects when destroyed in a match or by another explosion.",

helpExplosiveRuneTitle: "Explosive Rune",
helpExplosiveRuneText1: "Created with a <strong>4-block match</strong>.",
helpExplosiveRuneText2: "When destroyed, it destroys <strong>its entire row and column</strong>.",

helpMajorRuneTitle: "Major Rune",
helpMajorRuneText1: "Created with a <strong>5-block match or more</strong>.",
helpMajorRuneText2: "When destroyed, it destroys <strong>all runes of the same type</strong>.",

helpUnstableRuneTitle: "Unstable Rune",
helpUnstableRuneText1: "It can naturally appear on the board after certain cascades.",
helpUnstableRuneText2: "It changes element regularly and destroys the <strong>8 surrounding tiles</strong> when destroyed.",

helpShardRuneTitle: "Shard Rune",
helpShardRuneText1: "Created by a <strong>T</strong>, <strong>L</strong>, or <strong>+</strong> shaped match.",
helpShardRuneText2: "When destroyed, it breaks the <strong>4 nearby orthogonal tiles</strong>.",

helpSealedSkullPouchTitle: "Sealed Skull Pouch",
helpSealedSkullPouchText1: "It can naturally appear on the board under certain conditions.",
helpSealedSkullPouchText2: "It is destroyed only in a line of <strong>4 blocks or more</strong> with any element, then adds the pouch to the inventory and grants the 3 other mana types.",

helpChainReactionTitle: "Chain Reactions",
helpChainReactionText1: "A special rune can trigger another one.",
helpChainReactionText2: "Well-placed runes can clear huge portions of the board and generate massive mana, XP, or damage.",

helpXpTitle: "XP, Levels & Builds",
helpXpText1: "Every match grants <strong>XP</strong>. Elemental blocks provide experience, gold gives slightly less, and <strong>skulls</strong> grant more.",
helpXpText2: "Large matches are especially important: a <strong>4-block match</strong> grants bonus XP, and a <strong>5-block match or more</strong> grants an even larger bonus.",
helpXpText3: "By gaining enough XP, your hero levels up to <strong>level 50</strong>. Each level grants <strong>1 skill point</strong>.",
helpXpText4: "Skill points unlock new abilities unique to your hero. Some cost only a few points, while others require heavier investment but are far more powerful.",
helpXpText5: "You can equip only <strong>3 active skills</strong> at a time. Build your loadout around your preferred playstyle: direct damage, control, healing, barriers, mana generation, or board manipulation.",

helpManaTitle: "Mana & Combat Skills",
helpManaText1: "<strong>Fire</strong>, <strong>Water</strong>, <strong>Nature</strong>, and <strong>Electric</strong> blocks generate mana of their element. Mana is used to cast your hero’s equipped skills.",
helpManaText2: "Each hero has unique affinities: depending on the character, some elements generate more or less mana. Some passives can also grant bonus mana.",
helpManaText3: "Skills can deal damage, heal, provide barriers, apply control effects, strengthen skulls, or transform the board.",

helpElementsTitle: "Elements & Weaknesses",
helpWeaknessText: "<strong>Weakness hit:</strong> +50% damage.",
helpResistanceText: "<strong>Resisted element:</strong> -25% damage.",
helpElementsAdvice: "Choose your skills according to enemy weaknesses: striking with the right element can completely change a battle.",

helpBarrierTitle: "Barrier",
helpBarrierText1: "Barrier absorbs damage before HP.",
helpBarrierText2: "While active, part or all incoming damage is blocked.",

helpStatusTitle: "Status Effects",
helpStatusText1: "<strong>Burn</strong> and <strong>Poison</strong> deal damage over time.",
helpStatusText2: "<strong>Stun</strong> removes an action. Some bonuses strengthen skulls or reduce incoming damage.",

helpTurnsTitle: "Turns",
helpTurnsText1: "After your action, the turn passes to the enemy unless you gain a bonus turn.",
helpTurnsText2: "Enemies can also use skills and manipulate the board.",

helpProgressionTitle: "Progression",
helpProgressionText1: "Campaign levels unlock in order after each victory.",
helpProgressionText2: "Your hero keeps gold, inventory, level, XP, and unlocked skills.",

helpShopTitle: "Gold, Shop & Inventory",
helpShopText1: "Coins earned during battles add gold to your save file. On the map, this gold is used to buy potions, items, and amulets.",
helpShopText2: "Inventory space is limited to <strong>3 total items</strong>. Potions are manually used during combat, while amulets mainly provide passive effects.",

helpTipTitle: "Tactical Advice",
helpTipText: "Don’t just play the first available match. Prepare chains, target elements useful to your hero, exploit special runes, and save enough mana to cast the right skill at the right moment.",

miniGuideObjective: "<strong>Objective:</strong> reduce enemy HP to 0 before they do the same to you.",
miniGuideMatch3: "<strong>Match-3:</strong> swap 2 adjacent runes to create a line of 3+ matching symbols.",
miniGuideChains: "<strong>Chains:</strong> automatic combos after a match trigger cascading reactions.",
miniGuideMana: "<strong>Mana:</strong> each elemental rune fuels your hero’s skills.",
miniGuideAffinity: "<strong>Affinities:</strong> some heroes gain more mana depending on the element used.",
miniGuideSkulls: "<strong>Skulls:</strong> deal direct damage — the larger the match, the stronger the hit.",
miniGuideBonus: "<strong>4+ runes:</strong> grants a <strong>bonus turn</strong> → extremely powerful for chaining.",
miniGuideSkills: "<strong>Skills:</strong> consume mana to attack, defend, or control.",
miniGuideTiming: "<strong>Timing:</strong> prepare your moves ahead instead of playing randomly.",
miniGuideTip: "<strong>Tip:</strong> aim for combo setups rather than small matches.",

quickGuide: "Quick Guide",

saveSlotsTitle: "Choose a Save",
saveSlotsHint: "Select one of the 4 slots. An empty save opens character creation. An existing save loads the campaign directly.",
characterTitle: "Character Creation",
characterHint: "Choose the hero linked to this save.",
confirmCharacter: "Confirm Character",
mapTitle: "Level Map",

next: "Next",

lootboxTitle: "Runic Lock",
lootboxDescription: "Follow the glowing path: move the rune through each point of the symbol to open the chest.",
lootboxProgressTitle: "Runic Symbol",
lootboxChoicesTitle: "Trace the Symbol",
lootboxUnlock: "Unlock",

codexKicker: "Archives of Astron",
codexDescription: "Browse the heroes, monsters, and regions of the kingdom.",

heroes: "Heroes",
monsters: "Monsters",
levels: "Levels",

heroLoreKicker: "Rune-Bearer Archive",
heroLoreTitle: "Hero Lore",

musicLibrary: "Music Library",
noMusicPlaying: "No music currently playing.",

inventoryEquipment: "Inventory & Equipment",
equipmentDescription: "Equip your passive items and prepare your 3 combat consumables.",

ownedItems: "Owned Items",
equipment: "Equipment",

slotEarring: "Earring",
slotNecklace: "Necklace",

slotRingLeft: "Left Ring",
slotRingRight: "Right Ring",

slotWeaponLeft: "Left Weapon",
slotWeaponRight: "Right Weapon",

slotRune: "Rune",

slotConsumable1: "Consumable 1",
slotConsumable2: "Consumable 2",
slotConsumable3: "Consumable 3",

shopDescription: "Buy, sort, and resell your items. Consumables are unlimited, passive items are unique.",
resources: "Resources",
shopItemsTitle: "Items for Sale",
inventory: "Inventory",

skillsSubtitle: "Unlock and equip up to 3 skills.",
skillsPassiveTitle: "Hero Passive",
skillsPassiveFallback: "No passive available.",

noDescriptionAvailable: "No description available.",
unknown: "Unknown",

attack: "Attack",
weakTo: "Weak to",
strongAgainst: "Strong against",
barrier: "Barrier",

codexName: "Name",
codexAge: "Age",
codexTitle: "Title",
codexYearsOld: "years old",
codexStory: "Story",
codexDarkFragment: "Dark Fragment",
codexCombatProfile: "Combat Profile",


shopTabShop: "Shop",
shopTabInventory: "Inventory",
shopTabPromos: "Deals",
shopTabAlteredRarity: "Altered rarity",
equipmentTabGear: "Equipment",
equipmentTabInventory: "Inventory",
category_all: "All",
category_consumables: "Consumables",
category_spells: "Spells",
category_earrings: "Earrings",
category_necklaces: "Necklaces",
category_rings: "Rings",
category_weapons: "Weapons",
category_runes: "Runes",
category_lootboxes: "Chests",
inventoryCount: "Inventory",
itemPlural: "item(s)",
emptyCategory: "No items in this category.",
noEquippedConsumable: "No consumable equipped",
use: "Use",
open: "Open",
equip: "Equip",
slot: "slot",
leftRing: "left ring",
rightRing: "right ring",
leftWeapon: "left weapon",
rightWeapon: "right weapon",
price: "Price",
buy: "Buy",
unavailable: "Unavailable",
limitReached: "Limit reached",
tagPotion: "potion",
tagHeal: "healing",
tagConsumable: "consumable",
tagMana: "mana",
tagLightning: "lightning",
tagFire: "fire",
tagWater: "water",
tagNature: "nature",
tagDragon: "dragon",
tagPoison: "poison",
tagScroll: "scroll",
tagEarring: "earring",
tagSkull: "skull",
tagPassive: "passive",
tagSun: "sun",
tagMoon: "moon",
tagNecklace: "necklace",
tagAmulet: "amulet",
tagMirror: "mirror",
tagBlood: "blood",
tagRing: "ring",
tagAmethyst: "amethyst",
tagEmerald: "emerald",
tagGold: "gold",
tagRuby: "ruby",
tagSapphire: "sapphire",
tagSpell: "spell",
tagGrimoire: "grimoire",
tagShadow: "shadow",
tagTactic: "tactic",
tagArcane: "arcane",
tagRune: "rune",
tagRare: "rare",
tagWeapon: "weapon",
tagDagger: "dagger",
tagAssassin: "assassin",
tagTotem: "totem",
tagFang: "fang",
tagCurse: "curse",
tagDoll: "doll",
tagChest: "chest",
tagLootbox: "lootbox",
tagReward: "reward",

emptyInventory: "No items in inventory.",
shopSellSelectionSummary: "{count} selected • {total} {gold}",
shopSellSelectItems: "Select items to sell",
shopSellSelectionButton: "Sell selection",
shopSellButton: "Sell",
equipped: "Equipped",
sellFor: "Sell for",
resale: "Resale",
manaCost: "Cost",
skillPointCost: "Price",
skillPointAbbrev: "SP",
skillEquipped: "Equipped",
skillUnlocked: "Unlocked",
skillLocked: "Locked",
level: "Level",
prepareExpedition: "Prepare your expedition",
damage: "Damage",
truthFragments: "Truth Fragments",

equippedItem: "Equipped Item",
sellEquippedTitle: "Equipped item",
sellEquippedBody: "This item is currently equipped. Unequip it first before selling it.",
sellEquippedBtn: "Got it",

// --- Combat logs ---
logBase: "Base",
logAffinity: "Neutral affinity",
logWeakness: "Weakness hit",
logResistance: "Elemental resistance",
logBurningBonus: "burning enemy",
logDmgReduction: "Damage reduction",
logWardActive: "Ward active ÷2",
logBarrierAbsorbed: "Barrier absorbed",
logDamageDealt: "Damage dealt",
logDmgOnTarget: "Damage on",
logSuffersBurn: "Suffers Burn",
logSuffersPoison: "Suffers Poison",
logTurnsLeft: "",
logLastTurn: "last turn",
logHpUnit: "HP",
logStartPassives: "Start-of-turn passives",
logTotalBeforeAffinity: "Total before affinity",
logEquipped: "equipped",
}

  
};

let currentLanguage = document.documentElement.dataset.lang || ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) || "fr";
console.info("[AstreonLang] bootstrap:init", {
  currentLanguage,
  documentLang: document.documentElement.lang || null,
  datasetLang: document.documentElement.dataset.lang || null,
  cookieLang: ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) || null
});
document.documentElement.lang = currentLanguage;
document.documentElement.dataset.lang = currentLanguage;
window.ASTREON_BRIDGE_BOOT = (window.AstreonBridge && typeof window.AstreonBridge.ensureLoaded === "function") ? window.AstreonBridge.ensureLoaded().then(function(){ return window.AstreonBridge.migrateFromBrowserStorage ? window.AstreonBridge.migrateFromBrowserStorage() : 0; }).then(function(){
  try {
    const bridged = window.AstreonBridge.getCachedItem(LANGUAGE_KEY);
    const cookieLang = ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) || null;
    console.info("[AstreonLang] bridge:loaded", { bridged, cookieLang, before: currentLanguage });
    if ((bridged === "fr" || bridged === "en") && !cookieLang) {
      currentLanguage = bridged;
      console.info("[AstreonLang] bridge:applied-fallback", { currentLanguage });
    }
  } catch(e){ console.warn("[AstreonLang] bridge:error", e); }
  document.documentElement.lang = currentLanguage;
  document.documentElement.dataset.lang = currentLanguage;
  console.info("[AstreonLang] bridge:finalized", { currentLanguage, documentLang: document.documentElement.lang, datasetLang: document.documentElement.dataset.lang });
  try { if (typeof applyLoadedAudioSettingsFromBridge === "function" && typeof state !== "undefined") applyLoadedAudioSettingsFromBridge(); } catch(e){}
}).catch(function(e){ console.error(e); }) : Promise.resolve();

function t(key) {
  return I18N[currentLanguage]?.[key] || I18N.fr[key] || key;
}

function localized(value) {
  if (!value) return "";

  if (typeof value === "string") {
    return value;
  }

  return value[currentLanguage] || value.fr || "";
}


function localizedRarityLabel(rarityKey = "common") {
  const rarity = rarityDef(rarityKey);
  return currentLanguage === "en" ? (rarity.enLabel || rarity.label || rarity.key) : (rarity.label || rarity.key);
}

function formatRarityLabel(rarityKey = "common") {
  const label = localizedRarityLabel(rarityKey);
  return label || rarityKey || "";
}

function categoryLabel(categoryKey = "all") {
  return t(`category_${categoryKey}`) || categoryKey;
}

const TAG_I18N_KEYS = {
  "potion": "tagPotion",
  "soin": "tagHeal",
  "consommable": "tagConsumable",
  "mana": "tagMana",
  "foudre": "tagLightning",
  "feu": "tagFire",
  "eau": "tagWater",
  "nature": "tagNature",
  "dragon": "tagDragon",
  "poison": "tagPoison",
  "parchemin": "tagScroll",
  "boucle d'oreilles": "tagEarring",
  "boucle d’oreilles": "tagEarring",
  "crâne": "tagSkull",
  "passif": "tagPassive",
  "soleil": "tagSun",
  "lune": "tagMoon",
  "collier": "tagNecklace",
  "amulette": "tagAmulet",
  "miroir": "tagMirror",
  "sang": "tagBlood",
  "bague": "tagRing",
  "améthyste": "tagAmethyst",
  "émeraude": "tagEmerald",
  "or": "tagGold",
  "rubis": "tagRuby",
  "saphir": "tagSapphire",
  "sort": "tagSpell",
  "grimoire": "tagGrimoire",
  "ombre": "tagShadow",
  "tactique": "tagTactic",
  "arcane": "tagArcane",
  "rune": "tagRune",
  "rare": "tagRare",
  "arme": "tagWeapon",
  "dague": "tagDagger",
  "assassin": "tagAssassin",
  "totem": "tagTotem",
  "croc": "tagFang",
  "malédiction": "tagCurse",
  "poupée": "tagDoll",
  "coffre": "tagChest",
  "lootbox": "tagLootbox",
  "récompense": "tagReward"
};

function localizedTag(tag) {
  const raw = String(tag || "");
  const key = TAG_I18N_KEYS[raw.toLowerCase()];
  return key ? t(key) : raw;
}

async function setLanguage(lang) {
  if (!I18N[lang]) return;

  console.info("[AstreonLang] setLanguage:start", {
    requested: lang,
    previous: currentLanguage,
    cookieLang: ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) || null,
    bridgeCached: window.AstreonBridge?.getCachedItem?.(LANGUAGE_KEY) || null
  });
  currentLanguage = lang;
  if (window.AstreonBridge && typeof window.AstreonBridge.setItem === "function") {
    try { await window.AstreonBridge.setItem(LANGUAGE_KEY, lang); console.info("[AstreonLang] setLanguage:bridge-saved", { lang, bridgeCached: window.AstreonBridge?.getCachedItem?.(LANGUAGE_KEY) || null }); } catch (e) { console.error("[AstreonLang] setLanguage:bridge-save-error", e); }
  }
  console.info("[AstreonLang] setLanguage:site-sync-skipped", { lang });
  document.cookie = 'astreon_site_lang=' + lang + '; path=/; max-age=31536000; SameSite=Lax';
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  console.info("[AstreonLang] setLanguage:applied", { currentLanguage, cookieLang: ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) || null, documentLang: document.documentElement.lang, datasetLang: document.documentElement.dataset.lang });

  refreshTranslations();
  refreshLogTranslations?.();
  renderEquipmentOverlay?.();
  updateHud?.();
  renderLevelMap?.();
  updateSaveSummary?.();
  renderAchievementsOverlay?.();
  renderCodex?.();
  renderShop?.(state?.shopCategory || "all");
  renderShopInventory?.();
  renderMusicRoom?.();
  if (typeof syncMusicRoomButtons === "function") syncMusicRoomButtons();
  if (typeof syncAudioButtons === "function") syncAudioButtons();
  if (typeof updateLanguageLogo === "function") updateLanguageLogo(currentLanguage);
  const creditsOverlay = document.getElementById("creditsOverlay");
  if (creditsOverlay && !creditsOverlay.hidden) {
    creditsOverlay.querySelectorAll("[data-i18n], [data-i18n-html], [data-i18n-title]").forEach(() => {});
  }
}

function refreshTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", t(el.dataset.i18nTitle));
  });

  const optionsTitle = document.getElementById("optionsTitle");
  if (optionsTitle) optionsTitle.textContent = t("optionsTitle");

  const optionsDescription = document.getElementById("optionsDescription");
  if (optionsDescription) optionsDescription.textContent = t("optionsDescription");

  const closeOptionsBtn = document.getElementById("closeOptionsBtn");
  if (closeOptionsBtn) closeOptionsBtn.textContent = t("close");
  const enemyPhrasesLabel = document.getElementById("enemyPhrasesLabel");
  if (enemyPhrasesLabel) enemyPhrasesLabel.textContent = t("enemyPhrases");

  const hoverPopupsLabel = document.getElementById("hoverPopupsLabel");
  if (hoverPopupsLabel) hoverPopupsLabel.textContent = t("hoverPopups");
  syncHoverPopupOption?.();

  const playerPanelTitle = document.getElementById("playerPanelTitle");
  if (playerPanelTitle) playerPanelTitle.textContent = t("player");

  const enemyPanelTitle = document.getElementById("enemyPanelTitle");
  if (enemyPanelTitle) enemyPanelTitle.textContent = t("enemy");

  const battleLogTitle = document.getElementById("battleLogTitle");
  if (battleLogTitle) battleLogTitle.textContent = t("journal");

  const performanceProfileLabel = document.getElementById("performanceProfileLabel");
  if (performanceProfileLabel) performanceProfileLabel.textContent = t("performanceProfile");

  document.querySelectorAll("#performanceProfileSelect option[data-i18n]").forEach((option) => {
    option.textContent = t(option.dataset.i18n);
  });

  const performanceProfileSelect = document.getElementById("performanceProfileSelect");
  if (performanceProfileSelect && state?.performanceProfile) performanceProfileSelect.value = state.performanceProfile;
  syncPerformanceProfileOption?.();

  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) languageSelect.value = currentLanguage;

  const sfxLabel = document.getElementById("sfxLabel");
  if (sfxLabel) sfxLabel.textContent = t("sfx");

  const musicLabel = document.getElementById("musicLabel");
  if (musicLabel) musicLabel.textContent = t("music");

  const voiceLabel = document.getElementById("voiceLabel");
  if (voiceLabel) voiceLabel.textContent = t("voices");

  const storyKicker = document.querySelector(".story-kicker");
if (storyKicker) storyKicker.textContent = t("storyKicker");

const storyTitle = document.getElementById("storyTitle");
if (storyTitle) storyTitle.textContent = t("storyTitle");

const skipStoryBtn = document.getElementById("skipStoryBtn");
if (skipStoryBtn) skipStoryBtn.textContent = t("skip");

const continueStoryBtn = document.getElementById("continueStoryBtn");
if (continueStoryBtn) continueStoryBtn.textContent = t("continueAdventure");

const battleIntroTitle = document.getElementById("battleIntroTitle");
if (battleIntroTitle) battleIntroTitle.textContent = t("battleIntroTitle");

const skipBattleIntroBtn = document.getElementById("skipBattleIntroBtn");
if (skipBattleIntroBtn) skipBattleIntroBtn.textContent = t("skip");

const battleIntroNextBtn = document.getElementById("battleIntroNextBtn");
if (battleIntroNextBtn) battleIntroNextBtn.textContent = t("next");

const battleIntroStartBtn = document.getElementById("battleIntroStartBtn");
if (battleIntroStartBtn) battleIntroStartBtn.textContent = t("startFight");

  // Bouton FPS (Options)
  const fpsLabel = document.getElementById("fpsLabel");
  if (fpsLabel) fpsLabel.textContent = t("showFps");
  syncFpsOption?.();

  // Sync boutons audio
  syncAudioButtons?.();

  // Skills (si HUD actif et containers présents)
  if (state?.active) {
    const playerSkillsEl = document.querySelector(".player-skills");
    const enemySkillsEl = document.querySelector(".enemy-skills");
    if (playerSkillsEl) renderSkillsFor?.(state.player, state.enemy, playerSkillsEl, "player");
    if (enemySkillsEl) renderSkillsFor?.(state.enemy, state.player, enemySkillsEl, "enemy");
  }
}

const SAVE_INDEX_KEY = "astreon_save_slots_v1";
const SAVE_SLOT_COUNT = 4;
const INVENTORY_LIMIT = 3;

const PLAYER_MAX_LEVEL = 50;

const MAX_BARRIER = 40;
const BARRIER_SEGMENT_SIZE = 10;

function clampBarrierValue(value) {
  return Math.max(0, Math.min(MAX_BARRIER, Math.floor(Number(value) || 0)));
}

function setBarrier(actor, value) {
  if (!actor) return 0;
  actor.barrier = clampBarrierValue(value);
  return actor.barrier;
}

function addBarrier(actor, amount) {
  if (!actor) return 0;

  const before = actor.barrier || 0;
  const next = setBarrier(actor, before + (Number(amount) || 0));
  const gained = Math.max(0, next - before);

  // Les compétences personnalisées appellent souvent addBarrier(...) directement.
  // On journalise ici le gain réel, en respectant le cap de barrière, pour éviter
  // qu'un effet défensif important reste invisible dans le journal de combat.
  if (gained > 0 && state?._autoLogBarrierGains && !state?._suppressAutoBarrierLog) {
    logBarrierEffect(state._currentSkillCaster || actor, actor, gained);
  }

  return next;
}

function barrierBarMarkup(actor, extraClass = "") {
  const barrier = clampBarrierValue(actor?.barrier || 0);
  const filledSegments = Math.ceil(barrier / BARRIER_SEGMENT_SIZE);
  const label = `${t("barrier")} ${barrier}/${MAX_BARRIER}`;

  return `
    <div class="barrier-meter ${extraClass}" role="meter" aria-label="${label}" aria-valuemin="0" aria-valuemax="${MAX_BARRIER}" aria-valuenow="${barrier}">
      ${Array.from({ length: MAX_BARRIER / BARRIER_SEGMENT_SIZE }, (_, i) => `
        <span class="barrier-segment ${i < filledSegments ? "is-filled" : ""}" style="--segment-fill:${Math.max(0, Math.min(BARRIER_SEGMENT_SIZE, barrier - i * BARRIER_SEGMENT_SIZE)) / BARRIER_SEGMENT_SIZE}"></span>
      `).join("")}
      <em>${label}</em>
    </div>
  `;
}

function syncBarrierMeter(selector, actor) {
  const meter = document.querySelector(selector);
  if (!meter || !actor) return;

  const barrier = Math.max(0, Math.min(MAX_BARRIER, actor.barrier || 0));
  const label = `${t("barrier")} ${barrier}/${MAX_BARRIER}`;
  const segments = meter.querySelectorAll(".barrier-segment");
  const labelEl = meter.querySelector("em");

  meter.setAttribute("aria-valuenow", barrier);
  meter.setAttribute("aria-label", label);
  if (labelEl) labelEl.textContent = label;

  segments.forEach((seg, i) => {
    const fill = Math.max(
      0,
      Math.min(BARRIER_SEGMENT_SIZE, barrier - i * BARRIER_SEGMENT_SIZE)
    ) / BARRIER_SEGMENT_SIZE;
    seg.style.setProperty("--segment-fill", fill);
    seg.classList.toggle("is-filled", fill > 0);
  });
}

function xpToNextLevel(level) {
  return Math.floor(350 + level * 180 + level * level * 55);
}

function getBlockXpValue(type, count) {
  const base = {
    fire: 2,
    water: 2,
    nature: 2,
    electric: 2,
    gold: 1,
    skull: 3
  }[type] || 1;

  const comboBonus = count >= 5 ? 1.8 : count === 4 ? 1.35 : 1;
  return Math.max(1, Math.floor(base * count * comboBonus));
}

function normalizePlayerProgress(save = state.save) {
  if (!save) return;

  if (typeof save.playerLevel !== "number") save.playerLevel = 1;
  if (typeof save.playerXp !== "number") save.playerXp = 0;
  if (typeof save.skillPoints !== "number") save.skillPoints = 0;

  save.playerLevel = Math.max(1, Math.min(PLAYER_MAX_LEVEL, save.playerLevel));
  save.playerXp = Math.max(0, save.playerXp);
  save.skillPoints = Math.max(0, save.skillPoints);
}

function addPlayerXp(amount) {
  if (!state.save) return { xpGained: 0, levelsGained: 0 };

  normalizePlayerProgress();

  let levelsGained = 0;
  state.save.playerXp += Math.max(0, Math.floor(amount));

  while (
    state.save.playerLevel < PLAYER_MAX_LEVEL &&
    state.save.playerXp >= xpToNextLevel(state.save.playerLevel)
  ) {
    state.save.playerXp -= xpToNextLevel(state.save.playerLevel);
    state.save.playerLevel += 1;
    state.save.skillPoints += 1;
    levelsGained += 1;
  }

  if (state.save.playerLevel >= PLAYER_MAX_LEVEL) {
    state.save.playerLevel = PLAYER_MAX_LEVEL;
    state.save.playerXp = 0;
  }

  return { xpGained: amount, levelsGained };
}

function triggerLevelUpCelebration(level, levelsGained = 1) {
  const host = els?.gameScreen || document.body;
  if (!host) return;

  const previous = document.querySelector(".levelup-celebration");
  previous?.remove();

  const overlay = document.createElement("div");
  overlay.className = "levelup-celebration";
  overlay.setAttribute("aria-hidden", "true");

  const title = currentLanguage === "fr" ? "LEVEL UP !" : "LEVEL UP!";
  const subtitle =
    currentLanguage === "fr"
      ? `Niveau ${level} atteint · +${levelsGained} point${levelsGained > 1 ? "s" : ""} de compétence`
      : `Level ${level} reached · +${levelsGained} skill point${levelsGained > 1 ? "s" : ""}`;

  overlay.innerHTML = `
    <div class="levelup-vignette"></div>
    <div class="levelup-aura levelup-aura-back"></div>
    <div class="levelup-aura levelup-aura-front"></div>
    <div class="levelup-rays" aria-hidden="true"></div>
    <div class="levelup-sparkles" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
    <div class="levelup-runes" aria-hidden="true">✦ ✧ ✹ ✧ ✦</div>
    <div class="levelup-card">
      <span class="levelup-kicker">${currentLanguage === "fr" ? "Puissance éveillée" : "Power awakened"}</span>
      <strong>${title}</strong>
      <em>${subtitle}</em>
      <span class="levelup-card-shine" aria-hidden="true"></span>
    </div>
  `;

  host.appendChild(overlay);
  setTimeout(() => overlay.classList.add("is-leaving"), 4800);
  setTimeout(() => overlay.remove(), 6200);
}

function gainBlockXp(type, count, cells = []) {
  if (!state.save || !state.player?.isPlayer) return;

  const xp = getBlockXpValue(type, count);
  const result = addPlayerXp(xp);

  const fxClass = result.levelsGained > 0 ? "fx-levelup" : "fx-xp";
  spawnGroupedFloatingText(cells, `+${xp} XP`, fxClass);

  if (result.levelsGained > 0) {
    triggerLevelUpCelebration(state.save.playerLevel, result.levelsGained);
    addLog({
      fr: `Niveau supérieur ! Niveau ${state.save.playerLevel} · +${result.levelsGained} point(s) de compétence.`,
      en: `Level up! Level ${state.save.playerLevel} · +${result.levelsGained} skill point(s).`
    }, "system");
  }

  updateHud?.();
  updateSaveSummary?.();
  updateSkillNotificationBadges?.();
}

function playerXpBarMarkup() {
  normalizePlayerProgress();

  const level = state.save?.playerLevel ?? 1;
  const xp = state.save?.playerXp ?? 0;
  const next = level >= PLAYER_MAX_LEVEL ? 0 : xpToNextLevel(level);
  const pct = level >= PLAYER_MAX_LEVEL ? 100 : Math.min(100, Math.floor((xp / next) * 100));

  return `
    <div class="player-level-box">
      <div class="player-level-head">
  <strong>
    ${
      currentLanguage === "fr"
        ? `Niveau ${level}`
        : `Level ${level}`
    }
  </strong>

  <span>
    ${
      currentLanguage === "fr"
        ? `${state.save?.skillPoints ?? 0} point(s) de compétence`
        : `${state.save?.skillPoints ?? 0} skill point(s)`
    }
  </span>
</div>

<div
  class="xp-bar"
  aria-label="${
    currentLanguage === "fr"
      ? "Expérience du joueur"
      : "Player Experience"
  }"
>
  <span style="width:${pct}%"></span>

  <em>
    ${
      level >= PLAYER_MAX_LEVEL
        ? currentLanguage === "fr"
          ? "Niveau max"
          : "Max Level"
        : `${xp}/${next} XP`
    }
  </em>
</div>
    </div>
  `;
}

function getSaveSlotKey(slot) {
  return `astreon_campaign_slot_${slot}`;
}
function loadSaveIndex() {
  try {
    if (window.AstreonBridge && typeof window.AstreonBridge.getCachedIndex === 'function') {
      return window.AstreonBridge.getCachedIndex();
    }
    return [];
  } catch (e) {
    return [];
  }
}
function saveSaveIndex(index) {
  return index;
}
function loadSaveSlot(slot) {
  try {
    if (window.AstreonBridge && typeof window.AstreonBridge.getCachedSlot === 'function') {
      return window.AstreonBridge.getCachedSlot(slot);
    }
    return null;
  } catch (e) {
    return null;
  }
}
function saveToSlot(slot, data) {
  if (window.AstreonBridge && typeof window.AstreonBridge.saveSlot === 'function') {
    window.AstreonBridge.saveSlot(slot, data).catch(console.error);
  }
  return data;
}
async function deleteSlot(slot) {
  if (window.AstreonBridge && typeof window.AstreonBridge.deleteSlot === 'function') {
    try {
      await window.AstreonBridge.deleteSlot(slot);
    } catch (e) {
      console.error(e);
    }
  }
}

const ACHIEVEMENTS_STORAGE_KEY = "astreon_achievements_v1";

function achievementText(fr, en) {
  return currentLanguage === "fr" ? fr : en;
}


const BOSS_SECRET_REVEAL_LEVEL_ID = 8;
const BOSS_SECRET_REVEAL_FRAGMENTS = 5;

function saveHasBossSecretRevealCondition(save) {
  if (!save) return false;
  const completedLevels = Array.isArray(save.completedLevels) ? save.completedLevels : [];
  const hasCompletedLevel8 = completedLevels.map(Number).includes(BOSS_SECRET_REVEAL_LEVEL_ID);
  const truthFragments = Number(save.trueEndProgress ?? 0);
  return hasCompletedLevel8 && truthFragments >= BOSS_SECRET_REVEAL_FRAGMENTS;
}

function hasAnySaveWithBossSecretRevealCondition() {
  for (let slot = 1; slot <= SAVE_SLOT_COUNT; slot++) {
    if (saveHasBossSecretRevealCondition(loadSaveSlot(slot))) return true;
  }
  return false;
}

function markLevel9BossSecretEncounteredIfReady() {
  // Ancienne mécanique conservée comme no-op pour compatibilité :
  // le dévoilement dépend désormais uniquement de la condition ci-dessous.
  return shouldRevealLevel9BossSecret();
}

function shouldRevealLevel9BossSecret() {
  return saveHasBossSecretRevealCondition(state.save) || hasAnySaveWithBossSecretRevealCondition();
}

function shouldFogLevel9BossSecret() {
  return !shouldRevealLevel9BossSecret();
}

function isBossSecretAchievement(def) {
  return def?.id === `level_${TRUE_END_LEVEL_ID}` || def?.id === "true_ending";
}

function getAchievementFogMode(def, unlocked = false) {
  if (!shouldFogLevel9BossSecret()) return "";

  if (def?.id === `level_${TRUE_END_LEVEL_ID}`) {
    // Avant la victoire du niveau 9 : succès entièrement voilé.
    // Après la victoire : la carte reste lisible, mais l'image du boss reste voilée
    // jusqu'à l'obtention des 5 fragments et le retour au niveau 9.
    return unlocked ? "icon" : "full";
  }

  if (def?.id === "true_ending") return "icon";
  return "";
}

function getAchievementDefinitions() {
  const levelAchievements = (Array.isArray(LEVELS) ? LEVELS : []).map((level) => {
    const levelId = Number(level.id);
    return {
      id: `level_${levelId}`,
      group: achievementText("Niveaux", "Levels"),
      title: achievementText(`Gardien vaincu : ${localized(level.name)}`, `Guardian defeated: ${localized(level.name)}`),
      description: achievementText(`Terminer le niveau ${levelId}.`, `Complete level ${levelId}.`),
      image: `/wp-content/themes/astreon-theme/game/img/success/niveau_${String(levelId).padStart(2, "0")}.webp`,
    };
  });

  const heroAchievements = (Array.isArray(HEROES) ? HEROES : []).map((hero) => ({
    id: `hero_complete_${hero.id}`,
    group: achievementText("Héros", "Heroes"),
    title: achievementText(`${localized(hero.name)} au bout du jeu`, `${localized(hero.name)} reached the end`),
    description: achievementText("Terminer le dernier niveau de campagne avec ce héros.", "Complete the last campaign level with this hero."),
    image: `/wp-content/themes/astreon-theme/game/img/success/heros_${hero.id}.webp`,
  }));

  return [
    ...levelAchievements,
    ...heroAchievements,
    {
      id: "first_legendary_item",
      group: achievementText("Collection", "Collection"),
      title: achievementText("Premier légendaire", "First Legendary"),
      description: achievementText("Obtenir ton premier objet légendaire.", "Obtain your first legendary item."),
      image: "/wp-content/themes/astreon-theme/game/img/success/premier_legendaire.webp",
    },
    {
      id: "first_lootbox_opened",
      group: achievementText("Collection", "Collection"),
      title: achievementText("Premier sceau brisé", "First Seal Broken"),
      description: achievementText("Ouvrir ta première Bourse-crâne scellée.", "Open your first Sealed Skull Pouch."),
      image: "/wp-content/themes/astreon-theme/game/img/success/premiere_lootbox.webp",
    },
    {
      id: "true_ending",
      group: achievementText("Final", "Final"),
      title: achievementText("La fin véritable", "The True Ending"),
      description: achievementText("Accéder à la fin véritable.", "Reach the true ending."),
      image: "/wp-content/themes/astreon-theme/game/img/success/fin_veritable.webp",
    },
  ];
}

function loadAchievementsState() {
  try {
    if (window.AstreonBridge && typeof window.AstreonBridge.getCachedAchievements === 'function') {
      const parsed = window.AstreonBridge.getCachedAchievements();
      return parsed && typeof parsed === 'object' ? parsed : {};
    }
    return {};
  } catch (e) {
    return {};
  }
}

function saveAchievementsState(data) {
  if (window.AstreonBridge && typeof window.AstreonBridge.saveAchievements === 'function') {
    window.AstreonBridge.saveAchievements(data || {}).catch(console.error);
  }
}

function getAchievementDefinition(id) {
  return getAchievementDefinitions().find((achievement) => achievement.id === id) || null;
}

function unlockAchievement(id) {
  if (!id) return false;
  const achievements = loadAchievementsState();
  if (achievements[id]?.unlocked) return false;

  const def = getAchievementDefinition(id);
  if (!def) return false;

  achievements[id] = { unlocked: true, unlockedAt: Date.now() };
  saveAchievementsState(achievements);
  showAchievementToast(def);
  renderAchievementsOverlay?.();
  return true;
}

function showAchievementToast(def) {
  const host = document.getElementById("achievementToastHost");
  if (!host || !def) return;

  const fogMode = getAchievementFogMode(def, true);
  const toast = document.createElement("div");
  toast.className = `achievement-toast${fogMode === "full" ? " boss-secret-fogged" : ""}`;
  toast.innerHTML = `
    <img class="achievement-toast-icon ${fogMode ? "fogged-portrait" : ""}" src="${def.image}" alt="" onerror="this.classList.add('missing')">
    <div class="achievement-toast-text">
      <span>${achievementText("Succès déverrouillé", "Achievement unlocked")}</span>
      <strong>${escapeHtml(def.title)}</strong>
    </div>
  `;

  host.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 450);
  }, 5200);
}

function renderAchievementsOverlay() {
  if (!els.achievementsGrid) return;

  const achievements = loadAchievementsState();
  const definitions = getAchievementDefinitions();
  const unlockedCount = definitions.filter((def) => achievements[def.id]?.unlocked).length;

  if (els.achievementsProgress) {
    els.achievementsProgress.textContent = achievementText(
      `${unlockedCount}/${definitions.length} succès déverrouillés`,
      `${unlockedCount}/${definitions.length} achievements unlocked`
    );
  }

  els.achievementsGrid.innerHTML = definitions.map((def) => {
    const stateEntry = achievements[def.id];
    const unlocked = !!stateEntry?.unlocked;
    const date = unlocked && stateEntry.unlockedAt
      ? new Date(stateEntry.unlockedAt).toLocaleDateString(currentLanguage === "fr" ? "fr-FR" : "en-US")
      : "";

    const fogMode = getAchievementFogMode(def, unlocked);
    const fogCardClass = fogMode === "full" ? " boss-secret-fogged" : "";
    const fogIconClass = fogMode ? " fogged-portrait" : "";

    return `
      <article class="achievement-card ${unlocked ? "unlocked" : "locked"}${fogCardClass}">
        <div class="achievement-icon-wrap">
          <img class="achievement-icon${fogIconClass}" src="${def.image}" alt="" loading="lazy" onerror="this.classList.add('missing')">
        </div>
        <div class="achievement-card-body">
          <div class="achievement-card-top">
            <span class="achievement-group">${escapeHtml(def.group)}</span>
            <span class="achievement-state">${unlocked ? achievementText("Obtenu", "Unlocked") : achievementText("Verrouillé", "Locked")}</span>
          </div>
          <h3>${escapeHtml(def.title)}</h3>
          <p>${escapeHtml(def.description)}</p>
          ${date ? `<small>${achievementText("Débloqué le", "Unlocked on")} ${date}</small>` : ""}
        </div>
      </article>
    `;
  }).join("");
}

function openAchievements() {
  renderAchievementsOverlay();
  openModal(els.achievementsOverlay, els.closeAchievementsBtn);
}

function closeAchievements() {
  closeModal(els.achievementsOverlay);
}

const TILE_TYPES = [
  { key: "fire", icon: "/wp-content/themes/astreon-theme/game/img/runes/fire.webp" },
  { key: "water", icon: "/wp-content/themes/astreon-theme/game/img/runes/water.webp" },
  { key: "nature", icon: "/wp-content/themes/astreon-theme/game/img/runes/nature.webp" },
  { key: "electric", icon: "/wp-content/themes/astreon-theme/game/img/runes/electric.webp" },
  { key: "skull", icon: "/wp-content/themes/astreon-theme/game/img/runes/skull.webp" },
  { key: "gold", icon: "/wp-content/themes/astreon-theme/game/img/runes/gold.webp" },
];

const BOARD_TILE_IMAGES = {
  fire: "/wp-content/themes/astreon-theme/game/img/element/fire.webp",
  water: "/wp-content/themes/astreon-theme/game/img/element/water.webp",
  nature: "/wp-content/themes/astreon-theme/game/img/element/nature.webp",
  electric: "/wp-content/themes/astreon-theme/game/img/element/electric.webp",
  skull: "/wp-content/themes/astreon-theme/game/img/element/skull.webp",
  gold: "/wp-content/themes/astreon-theme/game/img/element/gold.webp"
};

const BOARD_TILE_LABELS = {
  fire: "Feu",
  water: "Eau",
  nature: "Nature",
  electric: "Foudre",
  skull: "Crâne",
  gold: "Or",
  sealed_skull_pouch: "Bourse-crâne scellée"
};

const CORRUPTION_RUNE_LETTERS = {
  fire: { plain: "V", zalgo: "V̸͎̈́" },
  water: { plain: "A", zalgo: "Ȃ̵͚" },
  nature: { plain: "E", zalgo: "E̵̜̒" },
  electric: { plain: "K", zalgo: "K̷͔͗" },
  skull: { plain: "O", zalgo: "Ö̵̼́" },
  gold: { plain: "R", zalgo: "R̴̞͘" },
  sealed_skull_pouch: { plain: "B", zalgo: "B̸̥͝" }
};

const DEFAULT_ENEMY_BATTLE_PHRASES = [
  { fr: "Tu n’iras pas plus loin, Porte-Rune.", en: "You will go no further, Rune-Bearer." },
  { fr: "Chaque sceau restauré te rapproche de ta chute.", en: "Every restored seal brings you closer to your fall." },
  { fr: "Tes runes tremblent. Moi, non.", en: "Your runes tremble. I do not." },
  { fr: "Le royaume t’a déjà oublié.", en: "The kingdom has already forgotten you." },
  { fr: "Approche… que je brise ton dernier espoir.", en: "Come closer… so I can break your last hope." },
  { fr: "Tu confonds courage et désespoir.", en: "You mistake courage for despair." },
  { fr: "Même la lumière finit par se taire.", en: "Even light falls silent in the end." },
  { fr: "Je connais déjà l’issue de ce combat.", en: "I already know how this battle ends." },
];

const ENEMY_BATTLE_PHRASES_BY_LEVEL = {
  1: {
    regular: [
      { fr: "La cendre te reconnaît déjà.", en: "The ash already recognizes you." },
      { fr: "Je garde encore la première braise.", en: "I still guard the first ember." },
      { fr: "Tes pas réveillent les forges mortes.", en: "Your steps wake the dead forges." },
      { fr: "Brûle avec la route que tu veux sauver.", en: "Burn with the road you want to save." },
      { fr: "Les feux sacrés ne t’obéiront pas.", en: "The sacred fires will not obey you." },
      { fr: "Je sens ton espoir prendre feu.", en: "I can smell your hope catching fire." },
    ],
    hp: {
      75: { fr: "La braise tient encore.", en: "The ember still holds." },
      50: { fr: "Même brisé, je brûle plus fort que toi.", en: "Even broken, I burn stronger than you." },
      25: { fr: "Alors… que tout finisse en cendres !", en: "Then… let everything end in ash!" },
    },
  },
  2: {
    regular: [
      { fr: "Les morts parlent mieux que les vivants.", en: "The dead speak better than the living." },
      { fr: "Le marais gardera ton reflet.", en: "The marsh will keep your reflection." },
      { fr: "Chaque bulle porte un dernier souffle.", en: "Every bubble carries a final breath." },
      { fr: "Tes os feront de bons souvenirs.", en: "Your bones will make fine memories." },
      { fr: "Écoute… ils prononcent déjà ton nom.", en: "Listen… they already whisper your name." },
      { fr: "L’eau morte sait attendre.", en: "Dead water knows how to wait." },
    ],
    hp: {
      75: { fr: "La vase referme toujours ses doigts.", en: "The mud always closes its fingers." },
      50: { fr: "Tu saignes ; le marais se souvient.", en: "You bleed; the marsh remembers." },
      25: { fr: "Venez, voix noyées… prenez sa chaleur.", en: "Come, drowned voices… take their warmth." },
    },
  },
  3: {
    regular: [
      { fr: "L’orage a reçu son ordre.", en: "The storm has received its order." },
      { fr: "Aucun serment ne survit à la foudre noire.", en: "No oath survives black lightning." },
      { fr: "Je n’entends plus que le tonnerre.", en: "I hear nothing but thunder now." },
      { fr: "Tes runes attirent la tempête.", en: "Your runes draw the storm." },
      { fr: "Le ciel frappe les traîtres.", en: "The sky strikes traitors." },
      { fr: "Avance, et sois jugé par l’éclair.", en: "Step forward, and be judged by lightning." },
    ],
    hp: {
      75: { fr: "Le bastion ne plie pas.", en: "The bastion does not bend." },
      50: { fr: "Encore debout… bien. La foudre aime les cibles hautes.", en: "Still standing… good. Lightning loves tall targets." },
      25: { fr: "Dernier ordre : tout réduire au silence.", en: "Final order: reduce everything to silence." },
    },
  },
  4: {
    regular: [
      { fr: "Ton nom vacille dans mes bobines.", en: "Your name flickers in my coils." },
      { fr: "Je peux effacer ta victoire avant qu’elle arrive.", en: "I can erase your victory before it happens." },
      { fr: "Les archives rejettent ta présence.", en: "The archives reject your presence." },
      { fr: "Chaque rune laisse une trace. Même les mensonges.", en: "Every rune leaves a trace. Even lies." },
      { fr: "La mémoire du royaume se referme sur toi.", en: "The kingdom’s memory closes around you." },
      { fr: "Je classe déjà ta défaite.", en: "I am already filing your defeat." },
    ],
    hp: {
      75: { fr: "Correction mineure : tu n’as jamais gagné.", en: "Minor correction: you never won." },
      50: { fr: "Erreur système… vérité instable.", en: "System error… unstable truth." },
      25: { fr: "Archives interdites ouvertes. Effacement total.", en: "Forbidden archives opened. Total erasure." },
    },
  },
  5: {
    regular: [
      { fr: "Tout espoir contracte une dette.", en: "Every hope incurs a debt." },
      { fr: "Je peux te prêter une fin rapide.", en: "I can lend you a quick ending." },
      { fr: "Tes victoires ont des intérêts.", en: "Your victories have interest." },
      { fr: "Chaque coup sera facturé.", en: "Every strike will be charged." },
      { fr: "Le marché des ombres ne rend jamais la monnaie.", en: "The shadow market never gives change." },
      { fr: "Signe ici… avec ton dernier souffle.", en: "Sign here… with your final breath." },
    ],
    hp: {
      75: { fr: "La dette augmente.", en: "The debt rises." },
      50: { fr: "Retard de paiement : sanction immédiate.", en: "Late payment: immediate penalty." },
      25: { fr: "Clause finale : ton âme en garantie.", en: "Final clause: your soul as collateral." },
    },
  },
  6: {
    regular: [
      { fr: "La discipline survit au royaume.", en: "Discipline outlives the kingdom." },
      { fr: "Je tiens la ligne, même mort.", en: "I hold the line, even dead." },
      { fr: "Le dernier ordre brûle encore dans mes veines.", en: "The final order still burns in my veins." },
      { fr: "Pas un pas de plus vers le trône.", en: "Not one more step toward the throne." },
      { fr: "Tes sceaux sont des faiblesses déguisées.", en: "Your seals are weaknesses in disguise." },
      { fr: "Je suis la muraille après la muraille.", en: "I am the wall beyond the wall." },
    ],
    hp: {
      75: { fr: "Formation maintenue.", en: "Formation maintained." },
      50: { fr: "La douleur n’annule pas l’ordre.", en: "Pain does not cancel the order." },
      25: { fr: "Pour le dernier verrou… je tombe en frappant.", en: "For the final lock… I fall striking." },
    },
  },
  7: {
    regular: [
      { fr: "Le serment royal te condamne.", en: "The royal oath condemns you." },
      { fr: "J’ai jugé des rois plus braves que toi.", en: "I have judged kings braver than you." },
      { fr: "La loi ancienne ne connaît pas la pitié.", en: "Ancient law knows no mercy." },
      { fr: "Chaque sceau restauré rouvre un procès.", en: "Every restored seal reopens a trial." },
      { fr: "Ton sang servira de signature.", en: "Your blood will serve as signature." },
      { fr: "Silence. Le verdict approche.", en: "Silence. The verdict approaches." },
    ],
    hp: {
      75: { fr: "Objection rejetée.", en: "Objection denied." },
      50: { fr: "La cour exige réparation.", en: "The court demands restitution." },
      25: { fr: "Sentence finale : disparition du Porte-Rune.", en: "Final sentence: erasure of the Rune-Bearer." },
    },
  },
  8: {
    regular: [
      { fr: "Le trône n’appartient pas aux héritiers.", en: "The throne does not belong to heirs." },
      { fr: "Je garde ce que les rois ont craint.", en: "I guard what kings feared." },
      { fr: "Même corrompu, mon serment mord encore.", en: "Even corrupted, my oath still bites." },
      { fr: "Ne regarde pas derrière le trône.", en: "Do not look behind the throne." },
      { fr: "Le feu ancien reconnaît ta faute.", en: "The ancient fire recognizes your fault." },
      { fr: "Je ne protège pas le palais. Je protège la porte.", en: "I do not protect the palace. I protect the door." },
    ],
    hp: {
      75: { fr: "Les écailles tiennent. Le serment aussi.", en: "The scales hold. So does the oath." },
      50: { fr: "Tu ne comprends pas ce que tu libères.", en: "You do not understand what you release." },
      25: { fr: "Si je tombe… ne franchis pas la porte.", en: "If I fall… do not cross the door." },
    },
  },
  9: {
    regular: [
      { fr: "Enfin, tu regardes derrière le mensonge.", en: "At last, you look behind the lie." },
      { fr: "Astréon n’était qu’une serrure qui rêvait d’être un royaume.", en: "Astreon was only a lock dreaming it was a kingdom." },
      { fr: "Je connais toutes tes fins.", en: "I know all your endings." },
      { fr: "Chaque héros ouvre la même blessure.", en: "Every hero opens the same wound." },
      { fr: "Le Cœur-Rune ne bat pas. Il retient son souffle.", en: "The Rune-Heart does not beat. It holds its breath." },
      { fr: "Viens. La vérité a faim.", en: "Come. Truth is hungry." },
    ],
    hp: {
      75: { fr: "La première couche se fissure.", en: "The first layer cracks." },
      50: { fr: "Tu entends ? Ce n’est pas un cœur. C’est une porte.", en: "Do you hear it? It is not a heart. It is a door." },
      25: { fr: "Toutes les prisons finissent par parler.", en: "All prisons eventually speak." },
    },
  },
};

const ENEMY_PHRASE_INTERVAL_MS = 14000;
const ENEMY_HP_PHRASE_THRESHOLDS = [75, 50, 25];
let corruptionWhisperTimer = null;
let enemyPhraseIndex = 0;
let enemyTriggeredHpPhrases = new Set();

const ELEMENTS = ["fire", "water", "nature", "electric"];
const SIZE = 8;
const BASE_GAP = 6;
const SWAP_MS = 520;
const FALL_MS = 650;
const REMOVE_MS = 260;
const ELEMENT_BEATS = {
  fire: "nature",
  nature: "water",
  water: "electric",
  electric: "fire",
};

const ITEM_RARITIES = {
  common: {
    key: "common",
    label: "Commun",
    enLabel: "Common",
    color: "#cfd8e3",
    multiplier: 1,
    dropRate: 60
  },

  rare: {
    key: "rare",
    label: "Rare",
    enLabel: "Rare",
    color: "#58b8ff",
    multiplier: 1.25,
    dropRate: 25
  },

  epic: {
    key: "epic",
    label: "Épique",
    enLabel: "Epic",
    color: "#b26cff",
    multiplier: 1.5,
    dropRate: 12
  },

  legendary: {
    key: "legendary",
    label: "Légendaire",
    enLabel: "Legendary",
    color: "#ffb347",
    multiplier: 1.75,
    dropRate: 3
  }
};

const ITEM_PRICE_RARITY_MULTIPLIERS = {
  common: 1,
  rare: 1.25,
  epic: 1.5,
  legendary: 1.75
};

function rarityPriceMultiplier(rarityKey = "common") {
  const key = String(rarityKey || "common").toLowerCase();
  return ITEM_PRICE_RARITY_MULTIPLIERS[key] || 1;
}

function priceWithRarityMultiplier(basePrice, rarityKey = "common") {
  return Math.max(1, Math.round(Number(basePrice || 0) * rarityPriceMultiplier(rarityKey)));
}

const LOOTBOX_ITEM_BASE = {
  id: "pursegoldskull",
  category: "lootboxes",
  type: "lootbox",
  subtype: "chest",
  name: { fr: "Bourse-crâne scellée", en: "Sealed Skull Pouch" },
  icon: "/wp-content/themes/astreon-theme/game/img/objets/purse_gold_skull.webp",
  stackable: true,
  maxOwned: Infinity,
  combatUse: false,
  notSoldInShop: true,
  tags: ["coffre", "lootbox", "crâne", "récompense"],
  desc: {
    fr: "Un coffre offert après une victoire. Ouvre-le via un mini-jeu runique pour obtenir un objet.",
    en: "A chest awarded after a victory. Open it through a runic mini-game to obtain an item."
  }
};

const LOOTBOX_RUNE_POOL = ["fire", "water", "nature", "electric", "skull"];
let ambientAudio = null;
const MUSIC_TRACKS = {
  main: "/wp-content/themes/astreon-theme/game/music/main.m4a",
  menu: "/wp-content/themes/astreon-theme/game/music/astreon_oath.m4a",
  lootbox: "/wp-content/themes/astreon-theme/game/music/lootbox.m4a",
  shop: "/wp-content/themes/astreon-theme/game/music/boutique.m4a",
  foule: "/wp-content/themes/astreon-theme/game/music/foule.m4a",
  skill: "/wp-content/themes/astreon-theme/game/music/skill.m4a",
  inventory: "/wp-content/themes/astreon-theme/game/music/inventory.m4a",
  level1: "/wp-content/themes/astreon-theme/game/music/sentier_des_cendres.m4a",
  level2: "/wp-content/themes/astreon-theme/game/music/marais_de_verre.m4a",
  level3: "/wp-content/themes/astreon-theme/game/music/bastion_des_orages.m4a",
  level4: "/wp-content/themes/astreon-theme/game/music/crypte_des_bobines.m4a",
  level5: "/wp-content/themes/astreon-theme/game/music/marche_des_ombres.m4a",
  level6: "/wp-content/themes/astreon-theme/game/music/citadelle_du_tonnerre.m4a",
  level7: "/wp-content/themes/astreon-theme/game/music/palais_brise.m4a",
  level8: "/wp-content/themes/astreon-theme/game/music/throne_of_runes.m4a",
  level9: "/wp-content/themes/astreon-theme/game/music/au-dela_du_trone.m4a",
};

const SFX_FILES = {
  button: "/wp-content/themes/astreon-theme/game/music/sfx/button.mp3",
  accept: "/wp-content/themes/astreon-theme/game/music/sfx/accept.mp3",
  drumroll: "/wp-content/themes/astreon-theme/game/music/sfx/drumroll.mp3",
  tada: "/wp-content/themes/astreon-theme/game/music/sfx/tada.mp3",
  fire: "/wp-content/themes/astreon-theme/game/music/sfx/fire.mp3",
  water: "/wp-content/themes/astreon-theme/game/music/sfx/water.mp3",
  nature: "/wp-content/themes/astreon-theme/game/music/sfx/nature.mp3",
  electric: "/wp-content/themes/astreon-theme/game/music/sfx/electric.mp3",
  skull: "/wp-content/themes/astreon-theme/game/music/sfx/skull.mp3",
  gold: "/wp-content/themes/astreon-theme/game/music/sfx/gold.mp3",
  glitch: "/wp-content/themes/astreon-theme/game/music/sfx/glitch.mp3",
};

let currentSfxVoices = [];
let lootboxDrumrollAudio = null;

const chroniquesVoiceAudio = new Audio("/wp-content/themes/astreon-theme/game/music/voices/chroniques.mp3");
chroniquesVoiceAudio.preload = "auto";

function refreshVoiceVolume() {
  chroniquesVoiceAudio.volume =
    state.mutedVoices ? 0 : state.voiceVolume;
}

function stopChroniclesVoice() {
  chroniquesVoiceAudio.pause();
  chroniquesVoiceAudio.currentTime = 0;
}

function playChroniclesVoice() {
  stopChroniclesVoice();
  refreshVoiceVolume();

  chroniquesVoiceAudio.play().catch(() => {});
}

function stopLootboxDrumroll() {
  if (!lootboxDrumrollAudio) return;

  lootboxDrumrollAudio.pause();
  lootboxDrumrollAudio.currentTime = 0;
  lootboxDrumrollAudio = null;
}

function playLootboxDrumroll() {
  stopLootboxDrumroll();

  if (state.mutedSfx || !SFX_FILES?.drumroll) return;

  lootboxDrumrollAudio = new Audio(SFX_FILES.drumroll);
  lootboxDrumrollAudio.volume = state.sfxVolume ?? 0.8;
  lootboxDrumrollAudio.loop = true;
  lootboxDrumrollAudio.play().catch(() => {});
}

const HEROES = [
  {
    id: "runeblade",
    name: { fr: "Lame-Runique", en: "Runeblade" },
    maxHp: 90,
    flavor: {
      fr: "Un guerrier imprégné de magie runique, capable de canaliser le feu et la foudre pour anéantir ses ennemis.",
      en: "A warrior infused with runic magic, able to channel fire and lightning to destroy his enemies.",
    },
    lore: {
      firstName: { fr: "Kaël", en: "Kaël" },
      lastName: { fr: "Veyr", en: "Veyr" },
      age: 32,
      story: {
        fr: "Ancien soldat des marches de l’Est, Kaël fut retrouvé après la Nuit de Verre avec une rune brûlée dans la paume. Depuis, ses rêves sont traversés par une salle obscure, un trône fissuré et une voix qui l’appelle sans jamais prononcer son nom.",
        en: "A former soldier from the eastern marches, Kaël was found after the Night of Glass with a rune burned into his palm. Since then, his dreams have been haunted by a dark hall, a cracked throne, and a voice calling to him without ever speaking his name.",
      },
      secretHint: {
        fr: "Sa rune réagit parfois avant même qu’il ne touche le Cœur-Rune, comme si elle reconnaissait quelque chose d’ancien en lui.",
        en: "His rune sometimes reacts before he even touches the Rune-Heart, as if it recognizes something ancient within him.",
      },
    },
    affinities: { fire: 2, electric: 1, water: 0, nature: 0 },
    attackElement: "fire",
    weakTo: "water",
    passiveName: { fr: "Brasier runique", en: "Runic Blaze" },
    passiveIcon: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_brasier_runique.webp",
    passive: {
      fr: "Les dégâts infligés aux ennemis brûlés sont augmentés de 25%.",
      en: "Damage dealt to burning enemies is increased by 25%.",
    },
    skills: [
      {
        name: { fr: "Frappe runique", en: "Runic Strike" },
        cost: { fire: 18 },
        desc: { fr: "Inflige 16 dégâts.", en: "Deals 16 damage." },
        effect: (s, c, e) => elementalDamage(c, e, 16, "fire"),
      },
      {
        name: { fr: "Marque", en: "Mark" },
        cost: { fire: 14 },
        desc: { fr: "8 dégâts + brûlure légère.", en: "8 damage + light burn." },
        effect: (s, c, e) => {
          elementalDamage(c, e, 8, "fire");
          addStatus(e, "burn", 3, 2, c);
        },
      },
      {
        name: { fr: "Cri", en: "Shout" },
        cost: { electric: 12 },
        desc: {
          fr: "+2 dégâts skull (2 tours) et étourdit 1 tour.",
          en: "+2 skull damage for 2 turns and stuns for 1 turn.",
        },
        effect: (s, c, e) => {
          addStatus(c, "power", 3, 2);
          addStatus(e, "stun", 1, 0);
        },
      },
    ],
  },

  {
    id: "amber_guard",
    name: { fr: "Gardienne d’Ambre", en: "Amber Guardian" },
    maxHp: 110,
    flavor: {
      fr: "Gardienne ancestrale liée à la nature, elle protège et soigne avec une force immuable.",
      en: "An ancestral guardian bound to nature, she protects and heals with unshakable strength.",
    },
    lore: {
      firstName: { fr: "Maëra", en: "Maëra" },
      lastName: { fr: "Solambre", en: "Solambre" },
      age: 41,
      story: {
        fr: "Maëra appartenait à une ancienne lignée de protecteurs des sanctuaires vivants. Après la Nuit de Verre, les racines sacrées l’ont maintenue en vie alors que tout son ordre disparaissait. Depuis, elle entend les arbres murmurer des noms qu’elle n’a jamais connus.",
        en: "Maëra belonged to an ancient line of protectors of the living sanctuaries. After the Night of Glass, sacred roots kept her alive while her entire order vanished. Since then, she hears the trees whisper names she has never known.",
      },
      secretHint: {
        fr: "L’ambre incrusté dans son armure contient une pulsation semblable à celle du Cœur-Rune, mais plus lente, presque endormie.",
        en: "The amber embedded in her armor carries a pulse similar to the Rune-Heart’s, but slower, almost asleep.",
      },
    },
    affinities: { fire: 0, electric: 1, water: 0, nature: 2 },
    attackElement: "nature",
    weakTo: "fire",
    passiveName: { fr: "Rempart d’ambre", en: "Amber Bulwark" },
    passiveIcon: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_rampart_d_ambre.webp",
    passive: {
      fr: "Commence chaque combat avec 5 de barrière.",
      en: "Starts each battle with 5 barrier.",
    },
    skills: [
      {
        name: { fr: "Égide", en: "Aegis" },
        cost: { nature: 12 },
        desc: { fr: "10 barrière.", en: "Gain 10 barrier." },
        effect: (s, c) => (addBarrier(c, 10)),
      },
      {
        name: { fr: "Soin", en: "Heal" },
        cost: { nature: 16 },
        desc: { fr: "Soigne 20.", en: "Heals 20 HP." },
        effect: (s, c) => heal(c, 20, c),
      },
      {
        name: { fr: "Entrave", en: "Snare" },
        cost: { nature: 10 },
        desc: { fr: "Stun 3 tour.", en: "Stuns for 3 turn." },
        effect: (s, c, e) => addStatus(e, "stun", 3, 0),
      },
    ],
  },

  {
    id: "azure_arcanist",
    name: { fr: "Arcaniste Azur", en: "Azure Arcanist" },
    maxHp: 85,
    flavor: {
      fr: "Un mage érudit qui manipule les marées arcaniques pour submerger ses adversaires.",
      en: "A learned mage who manipulates arcane tides to overwhelm his enemies.",
    },
    lore: {
      firstName: { fr: "Elyan", en: "Elyan" },
      lastName: { fr: "Orvayne", en: "Orvayne" },
      age: 27,
      story: {
        fr: "Érudit des marées arcaniques, Elyan étudiait les flux runiques bien avant la chute. Ses recherches furent interdites lorsqu’il affirma que le Cœur-Rune ne diffusait pas seulement de l’énergie, mais retenait aussi quelque chose.",
        en: "A scholar of arcane tides, Elyan studied runic flows long before the fall. His research was forbidden when he claimed the Rune-Heart did not only release energy, but also held something back.",
      },
      secretHint: {
        fr: "Ses notes mentionnent une phrase effacée dans toutes les archives : « le Cœur n’est pas la source, il est le verrou ».",
        en: "His notes mention a phrase erased from every archive: “the Heart is not the source, it is the lock.”",
      },
    },
    affinities: { fire: 1, water: 2 },
    attackElement: "water",
    weakTo: "nature",
    passiveName: { fr: "Marée intérieure", en: "Inner Tide" },
    passiveIcon: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_maree_interieure.webp",
    passive: {
      fr: "Gagne 1 mana eau au début de chaque tour.",
      en: "Gains 1 water mana at the start of each turn.",
    },
    skills: [
      {
        name: { fr: "Vague", en: "Wave" },
        cost: { water: 16 },
        desc: { fr: "18 dégâts.", en: "Deals 18 damage." },
        effect: (s, c, e) => elementalDamage(c, e, 18, "water"),
      },
      {
        name: { fr: "Arc", en: "Arc" },
        cost: { water: 10 },
        desc: { fr: "10 dégâts.", en: "Deals 10 damage." },
        effect: (s, c, e) => elementalDamage(c, e, 10, "water"),
      },
      {
        name: { fr: "Conversion", en: "Conversion" },
        cost: { fire: 4 },
        desc: {
          fr: "Transforme 5 gemmes en eau.",
          en: "Transforms 5 gems into water.",
        },
        effect: async (s, c) => {
          transformRandom("water", 5);
          await pulseTransforms();
        },
      },
    ],
  },

  {
    id: "moss_oracle",
    name: { fr: "Oracle des Mousses", en: "Moss Oracle" },
    maxHp: 95,
    flavor: {
      fr: "Une oracle liée aux racines anciennes, capable d’appliquer des poisons amplifiés, de soigner et de manipuler la nature.",
      en: "An oracle bound to ancient roots, able to apply amplified poisons, heal, and manipulate nature.",
    },
    lore: {
      firstName: { fr: "Nalya", en: "Nalya" },
      lastName: { fr: "Vermousse", en: "Vermoss" },
      age: 36,
      story: {
        fr: "Nalya vivait recluse dans les forêts basses d’Astréon, là où les anciens sceaux touchaient les racines du monde. Depuis la Nuit de Verre, elle parle parfois avec des voix qui ne lui appartiennent pas, comme si la terre se souvenait à travers elle.",
        en: "Nalya lived in seclusion within the low forests of Astreon, where ancient seals touched the roots of the world. Since the Night of Glass, she sometimes speaks with voices that are not her own, as if the earth remembers through her.",
      },
      secretHint: {
        fr: "Elle affirme que le royaume ne meurt pas : il rêve. Et dans ce rêve, quelque chose gratte contre la pierre du trône.",
        en: "She claims the kingdom is not dying: it is dreaming. And in that dream, something scratches against the stone of the throne.",
      },
    },
    affinities: { water: 1, nature: 2 },
    attackElement: "nature",
    weakTo: "fire",
    passiveName: { fr: "Venin des racines", en: "Root Venom" },
    passiveIcon: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_venin_des_racines.webp",
    passive: {
      fr: "Les poisons que Nalya applique infligent le double de dégâts.",
      en: "Poisons applied by Nalya deal double damage.",
    },
    skills: [
      {
        name: { fr: "Poison", en: "Poison" },
        cost: { nature: 10 },
        desc: { fr: "Poison 3 tours.", en: "Poisons for 3 turns." },
        effect: (s, c, e) => addStatus(e, "poison", 3, 3, c),
      },
      {
        name: { fr: "Germination", en: "Germination" },
        cost: { nature: 8 },
        desc: {
          fr: "3 transformations + soin 8.",
          en: "3 transformations + heals 8 HP.",
        },
        effect: async (s, c) => {
          transformRandom("nature", 3);
          heal(c, 8);
          await pulseTransforms();
        },
      },
      {
        name: { fr: "Brume", en: "Mist" },
        cost: { water: 12 },
        desc: {
          fr: "-30% dégâts reçus (2 tours).",
          en: "-30% damage taken for 2 turns.",
        },
        effect: (s, c) => addStatus(c, "ward", 2, 0),
      },
    ],
  },

  {
    id: "storm_savant",
    name: { fr: "Savant des Tempêtes", en: "Storm Savant" },
    maxHp: 88,
    flavor: {
      fr: "Un maître des tempêtes, capable de paralyser ses ennemis puis de disperser leur mana sous l’effet de l’orage.",
      en: "A master of storms, able to paralyze enemies and scatter their mana through the storm.",
    },
    lore: {
      firstName: { fr: "Teren", en: "Teren" },
      lastName: { fr: "Volkran", en: "Volkran" },
      age: 59,
      story: {
        fr: "Teren était un inventeur obsédé par les orages runiques. Le soir de la Nuit de Verre, il vit un éclair frapper le palais sans toucher le ciel. Depuis, chaque tempête lui montre la même silhouette assise derrière le trône.",
        en: "Teren was an inventor obsessed with runic storms. On the night of the Night of Glass, he saw lightning strike the palace without touching the sky. Since then, every storm shows him the same silhouette seated behind the throne.",
      },
      secretHint: {
        fr: "Ses éclairs ne tombent jamais au hasard : ils tracent parfois le symbole d’un sceau inconnu.",
        en: "His lightning never strikes at random: sometimes it traces the symbol of an unknown seal.",
      },
    },
    affinities: { electric: 3 },
    attackElement: "electric",
    weakTo: "nature",
    passiveName: { fr: "Siphon orageux", en: "Storm Siphon" },
    passiveIcon: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_siphon_orageux.webp",
    passive: {
      fr: "À chaque tour d’étourdissement ennemi, l’ennemi perd 1 mana aléatoire.",
      en: "Each enemy stun turn makes the enemy lose 1 random mana.",
    },
    skills: [
      {
        name: { fr: "Éclair", en: "Lightning Bolt" },
        cost: { electric: 16 },
        desc: {
          fr: "12 dégâts + mini stun.",
          en: "Deals 12 damage + minor stun.",
        },
        effect: (s, c, e) => {
          elementalDamage(c, e, 12, "electric");
          addStatus(e, "stun", 1, 0);
        },
      },
      {
        name: { fr: "Paralysie", en: "Paralysis" },
        cost: { electric: 12 },
        desc: { fr: "Stun 2 tour.", en: "Stuns for 2 turn." },
        effect: (s, c, e) => addStatus(e, "stun", 2, 0),
      },
      {
        name: { fr: "Charge", en: "Charge" },
        cost: { water: 12 },
        desc: {
          fr: "+9 mana électrique.",
          en: "+9 electric mana.",
        },
        effect: (s, c) => gainMana(c, { electric: 9 }),
      },
    ],
  },

  {
    id: "silver_broker",
    name: { fr: "Courtier d’Argent", en: "Silver Broker" },
    maxHp: 95,
    flavor: {
      fr: "Un négociant impitoyable, transformant l’or en arme mortelle.",
      en: "A ruthless broker who turns gold into a deadly weapon.",
    },
    lore: {
      firstName: { fr: "Silas", en: "Silas" },
      lastName: { fr: "Dorn", en: "Dorn" },
      age: 45,
      story: {
        fr: "Silas faisait commerce de reliques interdites avant la chute. Il prétend avoir vendu, des années avant la Nuit de Verre, une clé qui n’ouvrait aucune porte connue. Depuis, ses contrats portent parfois une signature qui n’est pas la sienne.",
        en: "Silas traded forbidden relics before the fall. He claims that years before the Night of Glass, he sold a key that opened no known door. Since then, his contracts sometimes bear a signature that is not his own.",
      },
      secretHint: {
        fr: "Il sait que certaines dettes ne sont pas payées en or, mais en souvenirs. Et le Cœur-Rune semble encore réclamer les siens.",
        en: "He knows that some debts are not paid in gold, but in memories. And the Rune-Heart still seems to demand its own.",
      },
    },
    affinities: { nature: 1, electric: 1 },
    attackElement: "nature",
    weakTo: "fire",
    passiveName: { fr: "Retour sur investissement", en: "Return on investment" },
    passiveIcon: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_retour_sur_investissement.webp",
    passive: {
      fr: "Gagne 2 or au début de chaque tour.",
      en: "Gains 2 gold at the start of each turn.",
    },
    skills: [
      {
        name: { fr: "Frappe", en: "Strike" },
        cost: { gold: 20 },
        desc: { fr: "12 dégâts.", en: "Deals 12 damage." },
        effect: (s, c, e) => elementalDamage(c, e, 12, "nature"),
      },
      {
        name: { fr: "Taxe", en: "Tax" },
        cost: { gold: 12 },
        desc: { fr: "Vole 6 mana.", en: "Steals 6 mana." },
        effect: (s, c, e) => castOccultTax(s, c, e),
      },
      {
        name: { fr: "Corruption", en: "Corruption" },
        cost: { gold: 8 },
        desc: { fr: "Stun 2 tour.", en: "Stuns for 2 turn." },
        effect: (s, c, e) => addStatus(e, "stun", 2, 0),
      },
    ],
  },
];

const EXTRA_HERO_SKILLS = {
  runeblade: [
    {
      id: "runeblade_flame_riposte",
      name: { fr: "Riposte ardente", en: "Burning Riposte" },
      skillPointCost: 1,
      cost: { fire: 14, electric: 7 },
      desc: { fr: "Inflige 10 dégâts feu et gagne 6 barrière.", en: "Deals 10 fire damage and gains 6 barrier." },
      effect: (s, c, e) => {
        elementalDamage(c, e, 10, "fire");
        addBarrier(c, 6);
      }
    },
    {
      id: "runeblade_bloodspark",
      name: { fr: "Étincelle de sang", en: "Bloodspark" },
      skillPointCost: 2,
      cost: { fire: 18 },
      desc: { fr: "Sacrifie 4 PV pour infliger 26 dégâts feu.", en: "Sacrifices 4 HP to deal 26 fire damage." },
      effect: (s, c, e) => {
        c.hp = Math.max(1, c.hp - 4);
        elementalDamage(c, e, 26, "fire");
      }
    },
    {
      id: "runeblade_cinder_execution",
      name: { fr: "Exécution de cendres", en: "Cinder Execution" },
      skillPointCost: 3,
      cost: { fire: 29 },
      desc: { fr: "Inflige 34 dégâts feu. Très puissant.", en: "Deals 34 fire damage. Very powerful." },
      effect: (s, c, e) => elementalDamage(c, e, 34, "fire")
    },
    {
      id: "runeblade_phoenix_oath",
      name: { fr: "Serment du Phénix", en: "Phoenix Oath" },
      skillPointCost: 4,
      cost: { fire: 33, electric: 18 },
      desc: { fr: "Inflige 22 dégâts feu, soigne 18 PV et donne Puissance 2 tours.", en: "Deals 22 fire damage, heals 18 HP, and grants Power for 2 turns." },
      effect: (s, c, e) => {
        elementalDamage(c, e, 22, "fire");
        heal(c, 18, c);
        addStatus(c, "power", 2, 3, c);
      }
    }
  ],

  amber_guard: [
    {
      id: "amber_guard_thorn_wall",
      name: { fr: "Mur d’épines", en: "Thorn Wall" },
      skillPointCost: 1,
      cost: { nature: 18 },
      desc: { fr: "Gagne 14 barrière et empoisonne 2 tours.", en: "Gains 14 barrier and poisons for 2 turns." },
      effect: (s, c, e) => {
        addBarrier(c, 14);
        addStatus(e, "poison", 2, 3, c);
      }
    },
    {
      id: "amber_guard_renewal",
      name: { fr: "Renouveau", en: "Renewal" },
      skillPointCost: 2,
      cost: { nature: 22, water: 9 },
      desc: { fr: "Soigne 32 PV.", en: "Heals 32 HP." },
      effect: (s, c) => heal(c, 32, c)
    },
    {
      id: "amber_guard_living_bastion",
      name: { fr: "Bastion vivant", en: "Living Bastion" },
      skillPointCost: 3,
      cost: { nature: 27, gold: 9 },
      desc: { fr: "Double ta barrière actuelle, minimum +18.", en: "Doubles your current barrier, minimum +18." },
      effect: (s, c) => {
        const gain = Math.max(18, c.barrier || 0);
        addBarrier(c, gain);
      }
    },
    {
      id: "amber_guard_last_seed",
      name: { fr: "Dernière graine", en: "Last Seed" },
      skillPointCost: 4,
      cost: { nature: 36, water: 18 },
      desc: { fr: "Soigne 25 PV, gagne 20 barrière et Protection 2 tours.", en: "Heals 25 HP, gains 20 barrier, and grants Protection for 2 turns." },
      effect: (s, c) => {
        heal(c, 25, c);
        addBarrier(c, 20);
        addStatus(c, "ward", 2, 0, c);
      }
    }
  ],

  azure_arcanist: [
    {
      id: "azure_arcanist_torrent",
      name: { fr: "Torrent", en: "Torrent" },
      skillPointCost: 1,
      cost: { water: 22 },
      desc: { fr: "Inflige 22 dégâts eau.", en: "Deals 22 water damage." },
      effect: (s, c, e) => elementalDamage(c, e, 22, "water")
    },
    {
      id: "azure_arcanist_flood",
      name: { fr: "Déluge", en: "Deluge" },
      skillPointCost: 2,
      cost: { fire: 7, electric: 7 },
      desc: { fr: "Transforme 7 gemmes en eau.", en: "Transforms 7 gems into water." },
      effect: async () => {
        transformRandom("water", 7);
        await pulseTransforms();
      }
    },
    {
      id: "azure_arcanist_mirror_tide",
      name: { fr: "Marée miroir", en: "Mirror Tide" },
      skillPointCost: 3,
      cost: { water: 17, electric: 9 },
      desc: { fr: "Inflige 16 dégâts eau et gagne autant de barrière que la moitié des dégâts infligés.", en: "Deals 16 water damage and gains barrier equal to half the damage dealt." },
      effect: (s, c, e) => {
        const dealt = elementalDamage(c, e, 16, "water");
        addBarrier(c, Math.ceil(dealt / 2));
      }
    },
    {
      id: "azure_arcanist_absolute_zero",
      name: { fr: "Zéro absolu", en: "Absolute Zero" },
      skillPointCost: 4,
      cost: { water: 26, electric: 16 },
      desc: { fr: "Inflige 24 dégâts eau et étourdit 2 tours.", en: "Deals 24 water damage and stuns for 2 turns." },
      effect: (s, c, e) => {
        elementalDamage(c, e, 24, "water");
        addStatus(e, "stun", 2, 0, c);
      }
    }
  ],

  moss_oracle: [
    {
      id: "moss_oracle_toxic_bloom",
      name: { fr: "Floraison toxique", en: "Toxic Bloom" },
      skillPointCost: 1,
      cost: { nature: 16 },
      desc: { fr: "Poison puissant pendant 4 tours.", en: "Powerful poison for 4 turns." },
      effect: (s, c, e) => addStatus(e, "poison", 4, 5, c)
    },
    {
      id: "moss_oracle_old_roots",
      name: { fr: "Racines anciennes", en: "Ancient Roots" },
      skillPointCost: 2,
      cost: { nature: 18, water: 7 },
      desc: { fr: "Stun 1 tour et gagne 10 barrière.", en: "Stuns for 1 turn and gains 10 barrier." },
      effect: (s, c, e) => {
        addStatus(e, "stun", 1, 0, c);
        addBarrier(c, 10);
      }
    },
    {
      id: "moss_oracle_spore_debt",
      name: { fr: "Dette de spores", en: "Spore Debt" },
      skillPointCost: 3,
      cost: { nature: 27 },
      desc: { fr: "Applique 3 poisons faibles séparés.", en: "Applies 3 separate weak poisons." },
      effect: (s, c, e) => {
        addStatus(e, "poison", 3, 2, c);
        addStatus(e, "poison", 3, 2, c);
        addStatus(e, "poison", 3, 2, c);
      }
    },
    {
      id: "moss_oracle_worldroot",
      name: { fr: "Racine-monde", en: "Worldroot" },
      skillPointCost: 4,
      cost: { nature: 36, water: 14 },
      desc: { fr: "Soigne 20 PV, transforme 8 gemmes en nature et empoisonne 4 tours.", en: "Heals 20 HP, transforms 8 gems into nature, and poisons for 4 turns." },
      effect: async (s, c, e) => {
        heal(c, 20, c);
        transformRandom("nature", 8);
        addStatus(e, "poison", 4, 4, c);
        await pulseTransforms();
      }
    }
  ],

  storm_savant: [
    {
      id: "storm_savant_overload",
      name: { fr: "Surcharge", en: "Overload" },
      skillPointCost: 1,
      cost: { fire: 10, water: 10 },
      desc: { fr: "Gagne +15 mana électrique.", en: "Gains +15 electric mana." },
      effect: (s, c) => gainMana(c, { electric: 15 })
    },
    {
      id: "storm_savant_chain_lightning",
      name: { fr: "Chaîne d’éclairs", en: "Chain Lightning" },
      skillPointCost: 2,
      cost: { electric: 27 },
      desc: { fr: "Inflige 20 dégâts électriques et stun 1 tour.", en: "Deals 20 electric damage and stuns for 1 turn." },
      effect: (s, c, e) => {
        elementalDamage(c, e, 20, "electric");
        addStatus(e, "stun", 1, 0, c);
      }
    },
    {
      id: "storm_savant_static_field",
      name: { fr: "Champ statique", en: "Static Field" },
      skillPointCost: 3,
      cost: { electric: 12, water: 9 },
      desc: { fr: "Stun 1 tour et transforme 5 gemmes en électrique.", en: "Stuns for 1 turn and transforms 5 gems into electric." },
      effect: async (s, c, e) => {
        addStatus(e, "stun", 1, 0, c);
        transformRandom("electric", 5);
        await pulseTransforms();
      }
    },
    {
      id: "storm_savant_thunder_trial",
      name: { fr: "Jugement du tonnerre", en: "Thunder Trial" },
      skillPointCost: 4,
      cost: { electric: 40},
      desc: { fr: "Inflige 30 dégâts électriques. Si la cible est stun, inflige 12 dégâts bonus.", en: "Deals 30 electric damage. If the target is stunned, deals 12 bonus damage." },
      effect: (s, c, e) => {
        elementalDamage(c, e, 30, "electric");
        if (hasStatus(e, "stun")) elementalDamage(c, e, 12, "electric");
      }
    }
  ],

  silver_broker: [
    {
      id: "silver_broker_black_contract",
      name: { fr: "Contrat noir", en: "Black Contract" },
      skillPointCost: 1,
      cost: { gold: 27 },
      desc: { fr: "Inflige 22 dégâts nature.", en: "Deals 22 nature damage." },
      effect: (s, c, e) => elementalDamage(c, e, 22, "nature")
    },
    {
      id: "silver_broker_debt_chain",
      name: { fr: "Chaîne de dette", en: "Debt Chain" },
      skillPointCost: 2,
      cost: { gold: 20 },
      desc: { fr: "Vole du mana et stun 1 tour.", en: "Steals mana and stuns for 1 turn." },
      effect: (s, c, e) => {
        castOccultTax(s, c, e);
        addStatus(e, "stun", 1, 0, c);
      }
    },
    {
      id: "silver_broker_interest_rate",
      name: { fr: "Taux d’intérêt", en: "Interest Rate" },
      skillPointCost: 3,
      cost: { gold: 31, electric: 9 },
desc: { 
  fr: "Inflige 12 dégâts nature +1 par or gagné ce combat. L’or est consommé.", 
  en: "Deals 12 nature damage +1 per gold earned this battle. Gold is consumed." 
},      effect: (s, c, e) => {
        const bonus = Math.max(0, Math.min(
          Math.floor(Number(s.combatGoldEarned || 0)),
          Math.floor(Number(totalGold() || 0))
        ));
        elementalDamage(c, e, 12 + bonus, "nature");
        if (bonus > 0) {
          spendGold(bonus);
          spendCombatGoldReserve(bonus);
          addLog({
            fr: `Taux d’intérêt prélève ${bonus} or gagné pendant ce combat.`,
            en: `Interest Rate deducts ${bonus} gold earned during this battle.`
          }, "player");
        }
      }
    },
    {
      id: "silver_broker_bankruptcy",
      name: { fr: "Banqueroute", en: "Bankruptcy" },
      skillPointCost: 4,
      cost: { gold: 44, electric: 10 },
desc: { 
  fr: "Inflige 18 dégâts nature. Dépense tout l’or restant : +1 dégât par 10 or.", 
  en: "Deals 18 nature damage. Spends all remaining gold: +1 damage per 10 gold." 
},      effect: (s, c, e) => {
        const availableGold = Math.max(0, Math.floor(Number(totalGold() || 0)));
        const bonus = Math.floor(availableGold / 10);
        const spent = bonus * 10;
        elementalDamage(c, e, 18 + bonus, "nature");
        if (spent > 0) {
          spendGold(spent);
          s.combatGoldEarned = Math.max(0, Math.floor(Number(s.combatGoldEarned || 0)) - spent);
          addLog({
            fr: `Banqueroute consomme ${spent} or supplémentaire pour +${bonus} dégât(s).`,
            en: `Bankruptcy consumes ${spent} extra gold for +${bonus} damage.`
          }, "player");
        }
      }
    }
  ]
};

function ensureHeroSkillIds(hero) {
  if (!hero?.skills) return;
  hero.skills.forEach((skill, index) => {
    if (!skill.id) skill.id = `${hero.id}_base_${index}`;
  });
}


const ENEMY_SKILL_IMAGE_BY_ID = {
  brutal: "/wp-content/themes/astreon-theme/game/img/enemyskills/assaut_brutal.webp",
  bind_enemy: "/wp-content/themes/astreon-theme/game/img/enemyskills/entrave_spectral.webp",
  storm_edge: "/wp-content/themes/astreon-theme/game/img/enemyskills/lame_d_orage.webp",
  static_snare: "/wp-content/themes/astreon-theme/game/img/enemyskills/entrave_statique.webp",
  tax_curse: "/wp-content/themes/astreon-theme/game/img/enemyskills/taxe_maudite.webp",
  storm_brand: "/wp-content/themes/astreon-theme/game/img/enemyskills/marque_d_orage.webp",
  debt_seal: "/wp-content/themes/astreon-theme/game/img/enemyskills/sceaud_de_dette.webp",
  dragon_roar: "/wp-content/themes/astreon-theme/game/img/enemyskills/souffle_runique.webp",
  infernal_brand: "/wp-content/themes/astreon-theme/game/img/enemyskills/marque_infernale.webp",
  toxic_spores: "/wp-content/themes/astreon-theme/game/img/enemyskills/spores_toxiques.webp",
  thunder_chains: "/wp-content/themes/astreon-theme/game/img/enemyskills/chaines_de_foudre.webp",
  corrupted_waters: "/wp-content/themes/astreon-theme/game/img/enemyskills/eaux_corrompues.webp",
  throne_grip: "/wp-content/themes/astreon-theme/game/img/enemyskills/entrave_spectral.webp",
  eternal_call: "/wp-content/themes/astreon-theme/game/img/enemyskills/8e42810e-ffb6-475d-9660-6f0e78fbb675.webp",
};

const SKILL_IMAGE_BY_ID = {
  runeblade_base_0: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_frappe_runique.webp",
  runeblade_base_1: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_marque.webp",
  runeblade_base_2: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_cri.webp",
  runeblade_flame_riposte: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_riposte_ardente.webp",
  runeblade_bloodspark: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_etincelle_de_sang.webp",
  runeblade_cinder_execution: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_execution_de_cendre.webp",
  runeblade_phoenix_oath: "/wp-content/themes/astreon-theme/game/img/skills/runeblade_serment_du_phenix.webp",

  amber_guard_base_0: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_egide.webp",
  amber_guard_base_1: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_soin.webp",
  amber_guard_base_2: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_entrave.webp",
  amber_guard_thorn_wall: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_mur-d-epines.webp",
  amber_guard_renewal: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_renouveau.webp",
  amber_guard_living_bastion: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_bastion_vivant.webp",
  amber_guard_last_seed: "/wp-content/themes/astreon-theme/game/img/skills/amber_guard_derniere_graine.webp",

  azure_arcanist_base_0: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_vague.webp",
  azure_arcanist_base_1: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_arc.webp",
  azure_arcanist_base_2: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_conversion.webp",
  azure_arcanist_torrent: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_torrent.webp",
  azure_arcanist_flood: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_deluge.webp",
  azure_arcanist_mirror_tide: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_maree-mirroire.webp",
  azure_arcanist_absolute_zero: "/wp-content/themes/astreon-theme/game/img/skills/azure_arcanist_zero_absolu.webp",

  moss_oracle_base_0: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_poison.webp",
  moss_oracle_base_1: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_germination.webp",
  moss_oracle_base_2: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_brume.webp",
  moss_oracle_toxic_bloom: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_floraison_toxique.webp",
  moss_oracle_old_roots: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_racines-anciennes.webp",
  moss_oracle_spore_debt: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_dette_de_spores.webp",
  moss_oracle_worldroot: "/wp-content/themes/astreon-theme/game/img/skills/moss_oracle_racine_monde.webp",

  storm_savant_base_0: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_eclair.webp",
  storm_savant_base_1: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_paralysie.webp",
  storm_savant_base_2: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_charge.webp",
  storm_savant_overload: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_surcharge.webp",
  storm_savant_chain_lightning: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_chaine_d_eclairs.webp",
  storm_savant_static_field: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_champ_statique.webp",
  storm_savant_thunder_trial: "/wp-content/themes/astreon-theme/game/img/skills/storm_savant_jugement_du_tonnerre.webp",

  silver_broker_base_0: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_frappe.webp",
  silver_broker_base_1: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_taxe.webp",
  silver_broker_base_2: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_corruption.webp",
  silver_broker_black_contract: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_contrat_noir.webp",
  silver_broker_debt_chain: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_chaine_de_dette.webp",
  silver_broker_interest_rate: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_taux_d_interet.webp",
  silver_broker_bankruptcy: "/wp-content/themes/astreon-theme/game/img/skills/silver_broker_banqueroute.webp",
};

function skillImageSrc(skill) {
  return skill?.image || SKILL_IMAGE_BY_ID[skill?.id] || ENEMY_SKILL_IMAGE_BY_ID[skill?.id] || "";
}

function isEnemySkillImage(skill) {
  return !!ENEMY_SKILL_IMAGE_BY_ID[skill?.id];
}

function skillImageMarkup(skill, className = "skill-icon") {
  const src = skillImageSrc(skill);
  if (!src) return "";
  return `<span class="${className}-wrap"><img src="${escapeHtml(src)}" alt="" class="${className}" loading="lazy" decoding="async"></span>`;
}

function showSkillCastAnimation(skill, caster) {
  const src = skillImageSrc(skill);
  if (!src || typeof document === "undefined") return Promise.resolve();

  const overlay = document.createElement("div");
  const sideClass = caster?.isPlayer ? "is-player" : "is-enemy";
  const mobileLite = isMobileCombatLite();

  overlay.className = `skill-cast-overlay premium-cast-vfx ${sideClass}${mobileLite ? " mobile-lite-cast" : ""}`;
  overlay.setAttribute("aria-hidden", "true");

  const label = localized(skill?.name || "");

  const itemClass = skill?.isItem ? "is-item" : "";

  overlay.innerHTML = mobileLite
    ? `
  <div class="skill-cast-card ${itemClass}">
    <img src="${escapeHtml(src)}" alt="" class="skill-cast-image" decoding="async">
    <div class="skill-cast-title">${escapeHtml(label)}</div>
  </div>
`
    : `
  <div class="skill-cast-burst"></div>
  <div class="skill-cast-card ${itemClass}">
    <img src="${escapeHtml(src)}" alt="" class="skill-cast-image" decoding="async">
    <div class="skill-cast-title">${escapeHtml(label)}</div>
  </div>
`;

  document.body.appendChild(overlay);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const duration = prefersReducedMotion ? 220 : 980;
  const endingDuration = prefersReducedMotion ? 80 : 180;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      overlay.classList.add("is-ending");
      window.setTimeout(() => {
        overlay.remove();
        resolve();
      }, endingDuration);
    }, duration);
  });
}

function showPlayerSkillCastAnimation(skill) {
  return showSkillCastAnimation(skill, state.player || { isPlayer: true });
}

function showEnemySkillCastAnimation(skill) {
  return showSkillCastAnimation(skill, state.enemy || { isPlayer: false });
}

function getHeroTemplateById(heroId = state.save?.heroId) {
  return HEROES.find((h) => h.id === heroId) || HEROES[0];
}

function getHeroAllSkills(heroId = state.save?.heroId) {
  const hero = getHeroTemplateById(heroId);
  ensureHeroSkillIds(hero);
  return [...hero.skills, ...(EXTRA_HERO_SKILLS[hero.id] || [])];
}

function normalizeSkillProgress(save = state.save) {
  if (!save) return;

  if (!save.unlockedHeroSkills || typeof save.unlockedHeroSkills !== "object") {
    save.unlockedHeroSkills = {};
  }

  if (!save.activeHeroSkills || typeof save.activeHeroSkills !== "object") {
    save.activeHeroSkills = {};
  }

  HEROES.forEach((hero) => {
    ensureHeroSkillIds(hero);

    const baseIds = hero.skills.slice(0, 3).map((s) => s.id);

    if (!Array.isArray(save.unlockedHeroSkills[hero.id])) {
      save.unlockedHeroSkills[hero.id] = [...baseIds];
    } else {
      baseIds.forEach((id) => {
        if (!save.unlockedHeroSkills[hero.id].includes(id)) {
          save.unlockedHeroSkills[hero.id].push(id);
        }
      });
    }

    if (!Array.isArray(save.activeHeroSkills[hero.id])) {
      save.activeHeroSkills[hero.id] = [...baseIds];
    }

    save.activeHeroSkills[hero.id] = save.activeHeroSkills[hero.id]
      .filter((id) => save.unlockedHeroSkills[hero.id].includes(id))
      .slice(0, 3);

    while (save.activeHeroSkills[hero.id].length < 3) {
      const missing = baseIds.find((id) => !save.activeHeroSkills[hero.id].includes(id));
      if (!missing) break;
      save.activeHeroSkills[hero.id].push(missing);
    }
  });
}

function getActiveHeroSkills(heroId = state.save?.heroId) {
  normalizeSkillProgress();
  const all = getHeroAllSkills(heroId);
  const activeIds = state.save?.activeHeroSkills?.[heroId] || [];
  return activeIds.map((id) => all.find((s) => s.id === id)).filter(Boolean);
}

function costToHtml(cost = {}) {
  return Object.entries(cost)
    .map(([k, v]) => `<span class="cost-part">${v} ${iconMarkup(iconOf(k), k, "cost-icon")}</span>`)
    .join("");
}

const LEVELS = [
  {
    id: 1,
    name: { fr: "Sentier des Cendres", en: "Path of Ashes" },
    difficulty: { fr: "Facile", en: "Easy" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/sentier_cendres_board.webp",
    cardFocus: "center 41%",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/sentier_cendres_board.webp",

    lore: {
      description: {
        fr: "Ancienne route sacrée reliant les villages extérieurs aux premiers sanctuaires d’Astréon.",
        en: "An ancient sacred road connecting the outer villages to Astreon’s first sanctuaries.",
      },
      past: {
        fr: "Avant la Nuit de Verre, le Sentier des Cendres servait aux pèlerins et aux messagers runiques. Des braseros y brûlaient jour et nuit pour guider les voyageurs.",
        en: "Before the Night of Glass, the Path of Ashes served pilgrims and runic messengers. Braziers burned there day and night to guide travelers.",
      },
      present: {
        fr: "Aujourd’hui, la route est couverte de suie froide. Les pierres gardent la chaleur d’un feu qui aurait dû s’éteindre depuis des années.",
        en: "Today, the road is covered in cold soot. The stones still hold the heat of a fire that should have gone out years ago.",
      },
      secretHint: {
        fr: "Certains disent que les premières cendres ne viennent pas d’un incendie, mais d’un sceau ouvert trop tôt.",
        en: "Some say the first ashes did not come from a fire, but from a seal opened too soon.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/gobelin_braise_fer.webp",
    enemy: {
      name: { fr: "Gobelin braise-fer", en: "Iron-Ember Goblin" },
      lore: {
        title: {
          fr: "Premier gardien du verrou extérieur",
          en: "First guardian of the outer lock",
        },
        age: { fr: "Inconnu", en: "Unknown" },
        past: {
          fr: "Le Gobelin braise-fer n’était autrefois qu’un éclaireur des forges basses, chargé d’entretenir les feux sacrés du sentier.",
          en: "The Iron-Ember Goblin was once only a scout from the lower forges, tasked with maintaining the sacred fires along the path.",
        },
        experience: {
          fr: "Il a vu les premiers sceaux céder pendant la Nuit de Verre. Depuis, son esprit brûle en boucle dans le souvenir de cette catastrophe.",
          en: "He saw the first seals break during the Night of Glass. Since then, his mind has burned endlessly in the memory of that catastrophe.",
        },
        secretHint: {
          fr: "Il répète parfois que les cendres ont vu le trône avant les hommes.",
          en: "He sometimes repeats that the ashes saw the throne before mankind did.",
        },
      },
      maxHp: 140,
      affinities: { fire: 2, water: 0, nature: 0, electric: 1 },
      attackElement: "fire",
      weakTo: "water",
      ai: "aggressive",
      skills: [
        {
          id: "brutal",
          name: { fr: "Assaut brutal", en: "Brutal Assault" },
          cost: { fire: 10 },
          desc: { fr: "Inflige 14 dégâts feu.", en: "Deals 14 fire damage." },
          effects: [["e", "elementalDamage", null, 14, "fire"]],
        },
      ],
    },
  },

  {
    id: 2,
    name: { fr: "Marais de Verre", en: "Glass Marsh" },
    difficulty: { fr: "Modéré", en: "Moderate" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/marais_verre_board.webp",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/marais_verre_board.webp",

    lore: {
      description: {
        fr: "Un ancien bassin rituel où les prêtres lisaient les reflets des runes dans l’eau sacrée.",
        en: "An ancient ritual basin where priests read the reflections of runes in sacred water.",
      },
      past: {
        fr: "Le Marais de Verre était autrefois un lieu de divination. Les morts importants y étaient confiés aux eaux afin que leurs souvenirs rejoignent les archives du royaume.",
        en: "The Glass Marsh was once a place of divination. Important dead were entrusted to its waters so their memories could join the kingdom’s archives.",
      },
      present: {
        fr: "Après la Nuit de Verre, l’eau s’est figée par endroits comme du cristal malade. Des voix remontent encore de la vase.",
        en: "After the Night of Glass, the water hardened in places like diseased crystal. Voices still rise from the mud.",
      },
      secretHint: {
        fr: "Les reflets du marais ne montrent pas le passé : ils montrent parfois ce que le Cœur-Rune essaie d’oublier.",
        en: "The marsh’s reflections do not show the past: sometimes they show what the Rune-Heart is trying to forget.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/necromancienne_marais.webp",
    enemy: {
      name: { fr: "Nécromancienne des marais", en: "Marsh Necromancer" },
      lore: {
        title: { fr: "Gardienne des eaux mortes", en: "Guardian of the dead waters" },
        age: { fr: "Plus de 120 ans", en: "Over 120 years" },
        past: {
          fr: "La Nécromancienne des marais était autrefois une prêtresse funéraire chargée d’écouter les dernières paroles des défunts.",
          en: "The Marsh Necromancer was once a funerary priestess tasked with listening to the final words of the dead.",
        },
        experience: {
          fr: "Elle a recueilli les murmures de centaines de morts après la chute. Certains lui ont parlé du Cœur-Rune, d’autres de ce qui respirait derrière le trône.",
          en: "She gathered the whispers of hundreds of dead after the fall. Some spoke to her of the Rune-Heart, others of what breathed behind the throne.",
        },
        secretHint: {
          fr: "Elle affirme que tous les morts d’Astréon ne reposent pas sous terre. Certains sont enfermés plus profondément.",
          en: "She claims not all of Astreon’s dead rest underground. Some are locked away much deeper.",
        },
      },
      maxHp: 180,
      affinities: { fire: 0, water: 1, nature: 2, electric: 0 },
      attackElement: "nature",
      weakTo: "fire",
      ai: "control",
      skills: [
        {
          id: "bind_enemy",
          name: { fr: "Entrave spectrale", en: "Spectral Bind" },
          cost: { water: 8 },
          desc: { fr: "Étourdit 2 tour.", en: "Stuns for 2 turn." },
          effects: [["addStatus", null, null, "stun", 2, 0]],
        },
      ],
    },
  },

  {
    id: 3,
    name: { fr: "Bastion des Orages", en: "Storm Bastion" },
    difficulty: { fr: "Difficile", en: "Hard" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/bastion_orages_board.webp",
    cardFocus: "center 20%",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/bastion_orages_board.webp",

    lore: {
      description: {
        fr: "Forteresse militaire bâtie sur les hauteurs du nord pour canaliser les tempêtes runiques.",
        en: "A military fortress built on the northern heights to channel runic storms.",
      },
      past: {
        fr: "Le Bastion des Orages protégeait les lignes de communication d’Astréon. Ses tours attiraient la foudre pour alimenter les relais runiques du royaume.",
        en: "The Storm Bastion protected Astreon’s communication lines. Its towers drew lightning to power the kingdom’s runic relays.",
      },
      present: {
        fr: "Les tours sont brisées, mais l’orage ne s’arrête plus. Il frappe toujours les mêmes pierres, comme s’il cherchait quelque chose.",
        en: "The towers are broken, but the storm no longer stops. It keeps striking the same stones, as if searching for something.",
      },
      secretHint: {
        fr: "Les anciens plans du bastion mentionnent une route qui ne mène pas au nord, mais sous le trône.",
        en: "The bastion’s old plans mention a route that does not lead north, but beneath the throne.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/templier_orages.webp",
    enemy: {
      name: { fr: "Templier des orages", en: "Storm Templar" },
      lore: {
        title: { fr: "Chevalier du relais fulgurant", en: "Knight of the lightning relay" },
        age: { fr: "Environ 80 ans", en: "About 80 years" },
        past: {
          fr: "Le Templier des orages appartenait à l’ordre militaire chargé de défendre les relais runiques du nord.",
          en: "The Storm Templar belonged to the military order charged with defending the northern runic relays.",
        },
        experience: {
          fr: "Il a combattu lors des premières heures de la Nuit de Verre et survécu à une pluie d’éclairs noirs. Depuis, il entend des ordres dans chaque grondement du ciel.",
          en: "He fought during the first hours of the Night of Glass and survived a rain of black lightning. Since then, he hears orders in every rumble of the sky.",
        },
        secretHint: {
          fr: "Il sait que la foudre n’a pas frappé Astréon depuis le ciel, mais depuis quelque chose situé sous le palais.",
          en: "He knows the lightning did not strike Astreon from the sky, but from something beneath the palace.",
        },
      },
      maxHp: 210,
      affinities: { fire: 0, water: 0, nature: 0, electric: 2 },
      attackElement: "electric",
      weakTo: "nature",
      ai: "balanced",
      skills: [
        {
          id: "storm_edge",
          name: { fr: "Lame d’orage", en: "Storm Edge" },
          cost: { electric: 9 },
          desc: { fr: "Attaque électrique lourde.", en: "Heavy electric attack." },
          effects: [["e", "elementalDamage", null, 18, "electric"]],
        },
      ],
    },
  },

    {
    id: 4,
    name: { fr: "Crypte des Bobines", en: "Coil Crypt" },
    difficulty: { fr: "Expert", en: "Expert" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/crypte_bobines_board.webp",
    cardFocus: "center 20%",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/crypte_bobines_board.webp",

    lore: {
      description: {
        fr: "Crypte mécanique où les souvenirs du royaume étaient gravés dans des bobines de cuivre runique.",
        en: "A mechanical crypt where the kingdom’s memories were engraved into coils of runic copper.",
      },
      past: {
        fr: "La Crypte des Bobines conservait les traités, lignées, serments et secrets interdits d’Astréon. Elle servait de mémoire officielle au royaume.",
        en: "The Coil Crypt preserved Astreon’s treaties, bloodlines, oaths, and forbidden secrets. It served as the kingdom’s official memory.",
      },
      present: {
        fr: "Les bobines tournent encore sans main pour les actionner. Certaines réécrivent les noms des morts et effacent ceux des vivants.",
        en: "The coils still turn with no hand to move them. Some rewrite the names of the dead and erase those of the living.",
      },
      secretHint: {
        fr: "Plusieurs archives affirment que le Cœur-Rune n’était pas une source, mais un verrou.",
        en: "Several archives claim the Rune-Heart was not a source, but a lock.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/archiviste_voltique.webp",

    enemy: {
      name: { fr: "Archiviste voltique", en: "Voltaic Archivist" },

      lore: {
        title: {
          fr: "Mémoire vivante des archives",
          en: "Living memory of the archives",
        },
        age: {
          fr: "Âge impossible à confirmer",
          en: "Age impossible to confirm",
        },
        past: {
          fr: "L’Archiviste voltique fut chargé de protéger les documents interdits concernant le Cœur-Rune et les premiers sceaux.",
          en: "The Voltaic Archivist was tasked with protecting forbidden documents about the Rune-Heart and the first seals.",
        },
        experience: {
          fr: "Il a lu des textes que les rois eux-mêmes n’avaient pas le droit d’ouvrir. La Nuit de Verre l’a lié aux bobines, mêlant sa mémoire à celle du royaume.",
          en: "He read texts even kings were not allowed to open. The Night of Glass bound him to the coils, merging his memory with that of the kingdom.",
        },
        secretHint: {
          fr: "Il connaît le nom du premier Porte-Rune, mais refuse de le prononcer deux fois.",
          en: "He knows the name of the first Rune-Bearer, but refuses to speak it twice.",
        },
      },

      maxHp: 250,
      affinities: { fire: 0, water: 1, nature: 0, electric: 3 },
      attackElement: "electric",
      weakTo: "nature",
      ai: "control",

      skills: [
        {
          id: "static_snare",
          name: { fr: "Barrière voltaïque", en: "Voltaic Barrier" },
          cost: { electric: 8 },
          desc: { fr: "Ajoute 5 de barrière.", en: "Gain 5 barrier." },
          effects: [["addBarrier", "self", 5]],
        },
      ],
    },
  },

  {
    id: 5,
    name: { fr: "Marché des Ombres", en: "Shadow Market" },
    difficulty: { fr: "Expert", en: "Expert" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/marche_ombres_board.webp",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/marche_ombres_board.webp",

    lore: {
      description: {
        fr: "Ancien carrefour marchand où s’échangeaient reliques, dettes, contrats et fragments runiques.",
        en: "An old trading crossroads where relics, debts, contracts, and rune fragments were exchanged.",
      },
      past: {
        fr: "Le Marché des Ombres permettait aux nobles, mages et contrebandiers d’acquérir ce que la cour refusait officiellement de reconnaître.",
        en: "The Shadow Market allowed nobles, mages, and smugglers to acquire what the court officially refused to acknowledge.",
      },
      present: {
        fr: "Les étals sont vides, mais les contrats restent actifs. Des voix invisibles réclament encore paiement aux voyageurs.",
        en: "The stalls are empty, but the contracts remain active. Invisible voices still demand payment from travelers.",
      },
      secretHint: {
        fr: "Certaines clés vendues ici n’ouvraient aucune porte connue, seulement des promesses enterrées sous le palais.",
        en: "Some keys sold here opened no known door, only promises buried beneath the palace.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/usurier_spectral.webp",

    enemy: {
      name: { fr: "Usurier spectral", en: "Spectral Usurer" },

      lore: {
        title: {
          fr: "Créancier des pactes oubliés",
          en: "Creditor of forgotten pacts",
        },
        age: {
          fr: "Inconnu",
          en: "Unknown",
        },
        past: {
          fr: "L’Usurier spectral finançait les expéditions interdites vers les fondations du trône.",
          en: "The Spectral Usurer financed forbidden expeditions toward the foundations of the throne.",
        },
        experience: {
          fr: "Il a vu des érudits payer en souvenirs, des nobles vendre leur nom, et des gardiens acheter le silence avant la Nuit de Verre.",
          en: "He saw scholars pay in memories, nobles sell their names, and guardians buy silence before the Night of Glass.",
        },
        secretHint: {
          fr: "Il possède encore un contrat signé par quelqu’un qui n’était pas encore né.",
          en: "He still owns a contract signed by someone who had not yet been born.",
        },
      },

      maxHp: 280,
      affinities: { fire: 0, water: 0, nature: 2, electric: 1 },
      attackElement: "nature",
      weakTo: "fire",
      ai: "balanced",

      skills: [
        {
          id: "tax_curse",
          name: { fr: "Taxe maudite", en: "Cursed Tax" },
          cost: { nature: 9 },
          desc: { fr: "Poison 4 tours.", en: "Poisons for 4 turns." },
          effects: [["addStatus", null, null, "poison", 4, 3]],
        },
      ],
    },
  },

  {
    id: 6,
    name: { fr: "Citadelle du Tonnerre Noir", en: "Black Thunder Citadel" },
    difficulty: { fr: "Maître", en: "Master" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/citadelle_tonnerre_board.webp",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/citadelle_tonnerre_board.webp",

    lore: {
      description: {
        fr: "Dernière forteresse avant le sommet royal, bâtie pour empêcher toute armée d’atteindre le palais.",
        en: "The final fortress before the royal summit, built to prevent any army from reaching the palace.",
      },
      past: {
        fr: "La Citadelle du Tonnerre Noir était le dernier rempart militaire d’Astréon. Ses maréchaux répondaient directement au trône.",
        en: "The Black Thunder Citadel was Astreon’s last military rampart. Its marshals answered directly to the throne.",
      },
      present: {
        fr: "Ses murs tiennent encore, mais ses soldats ne sont plus que des échos. Le tonnerre noir frappe ses tours comme un tambour de guerre.",
        en: "Its walls still stand, but its soldiers are only echoes. Black thunder strikes its towers like a war drum.",
      },
      secretHint: {
        fr: "La citadelle ne protégeait pas seulement le palais. Elle empêchait aussi quelque chose d’en sortir.",
        en: "The citadel did not only protect the palace. It also kept something from getting out.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/marechal_fulminant.webp",

    enemy: {
      name: { fr: "Maréchal fulminant", en: "Fulminant Marshal" },

      lore: {
        title: {
          fr: "Dernier maréchal du verrou royal",
          en: "Last marshal of the royal lock",
        },
        age: {
          fr: "Environ 150 ans",
          en: "About 150 years",
        },
        past: {
          fr: "Le Maréchal fulminant commandait les armées du trône lors de la Nuit de Verre.",
          en: "The Fulminant Marshal commanded the throne’s armies during the Night of Glass.",
        },
        experience: {
          fr: "Il fut l’un des rares à recevoir l’ordre final du roi. Depuis, il garde la dernière route avec une discipline devenue folie.",
          en: "He was one of the few to receive the king’s final order. Since then, he guards the last road with a discipline turned into madness.",
        },
        secretHint: {
          fr: "Il répète que le dernier ordre n’était pas de défendre le royaume, mais de fermer la porte derrière le trône.",
          en: "He repeats that the final order was not to defend the kingdom, but to close the door behind the throne.",
        },
      },

      maxHp: 320,
      affinities: { fire: 1, water: 0, nature: 0, electric: 3 },
      attackElement: "electric",
      weakTo: "nature",
      ai: "aggressive",

      skills: [
        {
          id: "storm_brand",
          name: { fr: "Marque d’orage", en: "Storm Brand" },
          cost: { electric: 10, fire: 8 },
          desc: { fr: "Attaque lourde et brûlure.", en: "Heavy attack and burn." },
          effects: [
            ["e", "elementalDamage", null, 20, "electric"],
            ["addStatus", null, null, "burn", 2, 4],
          ],
        },
      ],
    },
  },

    {
    id: 7,
    name: { fr: "Palais des Comptes Brisés", en: "Palace of Broken Accounts" },
    difficulty: { fr: "Maître", en: "Master" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/palais_comptes_board.webp",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/palais_comptes_board.webp",

    lore: {
      description: {
        fr: "Ancien palais administratif où étaient tenus les comptes, serments et dettes sacrées du royaume.",
        en: "An old administrative palace where the kingdom’s accounts, oaths, and sacred debts were recorded.",
      },
      past: {
        fr: "Le Palais des Comptes Brisés enregistrait chaque pacte lié aux sceaux. Aucun serment royal n’existait sans y être gravé.",
        en: "The Palace of Broken Accounts recorded every pact tied to the seals. No royal oath existed unless it was engraved there.",
      },
      present: {
        fr: "Les registres se sont ouverts seuls après la chute. Les lignes changent, les signatures saignent, et certaines dettes réclament encore un corps.",
        en: "The ledgers opened by themselves after the fall. Lines change, signatures bleed, and some debts still demand a body.",
      },
      secretHint: {
        fr: "Le plus vieux registre ne mentionne pas la création du Cœur-Rune, mais son enfermement.",
        en: "The oldest ledger does not mention the creation of the Rune-Heart, but its imprisonment.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/chancelier_obsidienne.webp",

    enemy: {
      name: { fr: "Chancelier d’obsidienne", en: "Obsidian Chancellor" },

      lore: {
        title: {
          fr: "Juge des serments royaux",
          en: "Judge of royal oaths",
        },
        age: {
          fr: "Plus de 200 ans",
          en: "Over 200 years",
        },
        past: {
          fr: "Le Chancelier d’obsidienne fut le gardien des pactes les plus anciens d’Astréon.",
          en: "The Obsidian Chancellor was the keeper of Astreon’s oldest pacts.",
        },
        experience: {
          fr: "Il a conseillé trois rois, signé les décrets des Veilleurs du Sceau et supervisé les derniers comptes liés au Cœur-Rune.",
          en: "He advised three kings, signed the decrees of the Seal Watchers, and oversaw the final accounts tied to the Rune-Heart.",
        },
        secretHint: {
          fr: "Il sait que le trône n’était pas l’objet du serment royal. Le véritable serment concernait ce qui se trouvait derrière.",
          en: "He knows the throne was not the object of the royal oath. The true oath concerned what lay behind it.",
        },
      },

      maxHp: 360,
      affinities: { fire: 1, water: 1, nature: 2, electric: 1 },
      attackElement: "nature",
      weakTo: "fire",
      ai: "control",

      skills: [
        {
          id: "debt_seal",
          name: { fr: "Sceau de dette", en: "Debt Seal" },
          cost: { electric: 8, nature: 10 },
          desc: { fr: "Contrôle et poison.", en: "Control and poison." },
          effects: [
            ["addStatus", null, null, "poison", 3, 4],
            ["addStatus", null, null, "stun", 2, 0],
          ],
        },
      ],
    },
  },

  {
    id: 8,
    name: { fr: "Trône du Dragon", en: "Dragon Throne" },
    difficulty: { fr: "Maître", en: "Master" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/trone_dragon_board.webp",
    cardFocus: "center 20%",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/trone_dragon_board.webp",

    lore: {
      description: {
        fr: "Ancienne salle royale où les dragons liés aux runes prêtaient serment devant les souverains d’Astréon.",
        en: "An ancient royal hall where rune-bound dragons swore oaths before Astreon’s sovereigns.",
      },
      past: {
        fr: "Le Trône du Dragon était un lieu d’alliance entre les rois, les gardiens et les créatures anciennes. Le dragon royal y surveillait l’accès au cœur du royaume.",
        en: "The Dragon Throne was a place of alliance between kings, guardians, and ancient creatures. The royal dragon watched over access to the kingdom’s heart.",
      },
      present: {
        fr: "Le trône est fissuré, les bannières ont brûlé, et le dragon qui le garde ne distingue plus les intrus des héritiers.",
        en: "The throne is cracked, the banners have burned, and the dragon guarding it can no longer tell intruders from heirs.",
      },
      secretHint: {
        fr: "Le trône n’a jamais été construit pour régner. Il servait à couvrir quelque chose.",
        en: "The throne was never built to rule. It was meant to cover something.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/drake_runique.webp",

    enemy: {
      name: { fr: "Drake runique", en: "Runic Drake" },

      lore: {
        title: {
          fr: "Bête-serment du palais ancien",
          en: "Oath-beast of the ancient palace",
        },
        age: {
          fr: "Plusieurs siècles",
          en: "Several centuries",
        },
        past: {
          fr: "Le Drake runique fut lié au palais bien avant la naissance du dernier roi. Il gardait le trône par serment, non par obéissance.",
          en: "The Runic Drake was bound to the palace long before the birth of the last king. It guarded the throne by oath, not obedience.",
        },
        experience: {
          fr: "Il a vu défiler les souverains, les Porte-Runes et les premiers Veilleurs du Sceau. Sa mémoire contient des vérités plus anciennes que les archives.",
          en: "It watched sovereigns, Rune-Bearers, and the first Seal Watchers pass by. Its memory holds truths older than the archives.",
        },
        secretHint: {
          fr: "Même corrompu, il refuse de tourner le dos au trône, comme s’il craignait ce qui pourrait se relever derrière lui.",
          en: "Even corrupted, it refuses to turn its back on the throne, as if afraid of what might rise behind it.",
        },
      },

      maxHp: 400,
      affinities: { fire: 2, water: 1, nature: 0, electric: 2 },
      attackElement: "fire",
      weakTo: "water",
      ai: "aggressive",

      skills: [
        {
          id: "dragon_roar",
          name: { fr: "Souffle runique", en: "Runic Breath" },
          cost: { fire: 12 },
          desc: { fr: "Violente attaque embrasée.", en: "Violent flaming attack." },
          effects: [["e", "elementalDamage", null, 24, "fire"]],
        },
      ],
    },
  },

  {
    id: 9,
    name: { fr: "Au-delà du Trône", en: "Beyond the Throne" },
    difficulty: { fr: "Interdit", en: "Forbidden" },
    cardBg: "/wp-content/themes/astreon-theme/game/img/map/au_dela_du_trone_board.webp",
    boardBg: "/wp-content/themes/astreon-theme/game/img/map/au_dela_du_trone_board.webp",

    lore: {
      description: {
        fr: "Un lieu impossible situé au-delà des cartes, des sceaux et de la mémoire officielle d’Astréon.",
        en: "An impossible place beyond maps, seals, and Astreon’s official memory.",
      },
      past: {
        fr: "Aucun texte fiable ne décrit cet endroit. Les archives l’évoquent comme une erreur de pierre, un espace construit pour ne jamais être atteint.",
        en: "No reliable text describes this place. The archives mention it as an error of stone, a space built to never be reached.",
      },
      present: {
        fr: "Le lieu semble respirer. Les murs portent des fragments de routes, de visages et de souvenirs appartenant à plusieurs époques à la fois.",
        en: "The place seems to breathe. Its walls carry fragments of roads, faces, and memories belonging to several ages at once.",
      },
      secretHint: {
        fr: "Ici, le Cœur-Rune ne semble plus être au centre du royaume. Il ressemble plutôt à la dernière chose qui empêche le royaume de s’ouvrir.",
        en: "Here, the Rune-Heart no longer seems to be the center of the kingdom. It feels more like the last thing keeping the kingdom from opening.",
      },
    },

    enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/silhouette_voilee.webp",
    hidden: true,

    enemy: {
      name: { fr: "Silhouette voilée", en: "Veiled Silhouette" },

      lore: {
        title: {
          fr: "Ce qui attendait derrière le trône",
          en: "What waited behind the throne",
        },
        age: {
          fr: "Antérieur aux sceaux",
          en: "Older than the seals",
        },
        past: {
          fr: "La Silhouette voilée n’apparaît dans aucune chronique complète. Seuls des fragments parlent d’une présence enfermée avant la fondation d’Astréon.",
          en: "The Veiled Silhouette appears in no complete chronicle. Only fragments speak of a presence locked away before Astreon’s founding.",
        },
        experience: {
          fr: "Elle semble connaître chaque Porte-Rune, chaque gardien et chaque version oubliée du royaume. Elle parle comme si elle avait vécu plusieurs fins.",
          en: "It seems to know every Rune-Bearer, every guardian, and every forgotten version of the kingdom. It speaks as if it had lived through several endings.",
        },
        secretHint: {
          fr: "Elle ne cherche pas à conquérir Astréon. Elle semble attendre qu’on se souvienne d’elle.",
          en: "It does not seek to conquer Astreon. It seems to be waiting for someone to remember it.",
        },
      },

      maxHp: 430,
      affinities: { fire: 1, water: 1, nature: 1, electric: 1 },
      attackElement: "nature",
      weakTo: "fire",
      ai: "control",

      skills: [
        {
          id: "infernal_brand",
          name: { fr: "Marque infernale", en: "Infernal Brand" },
          cost: { fire: 10 },
          desc: { fr: "Brûlure 3 tours.", en: "Burns for 3 turns." },
          effects: [["addStatus", null, null, "burn", 3, 3]],
        },
        {
          id: "toxic_spores",
          name: { fr: "Spores toxiques", en: "Toxic Spores" },
          cost: { nature: 10 },
          desc: { fr: "Poison 3 tours.", en: "Poisons for 3 turns." },
          effects: [["addStatus", null, null, "poison", 3, 4]],
        },
        {
          id: "thunder_chains",
          name: { fr: "Chaînes de foudre", en: "Thunder Chains" },
          cost: { electric: 10 },
          desc: { fr: "Stun 3 tours.", en: "Stuns for 3 turns." },
          effects: [["addStatus", null, null, "stun", 3, 0]],
        },
        {
          id: "corrupted_waters",
          name: { fr: "Eaux corrompues", en: "Corrupted Waters" },
          cost: { water: 10 },
          desc: {
            fr: "Transforme jusqu'à 8 gemmes eau en feu, nature ou électrique.",
            en: "Transforms up to 8 water gems into fire, nature, or electric gems.",
          },
          effect: async (s, caster, target) => {
            await castCorruptedWaters(s, caster, target);
          },
        },
      ],
    },
  },
];



const ITEM_CATEGORIES = {
  consumables: { key: "consumables" },
  spells: { key: "spells" },
  earrings: { key: "earrings" },
  necklaces: { key: "necklaces" },
  rings: { key: "rings" },
  weapons: { key: "weapons" },
  runes: { key: "runes" }
};

const SHOP_ITEMS = [
  // =========================
  // CONSOMMABLES
  // =========================
  {
    id: "potion_soins_1",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion de soins I", en: "Healing Potion I" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_soins1.webp",
    price: 58,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "soin", "consommable"],
    desc: { fr: "Rend 18 PV immédiatement.", en: "Restores 18 HP immediately." },
    effect(state, ctx) {
      if (!state.player) return false;
      const amount = ctx?.scaledValue ? ctx.scaledValue(18) : 18;
      heal(state.player, amount);
      addLog({ fr: `Tu bois une Potion de soins I et récupères ${amount} PV.`, en: `You drink a Healing Potion I and recover ${amount} HP.` }, "player");
      return true;
    }
  },
  {
    id: "potion_soins_2",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion de soins II", en: "Healing Potion II" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_soins2.webp",
    price: 116,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "soin", "consommable"],
    desc: { fr: "Rend 34 PV immédiatement.", en: "Restores 34 HP immediately." },
    effect(state, ctx) {
      if (!state.player) return false;
      const amount = ctx?.scaledValue ? ctx.scaledValue(34) : 34;
      heal(state.player, amount);
      addLog({ fr: `Tu bois une Potion de soins II et récupères ${amount} PV.`, en: `You drink a Healing Potion II and recover ${amount} HP.` }, "player");
      return true;
    }
  },
  {
    id: "potion_soins_3",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion de soins III", en: "Healing Potion III" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_soins3.webp",
    price: 188,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "soin", "consommable"],
    desc: { fr: "Rend 56 PV immédiatement.", en: "Restores 56 HP immediately." },
    effect(state, ctx) {
      if (!state.player) return false;
      const amount = ctx?.scaledValue ? ctx.scaledValue(56) : 56;
      heal(state.player, amount);
      addLog({ fr: `Tu bois une Potion de soins III et récupères ${amount} PV.`, en: `You drink a Healing Potion III and recover ${amount} HP.` }, "player");
      return true;
    }
  },
  {
    id: "potion_mana",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion de mana", en: "Mana Potion" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_mana.webp",
    price: 101,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "mana", "consommable"],
    desc: { fr: "Donne 4 mana à chaque élément.", en: "Grants 4 mana to each element." },
    effect(state, ctx) {
      if (!state.player) return false;
      const amount = ctx?.scaledValue ? ctx.scaledValue(4) : 4;
      gainMana(state.player, { fire: amount, water: amount, nature: amount, electric: amount });
      addLog({ fr: `Tu bois une Potion de mana et récupères ${amount} mana dans chaque élément.`, en: `You drink a Mana Potion and recover ${amount} mana in each element.` }, "player");
      return true;
    }
  },
  {
    id: "potion_lightning",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion de foudre", en: "Lightning Potion" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_lightning.webp",
    price: 108,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "foudre", "consommable"],
    desc: { fr: "Donne 10 mana électrique.", en: "Grants 10 electric mana." },
    effect(state, ctx) {
      if (!state.player) return false;
      const amount = ctx?.scaledValue ? ctx.scaledValue(10) : 10;
      gainMana(state.player, { electric: amount });
      addLog({ fr: `La potion de foudre charge ton mana électrique de ${amount}.`, en: `The Lightning Potion charges your electric mana by ${amount}.` }, "player");
      return true;
    }
  },
  {
    id: "potion_dragon_red",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion draconique rouge", en: "Red Draconic Potion" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_dragon_red.webp",
    price: 55,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "feu", "dragon", "consommable"],
    desc: { fr: "Donne 9 mana feu et inflige 6 dégâts à l'ennemi.", en: "Grants 9 fire mana and deals 6 damage to the enemy." },
    effect(state, ctx) {
      if (!state.player || !state.enemy) return false;
      const mana = ctx?.scaledValue ? ctx.scaledValue(9) : 9;
      const damage = ctx?.scaledValue ? ctx.scaledValue(6) : 6;
      gainMana(state.player, { fire: mana });
      const dealt = elementalDamage(state.player, state.enemy, damage, "fire");
      addLog({ fr: `La potion draconique rouge octroie ${mana} mana feu et inflige ${dealt} dégâts.`, en: `The Red Draconic Potion grants ${mana} fire mana and deals ${dealt} damage.` }, "player");
      return true;
    }
  },
  {
    id: "potion_dragon_blue",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion draconique bleue", en: "Blue Draconic Potion" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_dragon_blue.webp",
    price: 55,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "eau", "dragon", "consommable"],
    desc: { fr: "Donne 9 mana eau et 10 PV.", en: "Grants 9 water mana and restores 10 HP." },
    effect(state, ctx) {
      if (!state.player) return false;
      const mana = ctx?.scaledValue ? ctx.scaledValue(9) : 9;
      const hp = ctx?.scaledValue ? ctx.scaledValue(10) : 10;
      gainMana(state.player, { water: mana });
      heal(state.player, hp);
      addLog({ fr: `La potion draconique bleue t'accorde ${mana} mana eau et ${hp} PV.`, en: `The Blue Draconic Potion grants you ${mana} water mana and ${hp} HP.` }, "player");
      return true;
    }
  },
  {
    id: "potion_dragon_green",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Potion draconique verte", en: "Green Draconic Potion" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_dragon_green.webp",
    price: 55,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "nature", "dragon", "consommable"],
    desc: { fr: "Donne 9 mana nature et 6 de barrière.", en: "Grants 9 nature mana and 6 barrier." },
    effect(state, ctx) {
      if (!state.player) return false;
      const mana = ctx?.scaledValue ? ctx.scaledValue(9) : 9;
      const barrier = ctx?.scaledValue ? ctx.scaledValue(6) : 6;
      gainMana(state.player, { nature: mana });
      addBarrier(state.player, barrier);
      addLog({ fr: `La potion draconique verte t'accorde ${mana} mana nature et ${barrier} de barrière.`, en: `The Green Draconic Potion grants you ${mana} nature mana and ${barrier} barrier.` }, "player");
      return true;
    }
  },
  {
    id: "potion_poison_1",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Fiole de poison I", en: "Poison Vial I" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_poison1.webp",
    price: 77,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "poison", "consommable"],
    desc: { fr: "Empoisonne l'ennemi pendant 3 tours (2 dégâts).", en: "Poisons the enemy for 3 turns (2 damage)." },
    effect(state, ctx) {
      if (!state.enemy) return false;
      const damage = ctx?.scaledValue ? ctx.scaledValue(2) : 2;
      addStatus(state.enemy, "poison", 3, damage);
      addLog({ fr: `Tu infectes l'ennemi avec une fiole de poison (${damage} dégâts).`, en: `You infect the enemy with a poison vial (${damage} damage).` }, "player");
      return true;
    }
  },
  {
    id: "potion_poison_2",
    category: "consumables",
    type: "consumable",
    subtype: "potion",
    rarity: "common",
    name: { fr: "Fiole de poison II", en: "Poison Vial II" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/potion_poison2.webp",
    price: 140,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["potion", "poison", "consommable"],
    desc: { fr: "Empoisonne l'ennemi pendant 5 tours (4 dégâts).", en: "Poisons the enemy for 5 turns (4 damage)." },
    effect(state, ctx) {
      if (!state.enemy) return false;
      const damage = ctx?.scaledValue ? ctx.scaledValue(4) : 4;
      addStatus(state.enemy, "poison", 5, damage);
      addLog({ fr: `Tu lances une fiole de poison majeure sur l'ennemi (${damage} dégâts).`, en: `You throw a major poison vial at the enemy (${damage} damage).` }, "player");
      return true;
    }
  },
  {
    id: "parchemin_1",
    category: "consumables",
    type: "consumable",
    subtype: "scroll",
    rarity: "common",
    name: { fr: "Parchemin d'étincelle", en: "Spark Scroll" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/parchemin1.webp",
    price: 32,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["parchemin", "foudre", "consommable"],
    desc: { fr: "Inflige 12 dégâts électriques.", en: "Deals 12 electric damage." },
    effect(state, ctx) {
      if (!state.player || !state.enemy) return false;
      const damage = ctx?.scaledValue ? ctx.scaledValue(12) : 12;
      const dealt = elementalDamage(state.player, state.enemy, damage, "electric");
      addLog({ fr: `Le parchemin d'étincelle inflige ${dealt} dégâts électriques.`, en: `The Spark Scroll deals ${dealt} electric damage.` }, "player");
      return true;
    }
  },
  {
    id: "parchemin_2",
    category: "consumables",
    type: "consumable",
    subtype: "scroll",
    rarity: "common",
    name: { fr: "Parchemin de marée", en: "Tide Scroll" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/parchemin2.webp",
    price: 32,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["parchemin", "eau", "consommable"],
    desc: { fr: "Rend 16 PV et donne 4 mana eau.", en: "Restores 16 HP and grants 4 water mana." },
    effect(state, ctx) {
      if (!state.player) return false;
      const hp = ctx?.scaledValue ? ctx.scaledValue(16) : 16;
      const mana = ctx?.scaledValue ? ctx.scaledValue(4) : 4;
      heal(state.player, hp);
      gainMana(state.player, { water: mana });
      addLog({ fr: `Le parchemin de marée te rend ${hp} PV et donne ${mana} mana eau.`, en: `The Tide Scroll restores ${hp} HP and grants ${mana} water mana.` }, "player");
      return true;
    }
  },
  {
    id: "parchemin_3",
    category: "consumables",
    type: "consumable",
    subtype: "scroll",
    rarity: "common",
    name: { fr: "Parchemin racinaire", en: "Rootbound Scroll" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/parchemin3.webp",
    price: 38,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["parchemin", "nature", "consommable"],
    desc: { fr: "Donne 10 de barrière.", en: "Grants 10 barrier." },
    effect(state, ctx) {
      if (!state.player) return false;
      const barrier = ctx?.scaledValue ? ctx.scaledValue(10) : 10;
      addBarrier(state.player, barrier);
      addLog({ fr: `Le parchemin racinaire déploie ${barrier} de barrière protectrice.`, en: `The Rootbound Scroll deploys ${barrier} protective barrier.` }, "player");
      return true;
    }
  },

  // =========================
  // BOUCLES D'OREILLES
  // =========================
  {
    id: "earring_skull",
    category: "earrings",
    type: "passive",
    subtype: "earring",
    rarity: "common",
    name: { fr: "Boucle du Crâne", en: "Skull Earring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/earring_skull.webp",
    price: 96,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skull_bonus_flat",
    passiveValue: 2,
    tags: ["boucle d'oreilles", "crâne", "passif"],
    desc: { fr: "Passif : les matchs de skull infligent +2 dégâts.", en: "Passive: skull matches deal +2 damage." }
  },
  {
    id: "earring_silversun",
    category: "earrings",
    type: "passive",
    subtype: "earring",
    rarity: "common",
    name: { fr: "Boucle du Soleil d'Argent", en: "Silver Sun Earring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/earring_silversun.webp",
    price: 74,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "start_barrier",
    passiveValue: 8,
    tags: ["boucle d'oreilles", "soleil", "passif"],
    desc: { fr: "Passif : commence chaque combat avec 8 de barrière.", en: "Passive: start each battle with 8 barrier." }
  },
  {
    id: "earring_doubleluna",
    category: "earrings",
    type: "passive",
    subtype: "earring",
    rarity: "common",
    name: { fr: "Boucle Double Lune", en: "Twin Moon Earring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/earring_doobleluna.webp",
    price: 110,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "water_turn_gain",
    passiveValue: 1,
    tags: ["boucle d'oreilles", "lune", "eau", "passif"],
    desc: { fr: "Passif : gagne 1 mana eau au début de ton tour.", en: "Passive: gain 1 water mana at the start of your turn." }
  },

  // =========================
  // COLLIERS
  // =========================
  {
    id: "amulet_sun",
    category: "necklaces",
    type: "passive",
    subtype: "necklace",
    rarity: "common",
    name: { fr: "Collier solaire", en: "Sun Amulet" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/amulet_sun.webp",
    price: 70,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "start_barrier",
    passiveValue: 6,
    tags: ["collier", "amulette", "soleil", "passif"],
    desc: { fr: "Passif : commence chaque combat avec 6 de barrière.", en: "Passive: start each battle with 6 barrier." }
  },
  {
    id: "amulet_mirror",
    category: "necklaces",
    type: "passive",
    subtype: "necklace",
    rarity: "common",
    name: { fr: "Collier miroir", en: "Mirror Amulet" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/amulet_mirror.webp",
    price: 72,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "damage_reduction",
    passiveValue: 1,
    tags: ["collier", "amulette", "miroir", "passif"],
    desc: { fr: "Passif : réduit les dégâts subis de 1.", en: "Passive: reduce incoming damage by 1." }
  },
  {
    id: "amulet_lightning",
    category: "necklaces",
    type: "passive",
    subtype: "necklace",
    rarity: "common",
    name: { fr: "Collier d'orage", en: "Storm Amulet" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/amulet_lightning.webp",
    price: 110,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "electric_turn_gain",
    passiveValue: 1,
    tags: ["collier", "amulette", "foudre", "passif"],
    desc: { fr: "Passif : gagne 1 mana électrique au début de ton tour.", en: "Passive: gain 1 electric mana at the start of your turn." }
  },
  {
    id: "amulet_blood",
    category: "necklaces",
    type: "passive",
    subtype: "necklace",
    rarity: "common",
    name: { fr: "Collier de sang", en: "Blood Amulet" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/amulet_blood.webp",
    price: 91,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "max_hp_bonus",
    passiveValue: 14,
    tags: ["collier", "amulette", "sang", "passif"],
    desc: { fr: "Passif : +14 PV max.", en: "Passive: +14 max HP." }
  },
  {
    id: "amulet_tree",
    category: "necklaces",
    type: "passive",
    subtype: "necklace",
    rarity: "common",
    name: { fr: "Collier sylvestre", en: "Sylvan Amulet" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/amulet_tree.webp",
    price: 110,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "nature_turn_gain",
    passiveValue: 1,
    tags: ["collier", "amulette", "nature", "passif"],
    desc: { fr: "Passif : gagne 1 mana nature au début de ton tour.", en: "Passive: gain 1 nature mana at the start of your turn." }
  },

  // =========================
  // BAGUES
  // =========================
  {
    id: "ring_amethyste",
    category: "rings",
    type: "passive",
    subtype: "ring",
    rarity: "common",
    name: { fr: "Bague d'améthyste", en: "Amethyst Ring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/ring_amethyste.webp",
    price: 125,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "spell_power_bonus",
    passiveValue: 2,
    tags: ["bague", "améthyste", "passif"],
    desc: { fr: "Passif : +2 puissance sur les sorts consommables.", en: "Passive: +2 power on consumable spells." }
  },
  {
    id: "ring_emeraud",
    category: "rings",
    type: "passive",
    subtype: "ring",
    rarity: "common",
    name: { fr: "Bague d'émeraude", en: "Emerald Ring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/ring_emeraud.webp",
    price: 130,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "nature_turn_gain",
    passiveValue: 2,
    tags: ["bague", "émeraude", "nature", "passif"],
    desc: { fr: "Passif : +2 mana nature au début du tour.", en: "Passive: +2 nature mana at the start of the turn." }
  },
  {
    id: "ring_gold",
    category: "rings",
    type: "passive",
    subtype: "ring",
    rarity: "common",
    name: { fr: "Bague dorée", en: "Golden Ring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/ring_gold.webp",
    price: 127,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "gold_on_turn",
    passiveValue: 2,
    tags: ["bague", "or", "passif"],
    desc: { fr: "Passif : +2 or au début du tour.", en: "Passive: +2 gold at the start of the turn." }
  },
  {
    id: "ring_rubis",
    category: "rings",
    type: "passive",
    subtype: "ring",
    rarity: "common",
    name: { fr: "Bague de rubis", en: "Ruby Ring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/ring_rubis.webp",
    price: 130,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "fire_turn_gain",
    passiveValue: 2,
    tags: ["bague", "rubis", "feu", "passif"],
    desc: { fr: "Passif : +2 mana feu au début du tour.", en: "Passive: +2 fire mana at the start of the turn." }
  },
  {
    id: "ring_saphir",
    category: "rings",
    type: "passive",
    subtype: "ring",
    rarity: "common",
    name: { fr: "Bague de saphir", en: "Sapphire Ring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/ring_saphir.webp",
    price: 130,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "water_turn_gain",
    passiveValue: 2,
    tags: ["bague", "saphir", "eau", "passif"],
    desc: { fr: "Passif : +2 mana eau au début du tour.", en: "Passive: +2 water mana at the start of the turn." }
  },
  {
    id: "ring_skull",
    category: "rings",
    type: "passive",
    subtype: "ring",
    rarity: "common",
    name: { fr: "Bague du crâne", en: "Skull Ring" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/ring_skull.webp",
    price: 129,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skull_bonus_flat",
    passiveValue: 3,
    tags: ["bague", "crâne", "passif"],
    desc: { fr: "Passif : les skulls infligent +3 dégâts.", en: "Passive: skulls deal +3 damage." }
  },

  // =========================
  // SORTS
  // =========================
  {
    id: "spell_black_book",
    category: "spells",
    type: "consumable",
    subtype: "spellbook",
    rarity: "common",
    name: { fr: "Grimoire noir", en: "Black Grimoire" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/book_black.webp",
    price: 147,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["sort", "grimoire", "ombre", "consommable"],
    desc: { fr: "Inflige 26 dégâts et applique poison 3 tours.", en: "Deals 26 damage and applies poison for 3 turns." },
    effect(state, ctx) {
      if (!state.player || !state.enemy) return false;
      const damage = (ctx?.scaledValue ? ctx.scaledValue(26) : 26) + getPassiveValueCapped("spell_power_bonus");
      const poisonDamage = ctx?.scaledValue ? ctx.scaledValue(4) : 4;
      const dealt = elementalDamage(state.player, state.enemy, damage, "nature");
      addStatus(state.enemy, "poison", 3, poisonDamage);
      addLog({ fr: `Le Grimoire noir inflige ${dealt} dégâts et empoisonne l'ennemi.`, en: `The Black Grimoire deals ${dealt} damage and poisons the enemy.` }, "player");
      return true;
    }
  },
  {
    id: "spell_green_book",
    category: "spells",
    type: "consumable",
    subtype: "spellbook",
    rarity: "common",
    name: { fr: "Grimoire vert", en: "Verdant Grimoire" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/book_green.webp",
    price: 139,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["sort", "grimoire", "nature", "consommable"],
    desc: { fr: "Soigne 24 PV et donne 12 de barrière.", en: "Heals 24 HP and grants 12 barrier." },
    effect(state, ctx) {
      if (!state.player) return false;
      const hp = ctx?.scaledValue ? ctx.scaledValue(24) : 24;
      const barrier = ctx?.scaledValue ? ctx.scaledValue(12) : 12;
      heal(state.player, hp);
      addBarrier(state.player, barrier);
      addLog({ fr: `Le Grimoire vert te soigne de ${hp} PV et renforce ta barrière de ${barrier}.`, en: `The Verdant Grimoire heals you for ${hp} HP and strengthens your barrier by ${barrier}.` }, "player");
      return true;
    }
  },
  {
    id: "spell_leather_book",
    category: "spells",
    type: "consumable",
    subtype: "spellbook",
    rarity: "common",
    name: { fr: "Manuel de cuir", en: "Leather Tome" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/book_leather.webp",
    price: 150,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["sort", "grimoire", "tactique", "consommable"],
    desc: { fr: "Donne 6 mana à tous les éléments.", en: "Grants 6 mana to all elements." },
    effect(state, ctx) {
      if (!state.player) return false;
      const amount = ctx?.scaledValue ? ctx.scaledValue(6) : 6;
      gainMana(state.player, { fire: amount, water: amount, nature: amount, electric: amount });
      addLog({ fr: `Le Manuel de cuir rétablit ${amount} mana dans chaque élément.`, en: `The Leather Tome restores ${amount} mana in each element.` }, "player");
      return true;
    }
  },
  {
    id: "spell_violet_book",
    category: "spells",
    type: "consumable",
    subtype: "spellbook",
    rarity: "common",
    name: { fr: "Grimoire violet", en: "Violet Grimoire" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/book_violet.webp",
    price: 150,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["sort", "grimoire", "foudre", "consommable"],
    desc: { fr: "Inflige 30 dégâts électriques et stun 1 tour.", en: "Deals 30 electric damage and stuns for 1 turn." },
    effect(state, ctx) {
      if (!state.player || !state.enemy) return false;
      const damage = (ctx?.scaledValue ? ctx.scaledValue(22) : 30) + getPassiveValueCapped("spell_power_bonus");
      const dealt = elementalDamage(state.player, state.enemy, damage, "electric");
      addStatus(state.enemy, "stun", 1, 0);
      addLog({ fr: `Le Grimoire violet inflige ${dealt} dégâts électriques et étourdit l'ennemi.`, en: `The Violet Grimoire deals ${dealt} electric damage and stuns the enemy.` }, "player");
      return true;
    }
  },
  {
    id: "spell_violet_book_2",
    category: "spells",
    type: "consumable",
    subtype: "spellbook",
    rarity: "common",
    name: { fr: "Grand grimoire violet", en: "Grand Violet Grimoire" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/book_violet2.webp",
    price: 139,
    stackable: true,
    maxOwned: Infinity,
    combatUse: true,
    tags: ["sort", "grimoire", "arcane", "consommable"],
    desc: { fr: "Répartit 22 dégâts entre le feu, l’eau, la nature et la foudre.", en: "Splits 22 damage between fire, water, nature, and lightning." },
    effect(state, ctx) {
      if (!state.player || !state.enemy) return false;
      const bonus = getPassiveValueCapped("spell_power_bonus");
      const totalDamage = Math.max(0, Math.round((ctx?.scaledValue ? ctx.scaledValue(22) : 22) + bonus));
      const elements = ["fire", "water", "nature", "electric"];
      const baseShare = Math.floor(totalDamage / elements.length);
      const remainder = totalDamage % elements.length;
      const dealt = elements.map((element, index) => {
        const elementDamage = baseShare + (index < remainder ? 1 : 0);
        return elementDamage > 0 ? elementalDamage(state.player, state.enemy, elementDamage, element) : 0;
      });
      const totalDealt = dealt.reduce((sum, value) => sum + value, 0);
      addLog({ fr: `Le Grand grimoire violet répartit ${totalDamage} dégâts élémentaires et inflige ${totalDealt} dégâts au total.`, en: `The Grand Violet Grimoire splits ${totalDamage} elemental damage and deals ${totalDealt} total damage.` }, "player");
      return true;
    }
  },

  // =========================
  // RUNES
  // =========================
  {
    id: "runestone_amethyste",
    category: "runes",
    type: "passive",
    subtype: "runestone",
    rarity: "common",
    name: { fr: "Rune d'améthyste", en: "Amethyst Runestone" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/runestone_amethyste.webp",
    price: 861,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "spell_power_bonus",
    passiveValue: 6,
    tags: ["rune", "améthyste", "passif", "rare"],
    desc: { fr: "Passif majeur : +6 puissance sur les sorts.", en: "Major passive: +6 spell power." }
  },
  {
    id: "runestone_emeraud",
    category: "runes",
    type: "passive",
    subtype: "runestone",
    rarity: "common",
    name: { fr: "Rune d'émeraude", en: "Emerald Runestone" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/runestone_emeraud.webp",
    price: 834,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "max_hp_bonus",
    passiveValue: 30,
    tags: ["rune", "émeraude", "passif", "rare"],
    desc: { fr: "Passif majeur : +30 PV max.", en: "Major passive: +30 max HP." }
  },
  {
    id: "runestone_rubis",
    category: "runes",
    type: "passive",
    subtype: "runestone",
    rarity: "common",
    name: { fr: "Rune de rubis", en: "Ruby Runestone" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/runestone_rubis.webp",
    price: 900,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skill_damage_bonus",
    passiveValue: 6,
    tags: ["rune", "rubis", "passif", "rare"],
    desc: { fr: "Passif majeur : +6 dégâts sur les compétences.", en: "Major passive: +6 skill damage." }
  },
  {
    id: "runestone_saphir",
    category: "runes",
    type: "passive",
    subtype: "runestone",
    rarity: "common",
    name: { fr: "Rune de saphir", en: "Sapphire Runestone" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/runestone_saphir.webp",
    price: 897,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "damage_reduction",
    passiveValue: 3,
    tags: ["rune", "saphir", "passif", "rare"],
    desc: { fr: "Passif majeur : réduit les dégâts subis de 3.", en: "Major passive: reduce incoming damage by 3." }
  },

  // =========================
  // ARMES
  // =========================
  {
    id: "dagger_3",
    category: "weapons",
    type: "passive",
    subtype: "dagger",
    rarity: "common",
    name: { fr: "Dague rituelle III", en: "Ritual Dagger III" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/dagger3.webp",
    price: 148,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skull_bonus_flat",
    passiveValue: 1,
    tags: ["arme", "dague", "passif"],
    desc: { fr: "Passif : les skulls infligent +1 dégât.", en: "Passive: skulls deal +1 damage." }
  },
  {
    id: "dagger_4",
    category: "weapons",
    type: "passive",
    subtype: "dagger",
    rarity: "common",
    name: { fr: "Dague rituelle IV", en: "Ritual Dagger IV" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/dagger4.webp",
    price: 150,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skill_damage_bonus",
    passiveValue: 2,
    tags: ["arme", "dague", "passif"],
    desc: { fr: "Passif : +2 dégâts sur les attaques de compétences.", en: "Passive: +2 damage on skill attacks." }
  },
  {
    id: "dagger_5",
    category: "weapons",
    type: "passive",
    subtype: "dagger",
    rarity: "common",
    name: { fr: "Dague des braises", en: "Ember Dagger" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/dagger5.webp",
    price: 124,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "fire_turn_gain",
    passiveValue: 1,
    tags: ["arme", "dague", "feu", "passif"],
    desc: { fr: "Passif : gagne 1 mana feu au début de ton tour.", en: "Passive: gain 1 fire mana at the start of your turn." }
  },
  {
    id: "dagger_6",
    category: "weapons",
    type: "passive",
    subtype: "dagger",
    rarity: "common",
    name: { fr: "Dague du traqueur", en: "Tracker's Dagger" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/dagger6.webp",
    price: 142,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "first_strike_bonus",
    passiveValue: 6,
    tags: ["arme", "dague", "assassin", "passif"],
    desc: { fr: "Passif : la première attaque du combat inflige +6 dégâts.", en: "Passive: the first attack of the battle deals +6 damage." }
  },
  {
    id: "dagger_7",
    category: "weapons",
    type: "passive",
    subtype: "dagger",
    rarity: "common",
    name: { fr: "Dague noire runique", en: "Runic Black Dagger" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/dagger7.webp",
    price: 134,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "gold_on_turn",
    passiveValue: 1,
    tags: ["arme", "dague", "rune", "or", "passif"],
    desc: { fr: "Passif : gagne 1 or au début de ton tour.", en: "Passive: gain 1 gold at the start of your turn." }
  },
  {
    id: "totem_father",
    category: "weapons",
    type: "passive",
    subtype: "totem",
    rarity: "common",
    name: { fr: "Totem du Père", en: "Father Totem" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/totem_father.webp",
    price: 114,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "start_barrier",
    passiveValue: 10,
    tags: ["arme", "totem", "passif"],
    desc: { fr: "Passif : commence avec 10 de barrière.", en: "Passive: start with 10 barrier." }
  },
  {
    id: "totem_illuminati",
    category: "weapons",
    type: "passive",
    subtype: "totem",
    rarity: "common",
    name: { fr: "Totem illuminé", en: "Illuminated Totem" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/totem_illuminati.webp",
    price: 126,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "electric_turn_gain",
    passiveValue: 2,
    tags: ["arme", "totem", "foudre", "passif"],
    desc: { fr: "Passif : +2 mana électrique au début du tour.", en: "Passive: +2 electric mana at the start of the turn." }
  },
  {
    id: "totem_monkey",
    category: "weapons",
    type: "passive",
    subtype: "totem",
    rarity: "common",
    name: { fr: "Totem du Singe", en: "Monkey Totem" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/totem_monkey.webp",
    price: 112,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "gold_on_turn",
    passiveValue: 2,
    tags: ["arme", "totem", "or", "passif"],
    desc: { fr: "Passif : +2 or au début du tour.", en: "Passive: +2 gold at the start of the turn." }
  },
  {
    id: "totem_stag",
    category: "weapons",
    type: "passive",
    subtype: "totem",
    rarity: "common",
    name: { fr: "Totem du Cerf", en: "Stag Totem" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/totem_Stag.webp",
    price: 120,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "nature_turn_gain",
    passiveValue: 2,
    tags: ["arme", "totem", "nature", "passif"],
    desc: { fr: "Passif : +2 mana nature au début du tour.", en: "Passive: +2 nature mana at the start of the turn." }
  },
  {
    id: "tooth",
    category: "weapons",
    type: "passive",
    subtype: "fang",
    rarity: "common",
    name: { fr: "Croc entier", en: "Full Fang" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/tooth.webp",
    price: 150,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "first_strike_bonus",
    passiveValue: 8,
    tags: ["arme", "croc", "passif"],
    desc: { fr: "Passif : la première attaque inflige +8 dégâts.", en: "Passive: the first attack deals +8 damage." }
  },
  {
    id: "tooth_break",
    category: "weapons",
    type: "passive",
    subtype: "fang",
    rarity: "common",
    name: { fr: "Croc brisé", en: "Broken Fang" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/tooth_break.webp",
    price: 149,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skull_bonus_flat",
    passiveValue: 2,
    tags: ["arme", "croc", "crâne", "passif"],
    desc: { fr: "Passif : les skulls infligent +2 dégâts.", en: "Passive: skulls deal +2 damage." }
  },
  {
    id: "voodoo_doll",
    category: "weapons",
    type: "passive",
    subtype: "curse",
    rarity: "common",
    name: { fr: "Poupée vaudou", en: "Voodoo Doll" },
    icon: "/wp-content/themes/astreon-theme/game/img/objets/voodoo_doll.webp",
    price: 137,
    stackable: false,
    maxOwned: 1,
    combatUse: false,
    passiveKey: "skill_damage_bonus",
    passiveValue: 4,
    tags: ["arme", "malédiction", "poupée", "passif"],
    desc: { fr: "Passif : +4 dégâts sur les compétences.", en: "Passive: +4 skill damage." }
  }
];

SHOP_ITEMS.forEach(item => {
  if (item.category === "consumables" || item.category === "spells") {
    item.stackable = true;
    item.maxOwned = Infinity;
  } else {
    item.stackable = false;
    item.maxOwned = 1;
  }
});

function codexHeroDescription(hero) {
  const tags =
    Array.isArray(hero.tags) && hero.tags.length
      ? hero.tags.join(", ")
      : currentLanguage === "fr"
      ? "Polyvalent"
      : "Versatile";

  if (currentLanguage === "fr") {
    return `${localized(hero.flavor)} Son style repose sur ${tags.toLowerCase()}. Son passif : ${localized(hero.passive)}`;
  }

  return `${localized(hero.flavor)} Their style relies on ${tags.toLowerCase()}. Passive: ${localized(hero.passive)}`;
}

function codexMonsterDescription(level) {
  const enemy = level.enemy || {};

  if (currentLanguage === "fr") {
    const weakness = enemy.weakTo
      ? `Sa faiblesse principale est l’élément ${enemy.weakTo}.`
      : "";

    return `${localized(enemy.name)} règne sur ${localized(level.name)}, un affrontement classé ${localized(level.difficulty).toLowerCase()}. ${weakness}`.trim();
  }

  const weakness = enemy.weakTo
    ? `Its main weakness is the ${enemy.weakTo} element.`
    : "";

  return `${localized(enemy.name)} rules over ${localized(level.name)}, a ${localized(level.difficulty).toLowerCase()} encounter. ${weakness}`.trim();
}

function codexLevelDescription(level) {
  const enemyName = localized(level.enemy?.name) || {
    fr: "un gardien inconnu",
    en: "an unknown guardian",
  };

  if (currentLanguage === "fr") {
    return `${localized(level.name)} est un niveau de difficulté ${localized(level.difficulty).toLowerCase()}, dominé par ${localized(enemyName)}. Ce lieu marque une étape importante dans la progression vers le cœur d’Astron.`;
  }

  return `${localized(level.name)} is a ${localized(level.difficulty).toLowerCase()} difficulty level dominated by ${localized(enemyName)}. This place marks an important step toward the heart of Astron.`;
}

const AUDIOSETTINGSKEY = "runesiegeaudiosettingsv1";

function loadAudioSettings() {
  try {
    const raw = window.AstreonBridge?.getCachedItem?.(AUDIOSETTINGSKEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : {};
  } catch (e) {
return {};
  }
}

function applyLoadedAudioSettingsFromBridge() {
  try {
    const audioSettings = loadAudioSettings();
    if (!audioSettings || typeof audioSettings !== "object") return;
    if (typeof audioSettings.mutedSfx === "boolean") state.mutedSfx = audioSettings.mutedSfx;
    if (typeof audioSettings.mutedMusic === "boolean") state.mutedMusic = audioSettings.mutedMusic;
    if (typeof audioSettings.mutedVoices === "boolean") state.mutedVoices = audioSettings.mutedVoices;
    if (typeof audioSettings.sfxVolume === "number") state.sfxVolume = audioSettings.sfxVolume;
    if (typeof audioSettings.musicVolume === "number") state.musicVolume = audioSettings.musicVolume;
    if (typeof audioSettings.voiceVolume === "number") state.voiceVolume = audioSettings.voiceVolume;
    if (typeof audioSettings.hoverPopupsDisabled === "boolean") state.hoverPopupsDisabled = audioSettings.hoverPopupsDisabled;
    if (typeof audioSettings.enemyBattlePhrasesDisabled === "boolean") state.enemyBattlePhrasesDisabled = audioSettings.enemyBattlePhrasesDisabled;
    if (typeof audioSettings.performanceProfile === "string") state.performanceProfile = audioSettings.performanceProfile;
    if (typeof audioSettings.showFps === "boolean") state.showFps = audioSettings.showFps;

    if (els?.sfxVolume) els.sfxVolume.value = state.sfxVolume;
    if (els?.musicVolume) els.musicVolume.value = state.musicVolume;
    if (els?.voiceVolume) els.voiceVolume.value = state.voiceVolume;
    syncAudioButtons?.();
    refreshSfxVolume?.();
    refreshMusicVolume?.();
    refreshAmbientVolume?.();
    refreshVoiceVolume?.();
    applyHoverPopupPreference?.();
    syncHoverPopupOption?.();
    applyEnemyPhrasePreference?.();
    syncEnemyPhraseOption?.();
    applyFpsPreference?.();
    syncFpsOption?.();
    applyPerformanceProfile?.();
  } catch (e) {
    console.error(e);
  }
}

function saveAudioSettings() {
  try {
    const data = {
      mutedSfx: state.mutedSfx,
      mutedMusic: state.mutedMusic,
      mutedVoices: state.mutedVoices,
      sfxVolume: state.sfxVolume,
      musicVolume: state.musicVolume,
      voiceVolume: state.voiceVolume,
      hoverPopupsDisabled: state.hoverPopupsDisabled,
      enemyBattlePhrasesDisabled: state.enemyBattlePhrasesDisabled,
      performanceProfile: state.performanceProfile,
      showFps: state.showFps,
    };
    if (window.AstreonBridge && typeof window.AstreonBridge.setItem === "function") { window.AstreonBridge.setItem(AUDIOSETTINGSKEY, JSON.stringify(data)).catch(console.error); }
  } catch (e) {
    console.warn("[saveAudioSettings] localStorage indisponible :", e);
  }
}

function getActorImage(actor) {
  if (!actor) return "";

  const heroMap = {
    runeblade: "/wp-content/themes/astreon-theme/game/img/heroes/runeblade.webp",
    amber_guard: "/wp-content/themes/astreon-theme/game/img/heroes/amber_guard.webp",
    azure_arcanist: "/wp-content/themes/astreon-theme/game/img/heroes/azure_arcanist.webp",
    moss_oracle: "/wp-content/themes/astreon-theme/game/img/heroes/moss_oracle.webp",
    storm_savant: "/wp-content/themes/astreon-theme/game/img/heroes/storm_savant.webp",
    silver_broker: "/wp-content/themes/astreon-theme/game/img/heroes/silver_broker.webp",
  };

  const enemyMap = {
    "Gobelin braise-fer": "/wp-content/themes/astreon-theme/game/img/enemies/gobelin_braise_fer.webp",
    "Nécromancienne des marais": "/wp-content/themes/astreon-theme/game/img/enemies/necromancienne_marais.webp",
    "Templier des orages": "/wp-content/themes/astreon-theme/game/img/enemies/templier_orages.webp",
    "Drake runique": "/wp-content/themes/astreon-theme/game/img/enemies/drake_runique.webp",
    "Archiviste voltique": "/wp-content/themes/astreon-theme/game/img/enemies/archiviste_voltique.webp",
    "Usurier spectral": "/wp-content/themes/astreon-theme/game/img/enemies/usurier_spectral.webp",
    "Maréchal fulminant": "/wp-content/themes/astreon-theme/game/img/enemies/marechal_fulminant.webp",
    "Chancelier d’obsidienne": "/wp-content/themes/astreon-theme/game/img/enemies/chancelier_obsidienne.webp",
    "Silhouette voilée": "/wp-content/themes/astreon-theme/game/img/enemies/silhouette_voilee.webp",
  };

  return heroMap[actor.id] || enemyMap[localized(actor.name)] || "";
}

const ENEMY_THEMES = {
  "Gobelin braise-fer": {
    accent: "#ff6b57",
    soft: "rgba(255,107,87,.16)",
    strong: "rgba(255,107,87,.30)",
    glow: "rgba(255,80,60,.35)",
    text: "#ffd7d1",
  },
  "Nécromancienne des marais": {
    accent: "#7dcf8a",
    soft: "rgba(125,207,138,.16)",
    strong: "rgba(125,207,138,.30)",
    glow: "rgba(76,160,98,.30)",
    text: "#daf7df",
  },
  "Templier des orages": {
    accent: "#6fb8ff",
    soft: "rgba(111,184,255,.16)",
    strong: "rgba(111,184,255,.30)",
    glow: "rgba(70,140,255,.28)",
    text: "#d9eeff",
  },
  "Drake runique": {
    accent: "#ff8a3d",
    soft: "rgba(255,138,61,.16)",
    strong: "rgba(255,138,61,.30)",
    glow: "rgba(255,120,40,.34)",
    text: "#ffe4cc",
  },
  "Archiviste voltique": {
    accent: "#c08bff",
    soft: "rgba(192,139,255,.16)",
    strong: "rgba(192,139,255,.30)",
    glow: "rgba(170,110,255,.30)",
    text: "#f0e2ff",
  },
  "Usurier spectral": {
    accent: "#79d6c4",
    soft: "rgba(121,214,196,.16)",
    strong: "rgba(121,214,196,.30)",
    glow: "rgba(70,190,170,.28)",
    text: "#dcfffa",
  },
  "Maréchal fulminant": {
    accent: "#ffd166",
    soft: "rgba(255,209,102,.16)",
    strong: "rgba(255,209,102,.30)",
    glow: "rgba(255,196,60,.30)",
    text: "#fff1c9",
  },
  "Chancelier d’obsidienne": {
    accent: "#9f8cff",
    soft: "rgba(159,140,255,.16)",
    strong: "rgba(159,140,255,.30)",
    glow: "rgba(120,98,220,.32)",
    text: "#e6e0ff",
  },
};

function getEnemyTheme(enemy = state.enemy) {
  return (
    ENEMY_THEMES[enemy?.name] || {
      accent: "#ff6b6b",
      soft: "rgba(255,107,107,.16)",
      strong: "rgba(255,107,107,.30)",
      glow: "rgba(120,0,0,.30)",
      text: "#ffd7d7",
    }
  );
}

function applyEnemyTheme(enemy = state.enemy) {
  const theme = getEnemyTheme(enemy);
  const root = document.documentElement;

  root.style.setProperty("--enemy-accent", theme.accent);
  root.style.setProperty("--enemy-soft", theme.soft);
  root.style.setProperty("--enemy-strong", theme.strong);
  root.style.setProperty("--enemy-glow", theme.glow);
  root.style.setProperty("--enemy-text", theme.text);
}


function getPremiumBattleOutcome(titleText = "") {
  const text = String(titleText || "").toLowerCase();
  const isDefeat = text.includes("défaite") || text.includes("defeat");
  return isDefeat ? "defeat" : "victory";
}

function buildPremiumOutcomeCinematic(kind, titleText = "") {
  const isDefeat = kind === "defeat";
  const mainTitle = titleText || (isDefeat
    ? currentLanguage === "fr" ? "Défaite" : "Defeat"
    : currentLanguage === "fr" ? "Victoire" : "Victory");

  const kicker = isDefeat
    ? currentLanguage === "fr" ? "Le sceau vacille" : "The seal falters"
    : currentLanguage === "fr" ? "Le sceau répond" : "The seal answers";

  const subtitle = isDefeat
    ? currentLanguage === "fr" ? "Les runes s'éteignent... mais la légende n'est pas terminée." : "The runes fade... but the legend is not over."
    : currentLanguage === "fr" ? "Les runes s'alignent et consacrent ton triomphe." : "The runes align and crown your triumph.";

  const icon = isDefeat ? "✦" : "✧";

  return `
    <section class="premium-outcome-cinematic ${kind}" aria-label="${mainTitle}">
      <div class="premium-outcome-aura" aria-hidden="true"></div>
      <div class="premium-outcome-particles" aria-hidden="true"></div>
      <div class="premium-outcome-emblem" aria-hidden="true">${icon}</div>
      <p class="premium-outcome-kicker">${kicker}</p>
      <div class="premium-outcome-title">${mainTitle}</div>
      <p class="premium-outcome-subtitle">${subtitle}</p>
    </section>
  `;
}

function getEndBattleDialogue(kind, levelId) {
  const pack = END_BATTLE_DIALOGUES[kind] || END_BATTLE_DIALOGUES.victory;
  return pack[levelId] || pack.generic;
}

function renderEndBattleDialogue(lines, titleText, showUnlockAfter = false) {
  if (!els.endOverlay || !els.endTitle || !els.endMessage) return;

  els.endOverlay.querySelector(".end-true-final-reward")?.remove();

  const defaultCard = els.endOverlay.querySelector(".modal-card.end-card");
  if (defaultCard) {
    defaultCard.style.display = "";
  }

  els.endTitle.textContent = titleText;

  const overlay = els.endOverlay;
  const outcomeKind = getPremiumBattleOutcome(titleText);
  overlay.classList.remove("player-theme", "enemy-theme", "system-theme", "premium-victory", "premium-defeat");
  overlay.classList.add(outcomeKind === "defeat" ? "premium-defeat" : "premium-victory");
  premiumSpawnOutcomeConfetti(outcomeKind);

  const endCard = overlay.querySelector(".modal-card.end-card");
  if (endCard) {
    endCard.classList.remove("premium-victory-card", "premium-defeat-card");
    endCard.classList.add(outcomeKind === "defeat" ? "premium-defeat-card" : "premium-victory-card");
    endCard.dataset.premiumOutcome = outcomeKind;
  }

  const onComplete =
    typeof showUnlockAfter === "function" ? showUnlockAfter : null;

  const shouldUnlockAfter = showUnlockAfter === true;

  const isLevel9 = state.currentLevel?.id === 9;

  const isBossCensored = () => {
    try {
      return isLevel9 && shouldFogLevel9BossSecret();
    } catch {
      return false;
    }
  };

  const playerImg = getActorImage(state.player);

const enemyImg =
  state.currentLevel?.enemyPortrait ||
  getActorImage(state.enemy);

  els.endMessage.innerHTML = `
    <div class="end-battle-stage">
      <div class="end-battle-portrait-col player">
        ${
          playerImg
            ? `<img class="end-battle-portrait end-battle-player" src="${playerImg}" alt="${state.player?.name || "Joueur"}">`
            : ""
        }
      </div>

      <div class="end-battle-dialogue" id="endBattleDialogue"></div>

      <div class="end-battle-portrait-col enemy">
        ${
          enemyImg
            ? `<img class="end-battle-portrait end-battle-enemy ${isBossCensored() ? "fogged-portrait" : ""}" src="${enemyImg}" alt="${localized(state.enemy?.name) || t("enemy")}">`
            : ""
        }
      </div>
    </div>

    <div class="end-battle-actions">
  <button
    id="endBattleNextBtn"
    class="primary"
    type="button"
    data-i18n="next"
  >
    Suivant
  </button>
</div>
  `;

  applyFogToLevel9?.();

  const container = document.getElementById("endBattleDialogue");
  const nextBtn = document.getElementById("endBattleNextBtn");

  if (!container || !nextBtn) return;

  container.innerHTML = "";

  let index = 0;

  const finishSequence = () => {
    nextBtn.classList.add("hidden");

    if (onComplete) {
      onComplete();
      return;
    }

    if (shouldUnlockAfter) {
      if (!state.save.completedLevels.includes(8)) {
        state.save.completedLevels.push(8);
      }

      state.save.unlockedLevel = Math.max(state.save.unlockedLevel, 9);
      saveCampaign();

      const rewardAdded = addItemToInventory(LOOTBOX_ITEM_BASE);

      if (rewardAdded) {
        addLog({
          fr: "Tu as récupéré une Bourse-crâne scellée !",
          en: "You recovered a Sealed Skull Purse!"
        }, "system");
      } else {
        addLog({
          fr: "Récompense non ajoutée : impossible de stocker la Bourse-crâne scellée.",
          en: "Reward not added: unable to store the Sealed Skull Purse."
        }, "system");
      }

      closeModal(els.endOverlay);

      if (!isLevel9) {
        setTimeout(() => {
          showLevel8To9UnlockMessage();
        }, 400);
        return;
      }

      if (isLevel9) {
        state.save.trueEndUnlocked = true;
        saveCampaign();

        setTimeout(() => {
          showTrueEndMessage?.() || showLevel8To9UnlockMessage();
        }, 400);
        return;
      }
    }

    closeModal(els.endOverlay);

    setTimeout(() => {
      showMap();
    }, 200);
  };

  const showNextLine = () => {
    if (index >= lines.length) {
      finishSequence();
      return;
    }

    const line = lines[index];

    const speakerName = localized(line.speaker);
const playerName = localized(state.player?.name);
const enemyName = localized(state.enemy?.name);

const cls =
  line.speaker === "player" || speakerName === playerName
    ? "player"
    : line.speaker === "enemy" || speakerName === enemyName
      ? "enemy"
      : "system";

const label =
  cls === "player"
    ? playerName || t("player")
    : cls === "enemy"
      ? enemyName || t("enemy")
      : currentLanguage === "fr"
        ? "Chronique"
        : "Chronicle";
    overlay.classList.remove("player-theme", "enemy-theme", "system-theme");
    overlay.classList.add(`${cls}-theme`);

    container.innerHTML = `
      <p class="end-battle-line ${cls} premium-dialogue-reveal">
        <span class="end-battle-speaker">${label}</span>
        <span>${localized(line.text)}</span>
      </p>
    `;

    index++;
    nextBtn.textContent =
  index >= lines.length
    ? currentLanguage === "fr"
      ? "Continuer"
      : "Continue"
    : t("next");
  };

  nextBtn.onclick = () => {
  playSfxFile(SFX_FILES.button, 1);
  showNextLine();
};

  showNextLine();
}

function showCharacterSelectionAfterTrueEnd() {
  state.currentLevel = null;
  state.active = false;
  pendingReturnToCharacter = false;
  setScreen("character");
  updateCharacterGridLocks();
  renderHeroCards();
  syncTopbar();
}

const EQUIP_SLOT_LABELS = {
  earring: { fr: "Boucle oreille", en: "Earring" },
  necklace: { fr: "Collier", en: "Necklace" },
  "ring-0": { fr: "Bague G", en: "Left Ring" },
  "ring-1": { fr: "Bague D", en: "Right Ring" },
  rune: { fr: "Rune", en: "Rune" },
  "weapon-0": { fr: "Arme G", en: "Left Weapon" },
  "weapon-1": { fr: "Arme D", en: "Right Weapon" },
  "consumable-0": { fr: "Consommable 1", en: "Consumable 1" },
  "consumable-1": { fr: "Consommable 2", en: "Consumable 2" },
  "consumable-2": { fr: "Consommable 3", en: "Consumable 3" },
};

function equipSlotLabel(slotKey) {
  return localized(EQUIP_SLOT_LABELS[slotKey]) || slotKey;
}

function isSmartphone() {
  const ua = navigator.userAgent || navigator.vendor || window.opera || "";
  const mobileUa = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const coarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  const narrowViewport = window.matchMedia?.("(max-width: 760px)")?.matches ?? window.innerWidth <= 760;
  return mobileUa || (coarsePointer && narrowViewport);
}



const MOBILE_POPIN_AUTO_CLOSE_MS = 6500;
const mobilePopinTimers = new WeakMap();
const MOBILE_POPIN_EXCLUDED_IDS = new Set([
  "storyOverlay",
  "battleIntroOverlay",
  "endOverlay",
  "trueEndingCreditsOverlay",
  "quitBattleOverlay",
  "lootboxOverlay"
]);

function isMobileAutoClosePopin(overlay) {
  if (!overlay || !isSmartphone?.()) return false;
  if (MOBILE_POPIN_EXCLUDED_IDS.has(overlay.id)) return false;
  if (overlay.classList.contains("hidden") || overlay.getAttribute("aria-hidden") === "true") return false;
  return overlay.matches?.(".overlay, .sealed-pouch-popin-overlay") ?? false;
}

function getPopinCardElement(overlay) {
  return overlay?.querySelector?.(
    ".modal-card, .battle-intro-modal, .codex-modal, .true-final-card, .sealed-pouch-popin-card, .lootbox-card"
  );
}

function closePopinOverlay(overlay) {
  if (!overlay) return;
  if (overlay.id === "sealedSkullPouchRewardPopin") {
    closeSealedSkullPouchRewardPopin?.();
    return;
  }

  const closeById = {
    skillsOverlay: () => closeSkillsMenu?.(),
    equipmentOverlay: () => closeEquipment?.(),
    optionsOverlay: () => closeOptions?.(),
    shopOverlay: () => closeShop?.(),
    helpOverlay: () => closeHelp?.(),
    codexOverlay: () => closeCodex?.(),
    achievementsOverlay: () => closeAchievements?.(),
    musicRoomOverlay: () => closeMusicRoom?.(),
    codexLoreOverlay: () => closeCodexLore?.(),
    codexLightboxOverlay: () => closeCodexLightbox?.(),
    heroLoreOverlay: () => closeHeroLore?.()
  };

  const closeFn = closeById[overlay.id];
  if (typeof closeFn === "function") closeFn();
  else closeModal?.(overlay);
}

function clearMobilePopinTimer(overlay) {
  const timer = mobilePopinTimers.get(overlay);
  if (timer) window.clearTimeout(timer);
  mobilePopinTimers.delete(overlay);
}

function armMobilePopinAutoClose(overlay) {
  if (!overlay) return;
  clearMobilePopinTimer(overlay);
  overlay.dataset.mobilePopinOpenedAt = String(Date.now());
}

function getTopOpenMobilePopin() {
  const overlays = [
    ...document.querySelectorAll(".overlay:not(.hidden), .sealed-pouch-popin-overlay")
  ].filter(isMobileAutoClosePopin);
  return overlays.at(-1) || null;
}

function installMobilePopinDismissBehavior() {
  if (window.__astreonMobilePopinDismissInstalled) return;
  window.__astreonMobilePopinDismissInstalled = true;

  document.addEventListener("pointerdown", (event) => {
    const overlay = getTopOpenMobilePopin();
    if (!overlay) return;

    // Évite de fermer la popin avec le même tap qui vient de l'ouvrir.
    const openedAt = Number(overlay.dataset.mobilePopinOpenedAt || 0);
    if (Date.now() - openedAt < 180) return;

    const card = getPopinCardElement(overlay);
    if (card && card.contains(event.target)) {
      armMobilePopinAutoClose(overlay);
      return;
    }

    closePopinOverlay(overlay);
  }, { capture: true, passive: true });
}

function moveSmartphoneCombatCards(active) {
  const boardWrap = document.querySelector("#gameScreen .board-wrap");
  const combatants = document.querySelector("#gameScreen .combatants");
  const playerCard = document.querySelector("#gameScreen .combat-card.player");
  const enemyCard = document.querySelector("#gameScreen .combat-card.enemy");

  if (!boardWrap || !combatants || !playerCard) return;

  if (!playerCard.dataset.originalParent) {
    playerCard.dataset.originalParent = "combatants";
  }

  if (active) {
    if (playerCard.parentElement !== boardWrap.parentElement || playerCard.previousElementSibling !== boardWrap) {
      boardWrap.insertAdjacentElement("afterend", playerCard);
    }
  } else if (playerCard.parentElement !== combatants) {
    combatants.insertBefore(playerCard, enemyCard || null);
  }
}


function setMobileCombatPanelTab(tab = "player", options = {}) {
  const normalized = tab === "enemy" ? "enemy" : "player";
  const active = document.documentElement.classList.contains("is-smartphone")
    || document.body.classList.contains("is-smartphone")
    || (typeof isSmartphone === "function" && isSmartphone());

  document.body.classList.toggle("mobile-combat-tab-player", active && normalized === "player");
  document.body.classList.toggle("mobile-combat-tab-enemy", active && normalized === "enemy");
  document.documentElement.classList.toggle("mobile-combat-tab-player", active && normalized === "player");
  document.documentElement.classList.toggle("mobile-combat-tab-enemy", active && normalized === "enemy");

  document.querySelectorAll("[data-mobile-combat-tab]").forEach((button) => {
    const selected = button.dataset.mobileCombatTab === normalized;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-selected", selected ? "true" : "false");
  });

  const playerCombatCard = document.querySelector("#gameScreen .combat-card.player");
  const enemyCombatCard = document.querySelector("#gameScreen .combat-card.enemy");
  if (playerCombatCard) {
    playerCombatCard.classList.toggle("mobile-panel-tab-active", active && normalized === "player");
    playerCombatCard.setAttribute("aria-selected", active && normalized === "player" ? "true" : "false");
    playerCombatCard.setAttribute("role", active ? "tab" : "region");
    playerCombatCard.setAttribute("tabindex", active ? "0" : "");
  }
  if (enemyCombatCard) {
    enemyCombatCard.classList.toggle("mobile-panel-tab-active", active && normalized === "enemy");
    enemyCombatCard.setAttribute("aria-selected", active && normalized === "enemy" ? "true" : "false");
    enemyCombatCard.setAttribute("role", active ? "tab" : "region");
    enemyCombatCard.setAttribute("tabindex", active ? "0" : "");
  }

  if (active && options.scroll !== false) {
    const target = normalized === "enemy"
      ? document.querySelector("#gameScreen .right-column")
      : document.querySelector("#gameScreen .left-column");
    if (target) {
      requestAnimationFrame(() => {
        try {
          target.scrollIntoView({ behavior: options.instant ? "auto" : "smooth", block: "start", inline: "nearest" });
        } catch (_) {
          target.scrollIntoView(true);
        }
      });
    }
  }
}

function setupMobileCombatPanelTabs() {
  if (setupMobileCombatPanelTabs.bound) return;
  setupMobileCombatPanelTabs.bound = true;

  document.addEventListener("click", (event) => {
    const button = event.target?.closest?.("[data-mobile-combat-tab]");
    if (button) {
      event.preventDefault();
      playSfxFile?.(SFX_FILES.button, 1);
      setMobileCombatPanelTab(button.dataset.mobileCombatTab || "player", { scroll: false });
      return;
    }

    const combatCard = event.target?.closest?.("#gameScreen .combat-card.player, #gameScreen .combat-card.enemy");
    const mobileActive = document.documentElement.classList.contains("is-smartphone")
      || document.body.classList.contains("is-smartphone")
      || (typeof isSmartphone === "function" && isSmartphone());
    if (!combatCard || !mobileActive) return;

    event.preventDefault();
    playSfxFile?.(SFX_FILES.button, 1);
    setMobileCombatPanelTab(combatCard.classList.contains("enemy") ? "enemy" : "player", { scroll: false });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const combatCard = event.target?.closest?.("#gameScreen .combat-card.player, #gameScreen .combat-card.enemy");
    const mobileActive = document.documentElement.classList.contains("is-smartphone")
      || document.body.classList.contains("is-smartphone")
      || (typeof isSmartphone === "function" && isSmartphone());
    if (!combatCard || !mobileActive) return;
    event.preventDefault();
    setMobileCombatPanelTab(combatCard.classList.contains("enemy") ? "enemy" : "player", { scroll: false });
  });
}


function refreshTopGoldCounter() {
  const node = document.getElementById("topGoldValue");
  if (!node) return;
  const currentGold = Math.max(0, Math.floor(Number(state?.gold ?? saveData?.gold ?? 0)));
  node.textContent = String(currentGold);
}

function syncMobileCombatPanelTabs(active) {
  setupMobileCombatPanelTabs();
  if (active) {
    const hasTab = document.body.classList.contains("mobile-combat-tab-enemy")
      || document.body.classList.contains("mobile-combat-tab-player");
    setMobileCombatPanelTab(hasTab && document.body.classList.contains("mobile-combat-tab-enemy") ? "enemy" : "player", { scroll: false });
  } else {
    document.body.classList.remove("mobile-combat-tab-player", "mobile-combat-tab-enemy");
    document.documentElement.classList.remove("mobile-combat-tab-player", "mobile-combat-tab-enemy");
    document.querySelectorAll("[data-mobile-combat-tab]").forEach((button) => {
      const selected = button.dataset.mobileCombatTab === "player";
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", selected ? "true" : "false");
    });
    document.querySelectorAll("#gameScreen .combat-card.player, #gameScreen .combat-card.enemy").forEach((card) => {
      card.classList.remove("mobile-panel-tab-active");
      card.removeAttribute("aria-selected");
      card.removeAttribute("tabindex");
      card.setAttribute("role", "region");
    });
  }
}

function moveSmartphoneCodexTabs(active) {
  const modal = document.querySelector('#codexOverlay .codex-modal');
  const tabs = document.querySelector('#codexOverlay .codex-tabs');
  const actions = document.querySelector('#codexOverlay .codex-header-actions');
  const body = document.querySelector('#codexOverlay .codex-body');
  if (!modal || !tabs || !actions || !body) return;

  if (!tabs.dataset.originalParent) {
    tabs.dataset.originalParent = 'codex-modal';
  }

  if (active) {
    if (tabs.parentElement !== actions) {
      actions.appendChild(tabs);
    }
  } else if (tabs.parentElement !== modal) {
    modal.insertBefore(tabs, body);
  }
}

function applySmartphoneMode() {
  const active = isSmartphone();
  document.documentElement.classList.toggle("is-smartphone", active);
  document.body.classList.toggle("is-smartphone", active);

  const app = document.querySelector(".app");
  if (app) app.classList.toggle("is-smartphone", active);

  const topbar = document.getElementById("gameTopbar");
  const topbarHeight = active && topbar && !topbar.classList.contains("hidden")
    ? Math.ceil(topbar.getBoundingClientRect().height)
    : 0;
  document.documentElement.style.setProperty("--mobile-topbar-offset", `${topbarHeight}px`);

  [
    ".main-menu-help-card",
    "#enemyBattleView",
    ".equipped-mini-bar",
    ".panel-actor-head",
    ".legend",
    ".main-menu-footer",
    ".turn-hud",
    "#playerPanelTitle",
    "#fullscreenBtn",
    ".map-header"
  ].forEach((selector) => {
    document.querySelectorAll(selector).forEach((node) => {
      node.setAttribute("aria-hidden", active ? "true" : "false");
    });
  });

  moveSmartphoneCombatCards(active);
  syncMobileCombatPanelTabs(active);
  moveSmartphoneCodexTabs(active);

  return active;
}

window.isSmartphone = isSmartphone;
window.applySmartphoneMode = applySmartphoneMode;

const els = {
  app: document.querySelector(".app"),
  gameTopbar: document.getElementById("gameTopbar"),
  mainMenuScreen: document.getElementById("mainMenuScreen"),
  homeHelpBtn: document.getElementById("homeHelpBtn"),

  skillsBtn: document.getElementById("skillsBtn"),
skillsOverlay: document.getElementById("skillsOverlay"),
closeSkillsBtn: document.getElementById("closeSkillsBtn"),
skillsContent: document.getElementById("skillsContent"),
skillsSubtitle: document.getElementById("skillsSubtitle"),

  equipmentBtn: document.getElementById("equipmentBtn"),
equipmentOverlay: document.getElementById("equipmentOverlay"),
closeEquipmentBtn: document.getElementById("closeEquipmentBtn"),
equipmentTabGearBtn: document.getElementById("equipmentTabGearBtn"),
equipmentTabInventoryBtn: document.getElementById("equipmentTabInventoryBtn"),
equipmentInventoryList: document.getElementById("equipmentInventoryList"),
equipmentTabs: document.getElementById("equipmentTabs"),

itemPreviewOverlay: document.getElementById("itemPreviewOverlay"),
itemPreviewContent: document.getElementById("itemPreviewContent"),
closeItemPreviewBtn: document.getElementById("closeItemPreviewBtn"),

  saveSlotsScreen: document.getElementById("saveSlotsScreen"),
  characterScreen: document.getElementById("characterScreen"),
  mapScreen: document.getElementById("mapScreen"),
  gameScreen: document.getElementById("gameScreen"),
fullscreenBtn: document.getElementById("fullscreenBtn"),
  optionsBtn: document.getElementById("optionsBtn"),
jukeboxBtn: document.getElementById("jukeboxBtn"),

musicRoomOverlay: document.getElementById("musicRoomOverlay"),
closeMusicRoomBtn: document.getElementById("closeMusicRoomBtn"),
musicRoomPlayer: document.getElementById("musicRoomPlayer"),
musicPlayerVolume: document.getElementById("musicPlayerVolume"),
muteMusicPlayerBtn: document.getElementById("muteMusicPlayerBtn"),
musicRoomList: document.getElementById("musicRoomList"),
musicRoomCurrent: document.getElementById("musicRoomCurrent"),

  startBtn: document.getElementById("startBtn"),
  menuCreditsBtn: document.getElementById("menuCreditsBtn"),
  menuCodexBtn: document.getElementById("menuCodexBtn"),
  menuAchievementsBtn: document.getElementById("menuAchievementsBtn"),
  achievementsOverlay: document.getElementById("achievementsOverlay"),
  closeAchievementsBtn: document.getElementById("closeAchievementsBtn"),
  achievementsGrid: document.getElementById("achievementsGrid"),
  achievementsProgress: document.getElementById("achievementsProgress"),

  codexHeroesGrid: document.getElementById("codexHeroesGrid"),
  codexMonstersGrid: document.getElementById("codexMonstersGrid"),
  codexLevelsGrid: document.getElementById("codexLevelsGrid"),

  codexTabHeroes: document.getElementById("codexTabHeroes"),
  codexTabMonsters: document.getElementById("codexTabMonsters"),
  codexTabLevels: document.getElementById("codexTabLevels"),

  codexPanelHeroes: document.getElementById("codexPanelHeroes"),
  codexPanelMonsters: document.getElementById("codexPanelMonsters"),
  codexPanelLevels: document.getElementById("codexPanelLevels"),

  codexHeroesContent: document.getElementById("codexHeroesContent"),
  codexMonstersContent: document.getElementById("codexMonstersContent"),
  codexLevelsContent: document.getElementById("codexLevelsContent"),

  codexLightboxOverlay: document.getElementById("codexLightboxOverlay"),
  closeCodexLightboxBtn: document.getElementById("closeCodexLightboxBtn"),
  codexLightboxImg: document.getElementById("codexLightboxImg"),
  codexLightboxCaption: document.getElementById("codexLightboxCaption"),
  codexLightboxTitle: document.getElementById("codexLightboxTitle"),
  codexLoreOverlay: document.getElementById("codexLoreOverlay"),
  closeCodexLoreBtn: document.getElementById("closeCodexLoreBtn"),
  codexLoreKicker: document.getElementById("codexLoreKicker"),
  codexLoreTitle: document.getElementById("codexLoreTitle"),
  codexLoreContent: document.getElementById("codexLoreContent"),
  codexOverlay: document.getElementById("codexOverlay"),
  closeCodexBtn: document.getElementById("closeCodexBtn"),

  heroLoreOverlay: document.getElementById("heroLoreOverlay"),
  closeHeroLoreBtn: document.getElementById("closeHeroLoreBtn"),
  heroLoreTitle: document.getElementById("heroLoreTitle"),
  heroLoreContent: document.getElementById("heroLoreContent"),

  saveSlotsGrid: document.getElementById("saveSlotsGrid"),
  heroCards: document.getElementById("heroCards"),
  confirmCharacterBtn: document.getElementById("confirmCharacterBtn"),
  levelList: document.getElementById("levelList"),
  levelConfirmOverlay: document.getElementById("levelConfirmOverlay"),
  levelConfirmBossImg: document.getElementById("levelConfirmBossImg"),
  levelConfirmBossName: document.getElementById("levelConfirmBossName"),
  levelConfirmQuestion: document.getElementById("levelConfirmQuestion"),
  levelConfirmYesBtn: document.getElementById("levelConfirmYesBtn"),
  levelConfirmNoBtn: document.getElementById("levelConfirmNoBtn"),
  saveSummary: document.getElementById("saveSummary"),
  saveSlotBadge: document.getElementById("saveSlotBadge"),
  saveHeroBadge: document.getElementById("saveHeroBadge"),
  saveGoldBadge: document.getElementById("saveGoldBadge"),
  saveItemsBadge: document.getElementById("saveItemsBadge"),

  goldCounter: document.getElementById("goldCounter"),
  topbarOptionsBtn: document.getElementById("topbarOptionsBtn"),
  shopBtn: document.getElementById("shopBtn"),
  backToMapBtn: document.getElementById("backToMapBtn"),
  quitBattleOverlay: document.getElementById("quitBattleOverlay"),
  confirmQuitBattleBtn: document.getElementById("confirmQuitBattleBtn"),
  cancelQuitBattleBtn: document.getElementById("cancelQuitBattleBtn"),
  helpBtn: document.getElementById("helpBtn"),

  sfxVolume: document.getElementById("sfxVolume"),
  musicVolume: document.getElementById("musicVolume"),
  voiceVolume: document.getElementById("voiceVolume"),
  performanceProfileSelect: document.getElementById("performanceProfileSelect"),
  performanceProfileRange: document.getElementById("performanceProfileRange"),
  performanceProfileValue: document.getElementById("performanceProfileValue"),
  fpsCounter: document.getElementById("fpsCounter"),
  languageSelect: document.getElementById("languageSelect"),
  muteSfxBtn: document.getElementById("muteSfxBtn"),
  muteMusicBtn: document.getElementById("muteMusicBtn"),
  muteVoiceBtn: document.getElementById("muteVoiceBtn"),
  toggleHoverPopupsBtn: document.getElementById("toggleHoverPopupsBtn"),
  toggleEnemyPhrasesBtn: document.getElementById("toggleEnemyPhrasesBtn"),
  toggleFpsBtn: document.getElementById("toggleFpsBtn"),

  board: document.getElementById("board"),
  boardFxLayer: document.getElementById("boardFxLayer"),
  playerName: document.getElementById("playerName"),
  enemyName: document.getElementById("enemyName"),
  playerHpText: document.getElementById("playerHpText"),
  enemyHpText: document.getElementById("enemyHpText"),
  playerHpBar: document.getElementById("playerHpBar"),
  enemyHpBar: document.getElementById("enemyHpBar"),
  turnBanner: document.getElementById("turnBanner"),
  playerStatus: document.getElementById("playerStatus"),
  enemyStatus: document.getElementById("enemyStatus"),

  playerPanel: document.getElementById("playerPanel"),
  enemyPanel: document.getElementById("enemyPanel"),
  playerPanelTitle: document.getElementById("playerPanelTitle"),
  enemyPanelTitle: document.getElementById("enemyPanelTitle"),
  logBattle: document.getElementById("logBattle"),

  helpOverlay: document.getElementById("helpOverlay"),
  closeHelpBtn: document.getElementById("closeHelpBtn"),
  endOverlay: document.getElementById("endOverlay"),
  closeOptionsBtn: document.getElementById("closeOptionsBtn"),
  optionsOverlay: document.getElementById("optionsOverlay"),
  endTitle: document.getElementById("endTitle"),
  endMessage: document.getElementById("endMessage"),
  closeEndBtn: document.getElementById("closeEndBtn"),

  shopVendorOverlay: document.getElementById("shopVendorOverlay"),
  enterShopBtn: document.getElementById("enterShopBtn"),
  shopOverlay: document.getElementById("shopOverlay"),
  shopGold: document.getElementById("shopGold"),
  shopItems: document.getElementById("shopItems"),
  closeShopBtn: document.getElementById("closeShopBtn"),
  shopTabShopBtn: document.getElementById("shopTabShopBtn"),
  shopTabInventoryBtn: document.getElementById("shopTabInventoryBtn"),
  shopInventory: document.getElementById("shopInventory"),

  lootboxOverlay: document.getElementById("lootboxOverlay"),
  closeLootboxBtn: document.getElementById("closeLootboxBtn"),

  storyOverlay: document.getElementById("storyOverlay"),
  storyBg: document.querySelector(".story-bg"),
  storyText: document.getElementById("storyText"),
  skipStoryBtn: document.getElementById("skipStoryBtn"),
  continueStoryBtn: document.getElementById("continueStoryBtn"),

  battleIntroOverlay: document.getElementById("battleIntroOverlay"),
  skipBattleIntroBtn: document.getElementById("skipBattleIntroBtn"),
  battleIntroPlayerImg: document.getElementById("battleIntroPlayerImg"),
  battleIntroEnemyImg: document.getElementById("battleIntroEnemyImg"),
  battleIntroPlayerName: document.getElementById("battleIntroPlayerName"),
  battleIntroEnemyName: document.getElementById("battleIntroEnemyName"),
  battleIntroSpeaker: document.getElementById("battleIntroSpeaker"),
  battleIntroText: document.getElementById("battleIntroText"),
  battleIntroNextBtn: document.getElementById("battleIntroNextBtn"),
  battleIntroStartBtn: document.getElementById("battleIntroStartBtn"),
};

const audioSettings = loadAudioSettings();

const state = {
  selectedHeroId: HEROES[0].id,
  board: null,
  selectedTile: null,
  active: false,
  battleEnding: false,
  turn: "player",
  extraTurn: false,
  playerStunnedTurn: false,
  player: null,
  enemy: null,
  mutedSfx:
    typeof audioSettings.mutedSfx === "boolean"
      ? audioSettings.mutedSfx
      : false,
  mutedMusic:
    typeof audioSettings.mutedMusic === "boolean"
      ? audioSettings.mutedMusic
      : false,
  mutedVoices:
    typeof audioSettings.mutedVoices === "boolean"
      ? audioSettings.mutedVoices
      : false,
  audioCtx: null,
  musicTimer: null,
  animating: false,
  inputLocked: false,
  musicMode: "calm",
  sfxVolume:
    typeof audioSettings.sfxVolume === "number"
      ? audioSettings.sfxVolume
      : 0.65,
  musicVolume:
    typeof audioSettings.musicVolume === "number"
      ? audioSettings.musicVolume
      : 0.35,
  voiceVolume:
    typeof audioSettings.voiceVolume === "number"
      ? audioSettings.voiceVolume
      : 0.85,
  hoverPopupsDisabled:
    typeof audioSettings.hoverPopupsDisabled === "boolean"
      ? audioSettings.hoverPopupsDisabled
      : false,
  enemyBattlePhrasesDisabled:
    typeof audioSettings.enemyBattlePhrasesDisabled === "boolean"
      ? audioSettings.enemyBattlePhrasesDisabled
      : false,
  showFps:
    typeof audioSettings.showFps === "boolean"
      ? audioSettings.showFps
      : false,
  performanceProfile:
    ["performance", "balanced", "quality"].includes(audioSettings.performanceProfile)
      ? audioSettings.performanceProfile
      : "balanced",
  corruptionGlitchSounds: [],
  corruptionGlitchNodes: [],
  save: null,
  currentLevel: null,
  combatGoldEarned: 0,
  sealedSkullPouchSpawned: false,
  sealedSkullPouchObtained: false,
  activeSlot: null,
  pendingSlot: null,
  lootboxMiniGame: {
  active: false,
  boxIndex: null,
  target: [],
  progress: [],
  rewardPreview: null,
  solved: false,
  revealing: false
},
  boardShake: 0,
};

let turnBannerTimer = null;

let lastFocusedElement = null;

let battleIntroLines = [];
let battleIntroIndex = 0;

const TRUE_END_REQUIRED_HEROES = 6;
const TRUE_END_LEVEL_ID = 9;
const TRUE_END_LEVEL_NAME = "Au-delà du Trône";

const TRUE_END_MESSAGES = {
  unlockAfterLevel8: [
    {
      fr: "Le Drake runique s’effondre.",
      en: "The Runic Drake collapses.",
    },
    {
      fr: "Mais derrière le trône, une porte sans nom s’entrouvre.",
      en: "But behind the throne, a nameless door slowly opens.",
    },
    {
      fr: "Un dernier chemin s’éveille.",
      en: "One final path awakens.",
    },
    {
      fr: "Niveau 9 débloqué : Au-delà du Trône.",
      en: "Level 9 unlocked: Beyond the Throne.",
    },
  ],

  hiddenLevelIntro: [
    {
      fr: "Tu n’aurais jamais dû voir ce lieu.",
      en: "You were never meant to see this place.",
    },
    {
      fr: "Ce qui t’attend ici ne porte plus de nom.",
      en: "What awaits you here no longer has a name.",
    },
    {
      fr: "Entre.",
      en: "Enter.",
    },
  ],

  postHiddenDefeat: [
    {
      fr: "Ce héros n’est jamais revenu de son expédition.",
      en: "This hero never returned from the expedition.",
    },
    {
      fr: "Depuis ce jour, son nom a été rayé des chroniques.",
      en: "Since that day, their name has been erased from the chronicles.",
    },
    {
      fr: "Fragments de vérité : {count}/6",
      en: "Fragments of truth: {count}/6",
    },
  ],

  postHiddenVictory: [
    {
      fr: "Ce héros n’est jamais revenu de son expédition.",
      en: "This hero never returned from the expedition.",
    },
    {
      fr: "Depuis ce jour, son nom a été rayé des chroniques.",
      en: "Since that day, their name has been erased from the chronicles.",
    },
    {
      fr: "Fragments de vérité : {count}/6",
      en: "Fragments of truth: {count}/6",
    },
  ],

  trueFinaleIntro: [
    {
      fr: "Enfin… toutes les voix sont revenues.",
      en: "At last... all voices have returned.",
    },
    {
      fr: "Le Trône ne t’attendait pas.",
      en: "The Throne was not waiting for you.",
    },
    {
      fr: "Il t’assemblait.",
      en: "It was assembling you.",
    },
  ],

  trueFinaleWin: [
    {
      fr: "Le sceau est brisé.",
      en: "The seal is broken.",
    },
    {
      fr: "Les fragments se rappellent enfin leur forme.",
      en: "The fragments finally remember their true shape.",
    },
    {
      fr: "Astréon n’était pas un royaume à sauver,",
      en: "Astreon was never a kingdom to save,",
    },
    {
      fr: "mais une prison à refermer.",
      en: "but a prison to seal once more.",
    },
    {
      fr: "Fin véritable débloquée.",
      en: "True ending unlocked.",
    },
  ],
};

let trueEndProgress = 0;
let hiddenLevelRun = false;
let trueFinaleRun = false;
let pendingReturnToCharacter = false;

function getBattleIntroDialogue(level, player, enemy) {
  const dialogues = {
    fr: {
      1: [
        { speaker: localized(enemy.name), text: "Premier verrou... première braise... je me souviens de la porte." },
        { speaker: localized(player.name), text: "Écarte-toi. Je dois passer." },
        { speaker: localized(enemy.name), text: "Passer ? Oui... oui, ils disaient tous ça avant que les cendres apprennent leur nom." },
      ],
      2: [
        { speaker: localized(enemy.name), text: "Chut... les morts parlent sous l’eau. Ils répètent ce que le Cœur a oublié." },
        { speaker: localized(player.name), text: "Je viens chercher la vérité, pas des murmures." },
        { speaker: localized(enemy.name), text: "La vérité ? Elle gonfle dans la vase. Elle respire. Elle attend ta main." },
      ],
      3: [
        { speaker: localized(enemy.name), text: "L’orage garde le nord... non, non... il garde ce qui vient après le nord." },
        { speaker: localized(player.name), text: "Tu délires. Laisse-moi passer." },
        { speaker: localized(enemy.name), text: "Délirer ? Non... j’entends seulement le tonnerre compter les Porte-Runes morts." },
      ],
      4: [
        { speaker: localized(enemy.name), text: "Les archives bougent quand personne ne regarde. Les noms changent. Les morts signent encore." },
        { speaker: localized(player.name), text: "Alors elles savent ce qui est arrivé au Cœur-Rune." },
        { speaker: localized(enemy.name), text: "Elles savent surtout pourquoi ton nom apparaît avant ta naissance." },
      ],
      5: [
        { speaker: localized(enemy.name), text: "Tout se paie ici. Le sang, l’or, les souvenirs... même les mensonges sacrés." },
        { speaker: localized(player.name), text: "Je n’ai aucune dette envers toi." },
        { speaker: localized(enemy.name), text: "Pas envers moi. Envers celui qui bat encore derrière le trône." },
      ],
      6: [
        { speaker: localized(enemy.name), text: "Dernière garde... dernier verrou... dernière erreur avant l’ouverture." },
        { speaker: localized(player.name), text: "Je suis venu restaurer les sceaux." },
        { speaker: localized(enemy.name), text: "Restaurer ? Pauvre enfant. On ne restaure pas une cage en cherchant sa clé." },
      ],
      7: [
        { speaker: localized(enemy.name), text: "Les comptes sont brisés, mais les serments tiennent encore." },
        { speaker: localized(player.name), text: "Alors dis-moi quel serment protège le Cœur-Rune." },
        { speaker: localized(enemy.name), text: "Pas le Cœur. Jamais le Cœur. Le serment protège ce qu’il garde enfermé." },
      ],
      8: [
        { speaker: localized(enemy.name), text: "Le dragon dormait face au trône. Toujours face au trône. Jamais au royaume." },
        { speaker: localized(player.name), text: "Pourquoi garder un trône brisé ?" },
        { speaker: localized(enemy.name), text: "Parce qu’il n’est pas brisé. Il retient encore quelque chose dessous." },
      ],
      "9_locked": [
        { speaker: localized(enemy.name), text: "Non... pas encore. Il manque des voix. Il manque des morceaux de toi." },
        { speaker: localized(player.name), text: "Qui es-tu vraiment ?" },
        { speaker: localized(enemy.name), text: "Un souvenir mal enfermé. Une erreur qui a appris à respirer." },
      ],
      "9_true": [
        { speaker: localized(enemy.name), text: "Enfin... toutes les voix sont revenues au même corps." },
        { speaker: localized(player.name), text: "Cette fois, je vois ton vrai visage." },
        { speaker: localized(enemy.name), text: "Alors viens. Le Trône ne t’attendait pas. Il te reconstituait." },
      ],
      fallback: [
        { speaker: localized(enemy.name), text: "Tu veux passer ? Alors bats-moi... bats-moi avant que je me souvienne pourquoi je garde cette porte." },
        { speaker: localized(player.name), text: "C’est pour ça que je suis là." },
        { speaker: localized(enemy.name), text: "Alors approche. Le Cœur aime les courageux." },
      ],

    },

    en: {
      1: [
        { speaker: localized(enemy.name), text: "First lock... first ember... I remember the door." },
        { speaker: localized(player.name), text: "Step aside. I have to pass." },
        { speaker: localized(enemy.name), text: "Pass? Yes... yes, they all said that before the ashes learned their names." },
      ],
      2: [
        { speaker: localized(enemy.name), text: "Hush... the dead speak beneath the water. They repeat what the Heart has forgotten." },
        { speaker: localized(player.name), text: "I came for the truth, not whispers." },
        { speaker: localized(enemy.name), text: "The truth? It swells in the mud. It breathes. It waits for your hand." },
      ],
      3: [
        { speaker: localized(enemy.name), text: "The storm guards the north... no, no... it guards what comes after the north." },
        { speaker: localized(player.name), text: "You are rambling. Let me pass." },
        { speaker: localized(enemy.name), text: "Rambling? No... I only hear the thunder counting dead Rune-Bearers." },
      ],
      4: [
        { speaker: localized(enemy.name), text: "The archives move when no one is watching. Names change. The dead still sign." },
        { speaker: localized(player.name), text: "Then they know what happened to the Rune-Heart." },
        { speaker: localized(enemy.name), text: "They mostly know why your name appears before your birth." },
      ],
      5: [
        { speaker: localized(enemy.name), text: "Everything is paid for here. Blood, gold, memories... even sacred lies." },
        { speaker: localized(player.name), text: "I owe you no debt." },
        { speaker: localized(enemy.name), text: "Not to me. To the one still beating behind the throne." },
      ],
      6: [
        { speaker: localized(enemy.name), text: "Final guard... final lock... final mistake before the opening." },
        { speaker: localized(player.name), text: "I came to restore the seals." },
        { speaker: localized(enemy.name), text: "Restore? Poor child. You do not restore a cage by searching for its key." },
      ],
      7: [
        { speaker: localized(enemy.name), text: "The accounts are broken, but the oaths still hold." },
        { speaker: localized(player.name), text: "Then tell me what oath protects the Rune-Heart." },
        { speaker: localized(enemy.name), text: "Not the Heart. Never the Heart. The oath protects what it keeps locked inside." },
      ],
      8: [
        { speaker: localized(enemy.name), text: "The dragon slept facing the throne. Always facing the throne. Never the kingdom." },
        { speaker: localized(player.name), text: "Why guard a broken throne?" },
        { speaker: localized(enemy.name), text: "Because it is not broken. It is still holding something beneath it." },
      ],
      "9_locked": [
        { speaker: localized(enemy.name), text: "No... not yet. Voices are missing. Pieces of you are missing." },
        { speaker: localized(player.name), text: "Who are you really?" },
        { speaker: localized(enemy.name), text: "A poorly sealed memory. A mistake that learned how to breathe." },
      ],
      "9_true": [
        { speaker: localized(enemy.name), text: "At last... all the voices have returned to the same body." },
        { speaker: localized(player.name), text: "This time, I see your true face." },
        { speaker: localized(enemy.name), text: "Then come. The Throne was not waiting for you. It was rebuilding you." },
      ],
      fallback: [
        { speaker: localized(enemy.name), text: "You want to pass? Then defeat me... defeat me before I remember why I guard this door." },
        { speaker: localized(player.name), text: "That is why I am here." },
        { speaker: localized(enemy.name), text: "Then come closer. The Heart loves the brave." },
      ],
    },
    
  };

  const lang = dialogues[currentLanguage] || dialogues.fr;

  if (level.id === 9) {
    const trueEndProgress = state.save?.trueEndProgress || 0;
    const isTrueEndReady = trueEndProgress >= TRUE_END_REQUIRED_HEROES - 1;

    return isTrueEndReady ? lang["9_true"] : lang["9_locked"];
  }

  return lang[level.id] || lang.fallback;
}

function handleHiddenLevelResult(victory) {
  if (!victory || !state.save) return;

  const playedHeroId = state.save.heroId || state.selectedHeroId;
  const count = getTrueEndCount() + 1;

  setTrueEndCount(count);
  lockHeroForTrueEnd(playedHeroId);
  unlockAchievement(`level_${TRUE_END_LEVEL_ID}`);
  if (playedHeroId) unlockAchievement(`hero_complete_${playedHeroId}`);

  if (count >= TRUE_END_REQUIRED_HEROES) {
    state.save.trueEndUnlocked = true;
    unlockAchievement("true_ending");
    saveCampaign();

    const modal = els.endOverlay;

    const endTitle = modal.querySelector(".end-title");
    const endMessage = modal.querySelector(".end-message");
    const endBattleDialogue = modal.querySelector("#endBattleDialogue");
    const endBattleActions = modal.querySelector(".end-battle-actions");

    const defaultCard = modal.querySelector(".modal-card.end-card");
    if (defaultCard) defaultCard.style.display = "none";

    if (endTitle) endTitle.remove();
    if (endMessage) endMessage.remove();
    if (endBattleDialogue) endBattleDialogue.remove();
    if (endBattleActions) endBattleActions.remove();

    modal.querySelector(".end-true-final-reward")?.remove();
    modal.querySelector(".true-final-card")?.remove();

    showTrueFinalReward();

    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");

    return;
  }

  saveCampaign();
  showPostHiddenReturnMessage();
}

function finishTrueEnding() {
  showTrueFinaleWin();
  setTimeout(() => {
    showTrueFinaleReward();
  }, 800);
}

function renderBattleIntroLine() {
  const line = battleIntroLines[battleIntroIndex];
  if (!line) return;

  const isEnemy = localized(line.speaker) === localized(state.enemy.name);

  if (els.battleIntroSpeaker) {
    els.battleIntroSpeaker.textContent = localized(line.speaker);
    els.battleIntroSpeaker.classList.toggle("enemy", isEnemy);
    els.battleIntroSpeaker.classList.toggle("player", !isEnemy);
  }

  if (els.battleIntroText) {
    els.battleIntroText.textContent = localized(line.text);
    els.battleIntroText.classList.toggle("enemy", isEnemy);
    els.battleIntroText.classList.toggle("player", !isEnemy);
    els.battleIntroText.classList.remove("premium-dialogue-reveal");
    void els.battleIntroText.offsetWidth;
    els.battleIntroText.classList.add("premium-dialogue-reveal");
  }

const dialogueBox = document.querySelector(".battle-intro-dialogue-box");

if (dialogueBox) {
  dialogueBox.classList.toggle("enemy-speaking", isEnemy);
  dialogueBox.classList.toggle("player-speaking", !isEnemy);
}

  const modal = document.querySelector(".battle-intro-modal");
  if (modal) {
    modal.classList.toggle("enemy-speaking", isEnemy);
    modal.classList.toggle("player-speaking", !isEnemy);
  }

  const isLast = battleIntroIndex >= battleIntroLines.length - 1;
  if (els.levelConfirmNoBtn) {
    if (els.levelConfirmNoBtn) els.levelConfirmNoBtn.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      state.pendingConfirmedLevelId = null;
      closeModal(els.levelConfirmOverlay);
    };
  }

  if (els.levelConfirmYesBtn) {
    if (els.levelConfirmYesBtn) els.levelConfirmYesBtn.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      const levelId = state.pendingConfirmedLevelId;
      state.pendingConfirmedLevelId = null;
      closeModal(els.levelConfirmOverlay);
      if (levelId) launchLevelWithIntroDelay(levelId);
    };
  }

  if (els.battleIntroNextBtn)
    els.battleIntroNextBtn.classList.toggle("hidden", isLast);
  if (els.battleIntroStartBtn)
    els.battleIntroStartBtn.classList.toggle("hidden", !isLast);
}

function startChestMiniGame(chestId) {
    // 1. Définir le contenu (objet aléatoire)
    const allItems = SHOP_ITEMS.filter(i => !i.notSoldInShop);
    const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
    
    // 2. Interface simple (superposition sur le jeu)
    const overlay = document.createElement("div");
    overlay.className = "chest-game-overlay";
    overlay.innerHTML = `
        <div class="chest-game">
            <h3>Déchiffrement runique...</h3>
            <div id="rune-container"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    let clicks = 0;
    const container = overlay.querySelector("#rune-container");
    
    for(let i=0; i<3; i++) {
        const btn = document.createElement("button");
        btn.innerHTML = `<img src="/wp-content/themes/astreon-theme/game/img/runes/skull.webp" style="width:40px">`;
        btn.onclick = () => {
            clicks++;
            btn.style.opacity = "0.3";
            if(clicks === 3) {
                // Succès : ajouter l'item et supprimer le coffre
                addItemToInventory(randomItem);
                state.save.inventory.chests = state.save.inventory.chests.filter(id => id !== chestId);
                overlay.remove();
                alert(currentLanguage === "fr" ? `Tu as trouvé : ${localized(randomItem.name)} !` : `You found: ${localized(randomItem.name)}!`);
                renderShopInventory();
            }
        };
        container.appendChild(btn);
    }
}

function openBattleIntro() {
  state.battleIntroClosed = false;

  const isFoggedLevel9 = state.currentLevel?.id === 9 && shouldFogLevel9BossSecret();
  if (els.battleIntroEnemyImg) {
    els.battleIntroEnemyImg.classList.toggle("fogged-portrait", isFoggedLevel9);
  }
  applyFogToLevel9();
  if (
    !els.battleIntroOverlay ||
    !state.player ||
    !state.enemy ||
    !state.currentLevel
  )
    return;

 const playerImg = getActorImage(state.player);

const enemyImg =
  state.currentLevel?.enemyPortrait ||
  getActorImage(state.enemy);

  if (els.battleIntroPlayerImg) {
    els.battleIntroPlayerImg.src = playerImg || "";
    els.battleIntroPlayerImg.alt = localized(state.player.name);
  }

  if (els.battleIntroEnemyImg) {
    els.battleIntroEnemyImg.src = enemyImg || "";
    els.battleIntroEnemyImg.alt = localized(state.enemy.name);
  }

  if (els.battleIntroPlayerName)
    els.battleIntroPlayerName.textContent = localized(state.player.name);
  if (els.battleIntroEnemyName)
    els.battleIntroEnemyName.textContent = localized(state.enemy.name);

  battleIntroLines = getBattleIntroDialogue(
    state.currentLevel,
    state.player,
    state.enemy,
  );
  battleIntroIndex = 0;
  renderBattleIntroLine();
  openModal(
    els.battleIntroOverlay,
    els.skipBattleIntroBtn || els.battleIntroStartBtn,
  );
}

async function closeBattleIntro(startFight = true) {
  if (state.battleIntroClosed) return;
  state.battleIntroClosed = true;

  closeModal(els.battleIntroOverlay);
  if (startFight) {
    addLog({
    fr: `${localized(state.player.name)} affronte ${localized(state.enemy.name)}.`,
    en: `${localized(state.player.name)} faces ${localized(state.enemy.name)}.`
  }, "system");
    state.turn = "player";
    await playerTurn();
  }
}

function getStoryLore() {
  return t("storyLore");
}

const END_BATTLE_DIALOGUES = {
  victory: {
    generic: [
      {
        speaker: "player",
        text: {
          fr: "Le passage est libre. Repars avant que je ne change d’avis.",
          en: "The path is clear. Leave before I change my mind.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "...Tu avances comme les autres avant toi.",
          en: "...You move forward like the others before you.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je ne suis pas comme eux.",
          en: "I am not like them.",
        },
      },
    ],

    1: [
      {
        speaker: "enemy",
        text: {
          fr: "Le feu t’a reconnu... c’est mauvais signe.",
          en: "The fire recognized you... that is a bad sign.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je suis encore debout. C’est tout ce qui compte.",
          en: "I am still standing. That is all that matters.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "C’est exactement ce qu’il disait avant d’atteindre le trône.",
          en: "That is exactly what he said before reaching the throne.",
        },
      },
    ],

    2: [
      {
        speaker: "enemy",
        text: {
          fr: "Les marais murmurent ton nom maintenant.",
          en: "The marshes whisper your name now.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je ne crains pas des voix dans la brume.",
          en: "I do not fear voices in the mist.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Tu devrais. Certaines viennent du fond du Cœur-Rune.",
          en: "You should. Some come from deep within the Rune-Heart.",
        },
      },
    ],

    3: [
      {
        speaker: "player",
        text: {
          fr: "Le tonnerre a frappé. Et pourtant je continue.",
          en: "The thunder struck. And yet I keep going.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Oui... exactement comme prévu.",
          en: "Yes... exactly as expected.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Prévu par qui ?",
          en: "Expected by whom?",
        },
      },
    ],

    4: [
      {
        speaker: "enemy",
        text: {
          fr: "Les archives disaient vrai...",
          en: "The archives spoke the truth...",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Qu’est-ce qu’elles disent sur moi ?",
          en: "What do they say about me?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Que le dernier Porte-Rune reviendrait sans savoir ce qu’il transporte.",
          en: "That the last Rune-Bearer would return without knowing what they carry.",
        },
      },
    ],

    5: [
      {
        speaker: "enemy",
        text: {
          fr: "Tu portes déjà sa marque.",
          en: "You already bear its mark.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je ne vois aucune marque.",
          en: "I see no mark.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Parce qu’elle n’est visible qu’une fois le trône atteint.",
          en: "Because it only becomes visible once the throne is reached.",
        },
      },
    ],

    6: [
      {
        speaker: "enemy",
        text: {
          fr: "La citadelle tombe... mais le verrou tient encore.",
          en: "The citadel falls... but the lock still holds.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Quel verrou ?",
          en: "What lock?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Celui qui empêche le royaume de voir ce qui respire derrière le trône.",
          en: "The one that keeps the kingdom from seeing what breathes behind the throne.",
        },
      },
    ],

    7: [
      {
        speaker: "enemy",
        text: {
          fr: "Les comptes sont scellés... mais la dette du royaume reste ouverte.",
          en: "The accounts are sealed... but the kingdom’s debt remains open.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Quelle dette ?",
          en: "What debt?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Celle contractée le jour où le trône a été construit au-dessus de la chose endormie.",
          en: "The one made the day the throne was built above the sleeping thing.",
        },
      },
    ],

    8: [
      {
        speaker: "enemy",
        text: {
          fr: "Même les dragons gardaient leurs distances avec le trône.",
          en: "Even dragons kept their distance from the throne.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Alors pourquoi le protéger ?",
          en: "Then why protect it?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Parce qu’ouvrir une porte est parfois pire que la fermer.",
          en: "Because opening a door can sometimes be worse than closing it.",
        },
      },
    ],
  },

  defeat: {
    generic: [
      {
        speaker: "enemy",
        text: {
          fr: "Ta route s’arrête ici, voyageur.",
          en: "Your road ends here, traveler.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Pas aujourd’hui... mais je reviendrai.",
          en: "Not today... but I will return.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Oui. Ils reviennent toujours.",
          en: "Yes. They always return.",
        },
      },
    ],

    1: [
      {
        speaker: "enemy",
        text: {
          fr: "Les cendres refusent encore de te laisser passer.",
          en: "The ashes still refuse to let you pass.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je me relèverai.",
          en: "I will rise again.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "C’est ce que le Cœur attend de toi.",
          en: "That is what the Heart expects from you.",
        },
      },
    ],

    2: [
      {
        speaker: "enemy",
        text: {
          fr: "Le marais t’a rejeté avant même de te reconnaître.",
          en: "The marsh rejected you before it even recognized you.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je reviendrai comprendre ce que tu racontes.",
          en: "I will return to understand what you are talking about.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Non... tu reviendras parce qu’il t’appellera encore.",
          en: "No... you will return because it will call you again.",
        },
      },
    ],

    3: [
      {
        speaker: "enemy",
        text: {
          fr: "Même le ciel essaie encore de te détourner.",
          en: "Even the sky is still trying to turn you away.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Alors pourquoi tout semble vouloir me pousser vers le trône ?",
          en: "Then why does everything seem to push me toward the throne?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Parce que certaines portes ont faim.",
          en: "Because some doors are hungry.",
        },
      },
    ],

    4: [
      {
        speaker: "enemy",
        text: {
          fr: "Le dragon a déjà vu cette scène.",
          en: "The dragon has already seen this scene.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "De quoi tu parles ?",
          en: "What are you talking about?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "D’un autre Porte-Rune... avant la Nuit de Verre.",
          en: "Of another Rune-Bearer... before the Night of Glass.",
        },
      },
    ],

    5: [
      {
        speaker: "enemy",
        text: {
          fr: "Les archives t’ont rejeté.",
          en: "The archives rejected you.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Alors je reviendrai avec les réponses.",
          en: "Then I will return with the answers.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Les réponses sont précisément ce qui détruit les Porte-Runes.",
          en: "Answers are exactly what destroys Rune-Bearers.",
        },
      },
    ],

    6: [
      {
        speaker: "enemy",
        text: {
          fr: "Ta dette grandit.",
          en: "Your debt grows.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Je ne dois rien à ce royaume.",
          en: "I owe this kingdom nothing.",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "Ce n’est pas au royaume que tu devras répondre.",
          en: "It is not the kingdom you will have to answer to.",
        },
      },
    ],

    7: [
      {
        speaker: "enemy",
        text: {
          fr: "Tu n’étais pas prêt pour la dernière porte.",
          en: "You were not ready for the final door.",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Qu’y a-t-il derrière ?",
          en: "What is behind it?",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "...Quelqu’un qui connaît déjà ton visage.",
          en: "...Someone who already knows your face.",
        },
      },
    ],

    8: [
      {
        speaker: "enemy",
        text: {
          fr: "Tu comprends enfin pourquoi nous gardions le trône ?",
          en: "Do you finally understand why we guarded the throne?",
        },
      },
      {
        speaker: "player",
        text: {
          fr: "Alors le Cœur-Rune n’était pas là pour sauver Astréon...",
          en: "Then the Rune-Heart was not there to save Astreon...",
        },
      },
      {
        speaker: "enemy",
        text: {
          fr: "...Non. Il était là pour enfermer quelque chose.",
          en: "...No. It was there to imprison something.",
        },
      },
    ],
  },
};


const CHRONICLE_IMAGES = [
  {
    point: 1,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/1.webp",
    triggers: [
      "Avant la chute",
      "Before the fall",
    ],
  },
  {
    point: 2,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/2.webp",
    triggers: [
      "Le Cœur-Rune n’était pas une arme",
      "The Rune-Heart was not a weapon",
    ],
  },
  {
    point: 3,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/3.webp",
    triggers: [
      "Pour protéger ce pouvoir",
      "To protect this power",
    ],
  },
  {
    point: 4,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/4.webp",
    triggers: [
      "Puis vint la Nuit de Verre",
      "Then came the Glass Night",
    ],
  },
  {
    point: 5,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/5.webp",
    triggers: [
      "Sans son pouvoir",
      "Without its power",
    ],
  },
  {
    point: 6,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/6.webp",
    triggers: [
      "Et les anciens gardiens sombrèrent dans la folie",
      "And the ancient guardians sank into madness",
    ],
  },
  {
    point: 8,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/8.webp",
    triggers: [
      "Et dans les profondeurs du royaume, quelque chose continue de grandir autour du Cœur-Rune mourant",
      "And in the depths of the kingdom, something continues to grow around the dying Rune-Heart",
    ],
  },
  {
    point: 9,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/9.webp",
    triggers: [
      "Tu incarnes un Porte-Rune",
      "You are a Rune-Bearer",
    ],
  },
  {
    point: 10,
    image: "/wp-content/themes/astreon-theme/game/img/chronique/10.webp",
    triggers: [
      "Ta campagne commence maintenant",
      "Your campaign begins now",
    ],
  },
];

let currentChronicleImagePoint = null;
let currentChronicleLayerIndex = 0;

function getChronicleLayers() {
  if (!els.storyBg) return [];

  let layers = [...els.storyBg.querySelectorAll(".story-bg-layer")];

  if (layers.length < 2) {
    els.storyBg.innerHTML = `
      <div class="story-bg-layer story-bg-layer-a is-active"></div>
      <div class="story-bg-layer story-bg-layer-b"></div>
    `;
    layers = [...els.storyBg.querySelectorAll(".story-bg-layer")];
  }

  return layers;
}

function resetChronicleLayerPan(layer, point) {
  if (!layer) return;

  layer.style.animation = "none";
  layer.style.backgroundPosition = point === 9 ? "center center" : "left center";
  layer.style.transform = "none";
  layer.style.filter = "none";

  // Force le navigateur à appliquer la position de départ avant de relancer le panoramique.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (point === 9) {
      layer.style.animation = "none";
    } else {
      layer.style.animation = "";
    }
  }));
}

function setChronicleImage(point, force = false) {
  const entry = CHRONICLE_IMAGES.find((item) => item.point === point) || CHRONICLE_IMAGES[0];
  if (!els.storyBg || !entry) return;

  if (!force && currentChronicleImagePoint === entry.point) return;

  const layers = getChronicleLayers();
  const nextLayerIndex = force ? 0 : 1 - currentChronicleLayerIndex;
  const nextLayer = layers[nextLayerIndex];
  const previousLayer = layers[currentChronicleLayerIndex];

  currentChronicleImagePoint = entry.point;
  currentChronicleLayerIndex = nextLayerIndex;

  els.storyBg.dataset.chroniclePoint = String(entry.point);
  els.storyBg.style.setProperty("--story-image-url", `url("${entry.image}")`);

  if (!nextLayer) return;

  nextLayer.style.backgroundImage = `url("${entry.image}")`;
  nextLayer.dataset.chroniclePoint = String(entry.point);
  resetChronicleLayerPan(nextLayer, entry.point);

  if (force || !previousLayer || previousLayer === nextLayer) {
    layers.forEach((layer) => {
      layer.classList.toggle("is-active", layer === nextLayer);
      layer.classList.toggle("is-leaving", false);
      layer.style.opacity = layer === nextLayer ? "1" : "0";
    });
    return;
  }

  nextLayer.classList.remove("is-leaving");
  nextLayer.classList.add("is-active");
  previousLayer.classList.remove("is-active");
  previousLayer.classList.add("is-leaving");

  requestAnimationFrame(() => {
    nextLayer.style.opacity = "1";
    previousLayer.style.opacity = "0";
  });
}

function updateChronicleImageForText(visibleText = "") {
  const storyLore = getStoryLore();
  const visibleLength = visibleText.length;
  let activePoint = 1;

  for (const entry of CHRONICLE_IMAGES) {
    const triggerIndex = entry.triggers
      .map((trigger) => storyLore.indexOf(trigger))
      .filter((index) => index >= 0)
      .sort((a, b) => a - b)[0];

    if (typeof triggerIndex === "number" && visibleLength >= triggerIndex) {
      activePoint = entry.point;
    }
  }

  setChronicleImage(activePoint);
}

let storyTypingTimer = null;
let storyTypingIndex = 0;
let storyDone = false;

function prefersReducedMotion() {
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function renderStoryText(text) {
  if (!els.storyText) return;

  updateChronicleImageForText(text);
  els.storyText.innerHTML = `${text}<span class="cursor">|</span>`;

  requestAnimationFrame(() => {
    els.storyText.scrollTop = els.storyText.scrollHeight;
  });
}

function typeStory() {
  if (!els.storyText) return;
  
  if (prefersReducedMotion()) {
    finishStoryText();
    return;
  }
  
  storyTypingIndex = 0;
  storyDone = false;
  els.continueStoryBtn.classList.add("hidden");  // Cache "Commencer l'aventure"
  els.skipStoryBtn.classList.remove("hidden");   // ← AJOUT : Affiche "Passer"
  
  const step = () => {
    const storyLore = getStoryLore();
renderStoryText(storyLore.slice(0, storyTypingIndex));
    
    if (storyTypingIndex < storyLore.length) {
      const currentChar = storyLore[storyTypingIndex - 1];
      let delay = 50;

if (currentChar === '.') delay = 850;
else if (currentChar === ',') delay = 320;
else if (currentChar === ' ') delay = 95;
else if (currentChar === '\n') delay = 100;
      
      storyTypingTimer = setTimeout(step, delay);
      storyTypingIndex++;
    } else {
      storyDone = true;
      els.storyText.textContent = storyLore;
      els.continueStoryBtn.classList.remove("hidden");  // Affiche "Commencer l'aventure"
      els.skipStoryBtn.classList.add("hidden");         // ← AJOUT : Cache "Passer"
    }
  };
  
  step();
}

function finishStoryText() {
  if (storyTypingTimer) {
    clearTimeout(storyTypingTimer);
    storyTypingTimer = null;
  }
  
  storyDone = true;
  if (els.storyText) {
  const storyLore = getStoryLore();
  updateChronicleImageForText(storyLore);
  els.storyText.textContent = storyLore;

  requestAnimationFrame(() => {
    els.storyText.scrollTop = els.storyText.scrollHeight;
  });
}
  if (els.continueStoryBtn) els.continueStoryBtn.classList.remove("hidden");
  if (els.skipStoryBtn) els.skipStoryBtn.classList.add("hidden");  // ← AJOUT : Cache "Passer"
}

function openStoryIntro() {
  if (!els.storyOverlay) return;
  setChronicleImage(1, true);
  openModal(els.storyOverlay, els.skipStoryBtn);
  playChroniclesVoice();
  typeStory();
}

function closeStoryIntro() {
  if (storyTypingTimer) {
    clearTimeout(storyTypingTimer);
    storyTypingTimer = null;
  }

  stopChroniclesVoice();

  closeModal(els.storyOverlay);
  if (shouldRunFirstBattleTutorial()) {
    startFirstBattleTutorial();
  } else {
    showMap();
  }
}

function getFocusableElements(container) {
  if (!container) return [];
  return [
    ...container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter(
    (el) =>
      !el.hasAttribute("hidden") && el.getAttribute("aria-hidden") !== "true",
  );
}

function trapFocusInModal(e, modal) {
  if (e.key !== "Tab") return;
  const focusables = getFocusableElements(modal);
  if (!focusables.length) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}


function restartUiAnimation(el, className, duration = 300) {
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.classList.remove(className);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add(className)));
  window.setTimeout(() => el.classList.remove(className), duration);
}

function playScreenEnterAnimation(screen) {
  if (!screen) return;
  restartUiAnimation(screen, "screen-entering", 260);
  screen.querySelectorAll(":scope > .panel, :scope > .layout, .wide-panel").forEach((node, index) => {
    node.style.setProperty("--stagger", `${Math.min(index, 5) * 24}ms`);
    restartUiAnimation(node, "ui-stagger-in", 280 + Math.min(index, 5) * 24);
  });
}

function playModalOpenAnimation(overlay) {
  if (!overlay) return;
  // overlay-opening déjà posé de façon synchrone dans openModal()
  // → on ne le redémarre pas ici pour éviter le flash opacity:1→0→1

  // Ces overlays ont leur propre animation CSS d'entrée — pas de modal-opening générique
  const noCardAnim = [
    "trueEndingCreditsOverlay",
    "helpOverlay",
    "codexOverlay",
    "codexLightboxOverlay",
    "heroLoreOverlay",
    "codexLoreOverlay"
  ];
  if (noCardAnim.includes(overlay.id)) return;
  // Overlays avec classe propre
  if (
    overlay.classList.contains("codex-lightbox-overlay") ||
    overlay.classList.contains("codex-lore-overlay") ||
    overlay.classList.contains("hero-lore-overlay")
  ) return;

  const card = overlay.querySelector(".modal-card, .battle-intro-modal, .codex-modal, .true-final-card");
  restartUiAnimation(card, "modal-opening", 240);
}

const LEVEL_LAUNCH_DELAY_MS = 2000;

function playLevelLaunchAnimation(level) {
  const levelId = typeof level === "object" ? level?.id : level;
  document.body.dataset.launchingLevel = String(levelId || "");
  restartUiAnimation(document.body, "level-launching", LEVEL_LAUNCH_DELAY_MS);

  const flash = document.createElement("div");
  flash.className = "level-launch-fx";
  flash.innerHTML = `
    <span class="level-launch-sword level-launch-sword-left" aria-hidden="true"><img src="/wp-content/themes/astreon-theme/game/img/ui/epee.webp" alt=""></span>
    <span class="level-launch-sword level-launch-sword-right" aria-hidden="true"><img src="/wp-content/themes/astreon-theme/game/img/ui/epee.webp" alt=""></span>
    <span class="level-launch-text">${currentLanguage === "fr" ? "Niveau lancé" : "Level launched"}</span>
  `;
  document.body.appendChild(flash);
  window.setTimeout(() => flash.remove(), LEVEL_LAUNCH_DELAY_MS);
}

function launchLevelWithIntroDelay(levelId) {
  if (state.levelLaunchPending) return;

  const level = LEVELS.find((l) => l.id === levelId);
  if (!level || !state.save) return;

  state.levelLaunchPending = true;
  playLevelLaunchAnimation(level);

  window.setTimeout(() => {
    state.levelLaunchPending = false;
    startLevel(levelId);
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : LEVEL_LAUNCH_DELAY_MS);
}


function openLevelConfirm(levelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level || !state.save) return;

  const isFrench = currentLanguage === "fr";
  const bossName = localized(level.enemy?.name || level.name);

  if (els.levelConfirmBossImg) {
    els.levelConfirmBossImg.src = level.enemyPortrait || getActorImage(level.enemy) || "";
    els.levelConfirmBossImg.alt = bossName;
    els.levelConfirmBossImg.classList.toggle("fogged-portrait", level.id === 9 && shouldFogLevel9BossSecret());
  }

  if (els.levelConfirmBossName) els.levelConfirmBossName.textContent = bossName;
  if (els.levelConfirmQuestion) {
    els.levelConfirmQuestion.textContent = isFrench
      ? `Es-tu certain de vouloir affronter ${bossName} ?`
      : `Are you sure you want to face ${bossName}?`;
  }
  if (els.levelConfirmYesBtn) els.levelConfirmYesBtn.textContent = isFrench ? "Oui" : "Yes";
  if (els.levelConfirmNoBtn) els.levelConfirmNoBtn.textContent = isFrench ? "Non" : "No";

  state.pendingConfirmedLevelId = levelId;
  openModal(els.levelConfirmOverlay, els.levelConfirmNoBtn || els.levelConfirmYesBtn);
}

function closeAllModalsExcept(keepOverlay = null) {
  document.querySelectorAll(".overlay").forEach((overlay) => {
    if (overlay !== keepOverlay) {
      overlay.classList.add("hidden");
      overlay.setAttribute("aria-hidden", "true");
    }
  });
}

function openModal(overlay, focusTarget) {
  if (!overlay) return;

  if (overlay.parentElement !== document.body) {
    document.body.appendChild(overlay);
  }

  closeAllModalsExcept(overlay);

  lastFocusedElement = document.activeElement;

  // Poser overlay-opening AVANT d'afficher — évite le flash opacity:1→0→1
  overlay.classList.remove("overlay-opening");
  overlay.classList.add("overlay-opening");
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  overlay.style.display = "grid";
  overlay.style.zIndex = "99999";
  armMobilePopinAutoClose?.(overlay);

  document.body.classList.add("modal-open");
  requestAnimationFrame(() => playModalOpenAnimation(overlay));

  const target = focusTarget || getFocusableElements(overlay)[0];
  requestAnimationFrame(() => {
    if (target) target.focus();
  });
}


function openStackedModal(overlay, focusTarget, baseOverlay = null) {
  if (!overlay) return;

  lastFocusedElement = document.activeElement;

  if (baseOverlay) {
    baseOverlay.classList.remove("hidden");
    baseOverlay.setAttribute("aria-hidden", "false");
    baseOverlay.style.display = "grid";
    baseOverlay.style.zIndex = "99998";
  }

  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  overlay.style.display = "grid";
  overlay.style.zIndex = "100000";
  armMobilePopinAutoClose?.(overlay);

  document.body.classList.add("modal-open");
  requestAnimationFrame(() => playModalOpenAnimation(overlay));

  const target = focusTarget || getFocusableElements(overlay)[0];
  requestAnimationFrame(() => {
    if (target) target.focus();
  });
}

function closeModal(overlay) {
  if (!overlay) return;
  clearMobilePopinTimer?.(overlay);

  overlay.classList.add("hidden");
  overlay.style.display = "";
overlay.style.zIndex = "";
  overlay.setAttribute("aria-hidden", "true");

const hasOpenModal = [
  els.helpOverlay,
  els.codexOverlay,
  els.achievementsOverlay,
  els.codexLightboxOverlay,
  els.codexLoreOverlay,
  els.heroLoreOverlay,
  els.shopVendorOverlay,
  els.shopOverlay,
  els.endOverlay,
  els.storyOverlay,
  els.battleIntroOverlay,
  els.levelConfirmOverlay,
  els.equipmentOverlay,
  els.optionsOverlay,
  els.skillsOverlay,
  els.musicRoomOverlay,
  els.quitBattleOverlay,
].some((modal) => modal && !modal.classList.contains("hidden"));

  if (!hasOpenModal) {
    document.body.classList.remove("modal-open");
  }

  if (
    lastFocusedElement &&
    typeof lastFocusedElement.focus === "function" &&
    document.contains(lastFocusedElement)
  ) {
    lastFocusedElement.focus();
  }
}

function setCodexTab(tabName = "heroes") {
  state.codexTab = tabName;

  const tabs = [
    { btn: els.codexTabHeroes, panel: els.codexPanelHeroes, key: "heroes" },
    { btn: els.codexTabMonsters, panel: els.codexPanelMonsters, key: "monsters" },
    { btn: els.codexTabLevels, panel: els.codexPanelLevels, key: "levels" },
  ];

  tabs.forEach(({ btn, panel, key }) => {
    const active = key === tabName;

    if (btn) {
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    }

    if (panel) {
      panel.classList.toggle("active", active);
      panel.classList.toggle("hidden", !active);
      panel.hidden = !active;
    }
  });

  renderCodex();
}

function openCodexLightbox(src, title, caption = "") {
  if (!els.codexLightboxOverlay || !els.codexLightboxImg) return;
  els.codexLightboxImg.src = src || "";
  els.codexLightboxImg.alt = title || "Aperçu";
  if (els.codexLightboxTitle) els.codexLightboxTitle.textContent = title || "Aperçu du niveau";
  if (els.codexLightboxCaption) els.codexLightboxCaption.textContent = caption || "";
  openStackedModal(els.codexLightboxOverlay, els.closeCodexLightboxBtn, els.codexOverlay);
}

function closeCodexLightbox() {
  closeModal(els.codexLightboxOverlay);
  if (els.codexLightboxImg) {
    els.codexLightboxImg.src = "";
    els.codexLightboxImg.alt = "";
  }
}

function findLevelById(levelId) {
  return LEVELS.find((level) => String(level.id) === String(levelId));
}

function openCodexLore(type, levelId) {
  const level = findLevelById(levelId);
  if (!level || !els.codexLoreOverlay || !els.codexLoreContent) return;

  const isEnemy = type === "enemy";
  const isLevel9 = level.id === 9;
  const revealHiddenBoss = shouldRevealLevel9BossSecret();
  const isFogged = isEnemy && isLevel9 && !revealHiddenBoss;
  const title = isEnemy ? localized(level.enemy?.name) : localized(level.name);
  const lore = isEnemy ? level.enemy?.lore : level.lore;
  const img = isEnemy ? level.enemyPortrait : (level.cardBg || level.boardBg);

  if (!lore) return;

  if (els.codexLoreKicker) {
    els.codexLoreKicker.textContent = isEnemy
      ? "Archive du gardien"
      : "Archive du lieu";
  }

  if (els.codexLoreTitle) {
    els.codexLoreTitle.textContent = title || "Archive";
  }

els.codexLoreContent.innerHTML = isEnemy
  ? `
    <div class="codex-lore-layout">
      <div class="codex-lore-portrait-wrap">
        ${
          img
            ? `<img src="${img}" alt="${title}" class="codex-lore-portrait ${
                isFogged ? "fogged-portrait" : ""
              }">`
            : ""
        }
      </div>

      <div class="codex-lore-main">
        <div class="codex-lore-identity">
          <span>
            <strong>${currentLanguage === "fr" ? "Nom :" : "Name:"}</strong>
            ${localized(level.enemy.name)}
          </span>

          <span>
            <strong>${currentLanguage === "fr" ? "Titre :" : "Title:"}</strong>
            ${localized(lore.title) || (currentLanguage === "fr" ? "Gardien déchu" : "Fallen Guardian")}
          </span>

          <span>
            <strong>${currentLanguage === "fr" ? "Âge :" : "Age:"}</strong>
            ${localized(lore.age) || (currentLanguage === "fr" ? "Inconnu" : "Unknown")}
          </span>

          <span>
            <strong>${currentLanguage === "fr" ? "Lieu gardé :" : "Guarded Place:"}</strong>
            ${localized(level.name)}
          </span>
        </div>

        <section class="codex-lore-section">
          <h3>${currentLanguage === "fr" ? "Avant la chute" : "Before the Fall"}</h3>

          <p>
            ${
              localized(lore.past) ||
              (currentLanguage === "fr"
                ? "Aucune archive fiable."
                : "No reliable archive.")
            }
          </p>
        </section>

        <section class="codex-lore-section">
          <h3>${currentLanguage === "fr" ? "Expérience" : "Experience"}</h3>

          <p>
            ${
              localized(lore.experience) ||
              (currentLanguage === "fr"
                ? "Son vécu reste difficile à établir."
                : "Its history remains difficult to determine.")
            }
          </p>
        </section>

        <section class="codex-lore-section secret">
          <h3>${currentLanguage === "fr" ? "Fragment obscur" : "Dark Fragment"}</h3>

          <p>
            ${
              localized(lore.secretHint) ||
              (currentLanguage === "fr"
                ? "Les archives restent silencieuses."
                : "The archives remain silent.")
            }
          </p>
        </section>

        <section class="codex-lore-section">
          <h3>${currentLanguage === "fr" ? "Profil de combat" : "Combat Profile"}</h3>

          <div class="codex-meta-list">
            <span class="codex-meta-pill">
              ${currentLanguage === "fr" ? "PV" : "HP"} ${level.enemy.maxHp}
            </span>

            <span class="codex-meta-pill">
  ${t("attack")} ${localized(level.enemy.attackElement)}
</span>

<span class="codex-meta-pill">
  ${t("weakTo")} ${localized(level.enemy.weakTo)}
</span>

            <span class="codex-meta-pill">
              IA ${localized(level.enemy.ai)}
            </span>
          </div>
        </section>
      </div>
    </div>
  `
  : `
    <div class="codex-lore-layout">
      <div class="codex-lore-portrait-wrap level">
        ${img ? `<img src="${img}" alt="${title}" class="codex-lore-portrait">` : ""}
      </div>

      <div class="codex-lore-main">
        <div class="codex-lore-identity">

          <span>
            <strong>${currentLanguage === "fr" ? "Lieu :" : "Location:"}</strong>
            ${localized(level.name)}
          </span>

          <span>
            <strong>${currentLanguage === "fr" ? "Difficulté :" : "Difficulty:"}</strong>
            ${localized(level.difficulty)}
          </span>

          <span>
            <strong>${currentLanguage === "fr" ? "Gardien :" : "Guardian:"}</strong>
            ${
              localized(level.enemy?.name) ||
              (currentLanguage === "fr" ? "Inconnu" : "Unknown")
            }
          </span>
        </div>

        <section class="codex-lore-section">
          <h3>${currentLanguage === "fr" ? "Description" : "Description"}</h3>

          <p>
            ${
              localized(lore.description) ||
              (currentLanguage === "fr"
                ? "Aucune description disponible."
                : "No description available.")
            }
          </p>
        </section>

        <section class="codex-lore-section">
          <h3>
            ${
              currentLanguage === "fr"
                ? "Avant la Nuit de Verre"
                : "Before the Night of Glass"
            }
          </h3>

          <p>
            ${
              localized(lore.past) ||
              (currentLanguage === "fr"
                ? "Les archives de ce lieu sont incomplètes."
                : "The archives of this place are incomplete.")
            }
          </p>
        </section>

        <section class="codex-lore-section">
          <h3>${currentLanguage === "fr" ? "Aujourd’hui" : "Today"}</h3>

          <p>
            ${
              localized(lore.present) ||
              (currentLanguage === "fr"
                ? "L’état actuel du lieu reste incertain."
                : "The current state of this place remains uncertain.")
            }
          </p>
        </section>

        <section class="codex-lore-section secret">
          <h3>${currentLanguage === "fr" ? "Fragment obscur" : "Dark Fragment"}</h3>

          <p>
            ${
              localized(lore.secretHint) ||
              (currentLanguage === "fr"
                ? "Les sceaux refusent d’en révéler davantage."
                : "The seals refuse to reveal more.")
            }
          </p>
        </section>
      </div>
    </div>
  `;

openStackedModal(els.codexLoreOverlay, els.closeCodexLoreBtn, els.codexOverlay);
}

function closeCodexLore() {
  closeModal(els.codexLoreOverlay);
}

function openHeroLore(heroId) {
  const hero = HEROES.find((h) => h.id === heroId);
  if (!hero?.lore || !els.heroLoreOverlay || !els.heroLoreContent) return;

  const img = getActorImage(hero);
  const lore = hero.lore;

  if (els.heroLoreTitle) {
  els.heroLoreTitle.textContent = localized(hero.name);
}

  els.heroLoreContent.innerHTML = `
    <div class="hero-lore-layout">
      <div class="hero-lore-portrait-wrap">
${img ? `<img src="${img}" alt="${localized(hero.name)}" class="hero-lore-portrait">` : ""}
      </div>

      <div class="hero-lore-main">
        <div class="hero-lore-identity">
<span><strong>${t("codexName")}:</strong> ${localized(lore.firstName)} ${localized(lore.lastName)}</span>
          <span><strong>${t("codexAge")}:</strong> ${lore.age ? `${lore.age} ${t("codexYearsOld")}` : t("unknown")}</span>
<span><strong>${t("codexTitle")}:</strong> ${localized(hero.name)}</span>
        </div>

        <section class="hero-lore-section">
          <h3>${t("codexStory")}</h3>
<p>${localized(localized(lore.story))}</p>
        </section>

        <section class="hero-lore-section secret">
          <h3>${t("codexDarkFragment")}</h3>
<p>${localized(localized(lore.secretHint))}</p>
        </section>

        <section class="hero-lore-section">
          <h3>${t("codexCombatProfile")}</h3>
          <div class="codex-meta-list">
            <span class="codex-meta-pill">
  ${t("hp")} ${hero.maxHp}
</span>
            <span class="codex-meta-pill">
  ${t("attack")} ${localized(hero.attackElement)}
</span>
            <span class="codex-meta-pill">
  ${t("weakTo")} ${localized(hero.weakTo)}
</span>
            <span class="codex-meta-pill">${localized(hero.passive)}</span>
          </div>
        </section>
      </div>
    </div>
  `;

  openStackedModal(els.heroLoreOverlay, els.closeHeroLoreBtn, els.codexOverlay);
}

function closeHeroLore() {
  closeModal(els.heroLoreOverlay);
}

function renderCodexHeroes() {
  if (!els.codexHeroesGrid) return;
  els.codexHeroesGrid.innerHTML = "";

  HEROES.forEach((hero) => {
    const img = getActorImage(hero);
    const card = document.createElement("article");
    card.className = "codex-entry-card codex-hero-card";

    card.innerHTML = `
      <div class="codex-entry-media">
        ${img ? `<img src="${img}" alt="${localized(hero.name)}" class="codex-entry-image">` : ""}
      </div>
      <div class="codex-entry-body">
        <div class="codex-entry-head">
          <h3>${localized(hero.name)}</h3>
          <span class="codex-badge">
  ${currentLanguage === "fr" ? "Héros" : "Hero"}
</span>
        </div>
        <p class="codex-entry-text">${codexHeroDescription(hero)}</p>
        <div class="codex-meta-list">
          <span class="codex-meta-pill">
  ${t("hp")} ${hero.maxHp}
</span>
          <span class="codex-meta-pill">
  ${
    currentLanguage === "fr"
      ? "Attaque"
      : "Attack"
  }
  ${localized(hero.attackElement)}
</span>
          <span class="codex-meta-pill">
  ${
    currentLanguage === "fr"
      ? "Faible à"
      : "Weak to"
  }
  ${localized(hero.weakTo)}
</span>
        </div>
        <div class="codex-tags">
          ${(hero.tags || []).map(tag => `<span class="codex-tag">${tag}</span>`).join("")}
        </div>
        <button
  class="codex-lore-btn primary"
  type="button"
  data-hero-id="${hero.id}"
  onclick="playSfxFile(SFX_FILES.button, 1)"
>
  ${
  currentLanguage === "fr"
    ? "Voir le lore"
    : "View Lore"
}
</button>
      </div>
    `;

    const loreBtn = card.querySelector(".codex-lore-btn");
if (loreBtn) {
  loreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openHeroLore(hero.id);
  });
}

    els.codexHeroesGrid.appendChild(card);
  });
}

function hasAnySaveWithMinimumTruthFragments(minimum = 5) {
  for (let slot = 1; slot <= 4; slot++) {
    const save = loadSaveSlot(slot);
    const count = Number(save?.trueEndProgress ?? 0);
    if (count >= minimum) return true;
  }
  return false;
}

const MUSIC_ROOM_TRACKS = [
  { id: "main", label: { fr: "Accueil · Thème principal", en: "Home · Main Theme" }, src: MUSIC_TRACKS.main },
  { id: "menu", label: { fr: "Carte & menus · Rune Siege Oath", en: "Map & Menus · Rune Siege Oath" }, src: MUSIC_TRACKS.menu },
  { id: "shop", label: { fr: "Boutique", en: "Shop" }, src: MUSIC_TRACKS.shop },
  { id: "skill", label: { fr: "Compétences", en: "Skills" }, src: MUSIC_TRACKS.skill },
  { id: "inventory", label: { fr: "Inventaire & équipement", en: "Inventory & Equipment" }, src: MUSIC_TRACKS.inventory },
  { id: "lootbox", label: "Lootbox", src: MUSIC_TRACKS.lootbox },

  ...LEVELS.map(level => ({
    id: `level-${level.id}`,
    label: `${t("level")} ${level.id} · ${localized(level.name)}`,
    src: MUSIC_TRACKS[`level${level.id}`]
  }))
].filter(track => track.src && track.src !== MUSIC_TRACKS.foule);

let musicRoomWasPlayingTheme = false;

function renderMusicRoom() {
  if (!els.musicRoomList) return;
  els.musicRoomList.innerHTML = "";

  MUSIC_ROOM_TRACKS.forEach(track => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "music-room-item";
    btn.innerHTML = `
      <span class="music-room-item-title">${localized(track.label)}</span>
      <span class="music-room-item-meta">Écouter</span>
    `;
    btn.onclick = () => playMusicRoomTrack(track);
    els.musicRoomList.appendChild(btn);
  });
}

function playMusicRoomTrack(track) {
  if (!track || !els.musicRoomPlayer) return;

  // Lancer un track depuis le menu musique retire automatiquement le mute
  if (state.mutedMusic) {
    state.mutedMusic = false;
    saveCampaign?.();
    syncMusicRoomButtons?.();
    if (typeof syncMuteButtons === "function") syncMuteButtons();
  }

  stopMusic();
  els.musicRoomPlayer.src = track.src;
  els.musicRoomPlayer.loop = true;
  els.musicRoomPlayer.volume = Math.max(0, Math.min(1, state.musicVolume));
  els.musicRoomPlayer.play().catch(() => {});
  if (els.musicRoomCurrent) {
    els.musicRoomCurrent.textContent = currentLanguage === "fr" ? `Lecture : ${localized(track.label)}` : `Playing: ${localized(track.label)}`;
  }
}

function openMusicRoom() {
  if (!els.musicRoomOverlay) return;

  musicRoomWasPlayingTheme = !!currentMusic;
  stopMusic();

  if (typeof renderMusicRoom === "function") {
    renderMusicRoom();
  }

  if (els.musicPlayerVolume) {
    els.musicPlayerVolume.value = state.musicVolume;
  }

  if (typeof syncMusicRoomButtons === "function") {
    syncMusicRoomButtons();
  }

  openModal(els.musicRoomOverlay, els.closeMusicRoomBtn);
}

function closeMusicRoom() {
  if (els.musicRoomPlayer) {
    els.musicRoomPlayer.pause();
    els.musicRoomPlayer.currentTime = 0;
    els.musicRoomPlayer.removeAttribute("src");
    els.musicRoomPlayer.load();
  }

  closeModal(els.musicRoomOverlay);

  if (musicRoomWasPlayingTheme && !state.mutedMusic && state.musicVolume > 0) {
    restartMusicForCurrentScreen();
  }

  musicRoomWasPlayingTheme = false;
}

function renderCodexMonsters() {
  if (!els.codexMonstersGrid) return;
  els.codexMonstersGrid.innerHTML = "";

  const revealHiddenBoss = shouldRevealLevel9BossSecret();

  LEVELS.forEach((level) => {
    const enemy = level?.enemy;
    if (!enemy) return;

    const img = level.enemyPortrait || getActorImage(enemy);
    const isLevel9 = level.id === 9;
    const isFogged = isLevel9 && !revealHiddenBoss;

    const displayName = isFogged
  ? currentLanguage === "fr"
    ? "Silhouette voilée"
    : "Veiled Figure"
  : localized(enemy.name);
    const displayDescription = isFogged
  ? currentLanguage === "fr"
    ? "Une présence inconnue demeure derrière le Trône. Son identité reste encore masquée."
    : "An unknown presence remains behind the Throne. Its identity is still hidden."
  : codexMonsterDescription(level);
    const attackLabel = isFogged
  ? "???"
  : localized(enemy.attackElement || (
      currentLanguage === "fr"
        ? "Inconnue"
        : "Unknown"
    ));

    const card = document.createElement("article");
    card.className = `codex-entry-card codex-monster-card${isFogged ? " boss-secret-fogged" : ""}`;
    if (isLevel9) card.dataset.levelId = "9";

    card.innerHTML = `
      <div class="codex-entry-media">
        ${img ? `<img src="${img}" alt="${displayName}" class="codex-entry-image ${isFogged ? "fogged-portrait" : ""}">` : ""}
      </div>
      <div class="codex-entry-body">
        <div class="codex-entry-head">
          <h3>${displayName}</h3>
          <span class="codex-badge">${localized(level.difficulty)}</span>
        </div>
        <p class="codex-entry-text">${displayDescription}</p>
        <div class="codex-meta-list">
          <span class="codex-meta-pill">
  ${
    currentLanguage === "fr"
      ? "Niveau"
      : "Level"
  }
  ${level.id}
</span>
          <span class="codex-meta-pill">
  ${
    currentLanguage === "fr"
      ? "Zone"
      : "Area"
  }
  ${localized(level.name)}
</span>
          <span class="codex-meta-pill">
  ${
    currentLanguage === "fr"
      ? "Attaque"
      : "Attack"
  }
  ${attackLabel}
</span>
        </div>
        <button
    class="codex-lore-btn primary"
    type="button"
    data-level-id="${level.id}"
  >
    ${
  currentLanguage === "fr"
    ? "Voir le gardien"
    : "View Guardian"
}
  </button>
      </div>

      
    `;

    const loreBtn = card.querySelector(".codex-lore-btn");

if (loreBtn) {
  loreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    playSfxFile(SFX_FILES.button, 1);

    openCodexLore("enemy", level.id);
  });
}

    els.codexMonstersGrid.appendChild(card);
  });
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (err) {
}
}

function syncFullscreenButton() {
  if (!els.fullscreenBtn) return;

  const isFullscreen = !!document.fullscreenElement;
  els.fullscreenBtn.setAttribute("aria-pressed", String(isFullscreen));
  els.fullscreenBtn.setAttribute(
    "aria-label",
    isFullscreen ? "Quitter le plein écran" : "Passer en plein écran"
  );
  els.fullscreenBtn.title = isFullscreen ? "Quitter le plein écran" : "Plein écran";
  els.fullscreenBtn.textContent = isFullscreen ? "🗗" : "⛶";
}

function renderCodexLevels() {
  if (!els.codexLevelsGrid) return;
  els.codexLevelsGrid.innerHTML = "";

  const revealHiddenBoss = shouldRevealLevel9BossSecret();

  LEVELS.forEach((level) => {
    const img = level.boardBg || level.cardBg || "";
    const isLevel9 = level.id === 9;
    const isFogged = isLevel9 && !revealHiddenBoss;

    const displayName = isFogged
      ? currentLanguage === "fr"
        ? "Lieu voilé"
        : "Veiled Area"
      : localized(level.name);
    const displayDescription = isFogged
      ? currentLanguage === "fr"
        ? "Le dernier lieu du royaume reste dissimulé derrière un voile obscur. Son secret n'est pas encore révélé."
        : "The last place in the kingdom remains hidden behind a dark veil. Its secret has not yet been revealed."
      : codexLevelDescription(level);
    const displayDifficulty = isFogged ? "???" : localized(level.difficulty);
    const displayBoss = isFogged
      ? currentLanguage === "fr"
        ? "Silhouette voilée"
        : "Veiled Figure"
      : localized(level.enemy?.name) ||
        (currentLanguage === "fr"
          ? "Inconnu"
          : "Unknown");

    const card = document.createElement("article");
    card.className = `codex-entry-card codex-level-card${isFogged ? " boss-secret-fogged" : ""}`;
    if (isLevel9) card.dataset.levelId = "9";

    card.innerHTML = `
      <div class="codex-level-media">
        ${img ? `<img src="${img}" alt="${displayName}" class="codex-level-image ${isFogged ? "fogged-portrait" : ""}">` : ""}
        <button class="codex-zoom-btn" type="button">
  ${
    currentLanguage === "fr"
      ? "Agrandir"
      : "Zoom"
  }
</button>
      </div>
      <div class="codex-entry-body">
        <div class="codex-entry-head">
          <h3>${displayName}</h3>
          <span class="codex-badge">
  ${
    currentLanguage === "fr"
      ? "Niveau"
      : "Level"
  }
  ${level.id}
</span>
        </div>
        <p class="codex-entry-text">${displayDescription}</p>
        <div class="codex-meta-list">
          <span class="codex-meta-pill">${displayDifficulty}</span>
          <span class="codex-meta-pill">
  ${
    currentLanguage === "fr"
      ? "Boss"
      : "Boss"
  }
  ${displayBoss}
</span>
        </div>
      </div>

      <button
  class="codex-lore-btn primary"
  type="button"
  data-level-id="${level.id}"
>
  ${
  currentLanguage === "fr"
    ? "Voir le lieu"
    : "View Area"
}
</button>
    `;

    const loreBtn = card.querySelector(".codex-lore-btn");

if (loreBtn) {
  loreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    playSfxFile(SFX_FILES.button, 1);

    openCodexLore("level", level.id);
  });
}

    const zoomBtn = card.querySelector(".codex-zoom-btn");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCodexLightbox(
          img,
          localized(level.name),
          `${localized(level.name)} — ${localized(level.difficulty)} — Gardien : ${localized(level.enemy?.name) || "Inconnu"}`
        );
      });
    }

    const preview = card.querySelector(".codex-level-image");
    if (preview) {
      preview.addEventListener("click", () => {
        openCodexLightbox(
          img,
          localized(level.name),
          `${localized(level.name)} — ${localized(level.difficulty)} — Gardien : ${localized(level.enemy?.name) || "Inconnu"}`
        );
      });
    }

    els.codexLevelsGrid.appendChild(card);
  });
}

function renderCodex() {
  const tabName = state.codexTab || "heroes";

  if (tabName === "heroes") renderCodexHeroes();
  if (tabName === "monsters") renderCodexMonsters();
  if (tabName === "levels") renderCodexLevels();
}

function setCodexTab(tabName = "heroes") {
  state.codexTab = tabName;

  const tabs = [
    { btn: els.codexTabHeroes, panel: els.codexPanelHeroes, key: "heroes" },
    { btn: els.codexTabMonsters, panel: els.codexPanelMonsters, key: "monsters" },
    { btn: els.codexTabLevels, panel: els.codexPanelLevels, key: "levels" },
  ];

  tabs.forEach(({ btn, panel, key }) => {
    const active = key === tabName;

    if (btn) {
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    }

    if (panel) {
      panel.classList.toggle("active", active);
      panel.classList.toggle("hidden", !active);
      panel.hidden = !active;
    }
  });

  renderCodex();
}

function openCodex(tab = "heroes") {
  if (!els.codexOverlay) return;
  openModal(els.codexOverlay, els.closeCodexBtn);
  setCodexTab(tab);
}

function closeCodex() {
  closeModal(els.codexOverlay);
}

const TURN_BANNER_VISIBLE_MS = 1150;

function showTurnBanner(text, isEnemy = false) {
  if (!els.turnBanner) return;

  if (turnBannerTimer) {
    clearTimeout(turnBannerTimer);
    turnBannerTimer = null;
  }

  els.turnBanner.textContent = text;
  els.turnBanner.classList.toggle("enemy-phase", isEnemy);
  els.turnBanner.classList.remove("show");
  playSfx(isEnemy ? 240 : 480, 0.1, isEnemy ? "sawtooth" : "triangle");

  void els.turnBanner.offsetWidth;

    els.turnBanner.classList.add("show");

  turnBannerTimer = setTimeout(() => {
  els.turnBanner.classList.remove('show');
}, TURN_BANNER_VISIBLE_MS);
updateTurnVisuals();
}

function updateTurnVisuals() {
  const isEnemyTurn = state.turn === "enemy";
  const isPlayerTurn = state.turn === "player";
  const isPlayerStunnedTurn = Boolean(
    state.active &&
    isPlayerTurn &&
    (state.playerStunnedTurn || actorHasActiveStatus(state.player, "stun"))
  );
  const dangerOverlayActive = isEnemyTurn || isPlayerStunnedTurn;

  const app = els.app||document.querySelector(".app");
  const gameScreen = els.gameScreen||document.getElementById("gameScreen");
  const turnBanner = els.turnBanner||document.getElementById("turnBanner");

  [app, gameScreen].forEach((el) => {
    if (!el) return;
    el.classList.toggle("player-turn", isPlayerTurn && !isPlayerStunnedTurn);
    el.classList.toggle("enemy-turn", dangerOverlayActive);
    el.classList.toggle("player-stunned-turn", isPlayerStunnedTurn);

    el.classList.remove("turn-swap");
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("turn-swap")));
  });

  if (turnBanner) {
    turnBanner.textContent = isPlayerStunnedTurn
      ? currentLanguage === "fr"
        ? "Joueur étourdi"
        : "Player Stunned"
      : isEnemyTurn
        ? currentLanguage === "fr"
          ? "Tour ennemi"
          : "Enemy Turn"
        : currentLanguage === "fr"
          ? "À toi de jouer"
          : "Your Turn";
    turnBanner.classList.toggle("enemy-phase", dangerOverlayActive);
    turnBanner.classList.toggle("player-phase", isPlayerTurn && !isPlayerStunnedTurn);
  }
}

function pressFeedback(el, mode = "success") {
  playSfx(
    mode === "success" ? 760 : 170,
    mode === "success" ? 0.08 : 0.12,
    mode === "success" ? "triangle" : "sawtooth",
  );
  if (!el) return;
  el.classList.remove("btn-press", "btn-buy-success", "btn-buy-fail");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.classList.add("btn-press");
    el.classList.add(mode === "success" ? "btn-buy-success" : "btn-buy-fail");
  }));
}

function pulseActor(side, type = 'hit'){
  const target = document.querySelector(`.combat-card.${side}`);
  if(!target) return;
  target.classList.remove('flash-hit', 'flash-heal', 'cast-pop', 'item-pop');
  requestAnimationFrame(() => requestAnimationFrame(() => target.classList.add(type)));
}

function shakeActor(side, power = 1){
  const target = document.querySelector(`.combat-card.${side}`);
  if(!target) return;

  const shakeClass =
    power >= 3 ? "card-shake-xl" :
    power >= 2 ? "card-shake-lg" :
    "card-shake-sm";

  target.classList.remove("card-shake-sm", "card-shake-lg", "card-shake-xl");
  requestAnimationFrame(() => requestAnimationFrame(() => target.classList.add(shakeClass)));

  window.setTimeout(() => {
    target.classList.remove(shakeClass);
  }, power >= 3 ? 520 : power >= 2 ? 420 : 320);
}

function shakeBoard(power = 1) {
  const board = els.board;
  if (!board) return;
  board.classList.remove("board-shake-sm", "board-shake-lg");
  requestAnimationFrame(() => requestAnimationFrame(() => board.classList.add(power > 1 ? "board-shake-lg" : "board-shake-sm")));
}
function popBar(el, mode) {
  if (!el) return;
  el.classList.remove("hp-damage", "hp-heal");
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add(mode)));
}

// ============================================================
// VFX OBJECT POOL — évite les créations/destructions DOM répétées
// ============================================================
const _vfxPool = new Map(); // tag → [elements]

function _vfxAcquire(tag, initFn) {
  const pool = _vfxPool.get(tag);
  if (pool && pool.length > 0) {
    const el = pool.pop();
    el.className = tag; // reset classes
    el.style.cssText = '';
    el.textContent = '';
    el.innerHTML = '';
    return el;
  }
  const el = document.createElement('div');
  el.className = tag;
  if (initFn) initFn(el);
  return el;
}

function _vfxRelease(tag, el, delay = 0) {
  const doRelease = () => {
    el.remove();
    el.style.cssText = '';
    el.className = tag;
    el.textContent = '';
    el.innerHTML = '';
    if (!_vfxPool.has(tag)) _vfxPool.set(tag, []);
    const pool = _vfxPool.get(tag);
    if (pool.length < 64) pool.push(el); // cap pool size
  };
  if (delay > 0) setTimeout(doRelease, delay);
  else doRelease();
}

function _vfxReleaseAll() {
  // Nettoyer tous les éléments VFX actifs (reset entre combats)
  _vfxPool.forEach(pool => pool.length = 0);
}

function floatingText(container, text, cls = "fx-damage") {
  if (!container) return;
  const fx = _vfxAcquire('floating-fx');
  fx.className = `floating-fx ${cls}`;
  fx.textContent = text;
  fx.style.left = `${42 + Math.random() * 16}%`;
  container.appendChild(fx);
  _vfxRelease('floating-fx', fx, 900);
}

let _cachedPCardRect=null,_cachedECardRect=null;
window.addEventListener("resize",()=>{_cachedPCardRect=null;_cachedECardRect=null;});
function getCombatCardRect(card){
  if(!card)return null;
  if(card.classList.contains("player"))return _cachedPCardRect||(_cachedPCardRect=card.getBoundingClientRect());
  return _cachedECardRect||(_cachedECardRect=card.getBoundingClientRect());
}

function combatImpactText(card, text, type = "damage") {
  if (!card) return;

  const fx = document.createElement("div");
  fx.className = `combat-impact-text ${type}`;
  fx.textContent = text;

  card.appendChild(fx);

  window.setTimeout(() => {
    fx.remove();
  }, 1800);
}

const floatingTextSlots = [];

function getFloatingTextOffset(x, y) {
  const now = performance.now();

  for (let i = floatingTextSlots.length - 1; i >= 0; i--) {
    if (now - floatingTextSlots[i].time > 900) {
      floatingTextSlots.splice(i, 1);
    }
  }

  const nearbyCount = floatingTextSlots.filter((slot) => {
    const dx = slot.x - x;
    const dy = slot.y - y;
    return Math.sqrt(dx * dx + dy * dy) < 56;
  }).length;

  floatingTextSlots.push({ x, y, time: now });

  const offsets = [
    { x: 0, y: 0 },
    { x: -28, y: -18 },
    { x: 28, y: -18 },
    { x: -36, y: 14 },
    { x: 36, y: 14 },
    { x: 0, y: -38 },
    { x: -52, y: -4 },
    { x: 52, y: -4 }
  ];

  return offsets[nearbyCount % offsets.length];
}

function boardFloatingText(
  r,
  c,
  text,
  cls = "fx-mana",
  jitterX = 0,
  jitterY = 0,
) {
  if (!els.boardFxLayer) return;

  const fx = _vfxAcquire('floating-fx');
  const metrics = getBoardMetrics();
  const { tile, step, offsetX, offsetY } = metrics;
  const pos = boardPos(r, c);

  let x = pos.x + tile / 2 + jitterX;
  let y = pos.y + tile / 2 + jitterY;

  const autoOffset = getFloatingTextOffset(x, y);
  x += autoOffset.x;
  y += autoOffset.y;

  fx.className = `floating-fx board-fx ${cls}`;
  fx.textContent = text;
  fx.style.left = `${x}px`;
  fx.style.top = `${y}px`;

  els.boardFxLayer.appendChild(fx);
  _vfxRelease('floating-fx', fx, 1100);
}

function animateClassOnce(el, className) {
  if (!el) return;
  el.classList.remove(className);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add(className)));

  const cleanup = () => {
    el.classList.remove(className);
    el.removeEventListener('animationend', cleanup);
  };

  el.addEventListener('animationend', cleanup, { once: true });
}

function getActorCard(actorOrSide) {
  if (actorOrSide === "player" || actorOrSide?.isPlayer) {
    return document.querySelector(".combat-card.player");
  }
  return document.querySelector(".combat-card.enemy");
}

function castAnticipation(actor) {
  if (isMobileCombatLite()) return;
  animateClassOnce(getActorCard(actor), "cast-anticipation");
}

function hitStopPulse(actor) {
  if (isMobileCombatLite()) return;
  animateClassOnce(getActorCard(actor), "hit-stop");
}

function getManaTargetEl(actor, type) {
  const panelId = actor?.isPlayer ? "#playerPanel" : "#enemyPanel";
  const rowIndex = ELEMENTS.indexOf(type) + 1;
  if (rowIndex <= 0) return null;
  return document.querySelector(`${panelId} .mini-mana-row:nth-child(${rowIndex})`);
}

function spawnManaTrail(fromX, fromY, toEl, type = "fire") {
  if (!els.boardFxLayer || !toEl) return;

  const boardRect = els.boardFxLayer.getBoundingClientRect();
  const targetRect = toEl.getBoundingClientRect();
  const fx = document.createElement("div");

  fx.className = `mana-trail ${type}`;
  fx.style.left = `${fromX}px`;
  fx.style.top = `${fromY}px`;
  fx.style.transform = "translate(-50%, -50%)";

  els.boardFxLayer.appendChild(fx);

  requestAnimationFrame(() => {
    fx.style.transition =
      "left 420ms cubic-bezier(.2,.8,.2,1), top 420ms cubic-bezier(.2,.8,.2,1), opacity 420ms linear, transform 420ms cubic-bezier(.2,.8,.2,1)";
    fx.style.left = `${targetRect.left - boardRect.left + targetRect.width / 2}px`;
    fx.style.top = `${targetRect.top - boardRect.top + targetRect.height / 2}px`;
    fx.style.opacity = "0";
    fx.style.transform = "translate(-50%, -50%) scale(1.08)";
  });

  setTimeout(() => fx.remove(), 460);
}


/* =========================================================
   Premium gameplay VFX layer
   ---------------------------------------------------------
   These helpers are intentionally DOM/CSS based so they stay
   compatible with the existing HTML/CSS/JS architecture.
========================================================= */
function premiumVfxReduced() {
  return !!(
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function premiumVfxIsMobileLite() {
  return !!(typeof isSmartphone === "function" && isSmartphone());
}

function isMobileCombatLite() {
  return !!(
    (typeof window !== "undefined" && typeof window.isMobileCombatLite === "function" && window.isMobileCombatLite()) ||
    premiumVfxIsMobileLite()
  );
}

function premiumVfxCanSpawn(extraLimit = null) {
  if (!els.boardFxLayer || premiumVfxReduced()) return false;
  const budget = getPremiumFxBudget();
  const limit = Number.isFinite(extraLimit) ? Math.min(extraLimit, budget.maxBoardFx) : budget.maxBoardFx;
  return els.boardFxLayer.childElementCount < limit;
}

function premiumTileCenter(r, c) {
  const metrics = getBoardMetrics();
  const { tile, step, offsetX, offsetY } = metrics;
  return { x: offsetX + c * step + tile / 2, y: offsetY + r * step + tile / 2, tile };
}

function premiumCreateBoardFx(className, x, y, life = 900) {
  if (!premiumVfxCanSpawn()) return null;
  // Utilise le pool sur la classe de base (1er token) pour le matching
  const poolTag = className.split(' ')[0];
  const fx = _vfxAcquire(poolTag);
  fx.className = className;
  fx.style.left = `${x}px`;
  fx.style.top = `${y}px`;
  els.boardFxLayer.appendChild(fx);
  _vfxRelease(poolTag, fx, life);
  return fx;
}

function premiumGetGlobalFxLayer() {
  let layer = document.getElementById("premiumGlobalFxLayer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "premiumGlobalFxLayer";
    layer.className = "premium-global-fx-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
  }
  return layer;
}

function premiumCreateScreenFx(className, x, y, life = 900) {
  if (premiumVfxReduced()) return null;
  const layer = premiumGetGlobalFxLayer();
  const budget = getPremiumFxBudget();
  if (layer.childElementCount >= budget.maxScreenFx) return null;
  const fx = document.createElement("div");
  fx.className = className;
  fx.style.left = `${x}px`;
  fx.style.top = `${y}px`;
  layer.appendChild(fx);
  window.setTimeout(() => fx.remove(), life);
  return fx;
}

let _cachedBoardElRect=null;
window.addEventListener("resize",()=>{_cachedBoardElRect=null;});
function getBoardElRect(){return _cachedBoardElRect||(_cachedBoardElRect=els.board?.getBoundingClientRect?.());}

function premiumBoardPointToScreen(x, y) {
  const boardRect = getBoardElRect() || els.boardFxLayer?.getBoundingClientRect?.();
  if (!boardRect) return { x, y };
  return { x: boardRect.left + x, y: boardRect.top + y };
}

function premiumTileTypeAt(r, c, fallback = "arcane") {
  return state.board?.[r]?.[c]?.type || fallback;
}

function premiumSpawnTileBurst(r, c, type = "arcane", opts = {}) {
  const budget = getPremiumFxBudget();
  if (!premiumVfxCanSpawn()) return;
  const { x, y, tile } = premiumTileCenter(r, c);
  const requestedDensity = opts.density || (isMobileCombatLite() ? 2 : 9);
  const density = Math.max(0, Math.min(requestedDensity, budget.particles));
  const radius = Math.max(18, tile * (opts.radius || 0.42));

  premiumCreateBoardFx(`premium-rune-pop premium-${type}`, x, y, 540);

  for (let i = 0; i < density; i++) {
    const p = premiumCreateBoardFx(`premium-rune-particle premium-${type}`, x, y, 760);
    if (!p) continue;
    const angle = (Math.PI * 2 * i) / density + Math.random() * 0.42;
    const dist = radius * (0.55 + Math.random() * 0.75);
    p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    p.style.setProperty("--rot", `${Math.round(Math.random() * 160 - 80)}deg`);
    p.style.animationDelay = `${Math.random() * 40}ms`;
  }
}

function premiumSpawnElementExplosion(cells = [], type = "arcane", strength = 1) {
  if (!premiumVfxCanSpawn() || !cells.length) return;
  const budget = getPremiumFxBudget();
  cells.slice(0, Math.min(budget.cells, budget.tileBursts)).forEach(({ r, c }, index) => {
    window.setTimeout(() => premiumSpawnTileBurst(r, c, premiumTileTypeAt(r, c, type), {
      density: Math.min(budget.particles, 5 + strength * 3),
      radius: 0.36 + strength * 0.06
    }), index * (getPerformanceProfile() === "quality" ? 8 : 12));
  });
}

function premiumSpawnSwapTrail(a, b) {
  const budget = getPremiumFxBudget();
  if (!budget.swapTrail || !premiumVfxCanSpawn()) return;
  const ca = premiumTileCenter(a.r, a.c);
  const cb = premiumTileCenter(b.r, b.c);
  const typeA = premiumTileTypeAt(a.r, a.c, "arcane");
  const typeB = premiumTileTypeAt(b.r, b.c, "arcane");
  const trailA = premiumCreateBoardFx(`premium-swap-trail premium-${typeA}`, ca.x, ca.y, 520);
  const trailB = premiumCreateBoardFx(`premium-swap-trail premium-${typeB}`, cb.x, cb.y, 520);
  if (trailA) {
    trailA.style.setProperty("--tx", `${cb.x - ca.x}px`);
    trailA.style.setProperty("--ty", `${cb.y - ca.y}px`);
  }
  if (trailB) {
    trailB.style.setProperty("--tx", `${ca.x - cb.x}px`);
    trailB.style.setProperty("--ty", `${ca.y - cb.y}px`);
  }
}

function premiumSpawnComboBanner(cascadeIndex, cells = []) {
  if (!premiumVfxCanSpawn() || cascadeIndex < 2) return;
  const avg = cells.length
    ? cells.reduce((acc, cell) => ({ r: acc.r + cell.r, c: acc.c + cell.c }), { r: 0, c: 0 })
    : { r: SIZE / 2, c: SIZE / 2 };
  avg.r /= Math.max(1, cells.length);
  avg.c /= Math.max(1, cells.length);
  const metrics = getBoardMetrics();
  const { tile, step, offsetX, offsetY } = metrics;
  const screen = premiumBoardPointToScreen(offsetX + avg.c * step + tile / 2, offsetY + avg.r * step + tile / 2);
  const marginX = Math.min(260, Math.max(96, window.innerWidth * 0.14));
  const marginY = 72;
  const x = Math.max(marginX, Math.min(window.innerWidth - marginX, screen.x));
  const y = Math.max(marginY, Math.min(window.innerHeight - marginY, screen.y));
  const fx = premiumCreateScreenFx("premium-combo-banner premium-combo-banner-global", x, y, 980);
  if (fx) fx.textContent = `COMBO x${cascadeIndex}`;
}

function premiumSpawnSpecialActivation(allCells = [], expanded = {}) {
  if (!premiumVfxCanSpawn()) return;
  const specialCells = allCells.filter(({ r, c }) => state.board?.[r]?.[c]?.special);
  specialCells.forEach(({ r, c }) => {
    const tile = state.board?.[r]?.[c];
    const { x, y } = premiumTileCenter(r, c);
    premiumCreateBoardFx(`premium-special-burst premium-${tile?.type || "arcane"}`, x, y, 900);
  });

  if (expanded.majorCount > 0 && specialCells.length) {
    const source = specialCells.find(({ r, c }) => state.board?.[r]?.[c]?.special === SPECIAL_TILES.MAJOR) || specialCells[0];
    const start = premiumTileCenter(source.r, source.c);
    const budget = getPremiumFxBudget();
    allCells.slice(0, budget.beams).forEach(({ r, c }, i) => {
      const end = premiumTileCenter(r, c);
      const beam = premiumCreateBoardFx(`premium-major-beam premium-${state.board?.[source.r]?.[source.c]?.type || "arcane"}`, start.x, start.y, 520 + i * 7);
      if (!beam) return;
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      beam.style.setProperty("--len", `${Math.hypot(dx, dy)}px`);
      beam.style.setProperty("--angle", `${Math.atan2(dy, dx)}rad`);
      beam.style.animationDelay = `${i * 7}ms`;
    });
  }

  if (expanded.unstableCount > 0) {
    const budget = getPremiumFxBudget();
    allCells.slice(0, budget.cells).forEach(({ r, c }, i) => {
      if (i % (isMobileCombatLite() ? 4 : 2) !== 0) return;
      const { x, y } = premiumTileCenter(r, c);
      premiumCreateBoardFx("premium-chaos-spark", x, y, 760);
    });
  }
}

function premiumSpawnRuneCreation(r, c, type = "arcane", special = "") {
  if (!premiumVfxCanSpawn()) return;
  const { x, y } = premiumTileCenter(r, c);
  const fx = premiumCreateBoardFx(`premium-rune-forge premium-${type} premium-forge-${special}`, x, y, 980);
  if (fx) fx.textContent = special === SPECIAL_TILES.MAJOR ? "◆" : special === SPECIAL_TILES.SHARD ? "✣" : special === SPECIAL_TILES.UNSTABLE ? "!" : "✦";
}

function premiumSpawnCombatShockwave(target, element = "arcane", intensity = 1) {
  if (premiumVfxReduced()) return;
  const card = getActorCard(target);
  if (!card) return;
  const fx = document.createElement("div");
  fx.className = `premium-combat-shockwave premium-${element} intensity-${Math.min(3, Math.max(1, intensity))}`;
  card.appendChild(fx);
  window.setTimeout(() => fx.remove(), 760);
}

function premiumSpawnSkillScreenPulse(skill, caster) {
  if (premiumVfxReduced() || isMobileCombatLite()) return;
  const overlay = document.createElement("div");
  overlay.className = `premium-skill-screen-pulse ${caster?.isPlayer ? "is-player" : "is-enemy"}`;
  overlay.setAttribute("aria-hidden", "true");
  document.body.appendChild(overlay);
  window.setTimeout(() => overlay.remove(), 760);
}

function premiumSpawnOutcomeConfetti(kind = "victory") {
  if (premiumVfxReduced()) return;
  const overlay = _vfxAcquire('premium-outcome-confetti');
  overlay.className = `premium-outcome-confetti ${kind}`;
  overlay.setAttribute("aria-hidden", "true");
  const count = premiumVfxIsMobileLite() ? 18 : 42;
  for (let i = 0; i < count; i++) {
    const p = _vfxAcquire('confetti-particle');
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDelay = `${Math.random() * 420}ms`;
    p.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    overlay.appendChild(p);
  }
  document.body.appendChild(overlay);
  _vfxRelease('premium-outcome-confetti', overlay, 1700);
}

function revealElement(el) {
  animateClassOnce(el, "reveal");
}

function spawnMatchFloatingTexts(cells, text, cls = "fx-mana") {
  cells.forEach(({ r, c }, index) => {
    const jitterX = Math.random() * 18 - 9;
    const jitterY = Math.random() * 12 - 6 - index * 2;
    boardFloatingText(r, c, text, cls, jitterX, jitterY);
  });
}

function spawnPerTileFloatingTexts(cells, getText, cls = "fx-mana") {
  cells.forEach(({ r, c }, index) => {
    const jitterX = Math.random() * 18 - 9;
    const jitterY = Math.random() * 12 - 6 - index * 2;
    const text =
      typeof getText === "function" ? getText({ r, c }, index) : getText;
    boardFloatingText(r, c, text, cls, jitterX, jitterY);
  });
}

function actorFxContainer(actor) {
  return document.querySelector(
    actor.isPlayer ? ".combat-card.player" : ".combat-card.enemy",
  );
}

function statFloat(actor, text, cls = "fx-mana") {
  floatingText(actorFxContainer(actor), text, cls);
}

function shallowCloneActor(template, isPlayer = true) {
  const actor = { ...template };
  actor.isPlayer = isPlayer;
  actor.hp = template.maxHp;
  actor.mana = { fire: 0, water: 0, nature: 0, electric: 0 };
  actor.barrier = 0;
  actor.gold = 0;
  actor.statuses = [];
  actor.affinities = { ...template.affinities };
  actor.skills = isPlayer ? getActiveHeroSkills(template.id) : (template.skills ? [...template.skills] : []);
  actor.tags = template.tags ? [...template.tags] : [];
  return actor;
}

function rand(n) {
  return Math.floor(Math.random() * n);
}
function adjacent(a, b) {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
}
function uid() {
  return `${crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)}`;
}
function iconOf(type) {
  return TILE_TYPES.find((t) => t.key === type)?.icon ?? "";
}

function iconHtml(type, className = "log-rune") {
  const icon = iconOf(type);
  if (!icon) return "";

  if (
    typeof icon === "string" &&
    (icon.includes("/") || icon.endsWith(".webp") || icon.endsWith(".webp") || icon.endsWith(".webp") || icon.endsWith(".svg"))
  ) {
    return `<img class="${className}" src="${icon}" alt="${type}">`;
  }

  return `<span class="${className}">${icon}</span>`;
}

function iconSrcOf(type) {
  const item = TILE_TYPES.find(t => t.key === type);
  return item ? item.icon : "";
}

function iconHtmlOf(type, className = "mana-icon") {
  const src = iconSrcOf(type);
  return src ? `<img class="${className}" src="${src}" alt="${type}">` : "";
}

function goldIconHtml(label = "Or"){
  return `<img class="gold-icon" src="/wp-content/themes/astreon-theme/game/img/runes/gold.webp" alt="${label}">`;
}

function itemPreviewGoldIconHtml(){
  return `<span class="item-preview-gold-icon" aria-hidden="true"></span><span class="sr-only">${escapeHtml(t("gold") || "Or")}</span>`;
}

function runeIcon(type, className = "rune-inline") {
  const src = iconOf(type);
  return `<img class="${className}" src="${src}" alt="${type}">`;
}

function iconMarkup(src, alt = "", cls = "ui-icon") {
  if (!src) return "";
  return `<img src="${src}" alt="${escapeHtml(localized(alt))}" class="${cls}" loading="lazy">`;
}

function strongAgainst(actor) {
  if (!actor?.attackElement) return null;
  return (
    {
      fire: "nature",
      nature: "water",
      water: "electric",
      electric: "fire",
    }[actor.attackElement] || null
  );
}


async function hitStop(ms = 70) {
  if (prefersReducedMotion()) return;
  state.inputLocked = true;
  await sleep(ms);
  state.inputLocked = false;
}

function getActorCard(actor) {
  return document.querySelector(actor?.isPlayer ? '.combat-card.player' : '.combat-card.enemy');
}


function getCenterOf(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

function revealElement(el) {
  animateClassOnce(el, 'reveal');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function activeLog() {
  return els.logBattle;
}

function renderLogEntry(entry, text, options = {}) {
  const displayText = localized(text);

  const displayOptions = { ...options };
  if (displayOptions.title) displayOptions.title = localized(displayOptions.title);
  if (Array.isArray(displayOptions.details)) {
    displayOptions.details = displayOptions.details.map((d) => localized(d));
  }

  // Pour les blocs skill : extraire actorName et actionLine du title → même ligne
  if (displayOptions.type === "skill" && displayOptions.title) {
    const titleStr = displayOptions.title;
    const arrowIdx = titleStr.indexOf("▸");
    const actorPart = arrowIdx > -1 ? titleStr.slice(0, arrowIdx).trim() : titleStr;
    const actionPart = arrowIdx > -1 ? "▸ " + titleStr.slice(arrowIdx + 1).trim() : "";

    entry.innerHTML = `
      <div class="log-header-line">${actorPart ? `<span class="log-actor-name">${actorPart}</span>` : ""}${actionPart ? ` <span class="log-action-line">${actionPart}</span>` : ""}</div>
      ${displayText ? `<div class="log-main">${displayText}</div>` : ""}
      ${
        displayOptions.details?.length
          ? `<ul class="log-details">
              ${displayOptions.details.map((d) => `<li>${d}</li>`).join("")}
            </ul>`
          : ""
      }
    `;
    return;
  }

  if (displayOptions.title || displayOptions.details?.length) {
    entry.innerHTML = `
      <div class="log-title">${displayOptions.title || displayText}</div>
      ${displayText && displayOptions.title ? `<div class="log-main">${displayText}</div>` : ""}
      ${
        displayOptions.details?.length
          ? `<ul class="log-details">
              ${displayOptions.details.map((d) => `<li>${d}</li>`).join("")}
            </ul>`
          : ""
      }
    `;
  } else {
    entry.innerHTML = displayText;
  }
}

function refreshLogTranslations() {
  document.querySelectorAll(".log-entry").forEach((entry) => {
    if (!("__logText" in entry)) return;
    renderLogEntry(entry, entry.__logText, entry.__logOptions || {});
  });
}

// Génère la ligne d'icônes compacte à partir des diffs avant/après action
function buildSummaryIcons(beforeCaster, caster, beforeTarget, target, extraParts = []) {
  const parts = [];

  const actors = [];
  if (beforeCaster && caster) actors.push({ before: beforeCaster, after: caster });
  if (beforeTarget && target && target !== caster) actors.push({ before: beforeTarget, after: target });

  for (const { before, after } of actors) {
    const hpDiff = (after.hp || 0) - (before.hp || 0);
    const barrierDiff = (after.barrier || 0) - (before.barrier || 0);

    if (hpDiff < 0) parts.push(`⚔️ <strong>${hpDiff} ${t("logHpUnit")}</strong>`);
    if (hpDiff > 0) parts.push(`❤️ <strong>+${hpDiff} ${t("logHpUnit")}</strong>`);
    if (barrierDiff > 0) parts.push(`🛡️ +${barrierDiff}`);
    if (barrierDiff < 0 && Math.abs(barrierDiff) > 0) parts.push(`🛡️ ${barrierDiff}`);

    // Mana diffs
    for (const el of ["fire","water","nature","electric"]) {
      const diff = (after.mana?.[el] || 0) - (before.mana?.[el] || 0);
      if (diff !== 0) parts.push(`${iconHtml(el)}${diff > 0 ? "+" : ""}${diff}`);
    }

    // Nouveaux statuts
    const oldStatusKeys = (before.statuses || []).map(s => `${s.type}:${s.turns}`);
    const newStatuses = (after.statuses || []).filter(s => !oldStatusKeys.includes(`${s.type}:${s.turns}`));
    for (const s of newStatuses) {
      parts.push(`🔶 ${statusLabel(s.type)}${s.turns > 1 ? " ×" + s.turns : ""}`);
    }
  }

  // Parties supplémentaires (or, skulls, etc.)
  for (const p of extraParts) if (p) parts.push(p);

  return parts.join("  •  ");
}

// Ajoute un bloc log de tour avec summary visible + tooltip détails au hover
function addTurnSummaryLog({ side, actorName = "", actionLine = "", summary, details = [] }) {
  const target = activeLog();
  if (!target) return;

  const entry = document.createElement("div");
  entry.className = `log-entry ${side} log-action log-turn-summary`;

  // Ligne header : "NOM  ▸ Action" sur une seule ligne
  if (actorName || actionLine) {
    const headerEl = document.createElement("div");
    headerEl.className = "log-header-line";
    headerEl.innerHTML = [
      actorName ? `<span class="log-actor-name">${actorName}</span>` : "",
      actionLine ? `<span class="log-action-line">${actionLine}</span>` : ""
    ].filter(Boolean).join("  ");
    entry.appendChild(headerEl);
  }

  // Séparateur si on a des effets
  if (summary) {
    const summaryEl = document.createElement("div");
    summaryEl.className = "log-summary";
    summaryEl.innerHTML = summary;
    entry.appendChild(summaryEl);
  }

  if (details.length > 0) {
    // Tooltip téléporté dans body pour éviter le containing block du panel (backdrop-filter)
    const tooltipId = "log-tt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    const tooltip = document.createElement("div");
    tooltip.className = "log-tooltip";
    tooltip.id = tooltipId;
    tooltip.innerHTML = details
      .map(d => `<div class="log-tooltip-line">${d}</div>`)
      .join("");
    document.body.appendChild(tooltip);
    entry.dataset.tooltipId = tooltipId;
    entry.classList.add("has-tooltip");
    // Badge ℹ️ discret pour signaler les détails disponibles
    const _infoBadge = document.createElement("span");
    _infoBadge.className = "log-info-badge";
    _infoBadge.textContent = "ℹ";
    entry.appendChild(_infoBadge);

    // Nettoyage auto du tooltip si l'entry est retirée du DOM
    new MutationObserver(function(_, obs) {
      if (!document.contains(entry)) {
        tooltip.remove();
        obs.disconnect();
      }
    }).observe(target, { childList: true, subtree: true });
  }

  // Marquer le bloc avec un tour ID + séparateur doré si changement de demi-tour
  if (!state._logTurnCounter) state._logTurnCounter = 1;
  const _isNewHalfTurn = state._logLastSide && state._logLastSide !== side;
  if (_isNewHalfTurn) state._logTurnCounter++;
  state._logLastSide = side;
  entry.dataset.logTurn = state._logTurnCounter;

  target.prepend(entry);

  // Insérer le séparateur doré APRÈS le bloc (= visuellement entre ce bloc et le suivant)
  if (_isNewHalfTurn) {
    const sep = document.createElement("div");
    sep.className = "log-turn-separator";
    sep.dataset.logTurn = state._logTurnCounter;
    target.insertBefore(sep, entry.nextSibling);
  }

  // Limite : garder seulement les 8 derniers demi-tours (= 4 tours complets)
  const MAX_HALF_TURNS = 8;
  const allBlocks = target.querySelectorAll('.log-entry.log-action[data-log-turn]');
  const turnIds = [...new Set([...allBlocks].map(b => b.dataset.logTurn))];
  if (turnIds.length > MAX_HALF_TURNS) {
    const oldestKept = turnIds[MAX_HALF_TURNS - 1];
    const oldestKeptNum = Number(oldestKept);
    // Supprimer tous les blocs log-action trop anciens
    [...allBlocks].forEach(b => {
      if (Number(b.dataset.logTurn) < oldestKeptNum) b.remove();
    });
    // Supprimer les séparateurs trop anciens
    target.querySelectorAll('.log-turn-separator').forEach(b => {
      if (Number(b.dataset.logTurn) < oldestKeptNum) b.remove();
    });
    // Supprimer aussi tous les blocs sans data-log-turn (messages système anciens)
    target.querySelectorAll('.log-entry:not([data-log-turn])').forEach(b => b.remove());
  }
}


function addLog(text, side = "system", options = {}) {
  if (state?._logCapture && !options.force) {
    state._logCapture.entries.push({ text, side, options });
    return;
  }

  const target = activeLog();
  if (!target) return;

  const entry = document.createElement("div");
  entry.className = `log-entry ${side} ${options.type ? `log-${options.type}` : ""}`;
  entry.__logText = text;
  entry.__logOptions = options;

  renderLogEntry(entry, text, options);

  target.prepend(entry);

  // Limite gérée par addTurnSummaryLog (data-log-turn)
}

function addTurnSeparator(turn) {
  // Supprimé : les blocs de log affichent déjà le nom de l'acteur
}

function beginCompactLogCapture() {
  state._logCapture = { entries: [] };
}

function endCompactLogCapture() {
  const capture = state._logCapture;
  state._logCapture = null;
  return capture?.entries || [];
}

function compactLogEntryToDetail(entry) {
  const main = localized(entry.text);
  const title = entry.options?.title ? localized(entry.options.title) : "";
  const details = Array.isArray(entry.options?.details)
    ? entry.options.details.map((d) => localized(d)).filter(Boolean)
    : [];

  const parts = [];
  if (title && title !== main) parts.push(`<strong>${title}</strong>`);
  if (main) parts.push(main);
  if (details.length) parts.push(details.join(" · "));
  return parts.join(" — ");
}

function rawLocalizedLogText(entry, lang = currentLanguage) {
  const value = entry?.text;
  if (typeof value === "string") return value;
  if (value && typeof value === "object") return value[lang] || value.fr || value.en || "";
  return "";
}

function tileTypeFromLogHtml(text) {
  if (!text) return null;
  const altMatch = text.match(/alt="([^"]+)"/i);
  if (altMatch?.[1]) return altMatch[1];
  const srcMatch = text.match(/runes\/([a-z_\-]+)\.webp/i);
  if (srcMatch?.[1]) return srcMatch[1];
  const lower = text.toLowerCase();
  if (lower.includes("fire") || lower.includes("feu")) return "fire";
  if (lower.includes("water") || lower.includes("eau")) return "water";
  if (lower.includes("nature")) return "nature";
  if (lower.includes("electric") || lower.includes("électrique") || lower.includes("foudre")) return "electric";
  return null;
}

function addToCounterMap(map, key, amount) {
  if (!key || !amount) return;
  map[key] = (map[key] || 0) + amount;
}

function summarizeCapturedActionLogs(capturedLogs = []) {
  const mana = { fire: 0, water: 0, nature: 0, electric: 0 };
  let gold = 0;
  let skullHits = 0;
  let skullDamage = 0;
  let specialExplosive = 0;
  let specialMajor = 0;
  let specialUnstable = 0;
  let specialShard = 0;
  let specialCreatedExplosive = 0;
  let specialCreatedMajor = 0;
  let specialCreatedShard = 0;
  let unstableMutations = 0;
  let boardResets = 0;
  const otherDetails = [];

  capturedLogs.forEach((entry) => {
    const fr = rawLocalizedLogText(entry, "fr");
    const en = rawLocalizedLogText(entry, "en");
    const current = rawLocalizedLogText(entry);
    const source = fr || en || current;

    let match = source.match(/gagne\s+(\d+)\s+mana/i) || en.match(/gains\s+(\d+)\s+mana/i);
    if (match) {
      addToCounterMap(mana, tileTypeFromLogHtml(source) || tileTypeFromLogHtml(en) || tileTypeFromLogHtml(current), Number(match[1]));
      return;
    }

    match = source.match(/gagne\s+(\d+)\s+or/i) || en.match(/gains\s+(\d+)\s+gold/i);
    if (match) {
      gold += Number(match[1]);
      return;
    }

    match = source.match(/inflige\s+(\d+)\s+dégâts/i) || en.match(/deals\s+(\d+)/i);
    if (match && (/skulls/i.test(source) || /skulls/i.test(en))) {
      skullHits += 1;
      skullDamage += Number(match[1]);
      return;
    }

    if (/rune explosive éclate|explosive rune bursts/i.test(source) || /explosive rune bursts/i.test(en)) {
      specialExplosive += 1;
      return;
    }
    if (/rune majeure libère|major rune releases/i.test(source) || /major rune releases/i.test(en)) {
      specialMajor += 1;
      return;
    }
    if (/rune instable se rompt|unstable rune breaks/i.test(source) || /unstable rune breaks/i.test(en)) {
      specialUnstable += 1;
      return;
    }
    if (/rune d’éclat se brise|shard rune breaks/i.test(source) || /shard rune breaks/i.test(en)) {
      specialShard += 1;
      return;
    }
    if (/runes instables changent|unstable runes change/i.test(source) || /unstable runes change/i.test(en)) {
      unstableMutations += 1;
      return;
    }
    if (/rune explosive apparaît|explosive rune appears/i.test(source) || /explosive rune appears/i.test(en)) {
      specialCreatedExplosive += 1;
      return;
    }
    if (/rune majeure apparaît|major rune appears/i.test(source) || /major rune appears/i.test(en)) {
      specialCreatedMajor += 1;
      return;
    }
    if (/rune d’éclat|shard rune/i.test(source) || /shard rune/i.test(en)) {
      specialCreatedShard += 1;
      return;
    }
    if (/plateau est épuisé|board is exhausted/i.test(source) || /board is exhausted/i.test(en)) {
      boardResets += 1;
      return;
    }

    const detail = compactLogEntryToDetail(entry);
    if (detail) otherDetails.push({ fr: detail, en: detail });
  });

  const details = [];
  const manaPartsFr = ELEMENTS
    .filter((type) => mana[type] > 0)
    .map((type) => `+${mana[type]} mana ${iconHtml(type)}`);
  const manaPartsEn = ELEMENTS
    .filter((type) => mana[type] > 0)
    .map((type) => `+${mana[type]} ${iconHtml(type)} mana`);

  const resourcePartsFr = [...manaPartsFr];
  const resourcePartsEn = [...manaPartsEn];
  if (gold > 0) {
    resourcePartsFr.push(`+${gold} or`);
    resourcePartsEn.push(`+${gold} gold`);
  }
  if (resourcePartsFr.length) {
    details.push({
      fr: `<strong>Ressources :</strong> ${resourcePartsFr.join(" · ")}`,
      en: `<strong>Resources:</strong> ${resourcePartsEn.join(" · ")}`
    });
  }

  if (skullDamage > 0) {
    details.push({
      fr: `<strong>Dégâts skulls :</strong> ${skullDamage} dégâts en ${skullHits} impact${skullHits > 1 ? "s" : ""}.`,
      en: `<strong>Skull damage:</strong> ${skullDamage} damage across ${skullHits} hit${skullHits > 1 ? "s" : ""}.`
    });
  }

  const specialPartsFr = [];
  const specialPartsEn = [];
  if (specialExplosive) {
    specialPartsFr.push(`${specialExplosive} rune explosive déclenchée`);
    specialPartsEn.push(`${specialExplosive} explosive rune triggered`);
  }
  if (specialMajor) {
    specialPartsFr.push(`${specialMajor} rune majeure déclenchée`);
    specialPartsEn.push(`${specialMajor} major rune triggered`);
  }
  if (specialUnstable) {
    specialPartsFr.push(`${specialUnstable} rune instable rompue`);
    specialPartsEn.push(`${specialUnstable} unstable rune broken`);
  }
  if (specialShard) {
    specialPartsFr.push(`${specialShard} rune d’éclat déclenchée`);
    specialPartsEn.push(`${specialShard} shard rune triggered`);
  }
  if (unstableMutations) {
    specialPartsFr.push(`runes instables mutées`);
    specialPartsEn.push(`unstable runes mutated`);
  }
  if (specialCreatedExplosive) {
    specialPartsFr.push(`${specialCreatedExplosive} rune explosive créée`);
    specialPartsEn.push(`${specialCreatedExplosive} explosive rune created`);
  }
  if (specialCreatedMajor) {
    specialPartsFr.push(`${specialCreatedMajor} rune majeure créée`);
    specialPartsEn.push(`${specialCreatedMajor} major rune created`);
  }
  if (specialCreatedShard) {
    specialPartsFr.push(`${specialCreatedShard} rune d’éclat créée`);
    specialPartsEn.push(`${specialCreatedShard} shard rune created`);
  }
  if (boardResets) {
    specialPartsFr.push(`plateau régénéré`);
    specialPartsEn.push(`board refreshed`);
  }
  if (specialPartsFr.length) {
    details.push({
      fr: `<strong>Runes spéciales :</strong> ${specialPartsFr.join(" · ")}.`,
      en: `<strong>Special runes:</strong> ${specialPartsEn.join(" · ")}.`
    });
  }

  return [...details, ...otherDetails];
}

function buildActionLogDetails(capturedLogs, beforePlayer, player, beforeEnemy, enemy) {
  return [
    ...summarizeCapturedActionLogs(capturedLogs),
    ...actorDiffDetails(beforePlayer, player),
    ...actorDiffDetails(beforeEnemy, enemy)
  ];
}

function actorDiffDetails(before, actor, options = {}) {
  if (!before || !actor) return [];

  const details = [];
  const hpDiff = actor.hp - before.hp;
  const barrierDiff = (actor.barrier || 0) - before.barrier;

  if (hpDiff > 0) details.push({ fr: `${actorLabel(actor)} PV : +${hpDiff} → <strong>${actor.hp}/${actor.maxHp}</strong>`, en: `${actorLabel(actor)} HP: +${hpDiff} → <strong>${actor.hp}/${actor.maxHp}</strong>` });
  if (hpDiff < 0) details.push({ fr: `${actorLabel(actor)} PV : ${hpDiff} → <strong>${actor.hp}/${actor.maxHp}</strong>`, en: `${actorLabel(actor)} HP: ${hpDiff} → <strong>${actor.hp}/${actor.maxHp}</strong>` });
  if (barrierDiff > 0 && !options.skipBarrierGain) details.push({ fr: `${actorLabel(actor)} barrière : +${barrierDiff} → <strong>${actor.barrier}</strong>`, en: `${actorLabel(actor)} barrier: +${barrierDiff} → <strong>${actor.barrier}</strong>` });
  if (barrierDiff < 0) details.push({ fr: `${actorLabel(actor)} barrière : ${barrierDiff} → <strong>${actor.barrier}</strong>`, en: `${actorLabel(actor)} barrier: ${barrierDiff} → <strong>${actor.barrier}</strong>` });

  for (const [k, v] of Object.entries(actor.mana || {})) {
    const old = before.mana?.[k] || 0;
    if (v !== old) {
      details.push({
        fr: `${actorLabel(actor)} mana ${iconHtml(k)} : ${v - old > 0 ? "+" : ""}${v - old} → <strong>${v}</strong>`,
        en: `${actorLabel(actor)} mana ${iconHtml(k)}: ${v - old > 0 ? "+" : ""}${v - old} → <strong>${v}</strong>`
      });
    }
  }

  const oldStatuses = before.statuses.map((s) => `${s.type}:${s.turns}:${s.power}`);
  const newStatuses = (actor.statuses || []).filter((s) => !oldStatuses.includes(`${s.type}:${s.turns}:${s.power}`));
  newStatuses.forEach((s) => {
    details.push({
      fr: `${actorLabel(actor)} reçoit <strong>${statusLabel(s.type)}</strong> ${s.turns} tour(s)${s.power ? ` · puissance ${s.power}` : ""}`,
      en: `${actorLabel(actor)} receives <strong>${statusLabel(s.type)}</strong> ${s.turns} turn(s)${s.power ? ` · power ${s.power}` : ""}`
    });
  });

  return details;
}

function addCompactLogBlock({ side = "system", type = "action", title, main, details = [] }) {
  const flatDetails = details.filter(Boolean);
  addLog(main || title, side, {
    type,
    title,
    details: flatDetails,
    force: true
  });
}

function actorSide(actor) {
  return actor?.isPlayer ? "player" : "enemy";
}

function actorLabel(actor) {
  return localized(actor?.name) || localized({ fr: "Cible", en: "Target" });
}

function statusLabel(type) {
  return localized({
    fr: {
      burn: "Brûlure",
      poison: "Poison",
      stun: "Étourdissement",
      ward: "Protection",
      power: "Puissance"
    }[type] || type,
    en: {
      burn: "Burn",
      poison: "Poison",
      stun: "Stun",
      ward: "Protection",
      power: "Power"
    }[type] || type
  });
}

function elementLabel(element) {
  return BOARD_TILE_LABELS?.[element] || element || "Neutre";
}

function costLogHtml(cost = {}) {
  return Object.entries(cost)
    .map(([k, v]) => `${v} ${iconHtml(k)}`)
    .join(" · ");
}

function getDamageBreakdown(source, target, amount, element = null) {
  const usedElement = element || source?.attackElement || null;
  const multiplier = elementalMultiplier(usedElement, target);

  const affinityText =
    multiplier === 1.5
      ? `${t("logWeakness")} : ${iconHtml(usedElement)} ×1.5`
      : multiplier === 0.75
        ? `${t("logResistance")} : ${iconHtml(usedElement)} ×0.75`
        : `${t("logAffinity")} : ${iconHtml(usedElement)} ×1`;

  const runebladeBurnBonus =
    source?.id === "runeblade" && target && hasStatus(target, "burn")
      ? 1.25
      : 1;

  const afterElement = Math.round(amount * multiplier * runebladeBurnBonus);

  const reduction =
    target?.isPlayer
      ? (
          getPassiveValueCapped
            ? getPassiveValueCapped("damage_reduction")
            : getPassiveValue("damage_reduction")
        )
      : 0;

  const afterReduction = Math.max(0, afterElement - reduction);
  const hasWard = !!hasStatus(target, "ward");
  const afterWard = hasWard ? Math.ceil(afterReduction / 2) : afterReduction;

  const barrierBefore = target?.barrier || 0;
  const absorbed = Math.min(barrierBefore, afterWard);
  const final = Math.max(0, afterWard - absorbed);

  return {
    usedElement,
    multiplier,
    runebladeBurnBonus,
    affinityText,
    base: amount,
    afterElement,
    reduction,
    afterReduction,
    hasWard,
    afterWard,
    barrierBefore,
    absorbed,
    final
  };
}

// Construit les lignes de tooltip pour le breakdown de dégâts
function buildDamageTooltip(source, target, baseDmg, element, dealt, bonusDetails = []) {
  const b = getDamageBreakdown(source, target, baseDmg, element);
  const lines = [];

  lines.push(`${t("logBase")} : ${baseDmg}`);

  if (source?.isPlayer) {
    const skullFlat = typeof getPassiveValueCapped === "function" ? getPassiveValueCapped("skull_bonus_flat") : 0;
    if (skullFlat > 0) lines.push(...passiveContributorDetails("skull_bonus_flat"));
    const firstStrike = typeof getPassiveValueCapped === "function" ? getPassiveValueCapped("first_strike_bonus") : 0;
    if (firstStrike > 0) lines.push(...passiveContributorDetails("first_strike_bonus"));
  }

  if (bonusDetails.length) {
    lines.push(...bonusDetails);
    lines.push(`${t("logTotalBeforeAffinity")} : ${baseDmg}`);
  }

  lines.push(`${localized(b.affinityText)} → ${b.afterElement}`);

  if (b.runebladeBurnBonus > 1) lines.push(
    `${getActorPassiveName(source, true)} : ${t("logBurningBonus")} ×${b.runebladeBurnBonus} → ${b.afterElement}`
  );

  if (b.reduction > 0) {
    lines.push(...passiveContributorDetails("damage_reduction").map(d => (typeof d === "object" && (d.fr || d.en)) ? localized(d) : d));
    lines.push(`${t("logDmgReduction")} : -${b.reduction} → ${b.afterReduction}`);
  }

  if (b.hasWard) lines.push(`${t("logWardActive")} : → ${b.afterWard}`);

  if (b.absorbed > 0) lines.push(`${t("logBarrierAbsorbed")} : -${b.absorbed} → ${b.final}`);

  lines.push(`⚔️ ${t("logDamageDealt")} : <strong>${dealt}</strong>`);

  return lines.map(d => (typeof d === "object" && (d.fr || d.en)) ? localized(d) : d);
}

function logDamageBreakdown(source, target, amountInfo, element, final) {
  const originalAmount = typeof amountInfo === "object" ? amountInfo.originalAmount : amountInfo;
  const effectiveAmount = typeof amountInfo === "object" ? amountInfo.effectiveAmount : amountInfo;
  const bonusDetails = typeof amountInfo === "object" && Array.isArray(amountInfo.bonusDetails)
    ? amountInfo.bonusDetails : [];

  const b = getDamageBreakdown(source, target, effectiveAmount, element);

  // Tooltip via buildDamageTooltip (centralise toute la logique)
  const tooltipLines = buildDamageTooltip(source, target, originalAmount, element, final, bonusDetails);

  // Notes de modificateurs (unifiées via t())
  const mods = [];
  if (b.multiplier === 1.5)  mods.push(t("logWeakness"));
  if (b.multiplier === 0.75) mods.push(t("logResistance"));
  if (b.reduction > 0) mods.push(`${t("logDmgReduction")} -${b.reduction}`);
  if (b.hasWard) mods.push(t("logWardActive"));

  const modSuffix = mods.length ? ` <span class="log-mod">(${mods.join(" · ")})</span>` : "";
  const attackIcon = iconHtml(b.usedElement);

  const summary = `${attackIcon} <strong>-${final} ${t("logHpUnit")}</strong>${modSuffix}`;

  addTurnSummaryLog({
    side: actorSide(source),
    actorName: actorLabel(source),
    actionLine: `▸ ${attackIcon} → ${actorLabel(target)}`,
    summary,
    details: tooltipLines,
  });
}


function logHealEffect(source, target, requested, healed) {
  // Silencieux : info visible dans le tooltip du bloc parent (actorDiffDetails)
}

function logBarrierEffect(source, target, amount) {
  // Silencieux : info visible dans le tooltip du bloc parent (actorDiffDetails)
}

function logStatusEffect(source, target, type, turns, power = 0) {
  // Silencieux : info visible dans le tooltip du bloc parent (actorDiffDetails)
}

function snapshotActor(actor) {
  if (!actor) return null;
  return {
    hp: actor.hp,
    barrier: actor.barrier || 0,
    mana: { ...(actor.mana || {}) },
    statuses: (actor.statuses || []).map((s) => ({
      type: s.type,
      turns: s.turns,
      power: s.power || 0
    }))
  };
}

function logActorDiff(source, before, actor, label = "Effet") {
  const details = actorDiffDetails(before, actor);
  if (!details.length) return;

  addLog(
    {
      fr: `${localized(label)} sur ${actorLabel(actor)}.`,
      en: `${localized(label)} on ${actorLabel(actor)}.`
    },
    actorSide(source),
    {
      type: "effect",
      title: { fr: "Détail de l’effet", en: "Effect Details" },
      details
    }
  );
}

const BOARD_INSET = 1;

let cachedBoardMetrics = null;
let boardMetricsLocked = false;

// Cache frame-level pour getBoardMetrics hors lock
let _frameMetricsCache = null;
(function _scheduleFrameMetricsReset() {
  requestAnimationFrame(function loop() {
    _frameMetricsCache = null;
    requestAnimationFrame(loop);
  });
})();

function getBoardMetrics() {
  if (boardMetricsLocked && cachedBoardMetrics) {
    return cachedBoardMetrics;
  }
  if (_frameMetricsCache) return _frameMetricsCache;

  const boardRect = els.board?.getBoundingClientRect();
  const wrapRect = els.board?.parentElement?.getBoundingClientRect();
  const fallbackSize = wrapRect ? Math.max(0, Math.min(wrapRect.width, wrapRect.height) - 20) : 0;
  const width = boardRect?.width || fallbackSize || 0;
  const height = boardRect?.height || fallbackSize || 0;
  const gap = BASE_GAP;

  if (!width || !height) {
    return {
      width: 0,
      height: 0,
      gap,
      tile: 0,
      step: 0,
      offsetX: BOARD_INSET,
      offsetY: BOARD_INSET
    };
  }

  const innerSize = Math.min(width, height) - BOARD_INSET * 2;
  const totalGap = gap * (SIZE - 1);
  const tile = (innerSize - totalGap) / SIZE;
  const step = tile + gap;
  const gridSize = tile * SIZE + totalGap;

  const metrics = {
    width,
    height,
    gap,
    tile,
    step,
    gridSize,
    offsetX: (width - gridSize) / 2,
    offsetY: (height - gridSize) / 2
  };

  if (boardMetricsLocked) cachedBoardMetrics = metrics;
  else _frameMetricsCache = metrics;
  return metrics;
}

function boardPos(r, c) {
  const { step, offsetX, offsetY } = getBoardMetrics();

  return {
    x: offsetX + c * step,
    y: offsetY + r * step
  };
}

function lockBoardMetrics() {
  boardMetricsLocked = true;
  cachedBoardMetrics = getBoardMetrics();
  return cachedBoardMetrics;
}

function unlockBoardMetrics() {
  boardMetricsLocked = false;
  cachedBoardMetrics = null;
}

function refreshBoardMetrics() {
  cachedBoardMetrics = null;
  return getBoardMetrics();
}

function defaultSave(heroId, slot) {
  return {
    slot,
    heroId,
    gold: 0,
    inventory: createEmptyInventory(),
    unlockedLevel: 1,
    completedLevels: [],

    playerLevel: 1,
    playerXp: 0,
    skillPoints: 0,
    unlockedHeroSkills: {},
    activeHeroSkills: {},

    trueEndProgress: 0,
    lockedHeroes: [],
    trueEndUnlocked: false,
    trueEndingSeen: false,
    level9BossSecretEncountered: false,
    tutorialBattleCompleted: false,
    mapTutorialCompleted: false,
    createdAt: Date.now()
  };
}

function saveCampaign() {
  if (state.activeSlot && state.save) saveToSlot(state.activeSlot, state.save);
}

function getTrueEndCount() {
  return Number(state.save?.trueEndProgress ?? trueEndProgress ?? 0);
}

function setTrueEndCount(value) {
  trueEndProgress = Math.max(
    0,
    Math.min(TRUE_END_REQUIRED_HEROES, Number(value || 0)),
  );
  if (state.save) {
    state.save.trueEndProgress = trueEndProgress;
    saveCampaign();
  }
  updateCharacterGridLocks();
}

function updateCharacterGridLocks() {
  renderHeroCards();
}

function incrementTrueEndCount() {
  setTrueEndCount(getTrueEndCount() + 1);
}

function isHeroLockedForTrueEnd(heroId) {
  return state.save?.lockedHeroes?.includes(heroId) || false;
}

function lockHeroForTrueEnd(heroId) {
  if (!state.save) return;
  if (!Array.isArray(state.save.lockedHeroes)) state.save.lockedHeroes = [];
  if (!state.save.lockedHeroes.includes(heroId))
    state.save.lockedHeroes.push(heroId);
  saveCampaign();
}

function getSelectedHeroTemplate() {
  return HEROES.find((h) => h.id === state.selectedHeroId) || HEROES[0];
}

function setScreen(name) {
  ["mainMenu", "saveSlots", "character", "map", "game"].forEach((id) => {
    const screen = els[`${id}Screen`];
    if (!screen) return;
    const isActive = id === name;
    screen.classList.toggle("screen-active", isActive);
    screen.setAttribute("aria-hidden", isActive ? "false" : "true");
    if (isActive) requestAnimationFrame(() => playScreenEnterAnimation(screen));
  });

  if (els.gameTopbar) els.gameTopbar.classList.remove("hidden");

  if (document.body) {
    document.body.classList.remove("screen-mainmenu-active", "screen-saveslots-active", "screen-character-active", "screen-map-active", "screen-game-active");
    const bodyScreenClass = name === "mainMenu" ? "screen-mainmenu-active" : name === "saveSlots" ? "screen-saveslots-active" : `screen-${name.toLowerCase()}-active`;
    document.body.classList.add(bodyScreenClass);
  }

  if (name === "character") {
    updateCharacterGridLocks(); // Force gris lockedHeroes
  }

  // Recalcule le scale PC après chaque changement d'écran.
  // Important : le combat doit rester sans transform global pour garder la grille alignée.
  if (typeof window.updateDesktopAutoScale === "function") {
    requestAnimationFrame(window.updateDesktopAutoScale);
  }
  const track = getMusicForScreen(name);
  if (audioUnlocked) {
    playMusic(track);
  }
}
function totalGold() {
  return Number(state.save?.gold || 0) + Number(state.player?.gold || 0);
}

function trackCombatGoldEarned(amount) {
  amount = Math.max(0, Math.floor(Number(amount || 0)));
  if (!amount) return;
  if (!state.active || !state.currentLevel || !state.player?.isPlayer) return;
  state.combatGoldEarned = Math.max(0, Math.floor(Number(state.combatGoldEarned || 0))) + amount;
}

function spendCombatGoldReserve(amount) {
  amount = Math.max(0, Math.floor(Number(amount || 0)));
  if (!amount) return;
  state.combatGoldEarned = Math.max(0, Math.floor(Number(state.combatGoldEarned || 0)) - amount);
}

  // =========================
  // Inventaire
  // =========================

function normalizeInventory(inv) {
  return {
    consumables: Array.isArray(inv?.consumables) ? inv.consumables : [],
    earrings: Array.isArray(inv?.earrings) ? inv.earrings : [],
    necklaces: Array.isArray(inv?.necklaces) ? inv.necklaces : [],
    weapons: Array.isArray(inv?.weapons) ? inv.weapons : [],
    lootboxes: Array.isArray(inv?.lootboxes) ? inv.lootboxes : []
  };
}

function createEmptyInventory() {
  return {
    consumables: [],
    spells: [],
    earrings: [],
    necklaces: [],
    rings: [],
    weapons: [],
    runes: [],
    lootboxes: []
  };
}

function createEmptyInventory() {
  return {
    consumables: [],
    spells: [],
    earrings: [],
    necklaces: [],
    rings: [],
    weapons: [],
    runes: [],
    lootboxes: []
  };
}

function selectSaveSlot(slot, data) {
  if (data) {
    state.activeSlot = slot;
    state.save = data;
    normalizeSkillProgress(state.save);
    normalizePlayerProgress(state.save);
    ensureTutorialFlags(state.save);

    ensureInventoryShape(state.save);
    state.save.equipment = normalizeEquipment(state.save.equipment);
    ensureEquipmentShape();

    if (typeof state.save.unlockedLevel !== "number") {
      state.save.unlockedLevel = 1;
    }
    if (!Array.isArray(state.save.completedLevels)) {
      state.save.completedLevels = [];
    }
    if (typeof state.save.trueEndProgress !== "number") {
      state.save.trueEndProgress = 0;
    }
    if (!Array.isArray(state.save.lockedHeroes)) {
      state.save.lockedHeroes = [];
    }
    if (typeof state.save.trueEndUnlocked !== "boolean") {
      state.save.trueEndUnlocked = false;
    }
    if (typeof state.save.trueEndingSeen !== "boolean") {
      state.save.trueEndingSeen = false;
    }
    if (typeof state.save.level9BossSecretEncountered !== "boolean") {
      state.save.level9BossSecretEncountered = false;
    }
    if (typeof state.save.gold !== "number" || Number.isNaN(state.save.gold)) {
      state.save.gold = 0;
    }

    state.pendingSlot = null;
    trueEndProgress = state.save.trueEndProgress;

    saveCampaign();
    updateSaveSummary?.();
    renderHeroCards();
    showMap();
  } else {
    state.activeSlot = null;
    state.save = null;
    state.pendingSlot = slot;
    state.selectedHeroId = HEROES[0].id;
    renderHeroCards();
    setScreen("character");
  }
}

function normalizeEquipment(equipment) {
  return {
    earring: equipment?.earring ?? null,
    necklace: equipment?.necklace ?? null,
    rings: Array.isArray(equipment?.rings) ? equipment.rings.slice(0, 2).concat([null, null]).slice(0, 2) : [null, null],
    weapons: Array.isArray(equipment?.weapons) ? equipment.weapons.slice(0, 2).concat([null, null]).slice(0, 2) : [null, null],
    rune: equipment?.rune ?? null,
    consumables: Array.isArray(equipment?.consumables) ? equipment.consumables.slice(0, 3).concat([null, null, null]).slice(0, 3) : [null, null, null]
  };
}

function ensureEquipmentShape() {
  if (!state.save) return;
  state.save.equipment = normalizeEquipment(state.save.equipment);
}

function getEquippedPassiveItemsForHeader() {
  if (!state.save?.equipment) return [];
  ensureEquipmentShape();

  const eq = state.save.equipment;
  const ids = [
    eq.earring,
    eq.necklace,
    ...(Array.isArray(eq.rings) ? eq.rings : []),
    ...(Array.isArray(eq.weapons) ? eq.weapons : []),
    eq.rune
  ].filter(Boolean);

  return ids.map(entry => itemDef(inventoryEntryId(entry))).filter(Boolean);
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function equippedItemsHeaderMarkup() {
  const items = getEquippedPassiveItemsForHeader();
  if (!items.length) return "";

  const cards = items.map(item => `
    <button
      type="button"
      class="equipped-mini-item"
      aria-label="Voir ${escapeHtml(item.name)}"
      data-item-preview-id="${escapeHtml(item.id)}"
      onclick="playSfxFile(SFX_FILES.button, 1); openItemPreview('${item.id}')"
    >
      <img src="${item.icon}" alt="${escapeHtml(item.name)}" class="equipped-mini-icon">
    </button>
  `).join("");

  return `
    <div class="equipped-mini-bar" aria-label="Objets équipés">
      ${cards}
    </div>
  `;
}

function rarityKeyOf(entry, def = null) {
  if (entry && typeof entry === "object") {
    return entry.rolledRarity || entry.rarity || def?.rolledRarity || def?.rarity || "common";
  }

  return def?.rolledRarity || def?.rarity || "common";
}

function rarityClassOf(rarity) {
  return `rarity-${String(rarity || "common").toLowerCase()}`;
}

function findInventoryEntryById(itemId) {
  if (!state.save?.inventory || !itemId) return null;

  for (const arr of Object.values(state.save.inventory)) {
    if (!Array.isArray(arr)) continue;

    const found = arr.find((entry) => {
      const entryId = typeof entry === "string" ? entry : entry?.id;
      return String(entryId) === String(itemId);
    });

    if (found) return found;
  }

  return null;
}

function getRarityMultiplier(rarity = "common") {
  const key = String(rarity || "common").toLowerCase();

  if (key === "legendary") return 1.75;
  if (key === "epic") return 1.5;
  if (key === "rare") return 1.25;

  return 1;
}

function getInventoryEntryRarity(entry, def = null) {
  if (entry && typeof entry === "object") {
    return entry.rolledRarity || entry.rarity || def?.rarity || "common";
  }

  return def?.rolledRarity || def?.rarity || "common";
}

function getScaledItemValue(baseValue, entry = null, def = null) {
  const rarity = getInventoryEntryRarity(entry, def);
  return Math.round((Number(baseValue) || 0) * getRarityMultiplier(rarity));
}

function inventorySections() {
  ensureInventoryShape();
  return [
    { key: "consumables", title: t("categoryconsumables"), items: state.save.inventory.consumables },
    { key: "earrings", title: t("categoryearrings"), items: state.save.inventory.earrings },
    { key: "necklaces", title: t("categorynecklaces"), items: state.save.inventory.necklaces },
    { key: "weapons", title: t("categoryweapons"), items: state.save.inventory.weapons },
    { key: "lootboxes", title: t("categorylootboxes"), items: state.save.inventory.lootboxes }
  ];
}

function inventoryCount() {
  if (!state.save?.inventory) return 0;
  const inv = state.save.inventory;
  return (inv.consumables?.length ?? 0)
       + (inv.spells?.length ?? 0)
       + (inv.rings?.length ?? 0)
       + (inv.runes?.length ?? 0);
}

function ownedItemCount(itemId) {
  if (!state.save?.inventory || !itemId) return 0;

  ensureInventoryShape(state.save);

  return Object.values(state.save.inventory).reduce((total, entries) => {
    if (!Array.isArray(entries)) return total;
    return total + entries.filter((entry) => inventoryEntryId(entry) === itemId).length;
  }, 0);
}

function isInventoryFull() {
  return false;
}

function itemDef(id) {
  return SHOP_ITEMS.find(item => String(item.id) === String(id)) || null;
}

function rarityDef(key = "common") {
  return ITEM_RARITIES[key] || ITEM_RARITIES.common;
}

function cloneShopItemWithRarity(baseItem, rarityKey = "common") {
  const rarity = rarityDef(rarityKey);
  return {
    ...baseItem,
    rolledRarity: rarity.key,
    rarityLabel: rarity.label,
    rarityColor: rarity.color,
    powerMultiplier: rarity.multiplier
  };
}

function scaledValue(value, rarityKey = "common") {
  const mult = rarityDef(rarityKey).multiplier;
  return Math.max(1, Math.round(Number(value || 0) * mult));
}

function formatRarityBadge(rarityKey = "common") {
  const rarity = rarityDef(rarityKey);
  return `<span class="status-pill rarity rarity-${rarity.key}" style="--rarity-color:${rarity.color}">${localizedRarityLabel(rarity.key)}</span>`;
}

function getItemRarity(item) {
  if (!item) return "common";
  return item.rolledRarity || item.rarity || "common";
}

function createLootboxItem() {
  return {
    ...LOOTBOX_ITEM_BASE,
    uid: `lootbox_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  };
}

function grantVictoryLootbox(reward, fallbackCategory = "consumables") {
  if (!state.save || !reward) return null;

  ensureInventoryShape();

  const rewardId = typeof reward === "string" ? reward : reward.id;
  const def = typeof reward === "string" ? itemDef(reward) : reward;
  if (!rewardId || !def) return null;

  const key = def.category || fallbackCategory || "consumables";

  if (!state.save.inventory) {
    state.save.inventory = {};
  }

  if (!Array.isArray(state.save.inventory[key])) {
    state.save.inventory[key] = [];
  }

  state.save.inventory[key].push(rewardId);

  saveCampaign();
  updateSaveSummary();

  return def;
}

function shopLootPool() {
  return SHOP_ITEMS.filter(item => !item.notSoldInShop);
}

function rollLootboxRarity() {
  const roll = Math.random() * 100;
  let cumulative = 0;

  for (const rarity of Object.values(ITEM_RARITIES)) {
    cumulative += rarity.dropRate;

    if (roll < cumulative) {
      return rarity.key;
    }
  }

  return "common";
}

function lootboxDropRatesHtml() {
  return `
    <div class="lootbox-drop-rates">
      <div class="lootbox-drop-title">
        ${
          currentLanguage === "fr"
            ? "Chances de rareté"
            : "Rarity Rates"
        }
      </div>

      ${Object.values(ITEM_RARITIES).map(rarity => `
        <div class="lootbox-drop-rate">
          <span
            class="lootbox-drop-name"
            style="color:${rarity.color}"
          >
            ${
              currentLanguage === "fr"
                ? rarity.label
                : rarity.enLabel || rarity.label
            }
          </span>

          <span class="lootbox-drop-percent">
            ${rarity.dropRate}%
          </span>
        </div>
      `).join("")}
    </div>
  `;
}

function rollLootboxReward() {
  const pool = shopLootPool();
  if (!pool.length) return null;

  const rarityKey = rollLootboxRarity();

  const eligible = pool.filter(item => {
    if (item.category === "consumables" || item.category === "spells") return true;
    return !hasItem(item.id);
  });

  const finalPool = eligible.length
    ? eligible
    : pool.filter(item => item.category === "consumables" || item.category === "spells");

  if (!finalPool.length) return null;

  const picked = finalPool[Math.floor(Math.random() * finalPool.length)];

  return cloneShopItemWithRarity(picked, rarityKey);
}

function categoryKeyForItem(item) {
  if (!item) return "consumables";

  let id = null;
  let category = null;

  // 🔹 Cas string
  if (typeof item === "string") {
    id = item;
  }

  // 🔹 Cas objet
  else if (typeof item === "object") {
    id = item.id || null;
    category = item.category || null;
  }

  // 🔹 Lootbox prioritaire
  if (id === LOOTBOX_ITEM_BASE.id) return "lootboxes";

  // 🔹 Si catégorie déjà valide
  const validKeys = [
    "consumables",
    "spells",
    "earrings",
    "necklaces",
    "rings",
    "weapons",
    "runes",
    "lootboxes"
  ];

  if (category && validKeys.includes(category)) {
    return category;
  }

  // 🔹 fallback via définition
  if (id) {
    const def = itemDef(id);
    if (def && validKeys.includes(def.category)) {
      return def.category;
    }
  }

  // 🔹 fallback final sécurisé
  return "consumables";
}

function allOwnedItemIds() {
  if (!state.save?.inventory) return [];
  ensureInventoryShape();
  return Object.values(state.save.inventory).flat();
}

function hasItem(itemId) {
  return ownedItemCount(itemId) > 0;
}

function canOwnMore(item) {
  const limit = Number.isFinite(item?.maxOwned) ? item.maxOwned : Infinity;
  return ownedItemCount(item.id) < limit;
}

function remainingStock(item) {
  if (!item) return 0;

  const isStackable = item.category === "consumables" || item.category === "spells";
  if (!isStackable) {
    return hasItem(item.id) ? 0 : 1;
  }

  const ownLimit = Number.isFinite(item?.maxOwned) ? item.maxOwned : Infinity;
  const shopStock = Number.isFinite(item?.stock) ? item.stock : Infinity;
  return Math.max(0, Math.min(ownLimit, shopStock) - ownedItemCount(item.id));
}

function isOutOfStock(item) {
  return remainingStock(item) <= 0;
}

function addItemToInventory(item) {

  if (!state.save || !item) {
return false;
  }

  ensureInventoryShape(state.save);

  const itemId =
    typeof item === "string"
      ? item
      : typeof item === "object"
        ? item.id
        : null;


  if (!itemId) {
return false;
  }

  const isLootbox = itemId === LOOTBOX_ITEM_BASE.id;

  const baseDef = isLootbox ? LOOTBOX_ITEM_BASE : itemDef(itemId);

  if (!baseDef) {
return false;
  }

  const source = typeof item === "object" ? item : {};

  const normalized = {
    ...baseDef,
    ...source,
    id: itemId,
    category: isLootbox
      ? "lootboxes"
      : source.category || baseDef.category || categoryKeyForItem(baseDef),
    rarity: source.rarity || source.rolledRarity || baseDef.rarity || "common",
    rolledRarity: source.rolledRarity || source.rarity || baseDef.rarity || "common"
  };

  const bucket = isLootbox ? "lootboxes" : categoryKeyForItem(normalized);

  if (!bucket) {
return false;
  }

  if (!Array.isArray(state.save.inventory[bucket])) {
    state.save.inventory[bucket] = [];
  }

  const isStackable =
    normalized.stackable === true ||
    bucket === "consumables" ||
    bucket === "spells" ||
    bucket === "lootboxes";

  if (
    !isStackable &&
    ownedItemCount(normalized.id) >= (normalized.maxOwned ?? 1)
  ) {
return false;
  }

  state.save.inventory[bucket].push({
    id: normalized.id,
    category: bucket,
    rarity: normalized.rarity || "common",
    rolledRarity: normalized.rolledRarity || normalized.rarity || "common"
  });

  if ((normalized.rolledRarity || normalized.rarity) === "legendary") {
    unlockAchievement("first_legendary_item");
  }

  saveCampaign();
  return true;
}

function removeInventoryItem(categoryKey, index) {
  ensureInventoryShape();
  const arr = state.save.inventory?.[categoryKey];
  if (!arr || index < 0 || index >= arr.length) return null;
  const removed = arr.splice(index, 1)[0];
  updateLootboxNotificationBadges?.();
  return removed;
}

function inventoryEntryToItem(entry) {
  const id = inventoryEntryId(entry);
  if (!id) return null;

  const base =
    id === LOOTBOX_ITEM_BASE.id
      ? { ...LOOTBOX_ITEM_BASE }
      : itemDef(id);

  if (!base) return null;

  if (typeof entry === "object") {
    return {
      ...base,
      ...entry,
      id,
      category: entry.category || base.category,
      rarity: entry.rarity || entry.rolledRarity || base.rarity || "common",
      rolledRarity: entry.rolledRarity || entry.rarity || base.rarity || "common"
    };
  }

  return {
    ...base,
    id,
    category: base.category,
    rarity: base.rarity || "common",
    rolledRarity: base.rolledRarity || base.rarity || "common"
  };
}

function inventoryEntryId(entry) {
  if (!entry) return null;
  if (typeof entry === "string") return entry;
  if (typeof entry === "object") return entry.id || null;
  return null;
}

function inventoryEntryUid(entry) {
  if (!entry || typeof entry !== "object") return null;
  return entry.uid || entry.instanceId || null;
}

function makeInventoryUid(id = "item") {
  return `${String(id).replace(/[^a-z0-9_-]/gi, "") || "item"}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function sameInventoryInstance(a, b) {
  const aId = inventoryEntryId(a);
  const bId = inventoryEntryId(b);
  if (!aId || !bId || String(aId) !== String(bId)) return false;

  const aUid = inventoryEntryUid(a);
  const bUid = inventoryEntryUid(b);
  if (aUid || bUid) return !!aUid && !!bUid && String(aUid) === String(bUid);

  return true;
}

function allOwnedEntries() {
  if (!state.save?.inventory) return [];
  ensureInventoryShape();
  return Object.values(state.save.inventory).flat();
}

function allOwnedItemIds() {
  return allOwnedEntries().map(inventoryEntryId).filter(Boolean);
}

function getEquippedPassiveEntries(categoryKey = null) {
  if (!state.save?.equipment) return [];
  ensureEquipmentShape();

  const eq = state.save.equipment;
  const byCategory = {
    earrings: [eq.earring],
    necklaces: [eq.necklace],
    rings: Array.isArray(eq.rings) ? eq.rings : [],
    weapons: Array.isArray(eq.weapons) ? eq.weapons : [],
    runes: [eq.rune]
  };

  const keys = categoryKey
    ? [categoryKey]
    : ["earrings", "necklaces", "rings", "weapons", "runes"];

  return keys.flatMap((key) => byCategory[key] || []).filter(Boolean);
}

function getPassiveItems(categoryKey = null) {
  return getEquippedPassiveEntries(categoryKey)
    .map((entry) => {
      const itemId = inventoryEntryId(entry);
      if (!itemId) return null;

      const def = itemDef(itemId);
      if (!def) return null;

      const ownedEntry = findInventoryEntryById(itemId) || entry;
      return {
        ...def,
        _equippedEntry: entry,
        _ownedEntry: ownedEntry,
        rarity: getInventoryEntryRarity(ownedEntry, def),
        rolledRarity: getInventoryEntryRarity(ownedEntry, def)
      };
    })
    .filter(Boolean);
}

function getPassiveContributors(passiveKey) {
  return getPassiveItems().filter((item) => item?.passiveKey === passiveKey);
}

function getPassiveValue(passiveKey) {
  return getPassiveContributors(passiveKey).reduce((sum, item) => {
    return sum + getScaledItemValue(item.passiveValue || 0, item._ownedEntry || item._equippedEntry || item, item);
  }, 0);
}

function passiveContributorDetails(passiveKey) {
  return getPassiveContributors(passiveKey)
    .map((item) => {
      const value = getScaledItemValue(item.passiveValue || 0, item._ownedEntry || item._equippedEntry || item, item);
      const sign = value >= 0 ? "+" : "";
      return {
        fr: `${localized(item.name)} ${t("logEquipped")} : ${sign}${value}`,
        en: `${localized(item.name)} ${t("logEquipped")} : ${sign}${value}`
      };
    });
}

  // =========================
  // Fin Inventaire
  // =========================

function inventoryCount() {
  if (!state.save?.inventory) return 0;
  return (
    (state.save.inventory.potions?.length || 0) +
    (state.save.inventory.amulets?.length || 0)
  );
}


function sealedSkullPouchCount() {
  const inventory = state.save?.inventory;
  if (!inventory) return 0;

  ensureInventoryShape(state.save);

  const lootboxes = Array.isArray(state.save.inventory?.lootboxes)
    ? state.save.inventory.lootboxes
    : [];

  return lootboxes.reduce((total, entry) => {
    const id = inventoryEntryId(entry);
    return total + (id === LOOTBOX_ITEM_BASE.id ? 1 : 0);
  }, 0);
}

function setNotificationBadge(target, count, label = "notification") {
  if (!target) return;

  let badge = target.querySelector(":scope > .notification-badge");
  const safeCount = Number(count) || 0;

  target.classList.toggle("has-notification-badge", safeCount > 0);

  if (safeCount <= 0) {
    badge?.remove();
    target.removeAttribute("data-notification-count");
    return;
  }

  if (!badge) {
    badge = document.createElement("span");
    badge.className = "notification-badge";
    badge.setAttribute("aria-hidden", "true");
    target.appendChild(badge);
  }

  const displayCount = safeCount > 99 ? "99+" : String(safeCount);
  badge.textContent = displayCount;
  target.dataset.notificationCount = displayCount;
  target.setAttribute("aria-label", `${target.textContent.replace(displayCount, "").trim()} — ${safeCount} ${label}`);
}

function updateLootboxNotificationBadges() {
  const count = sealedSkullPouchCount();
  const label = currentLanguage === "fr" ? "Bourse-crâne scellée" : "Sealed Skull Pouch";

  setNotificationBadge(els.equipmentBtn, count, label);

  // Pastille sur tous les onglets "Coffres" présents dans le DOM,
  // même quand un autre onglet est actif.
  document
    .querySelectorAll('.shop-category-tab[data-tab-key="lootboxes"]')
    .forEach((tab) => setNotificationBadge(tab, count, label));

  // Pastille dédiée au menu déroulant mobile de l'équipement.
  const equipmentMobileTabs = document.getElementById("equipmentMobileDropdownTabs");
  if (equipmentMobileTabs) {
    setNotificationBadge(equipmentMobileTabs, count, label);
  }
}

function unlockableHeroSkillCount() {
  if (!state.save) return 0;

  normalizeSkillProgress?.();

  const heroId = state.save.heroId;
  const unlocked = state.save.unlockedHeroSkills?.[heroId] || [];
  const skillPoints = Number(state.save.skillPoints || 0);

  return getHeroAllSkills(heroId).filter((skill) => {
    return !unlocked.includes(skill.id) && skillPoints >= Number(skill.skillPointCost || 1);
  }).length;
}

function skillUnlockBadgeMarkup(count, extraClass = "") {
  const safeCount = Number(count) || 0;
  if (safeCount <= 0) return "";
  const displayCount = safeCount > 99 ? "99+" : String(safeCount);
  return `<span class="notification-badge skill-unlock-badge ${extraClass}" aria-hidden="true">${displayCount}</span>`;
}

function updateSkillNotificationBadges() {
  const count = unlockableHeroSkillCount();
  const label = currentLanguage === "fr" ? "compétence(s) déblocable(s)" : "unlockable skill(s)";
  setNotificationBadge(els.skillsBtn, count, label);
}

function updateBackToMapButtonLabel() {
  if (!els.backToMapBtn) return;

  const isBattleContext = !!state.currentLevel;
  const key = isBattleContext ? "quitBattle" : "map";
  const ariaKey = isBattleContext ? "quitBattle" : "backToMap";

  els.backToMapBtn.dataset.i18n = key;
  els.backToMapBtn.dataset.i18nAriaLabel = ariaKey;
  els.backToMapBtn.textContent = t(key);
  els.backToMapBtn.setAttribute("aria-label", t(ariaKey));
}

function openQuitBattleConfirm() {
  if (!els.quitBattleOverlay) {
    showMap();
    return;
  }

  openModal(els.quitBattleOverlay, els.cancelQuitBattleBtn || els.confirmQuitBattleBtn);
}

function syncTopbar() {
  const inCampaign = !!state.save;
  const onMap = inCampaign && !state.currentLevel;
  const inBattle = inCampaign && !!state.currentLevel;
  const showGoldCounter = onMap || inBattle;

  if (els.goldCounter) {
    els.goldCounter.classList.toggle("hidden", !showGoldCounter);
    els.goldCounter.setAttribute("aria-hidden", showGoldCounter ? "false" : "true");
    els.goldCounter.style.display = showGoldCounter ? "inline-flex" : "none";
  }
  if (els.shopBtn) els.shopBtn.classList.toggle("hidden", !onMap);
  if (els.equipmentBtn) els.equipmentBtn.classList.toggle("hidden", !onMap);
  if (els.skillsBtn) els.skillsBtn.classList.toggle("hidden", !onMap);

  if (els.helpBtn) els.helpBtn.classList.remove("hidden");

  if (els.backToMapBtn) {
    const showQuitButton = inBattle;
    els.backToMapBtn.classList.toggle("hidden", !showQuitButton);
    els.backToMapBtn.setAttribute("aria-hidden", showQuitButton ? "false" : "true");
    els.backToMapBtn.style.display = showQuitButton ? "inline-flex" : "none";
    updateBackToMapButtonLabel();
  }

  syncGoldCounter();
  updateLootboxNotificationBadges();
  updateSkillNotificationBadges();
}
function syncGoldCounter(){
  const value = totalGold();
  const markup = `${goldIconHtml("Or")}<span class="gold-value">${value}</span>`;

  if (els.goldCounter) els.goldCounter.innerHTML = markup;
  refreshTopGoldCounter();
  if (els.shopGold) els.shopGold.innerHTML = markup;
}
function syncAudioButtons() {
  const sfxOn = !state.mutedSfx && state.sfxVolume > 0;
  const musicOn = !state.mutedMusic && state.musicVolume > 0;
  const voicesOn = !state.mutedVoices && state.voiceVolume > 0;

  const applyAudioIconState = (btn, isOn, onLabel, offLabel) => {
    if (!btn) return;
    btn.setAttribute("aria-pressed", isOn ? "true" : "false");
    btn.setAttribute("aria-label", isOn ? onLabel : offLabel);
    btn.dataset.state = isOn ? "on" : "off";
    if (!btn.querySelector('.audio-toggle-icon')) {
      btn.innerHTML = '<span class="audio-toggle-icon" aria-hidden="true"></span>';
    }
  };

  applyAudioIconState(els.muteSfxBtn, sfxOn, "Effets sonores actifs", "Effets sonores coupés");
  applyAudioIconState(els.muteMusicBtn, musicOn, "Musique active", "Musique coupée");
  applyAudioIconState(els.muteVoiceBtn, voicesOn, "Voix actives", "Voix coupées");
}

function applyHoverPopupPreference() {
  document.documentElement.classList.toggle("no-hover-popups", !!state.hoverPopupsDisabled);
  if (state.hoverPopupsDisabled) hideGlobalTileTooltip?.();
}

function syncHoverPopupOption() {
  if (!els?.toggleHoverPopupsBtn) return;
  const enabled = !state.hoverPopupsDisabled;
  els.toggleHoverPopupsBtn.textContent = enabled ? t("hoverPopupsOn") : t("hoverPopupsOff");
  els.toggleHoverPopupsBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
}


function applyFpsPreference() {
  const counter = els?.fpsCounter || document.getElementById("fpsCounter");
  if (!counter) return;
  if (state.showFps) {
    counter.style.display = "block";
    startFpsCounter();
  } else {
    counter.style.display = "none";
    window.__fpsCounterStarted = false; // Permet relance propre si réactivé
  }
}

function applyEnemyPhrasePreference() {
  if (!state.enemyBattlePhrasesDisabled) return;
  clearTimeout(corruptionWhisperTimer);
  document.querySelectorAll(".enemy-battle-phrase, .corruption-whisper").forEach((el) => el.remove());
}

function syncEnemyPhraseOption() {
  if (!els?.toggleEnemyPhrasesBtn) return;
  const enabled = !state.enemyBattlePhrasesDisabled;
  els.toggleEnemyPhrasesBtn.textContent = enabled ? t("enemyPhrasesOn") : t("enemyPhrasesOff");
  els.toggleEnemyPhrasesBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
}

function syncFpsOption() {
  if (!els?.toggleFpsBtn) return;
  const on = !!state.showFps;
  els.toggleFpsBtn.textContent = on ? "ON" : "OFF";
  els.toggleFpsBtn.setAttribute("aria-pressed", on ? "true" : "false");
}
function syncPerformanceProfileOption() {
  const profile = ["performance", "balanced", "quality"].includes(state?.performanceProfile)
    ? state.performanceProfile
    : "balanced";
  const indexMap = { performance: 0, balanced: 1, quality: 2 };
  if (els?.performanceProfileSelect) els.performanceProfileSelect.value = profile;
  if (els?.performanceProfileRange) els.performanceProfileRange.value = String(indexMap[profile] ?? 1);
  if (els?.performanceProfileValue) {
    els.performanceProfileValue.textContent = t(
      profile === "performance"
        ? "performanceProfilePerformance"
        : profile === "quality"
          ? "performanceProfileQuality"
          : "performanceProfileBalanced"
    );
  }
}

function applyPerformanceProfile() {
  const profile = ["performance", "balanced", "quality"].includes(state.performanceProfile)
    ? state.performanceProfile
    : "balanced";

  const root = document.documentElement;
  root.dataset.performanceProfile = profile;
  root.classList.toggle("perf-profile-performance", profile === "performance");
  root.classList.toggle("perf-profile-balanced", profile === "balanced");
  root.classList.toggle("perf-profile-quality", profile === "quality");
  syncPerformanceProfileOption();
}

function getPerformanceProfile() {
  return ["performance", "balanced", "quality"].includes(state.performanceProfile)
    ? state.performanceProfile
    : "balanced";
}

function getPremiumFxBudget() {
  const profile = getPerformanceProfile();
  const moving = true; // consistent board visual/perf budget: same lightweight FX level before and after first move

  if (isMobileCombatLite()) {
    return { maxBoardFx: 10, maxScreenFx: 6, tileBursts: 4, particles: 2, cells: 4, beams: 10, swapTrail: profile === "quality" && !moving };
  }

  if (profile === "performance") {
    return { maxBoardFx: 18, maxScreenFx: 12, tileBursts: 6, particles: moving ? 1 : 3, cells: 6, beams: 10, swapTrail: false };
  }

  if (profile === "quality") {
    return { maxBoardFx: moving ? 36 : 70, maxScreenFx: 45, tileBursts: moving ? 10 : 24, particles: moving ? 2 : 8, cells: moving ? 10 : 24, beams: moving ? 14 : 32, swapTrail: !moving };
  }

  return { maxBoardFx: moving ? 24 : 48, maxScreenFx: 28, tileBursts: moving ? 8 : 16, particles: moving ? 1 : 5, cells: moving ? 8 : 16, beams: moving ? 10 : 22, swapTrail: false };
}

function setBoardMotionClass(active) {
  if (!els?.board) return;
  els.board.classList.toggle("board-moving", !!active);
  els.board.parentElement?.classList.toggle("board-moving", !!active);
}

function startFpsCounter() {
  const counter = els?.fpsCounter || document.getElementById("fpsCounter");
  if (!counter) return;
  if (window.__fpsCounterStarted) return; // Guard global — évite plusieurs boucles rAF
  window.__fpsCounterStarted = true;
  let frames = 0;
  let last = performance.now();
  let displayed = 0;

  function tick(now) {
    frames += 1;
    const elapsed = now - last;

    if (elapsed >= 500) {
      displayed = Math.round((frames * 1000) / elapsed);
      counter.textContent = `FPS ${displayed}`;
      counter.classList.toggle("fps-low", displayed > 0 && displayed < 45);
      counter.classList.toggle("fps-bad", displayed > 0 && displayed < 30);
      frames = 0;
      last = now;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}


const SPECIAL_TILES = {
  EXPLOSIVE: "explosive",
  MAJOR: "major",
  UNSTABLE: "unstable",
  SHARD: "shard",
  SEALED_SKULL_POUCH: "sealed-skull-pouch"
};

function injectSpecialTileBadgeOverrides() {
  if (document.getElementById("specialTileBadgeOverrides")) return;

  const style = document.createElement("style");
  style.id = "specialTileBadgeOverrides";
  style.textContent = `
    .tile.special-explosive::after {
      content: "✦" !important;
      color: #120b05 !important;
      background: linear-gradient(180deg, #fff1ae, #f7c86a) !important;
      box-shadow: 0 0 14px rgba(0, 0, 0, 0.55) !important;
    }

    .tile.special-unstable::after {
      content: "!" !important;
      color: #fff1ae !important;
      background: linear-gradient(180deg, #7a3cff, #1b102e) !important;
      box-shadow:
        0 0 14px rgba(122, 60, 255, 0.7),
        0 0 24px rgba(255, 100, 100, 0.35) !important;
    }
  `;
  document.head.appendChild(style);
}

const SEALED_SKULL_POUCH_TILE_TYPE = "sealed_skull_pouch";
const SEALED_SKULL_POUCH_SPAWN_CHANCE = 0.035;
const SEALED_SKULL_POUCH_OBTAINED_MESSAGE = "Bourse-crâne scellée obtenue";
const SEALED_SKULL_POUCH_REWARD_POPIN_MS = 4600;
const SPECIAL_UNSTABLE_CHANCE = 0.045;
const SEALED_SKULL_POUCH_LINE_TYPES = new Set(["fire", "water", "nature", "electric", "gold"]);

function isSealedPouchLineTile(tile) {
  if (!tile || tile.special === SPECIAL_TILES.SEALED_SKULL_POUCH) return false;
  return SEALED_SKULL_POUCH_LINE_TYPES.has(tile.type);
}


function createTile(type, special = null) {
  return {
    id: uid(),
    type,
    special,
    unstableAge: special === SPECIAL_TILES.UNSTABLE ? 0 : null,
    justSpawned: false,
    pulse: false,
    removing: false
  };
}

function createSealedSkullPouchTile() {
  const tile = createTile(SEALED_SKULL_POUCH_TILE_TYPE, SPECIAL_TILES.SEALED_SKULL_POUCH);
  tile.unstableAge = null;
  return tile;
}

function shouldSpawnSealedSkullPouch(options = {}) {
  return Boolean(
    options.allowSealedSkullPouch &&
    state.currentLevel &&
    !state.sealedSkullPouchSpawned &&
    !state.sealedSkullPouchObtained &&
    Math.random() < SEALED_SKULL_POUCH_SPAWN_CHANCE
  );
}

function randomTile(options = {}) {
  if (shouldSpawnSealedSkullPouch(options)) {
    state.sealedSkullPouchSpawned = true;
    return createSealedSkullPouchTile();
  }

  const type = TILE_TYPES[rand(TILE_TYPES.length)].key;
  const tile = createTile(type);

  if (options.allowUnstable && Math.random() < SPECIAL_UNSTABLE_CHANCE) {
    tile.special = SPECIAL_TILES.UNSTABLE;
    tile.unstableAge = 0;
  }

  return tile;
}

function closeSealedSkullPouchRewardPopin() {
  const overlay = document.getElementById("sealedSkullPouchRewardPopin");
  if (!overlay) return;
  clearMobilePopinTimer?.(overlay);

  overlay.classList.add("closing");
  window.setTimeout(() => overlay.remove(), 260);
}

function showSealedSkullPouchRewardPopin() {
  document.getElementById("sealedSkullPouchRewardPopin")?.remove();

  const label = currentLanguage === "fr" ? "Bourse-crâne scellée" : "Sealed Skull Pouch";
  const title = currentLanguage === "fr" ? "Jackpot runique !" : "Runic Jackpot!";
  const subtitle = currentLanguage === "fr"
    ? "Tu as obtenu"
    : "You obtained";
  const body = currentLanguage === "fr"
    ? "La récompense a été ajoutée à ton inventaire."
    : "The reward has been added to your inventory.";
  const closeLabel = currentLanguage === "fr" ? "Continuer" : "Continue";

  const overlay = document.createElement("div");
  overlay.id = "sealedSkullPouchRewardPopin";
  overlay.className = "sealed-pouch-popin-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "sealedPouchPopinTitle");

  overlay.innerHTML = `
    <div class="sealed-pouch-popin-card" role="document">
      <div class="sealed-pouch-casino-lights" aria-hidden="true"></div>
      <div class="sealed-pouch-popin-sparkles" aria-hidden="true">✦ ✧ ✦</div>
      <div class="sealed-pouch-popin-jackpot" id="sealedPouchPopinTitle">${title}</div>
      <div class="sealed-pouch-popin-icon-wrap">
        <img src="${LOOTBOX_ITEM_BASE.icon}" alt="${label}" class="sealed-pouch-popin-icon">
      </div>
      <p class="sealed-pouch-popin-subtitle">${subtitle}</p>
      <h3>${label}</h3>
      <p class="sealed-pouch-popin-body">${body}</p>
      <button type="button" class="sealed-pouch-popin-btn">${closeLabel}</button>
    </div>
  `;

  document.body.appendChild(overlay);
  armMobilePopinAutoClose?.(overlay);

  const closeBtn = overlay.querySelector(".sealed-pouch-popin-btn");
  closeBtn?.addEventListener("click", closeSealedSkullPouchRewardPopin);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeSealedSkullPouchRewardPopin();
  });

  playSfx(880, 0.12, "triangle");
  window.setTimeout(() => playSfx(1320, 0.09, "triangle"), 120);
  window.setTimeout(() => playSfx(1760, 0.08, "sine"), 260);

  window.clearTimeout(state.sealedSkullPouchPopinTimer);
  state.sealedSkullPouchPopinTimer = window.setTimeout(
    closeSealedSkullPouchRewardPopin,
    SEALED_SKULL_POUCH_REWARD_POPIN_MS
  );
}
function createActor(template, isPlayer = true) {
  return shallowCloneActor(template, isPlayer);
}

function createBoard() {
  let board;
  do {
    board = Array.from({ length: SIZE }, () =>
      Array.from({ length: SIZE }, () => randomTile({ allowUnstable: false })),
    );
    clearImmediateMatches(board);
  } while (!hasPossibleMove(board));
  return board;
}

function clearImmediateMatches(board) {
  let changed = true;
  while (changed) {
    changed = false;
    const matches = findMatches(board);
    if (matches.length) {
      dedupeCells(matches.flat()).forEach(
        ({ r, c }) => (board[r][c] = randomTile({ allowUnstable: false })),
      );
      changed = true;
    }
  }
}

function hasPossibleMove(board) {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      for (const [dr, dc] of [
        [1, 0],
        [0, 1],
      ]) {
        const nr = r + dr,
          nc = c + dc;
        if (nr >= SIZE || nc >= SIZE) continue;
        swap(board, { r, c }, { r: nr, c: nc });
        const ok = findMatches(board).length > 0;
        swap(board, { r, c }, { r: nr, c: nc });
        if (ok) return true;
      }
  return false;
}

function findMatches(board) {
  const groups = [];
  const seenGroups = new Set();
  const push = (g) => {
    if (!Array.isArray(g) || g.length < 3) return;
    const key = g.map(({ r, c }) => cellKey(r, c)).join("|");
    if (seenGroups.has(key)) return;
    seenGroups.add(key);
    groups.push(g);
  };

  const isSealedPouch = (tile) => tile?.special === SPECIAL_TILES.SEALED_SKULL_POUCH;

  for (let r = 0; r < SIZE; r++) {
    let run = [{ r, c: 0 }];
    for (let c = 1; c < SIZE; c++) {
      const current = board[r][c];
      const previous = board[r][c - 1];
      if (!isSealedPouch(current) && !isSealedPouch(previous) && current?.type === previous?.type) run.push({ r, c });
      else {
        push(run);
        run = [{ r, c }];
      }
    }
    push(run);
  }

  for (let c = 0; c < SIZE; c++) {
    let run = [{ r: 0, c }];
    for (let r = 1; r < SIZE; r++) {
      const current = board[r][c];
      const previous = board[r - 1][c];
      if (!isSealedPouch(current) && !isSealedPouch(previous) && current?.type === previous?.type) run.push({ r, c });
      else {
        push(run);
        run = [{ r, c }];
      }
    }
    push(run);
  }

  const collectPouchLine = (r, c, dr, dc, type) => {
    const cells = [{ r, c }];

    let nr = r - dr;
    let nc = c - dc;
    while (isInsideBoard(nr, nc) && board[nr][nc]?.type === type && !isSealedPouch(board[nr][nc]) && isSealedPouchLineTile(board[nr][nc])) {
      cells.unshift({ r: nr, c: nc });
      nr -= dr;
      nc -= dc;
    }

    nr = r + dr;
    nc = c + dc;
    while (isInsideBoard(nr, nc) && board[nr][nc]?.type === type && !isSealedPouch(board[nr][nc]) && isSealedPouchLineTile(board[nr][nc])) {
      cells.push({ r: nr, c: nc });
      nr += dr;
      nc += dc;
    }

    return cells;
  };

  const directions = [
    [0, 1],
    [1, 0]
  ];

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (!isSealedPouch(board[r][c])) continue;

      directions.forEach(([dr, dc]) => {
        const candidateTypes = new Set();
        [[r - dr, c - dc], [r + dr, c + dc]].forEach(([nr, nc]) => {
          const tile = isInsideBoard(nr, nc) ? board[nr][nc] : null;
          if (tile && !isSealedPouch(tile) && isSealedPouchLineTile(tile)) {
            candidateTypes.add(tile.type);
          }
        });

        candidateTypes.forEach((type) => {
          const group = collectPouchLine(r, c, dr, dc, type);
          if (group.length >= 4) push(group);
        });
      });
    }
  }

  return groups;
}
//stun
function handleStun(actor) {
  if (!actor?.statuses) return false;

  const stun = actor.statuses.find((s) => s.type === "stun");
if (!stun) {
return false;
  }

  stun.turns = Math.max(0, (stun.turns || 0) - 1);
  applyStormSavantStunManaLoss(actor);

  actor.statuses = actor.statuses.filter((s) => {
    return s.type !== "stun" || (s.turns || 0) > 0;
  });
updateHud();

  return true;
}

function getPassiveValueCapped(key) {
  const value = getPassiveValue(key);
  if (key === "skull_bonus_flat") {
    return Math.min(value, 5);
  }
  return value;
}

//Compétence Eaux corrompues

async function castCorruptedWaters(s, caster, target) {
  const eligible = [];

  for (let r = 0; r < SIZE; r++) {
    for (let col = 0; col < SIZE; col++) {
      const tile = s.board[r][col];
      if (tile.type === "water") {
        eligible.push({ r, c: col });
      }
    }
  }

  for (let i = eligible.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
  }

  const picked = eligible.slice(0, 8);
  const pool = ["fire", "nature", "electric"];

  picked.forEach(({ r, c }) => {
    const newType = pool[Math.floor(Math.random() * pool.length)];
    s.board[r][c].type = newType;
    s.board[r][c].pulse = true;
  });

  scheduleRenderBoard();
  await pulseTransforms();
  updateHud();

  addLog(
    {
      fr: `${localized(caster.name)} corrompt ${picked.length} gemmes d'eau en feu, nature et électrique.`,
      en: `${localized(caster.name)} corrupts ${picked.length} water gems into fire, nature, and electric gems.`
    },
    caster.isPlayer ? "player" : "enemy",
  );
}

//Compétence transmute

async function castTransmute(s, caster, target) {
  const eligible = [];
  for (let r = 0; r < SIZE; r++) {
    for (let col = 0; col < SIZE; col++) {
      const tile = s.board[r][col];
      if (tile.type !== "water") {
        eligible.push({ r, c: col });
      }
    }
  }

  for (let i = eligible.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
  }

  const picked = eligible.slice(0, 8);
  picked.forEach(({ r, c }) => {
    s.board[r][c].type = "water";
    s.board[r][c].pulse = true;
  });

  scheduleRenderBoard();
  await pulseTransforms();
  addStatus(target, "stun", 1, 0);
  updateHud();
  addLog(
    {
      fr: `${localized(caster.name)} transforme ${picked.length} éléments en eau et étourdit ${localized(target.name)} 3 tours.`,
      en: `${localized(caster.name)} transforms ${picked.length} elements into water and stuns ${localized(target.name)} for 3 turns.`
    },
    "player",
  );
}

//Compétence Taxe occulte

function castOccultTax(s, caster, target) {
  let steal = 8;
  let stolen = 0;

  ["fire", "water", "nature", "electric"].forEach((type) => {
    if (steal <= 0) return;
    const take = Math.min(steal, target.mana[type] || 0);
    target.mana[type] -= take;
    stolen += take;
    steal -= take;
  });

  const goldGain = Math.floor(stolen / 2);
  if (goldGain > 0) addGold(goldGain);

  updateHud();
  addLog(
    {
      fr: `${localized(caster.name)} vole ${stolen} mana à ${localized(target.name)} et gagne ${goldGain} or.`,
      en: `${localized(caster.name)} steals ${stolen} mana from ${localized(target.name)} and gains ${goldGain} gold.`
    },
    "player",
  );
}

function dedupeCells(cells) {
  const seen = new Set();
  return cells.filter((cell) => {
    const k = `${cell.r},${cell.c}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function swap(board, a, b) {
  [board[a.r][a.c], board[b.r][b.c]] = [board[b.r][b.c], board[a.r][a.c]];
}

function heroStarterSkillsMarkup(hero) {
  ensureHeroSkillIds(hero);
  const starterSkills = (hero.skills || []).slice(0, 3);

  if (!starterSkills.length) return "";

  const title = currentLanguage === "fr" ? "Compétences de départ" : "Starting skills";
  const compactHint = currentLanguage === "fr"
    ? "Touchez ou survolez pour voir les détails."
    : "Tap or hover to see details.";

  return `
    <div class="hero-starter-skills" aria-label="${title}" data-compact-hint="${compactHint}">
      ${starterSkills.map((skill) => {
        const skillName = localized(skill.name) || t("unknown");
        const skillDesc = localized(skill.desc) || t("noDescriptionAvailable");
        return `
        <section class="skills-passive-card hero-passive-card hero-skill-preview-card hero-passive-premium" tabindex="0" role="button" aria-label="${skillName}: ${skillDesc}">
          ${skillImageMarkup(skill, "skills-passive-icon")}
          <div class="hero-skill-inline-info">
            <strong>${skillName}</strong>
            <p>${skillDesc}</p>
          </div>
          <div class="hero-skill-popin" role="tooltip">
            <strong>${skillName}</strong>
            <p>${skillDesc}</p>
          </div>
        </section>`;
      }).join("")}
    </div>
  `;
}

function renderHeroCards(options = {}) {
  if (!els.heroCards) return;
  const animateCards = options.animate !== false;
  const header = document.querySelector("#characterScreen .hero-selection-header");
  let tracker = document.getElementById("trueEndTrackerDynamic");

  if (!tracker) {
    tracker = document.createElement("div");
    tracker.id = "trueEndTrackerDynamic";
    tracker.className = "true-end-tracker hero-selection-progress";
  }

  tracker.innerHTML = `
    <span>${t("truthFragments")}</span>
    <strong>${getTrueEndCount()}/6</strong>
  `;

  // Garde le compteur dans le header, en haut à droite.
  if (header && tracker.parentElement !== header) {
    header.appendChild(tracker);
  }

  const visibleHeroes = HEROES;
  const unlockedHeroes = visibleHeroes.filter((hero) => !isHeroLockedForTrueEnd(hero.id));

  if (
    !state.selectedHeroId ||
    !visibleHeroes.some((hero) => hero.id === state.selectedHeroId) ||
    isHeroLockedForTrueEnd(state.selectedHeroId)
  ) {
    state.selectedHeroId = unlockedHeroes[0]?.id || null;
  }

  const selectedHeroLocked = !!state.selectedHeroId && isHeroLockedForTrueEnd(state.selectedHeroId);
  const selectedIndex = Math.max(0, visibleHeroes.findIndex((hero) => hero.id === state.selectedHeroId));
  const canMove = visibleHeroes.length > 1;

  els.heroCards.innerHTML = "";
  els.heroCards.classList.add("hero-carousel");
  els.heroCards.setAttribute("role", "region");
  els.heroCards.setAttribute(
    "aria-label",
    currentLanguage === "fr" ? "Carrousel de sélection des héros" : "Hero selection carousel",
  );

  const elementLabel = (type) => t(type) || type;

  const goToHero = (nextIndex, playSound = true) => {
    if (!visibleHeroes.length) return;

    let normalized = (nextIndex + visibleHeroes.length) % visibleHeroes.length;
    const startIndex = normalized;

    // Évite de bloquer le joueur sur une carte verrouillée : on avance jusqu'au prochain héros disponible.
    while (isHeroLockedForTrueEnd(visibleHeroes[normalized].id)) {
      normalized = (normalized + (nextIndex >= selectedIndex ? 1 : -1) + visibleHeroes.length) % visibleHeroes.length;
      if (normalized === startIndex) return;
    }

    const nextHero = visibleHeroes[normalized];
    if (!nextHero || state.selectedHeroId === nextHero.id) return;

    if (playSound) playSfxFile(SFX_FILES.button, 1);
    state.selectedHeroId = nextHero.id;
    renderHeroCards({ animate: false });
  };

  const goPrevious = () => goToHero(selectedIndex - 1);
  const goNext = () => goToHero(selectedIndex + 1);

  const previousButton = document.createElement("button");
  previousButton.type = "button";
  previousButton.className = "hero-carousel-nav hero-carousel-prev";
  previousButton.innerHTML = "‹";
  previousButton.disabled = !canMove;
  previousButton.setAttribute("aria-label", currentLanguage === "fr" ? "Héros précédent" : "Previous hero");
  previousButton.onclick = goPrevious;

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "hero-carousel-nav hero-carousel-next";
  nextButton.innerHTML = "›";
  nextButton.disabled = !canMove;
  nextButton.setAttribute("aria-label", currentLanguage === "fr" ? "Héros suivant" : "Next hero");
  nextButton.onclick = goNext;

  const deck = document.createElement("div");
  deck.className = "hero-carousel-deck";
  deck.tabIndex = 0;
  deck.setAttribute("aria-live", "polite");
  deck.setAttribute(
    "aria-label",
    currentLanguage === "fr"
      ? "Fais glisser à gauche ou à droite pour changer de héros"
      : "Swipe left or right to change hero",
  );

  const hint = document.createElement("p");
  hint.className = "hero-carousel-hint";
  hint.textContent = currentLanguage === "fr"
    ? "Glisse à gauche ou à droite pour choisir ton héros."
    : "Swipe left or right to choose your hero.";

  visibleHeroes.forEach((hero, index) => {
    const locked = isHeroLockedForTrueEnd(hero.id);
    const isSelected = hero.id === state.selectedHeroId;
    const img = getActorImage(hero);
    let offset = index - selectedIndex;

    if (offset > visibleHeroes.length / 2) offset -= visibleHeroes.length;
    if (offset < -visibleHeroes.length / 2) offset += visibleHeroes.length;

    const absOffset = Math.abs(offset);
    const isNear = absOffset <= 2;

    const card = document.createElement("div");
    card.className =
      "hero-card hero-card-premium hero-carousel-card" +
      (isSelected ? " selected" : "") +
      (locked ? " locked-true-end" : "") +
      (!isNear ? " hero-carousel-card-hidden" : "");
    card.dataset.heroId = hero.id;
    card.dataset.offset = String(Math.max(-2, Math.min(2, offset)));
    card.style.setProperty("--hero-card-offset", String(Math.max(-2, Math.min(2, offset))));
    card.style.setProperty("--hero-card-abs-offset", String(Math.min(2, absOffset)));
    card.style.setProperty("--hero-card-z", String(20 - Math.min(10, absOffset)));

    if (animateCards) {
      card.style.setProperty("--hero-card-delay", `${index * 70}ms`);
    } else {
      card.classList.add("no-enter-animation");
      card.style.setProperty("--hero-card-delay", "0ms");
    }

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", locked ? "-1" : isSelected ? "0" : "-1");
    card.setAttribute("aria-pressed", isSelected ? "true" : "false");
    card.setAttribute("aria-hidden", isNear ? "false" : "true");

    card.innerHTML = `
      <div class="hero-card-media">
        ${img ? `<img class="hero-card-img" src="${img}" alt="${localized(hero.name)}">` : ""}
        <span class="hero-card-class">${elementLabel(hero.attackElement)}</span>
        ${isSelected ? `<span class="hero-selected-ribbon">✓</span>` : ""}
      </div>

      <div class="hero-card-body">
        <div class="hero-card-title-row">
          <div>
            <span class="hero-card-kicker">${currentLanguage === "fr" ? "Héros jouable" : "Playable hero"}</span>
            <h3>${localized(hero.name)}</h3>
          </div>
          <span class="hero-hp-pill">${t("hp")} ${hero.maxHp}</span>
        </div>

        <p class="hero-card-flavor">
          ${localized(hero.flavor) || t("noDescriptionAvailable")}
        </p>

        <div class="hero-stat-strip" aria-label="${currentLanguage === "fr" ? "Profil élémentaire" : "Element profile"}">
          <span>${t("attack")}: ${runeIcon(hero.attackElement)}</span>
          <span>${t("weakTo")}: ${runeIcon(hero.weakTo)}</span>
        </div>

        <div class="hero-mobile-kit-grid">
          ${heroStarterSkillsMarkup(hero)}

          <section class="skills-passive-card hero-passive-card hero-passive-premium" aria-label="${t("skillsPassiveTitle")}">
            <img src="${getHeroPassiveIcon(hero)}" alt="" class="skills-passive-icon">
            <div>
              <h3>${t("skillsPassiveTitle")}</h3>
              <strong>${localized(hero.passiveName) || t("skillsPassiveFallback")}</strong>
              <p>${localized(hero.passive) || t("skillsPassiveFallback")}</p>
            </div>
          </section>
        </div>

        <div class="tags hero-tags-premium">${(hero.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      </div>

      ${locked ? `<div class="hero-lock-overlay"><strong>🔒</strong><span>${currentLanguage === "fr" ? "Fragment requis" : "Fragment required"}</span></div>` : ""}
    `;

    const selectHero = () => {
      if (locked) return;
      if (isSelected) return;
      goToHero(index);
    };

    card.onclick = selectHero;
    card.onkeydown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectHero();
      }
    };

    card.querySelectorAll(".hero-skill-preview-card").forEach((skillCard) => {
      const closeOtherSkillPopins = () => {
        card.querySelectorAll(".hero-skill-preview-card.is-popin-open").forEach((openCard) => {
          if (openCard !== skillCard) openCard.classList.remove("is-popin-open");
        });
      };

      skillCard.addEventListener("click", (event) => {
        event.stopPropagation();
        closeOtherSkillPopins();
        skillCard.classList.toggle("is-popin-open");
      });

      skillCard.addEventListener("pointerdown", (event) => {
        event.stopPropagation();
      });

      skillCard.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          closeOtherSkillPopins();
          skillCard.classList.toggle("is-popin-open");
        }
        if (event.key === "Escape") {
          skillCard.classList.remove("is-popin-open");
        }
      });
    });

    deck.appendChild(card);
  });

  let dragStartX = 0;
  let dragStartY = 0;
  let isDragging = false;

  const onPointerDown = (event) => {
    isDragging = true;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    deck.classList.add("is-dragging");
  };

  const onPointerUp = (event) => {
    if (!isDragging) return;
    isDragging = false;
    deck.classList.remove("is-dragging");

    const deltaX = event.clientX - dragStartX;
    const deltaY = event.clientY - dragStartY;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) return;

    if (deltaX < 0) goNext();
    else goPrevious();
  };

  deck.addEventListener("pointerdown", onPointerDown);
  deck.addEventListener("pointerup", onPointerUp);
  deck.addEventListener("pointercancel", () => {
    isDragging = false;
    deck.classList.remove("is-dragging");
  });
  deck.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  });

  if (els.confirmCharacterBtn) {
    const canConfirmHero = !!state.selectedHeroId && !selectedHeroLocked;
    els.confirmCharacterBtn.disabled = !canConfirmHero;
    els.confirmCharacterBtn.setAttribute("aria-disabled", canConfirmHero ? "false" : "true");
    els.confirmCharacterBtn.title = canConfirmHero
      ? ""
      : (currentLanguage === "fr" ? "Choisis un héros déverrouillé." : "Choose an unlocked hero.");
  }

  els.heroCards.appendChild(previousButton);
  els.heroCards.appendChild(deck);
  els.heroCards.appendChild(nextButton);
  els.heroCards.appendChild(hint);
}

function renderLevelMap() {
  if (!state.save) return;
  els.levelList.innerHTML = "";

  LEVELS.forEach((level) => {
    // ← NOUVEAU : cache N9 si N8 pas terminé
    const level8Cleared = state.save?.completedLevels?.includes(8);
    const hideLevel9 = level.id === 9 && !level8Cleared;
    if (hideLevel9) return; // Skip N9

    const unlockedBase = !!state.save && level.id <= state.save.unlockedLevel;
    const hiddenLocked = level.hidden && !state.save?.trueEndUnlocked;
    const unlocked = unlockedBase && !hiddenLocked;
    const cleared = state.save?.completedLevels?.includes(level.id);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "level-card" + (cleared ? " cleared" : "") + (unlocked ? "" : " locked");
    btn.disabled = !unlocked;
    btn.id = `level-${level.id}`;

    if (level.hidden) {
      btn.classList.add("hidden-level");
    }

    const desktopLevelBackgroundImage = level.cardBg;
    const mobileLevelBackgroundImage = level.enemyPortrait || level.cardBg;

    if (desktopLevelBackgroundImage) {
      btn.style.backgroundImage = `
        linear-gradient(180deg, rgba(8,12,20,.32), rgba(8,12,20,.88)),
        url("${desktopLevelBackgroundImage}")
      `;
      btn.style.backgroundSize = "cover";
      btn.style.backgroundPosition = level.cardFocus || "center center";
      btn.style.backgroundRepeat = "no-repeat";
    }

    if (mobileLevelBackgroundImage) {
      btn.style.setProperty("--mobile-level-bg", `url("${mobileLevelBackgroundImage}")`);
    }

    btn.innerHTML = `
      <div class="level-card-media">
        ${level.enemyPortrait ? `<img class="level-enemy-portrait ${level.hidden ? "fogged-portrait" : ""}" src="${level.enemyPortrait}" alt="${localized(level.enemy.name)}">` : ""}
      </div>
      <div class="level-card-content">
        <div class="level-card-copy">
          <span class="level-kicker">${currentLanguage === "fr" ? `Niveau ${level.id}` : `Level ${level.id}`}</span>
          <strong class="level-card-title">${localized(level.name)}</strong>
          <div class="level-meta level-difficulty">${localized(level.difficulty)}</div>
          <div class="level-meta level-enemy-name">${localized(level.enemy.name)}</div>
        </div>
        <span class="level-status-pill">${cleared ? (currentLanguage === "fr" ? "Terminé" : "Cleared") : unlocked ? (currentLanguage === "fr" ? "Explorer" : "Explore") : (currentLanguage === "fr" ? "Verrouillé" : "Locked")}</span>
        <span class="level-card-arrow">${cleared ? "✓" : unlocked ? "▶" : "✦"}</span>
      </div>
    `;

    // VOILE NIVEAU 9 APRÈS innerHTML
    if (level.id === 9) {
      const isFogged = shouldFogLevel9BossSecret();
      const enemyPortrait = btn.querySelector(".level-enemy-portrait");
      if (enemyPortrait) {
        enemyPortrait.classList.toggle("fogged-portrait", isFogged);
      }
      btn.classList.toggle("fogged-level", isFogged);
    }

    btn.onclick = () => {
  playSfxFile(SFX_FILES.button, 1);
  openLevelConfirm(level.id);
};

els.levelList.appendChild(btn);
  });

  updateSaveSummary();
}

function applyEnemyColor() {
  const gameScreen = document.getElementById("gameScreen");

  const levelId = state.currentLevel?.id; // adapte si besoin

  let color = "#ff6464"; // fallback

  switch (levelId) {
    case 1: color = "#ff6b4a"; break;
    case 2: color = "#5edc87"; break;
    case 3: color = "#ffe066"; break;
    case 4: color = "#ff8a3d"; break;
    case 5: color = "#a67cff"; break;
    case 6: color = "#ff5e9c"; break;
    case 7: color = "#6bd6ff"; break;
    case 8: color = "#ffd86b"; break;
    case 9: color = "#7a3cff"; break;
  }

  gameScreen.style.setProperty("--enemy-color", color);
}

function updateSaveSummary() {
  if (!state.save) return;

  const hero = HEROES.find((h) => h.id === state.save.heroId);
  if (!hero) return;

  const trueEndCount = getTrueEndCount();
  normalizePlayerProgress();

  els.saveSummary.innerHTML =
  currentLanguage === "fr"
    ? `Les niveaux sont rangés par difficulté et se débloquent dans l’ordre après chaque victoire.<br>
       Fragments de vérité : ${trueEndCount}/6.`
    : `Levels are ordered by difficulty and unlock progressively after each victory.<br>
       Fragments of Truth: ${trueEndCount}/6.`;

  els.saveSlotBadge.textContent =
  currentLanguage === "fr"
    ? `Slot : ${state.activeSlot}`
    : `Slot: ${state.activeSlot}`;

els.saveHeroBadge.textContent =
  currentLanguage === "fr"
    ? `Héros : ${localized(hero.name)}`
    : `Hero: ${localized(hero.name)}`;

if (els.saveGoldBadge) {
  els.saveGoldBadge.textContent =
    currentLanguage === "fr"
      ? `Or : ${state.save.gold}`
      : `Gold: ${state.save.gold}`;
}

if (els.saveItemsBadge) {
  els.saveItemsBadge.textContent =
    currentLanguage === "fr"
      ? `Objets ${inventoryCount()} · Niv. ${state.save.playerLevel} · PC ${state.save.skillPoints}`
      : `Items ${inventoryCount()} · Lvl. ${state.save.playerLevel} · SP ${state.save.skillPoints}`;
}
  }


// =========================
// Tutoriel première partie
// =========================
const TUTORIAL_LEVEL = {
  id: 0,
  tutorial: true,
  name: { fr: "Épreuve du Porte-Rune", en: "Rune-Bearer Trial" },
  difficulty: { fr: "Tutoriel", en: "Tutorial" },
  boardBg: "/wp-content/themes/astreon-theme/game/img/map/tutorial_arena.webp", // zone prévue : ajoute l'image plus tard
  enemyPortrait: "/wp-content/themes/astreon-theme/game/img/enemies/tutorial_sentinel.webp", // boss tuto prévu : ajoute l'image plus tard
  enemy: {
    name: { fr: "Sentinelle d'entraînement", en: "Training Sentinel" },
    maxHp: 90,
    affinities: { fire: 1, water: 1, nature: 1, electric: 1 },
    attackElement: "fire",
    weakTo: "water",
    ai: "tutorial",
    skills: []
  }
};

const tutorialState = {
  overlay: null,
  index: 0,
  steps: [],
  expectedMove: null,
  expectedSkillId: null,
  expectedItemSlot: null,
  skillJustUsed: false,
  itemJustUsed: false,
  mode: null
};

function ensureTutorialFlags(save = state.save) {
  if (!save) return;
  if (typeof save.tutorialBattleCompleted !== "boolean") save.tutorialBattleCompleted = false;
  if (typeof save.mapTutorialCompleted !== "boolean") save.mapTutorialCompleted = false;
}

function shouldRunFirstBattleTutorial() {
  ensureTutorialFlags();
  return !!state.save && !state.save.tutorialBattleCompleted && !pendingReturnToCharacter;
}

function shouldRunMapTutorial() {
  ensureTutorialFlags();
  return !!state.save && state.save.tutorialBattleCompleted && !state.save.mapTutorialCompleted && !pendingReturnToCharacter;
}

function tutorialText(fr, en) {
  return currentLanguage === "fr" ? fr : en;
}

function ensureTutorialOverlayStyles() {
  if (document.getElementById("firstRunTutorialOverlayStyles")) return;
  const style = document.createElement("style");
  style.id = "firstRunTutorialOverlayStyles";
  style.textContent = `
    #firstRunTutorialOverlay { position: fixed; inset: 0; z-index: 99999; pointer-events: auto; isolation: isolate; }
    #firstRunTutorialOverlay.hidden { display: none !important; }
    #firstRunTutorialOverlay .tutorial-dim { position: fixed; inset: 0; background: rgba(0,0,0,.82); z-index: 999998 !important; }
    #firstRunTutorialOverlay.tutorial-has-target .tutorial-dim { background: rgba(0,0,0,.82); }
    #firstRunTutorialOverlay .tutorial-focus { position: fixed !important; z-index: 1000000 !important; border: 4px solid rgba(247,200,106,.98) !important; border-radius: 22px !important; box-shadow: 0 0 0 9999px rgba(0,0,0,.35),0 0 28px rgba(247,200,106,.55),inset 0 0 24px rgba(114,236,255,.12) !important; pointer-events: none !important; opacity: 1 !important; visibility: visible !important; display: block !important; }
    #firstRunTutorialOverlay .tutorial-arrow { position: fixed !important; z-index: 1000001 !important; width: 0 !important; height: 0 !important; transform: translate(-50%, -100%) !important; border-left: 18px solid transparent !important; border-right: 18px solid transparent !important; border-top: 28px solid #f7c86a !important; filter: drop-shadow(0 0 18px rgba(247,200,106,.72)) !important; pointer-events: none !important; opacity: 1 !important; visibility: visible !important; display: block !important; }
    #firstRunTutorialOverlay .tutorial-pop { position: fixed !important; z-index: 1000002 !important; width: min(460px, calc(100vw - 32px)) !important; min-height: 140px !important; max-height: min(70vh, 460px) !important; overflow: auto !important; padding: 22px !important; border: 2px solid rgba(247,200,106,.95) !important; border-radius: 24px !important; background: #101726 !important; box-shadow: 0 26px 90px rgba(0,0,0,.92), 0 0 0 2px rgba(247,200,106,.25), 0 0 38px rgba(247,200,106,.28) !important; color: #f5f7ff !important; pointer-events: auto !important; opacity: 1 !important; visibility: visible !important; display: block !important; }
    #firstRunTutorialOverlay .tutorial-kicker { margin: 0 0 6px; color: #72ecff; font-size: .78rem; font-weight: 900; letter-spacing: .16em; text-transform: uppercase; }
    #firstRunTutorialOverlay .tutorial-title { margin: 0 0 12px; color: #f7c86a; font-family: Cinzel, serif; font-size: clamp(1.25rem, 3vw, 1.8rem); }
    #firstRunTutorialOverlay .tutorial-body { color: #f5f7ff; line-height: 1.55; font-weight: 600; }
    #firstRunTutorialOverlay .tutorial-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; flex-wrap: wrap; }
    #firstRunTutorialOverlay .tutorial-actions button { pointer-events: auto; }
  `;
  document.head.appendChild(style);
}

function ensureTutorialDebugBanner() {
  let banner = document.getElementById("tutorialDebugBanner");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "tutorialDebugBanner";
    banner.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:2147483647;background:#111827;color:#fff;border:2px solid #f7c86a;border-radius:16px;padding:14px 16px;max-width:440px;width:min(440px,calc(100vw - 32px));font:600 14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.55);pointer-events:auto;";
    document.body.appendChild(banner);
  }
  return banner;
}

function getTutorialOverlayMarkup() {
  return `
      <div class="tutorial-dim"></div>
      <div class="tutorial-focus" aria-hidden="true"></div>
      <div class="tutorial-arrow" aria-hidden="true"></div>
      <section class="tutorial-pop" role="dialog" aria-live="polite" aria-modal="false">
        <p class="tutorial-kicker"></p>
        <h2 class="tutorial-title"></h2>
        <div class="tutorial-body"></div>
        <div class="tutorial-actions">
          <button type="button" class="tutorial-skip"></button>
          <button type="button" class="tutorial-next primary"></button>
        </div>
      </section>
    `;
}

function normalizeTutorialTargets() {
  const headerInner = document.querySelector(".site-header .header-inner");
  const topActions = headerInner?.querySelector(".top-actions");
  const goldCounter = document.getElementById("goldCounter");
  if (topActions && goldCounter && !topActions.contains(goldCounter)) {
    topActions.insertBefore(goldCounter, topActions.firstChild);
  }
}

function resolveTutorialTargetSelector(selector) {
  const fallbacks = {
    ".combat-card.player": ["#gameScreen .combat-card.player", ".combat-card.player"],
    ".combat-card.enemy": ["#gameScreen .combat-card.enemy", ".combat-card.enemy", ".combat-card.enemy.enemy-themed"],
    "#turnBanner": [".turn-hud", "#turnBanner"],
    "#logBattle": ["#logBattle"],
    "#levelList": ["#levelList"],
    "#shopBtn": [".site-header .header-inner #shopBtn", "#shopBtn"],
    "#equipmentBtn": [".site-header .header-inner #equipmentBtn", "#equipmentBtn"],
    "#skillsBtn": [".site-header .header-inner #skillsBtn", "#skillsBtn"],
    "#guideBtn": [".site-header .header-inner #guideBtn", ".site-header .header-inner #helpBtn", "#guideBtn", "#helpBtn", "#codexBtn", "#guidebookBtn"],
    "#topbarOptionsBtn": [".site-header .header-inner #topbarOptionsBtn", ".site-header .header-inner #optionsBtn", "#topbarOptionsBtn", "#optionsBtn"],
    "#goldDisplay": [".site-header .header-inner #goldCounter", "#goldCounter", "#goldDisplay"]
  };
  const candidates = fallbacks[selector] || [selector];
  return candidates.find((sel) => document.querySelector(sel)) || selector;
}

function ensureTutorialOverlay() {
  ensureTutorialOverlayStyles();
  let overlay = document.getElementById("firstRunTutorialOverlay");
  const overlayMarkup = getTutorialOverlayMarkup();
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "firstRunTutorialOverlay";
    overlay.className = "first-run-tutorial hidden";
    document.body.appendChild(overlay);
  }

  if (!overlay.querySelector('.tutorial-kicker') || !overlay.querySelector('.tutorial-title') || !overlay.querySelector('.tutorial-body') || !overlay.querySelector('.tutorial-skip') || !overlay.querySelector('.tutorial-next') || !overlay.querySelector('.tutorial-focus') || !overlay.querySelector('.tutorial-arrow') || !overlay.querySelector('.tutorial-pop')) {
    overlay.innerHTML = overlayMarkup;
  }

  if (!overlay.__tutorialResizeBound) {
    let _tutorialResizeTimer = null;
    window.addEventListener("resize", () => {
      if (overlay.classList.contains("hidden")) return;
      clearTimeout(_tutorialResizeTimer);
      _tutorialResizeTimer = setTimeout(() => {
        const step = (tutorialState.steps || [])[tutorialState.index] || {};
        positionTutorial(step);
      updateTutorialHeaderRing(resolveTutorialTargetSelector(step.target || ""));
        updateTutorialHeaderRing(resolveTutorialTargetSelector(step.target || ""));
      }, 120);
    }, { passive: true });
    overlay.__tutorialResizeBound = true;
  }

  tutorialState.overlay = overlay;
  syncTutorialBodyStateClasses();
  return overlay;
}

function syncTutorialBodyStateClasses() {
  const body = document.body;
  if (!body) return;
  const overlay = tutorialState.overlay || document.getElementById("firstRunTutorialOverlay");
  const visible = !!overlay && !overlay.classList.contains("hidden");
  body.classList.toggle("tutorial-overlay-visible", visible);
  body.classList.toggle("tutorial-wait-move-active", visible && overlay.classList.contains("tutorial-wait-move"));
  body.classList.toggle("tutorial-wait-skill-active", visible && overlay.classList.contains("tutorial-wait-skill"));
  body.classList.toggle("tutorial-wait-item-active", visible && overlay.classList.contains("tutorial-wait-item"));
}

function positionTutorialDebugBanner(step = {}) {
  const banner = document.getElementById("tutorialDebugBanner");
  if (!banner) return;
  const rect = getTutorialTargetRect(step.target);
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const gap = 20;
  banner.style.left = "16px";
  banner.style.right = "auto";
  banner.style.top = "auto";
  banner.style.bottom = "16px";
  if (!rect) return;
  const bw = Math.min(440, Math.max(280, banner.offsetWidth || 360));
  const bh = banner.offsetHeight || 220;
  let left = rect.left + rect.width / 2 - bw / 2;
  left = Math.max(16, Math.min(vw - bw - 16, left));
  let top = rect.bottom + gap;
  if (top + bh > vh - 16) top = Math.max(16, rect.top - bh - gap);
  if (top + bh > vh - 16) top = Math.max(16, vh - bh - 16);
  banner.style.left = `${left}px`;
  banner.style.top = `${top}px`;
  banner.style.bottom = "auto";
}

function updateTutorialDimHole(rect) {
  const dim = ensureTutorialDimLayer();
  if (!rect) {
    dim.style.clipPath = "none";
    return;
  }
  const pad = 10;
  const left = Math.max(0, rect.left - pad);
  const top = Math.max(0, rect.top - pad);
  const right = Math.min(window.innerWidth, rect.right + pad);
  const bottom = Math.min(window.innerHeight, rect.bottom + pad);
  dim.style.clipPath = `polygon(0% 0%, 0% 100%, ${left}px 100%, ${left}px ${top}px, ${right}px ${top}px, ${right}px ${bottom}px, ${left}px ${bottom}px, ${left}px 100%, 100% 100%, 100% 0%)`;
}

function ensureTutorialDimLayer() {
  let dim = document.getElementById("tutorialDimLayer");
  if (!dim) {
    dim = document.createElement("div");
    dim.id = "tutorialDimLayer";
    dim.className = "tutorial-dim-layer hidden";
    document.body.appendChild(dim);
  }
  return dim;
}

function ensureTutorialHeaderRing() {
  let ring = document.getElementById("tutorialHeaderRing");
  if (!ring) {
    ring = document.createElement("div");
    ring.id = "tutorialHeaderRing";
    ring.className = "tutorial-header-ring hidden";
    document.body.appendChild(ring);
  }
  return ring;
}

function updateTutorialHeaderRing(selector) {
  const ring = ensureTutorialHeaderRing();
  const buttonTargets = ["#shopBtn", "#equipmentBtn", "#skillsBtn", "#helpBtn", "#topbarOptionsBtn"];
  if (!selector || !buttonTargets.includes(selector)) {
    ring.classList.add("hidden");
    return;
  }
  const el = document.querySelector(selector);
  if (!el) {
    ring.classList.add("hidden");
    return;
  }
  const rect = el.getBoundingClientRect();
  ring.classList.remove("hidden");
  ring.style.left = `${Math.max(2, rect.left - 14)}px`;
  ring.style.top = `${Math.max(2, rect.top - 14)}px`;
  ring.style.width = `${rect.width + 28}px`;
  ring.style.height = `${rect.height + 28}px`;
}

function clearTutorialInlineHighlights() {
  const ring = document.getElementById("tutorialHeaderRing");
  if (ring) ring.classList.add("hidden");
  ["shopBtn","equipmentBtn","skillsBtn","helpBtn","topbarOptionsBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("tutorial-inline-highlight");
    el.style.outline = "";
    el.style.outlineOffset = "";
    el.style.boxShadow = "";
    el.style.borderRadius = "";
    el.style.position = "";
    el.style.zIndex = "";
    el.style.isolation = "";
    el.style.transform = "";
    el.style.filter = "";
    el.style.backgroundClip = "";
  });
}

function applyTutorialInlineHighlight(selector) {
  const el = selector ? document.querySelector(selector) : null;
  if (!el) return;
  el.classList.add("tutorial-inline-highlight");
  el.style.position = "relative";
  el.style.zIndex = "1000004";
  el.style.isolation = "isolate";
  el.style.outline = "4px solid #ffd76e";
  el.style.outlineOffset = "3px";
  el.style.boxShadow = "0 0 0 4px rgba(255, 215, 110, 0.95), 0 0 16px rgba(255, 215, 110, 1), 0 0 34px rgba(255, 215, 110, 0.95), inset 0 0 0 2px rgba(255,255,255,0.36)";
  el.style.borderRadius = "14px";
  el.style.transform = "translateZ(0)";
  el.style.filter = "brightness(1.08) drop-shadow(0 0 14px rgba(255, 215, 110, 1))";
  el.style.backgroundClip = "padding-box";
  el.style.webkitBoxShadow = "0 0 0 4px rgba(255, 215, 110, 0.95), 0 0 16px rgba(255, 215, 110, 1), 0 0 34px rgba(255, 215, 110, 0.95), inset 0 0 0 2px rgba(255,255,255,0.36)";
}

function syncTutorialSpotlight(step = {}) {
  const body = document.body;
  if (!body) return;
  const dimLayer = ensureTutorialDimLayer();
  dimLayer.classList.remove("hidden");
  clearTutorialInlineHighlights();
  const targetSelector = resolveTutorialTargetSelector(step.target || "");
  body.classList.remove(
    "tutorial-highlight-board",
    "tutorial-highlight-skill",
    "tutorial-highlight-item",
    "tutorial-highlight-player-card",
    "tutorial-highlight-enemy-card",
    "tutorial-highlight-turn-hud",
    "tutorial-highlight-log",
    "tutorial-highlight-level-list",
    "tutorial-highlight-gold",
    "tutorial-highlight-shop",
    "tutorial-highlight-equipment",
    "tutorial-highlight-skills",
    "tutorial-highlight-guide",
    "tutorial-highlight-options",
    "tutorial-highlight-legend"
  );
  const map = new Map([
    ["#board", "tutorial-highlight-board"],
    ["#playerPanel .skill-btn:first-child", "tutorial-highlight-skill"],
    ["#inventoryPanel .inventory-item-btn:first-child", "tutorial-highlight-item"],
    ["#gameScreen .combat-card.player", "tutorial-highlight-player-card"],
    [".combat-card.player", "tutorial-highlight-player-card"],
    ["#gameScreen .combat-card.enemy", "tutorial-highlight-enemy-card"],
    [".combat-card.enemy", "tutorial-highlight-enemy-card"],
    [".turn-hud", "tutorial-highlight-turn-hud"],
    ["#logBattle", "tutorial-highlight-log"],
    ["#levelList", "tutorial-highlight-level-list"],
    ["#goldCounter", "tutorial-highlight-gold"],
    ["#shopBtn", "tutorial-highlight-shop"],
    ["#equipmentBtn", "tutorial-highlight-equipment"],
    ["#skillsBtn", "tutorial-highlight-skills"],
    ["#helpBtn", "tutorial-highlight-guide"],
    ["#guideBtn", "tutorial-highlight-guide"],
    ["#topbarOptionsBtn", "tutorial-highlight-options"],
    ["#optionsBtn", "tutorial-highlight-options"],
    [".legend", "tutorial-highlight-legend"]
  ]);
  const cls = map.get(targetSelector);
  if (cls) body.classList.add(cls);
  if (["#shopBtn", "#equipmentBtn", "#skillsBtn", "#helpBtn", "#topbarOptionsBtn"].includes(targetSelector)) {
    applyTutorialInlineHighlight(targetSelector);
    updateTutorialHeaderRing(targetSelector);
  } else {
    updateTutorialHeaderRing("");
  }
}


function getTutorialTargetRect(selector) {
  const resolvedSelector = resolveTutorialTargetSelector(selector);
  const node = resolvedSelector ? document.querySelector(resolvedSelector) : null;
  if (!node) return null;
  const rect = node.getBoundingClientRect();
  if (!rect.width && !rect.height) return null;
  return rect;
}

function isTutorialMobileViewport() {
  return document.documentElement.classList.contains("is-smartphone")
    || document.body.classList.contains("is-smartphone")
    || (typeof isSmartphone === "function" && isSmartphone());
}

function getScrollableTutorialAncestors(node) {
  const ancestors = [];
  let current = node ? node.parentElement : null;

  while (current && current !== document.body && current !== document.documentElement) {
    const style = window.getComputedStyle(current);
    const overflowY = style.overflowY || style.overflow;
    const canScrollY = /(auto|scroll|overlay)/i.test(overflowY) && current.scrollHeight > current.clientHeight + 2;

    if (canScrollY) ancestors.push(current);
    current = current.parentElement;
  }

  return ancestors;
}

function centerTutorialNodeInScrollParent(node, parent) {
  if (!node || !parent) return false;

  const nodeRect = node.getBoundingClientRect();
  const parentRect = parent.getBoundingClientRect();
  const nodeCenter = nodeRect.top + nodeRect.height / 2;
  const parentCenter = parentRect.top + parentRect.height / 2;
  const delta = nodeCenter - parentCenter;

  if (Math.abs(delta) < 6) return false;

  try {
    parent.scrollTo({
      top: parent.scrollTop + delta,
      behavior: "smooth"
    });
  } catch (err) {
    parent.scrollTop += delta;
  }

  return true;
}

function scrollTutorialTargetIntoView(step = {}) {
  const shouldScroll = step.mobileScroll || step.mobileScrollTarget || step.tutorialScroll || step.tutorialScrollTarget;
  if (!shouldScroll) return false;

  const selector = step.tutorialScrollTarget || step.mobileScrollTarget || step.target;
  const node = selector ? document.querySelector(selector) : null;
  if (!node) return false;

  let didScroll = false;
  const scrollParents = getScrollableTutorialAncestors(node);

  scrollParents.forEach((parent) => {
    if (centerTutorialNodeInScrollParent(node, parent)) didScroll = true;
  });

  // Garde le comportement mobile existant, mais autorise aussi PC :
  // scrollIntoView aide si le panneau entier est hors champ, tandis que le
  // centrage ci-dessus règle le scroll interne du panneau gauche.
  try {
    node.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest"
    });
    didScroll = true;
  } catch (err) {
    node.scrollIntoView(true);
    didScroll = true;
  }

  return didScroll;
}

function scheduleTutorialPosition(step = {}) {
  requestAnimationFrame(() => {
    const didScroll = scrollTutorialTargetIntoView(step);
    if (didScroll) {
      window.setTimeout(() => { positionTutorial(step); updateTutorialHeaderRing(resolveTutorialTargetSelector(step.target || "")); }, 360);
      window.setTimeout(() => { positionTutorial(step); updateTutorialHeaderRing(resolveTutorialTargetSelector(step.target || "")); }, 720);
    } else {
      positionTutorial(step);
    }
  });
}

function positionTutorial(step = {}) {
  console.log("[AstreonDebug] positionTutorial", {target: step.target || null});
  let overlay = ensureTutorialOverlay();
  let focus = overlay.querySelector(".tutorial-focus");
  let arrow = overlay.querySelector(".tutorial-arrow");
  let pop = overlay.querySelector(".tutorial-pop");
  if (!focus || !arrow || !pop) {
    overlay.innerHTML = getTutorialOverlayMarkup();
    focus = overlay.querySelector(".tutorial-focus");
    arrow = overlay.querySelector(".tutorial-arrow");
    pop = overlay.querySelector(".tutorial-pop");
  }
  if (!overlay || !focus || !arrow || !pop) {
    console.warn("[Tutorial] position skipped: overlay incomplete");
    return;
  }
  const rect = getTutorialTargetRect(step.target);
  console.log("[AstreonDebug] target rect", rect);
  const margin = 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  updateTutorialHeaderRing(resolveTutorialTargetSelector(step.target || ""));
  updateTutorialDimHole(rect);
  if (rect) {
    overlay.classList.add("tutorial-has-target");
    overlay.classList.remove("tutorial-no-target");
    focus.classList.remove("hidden");
    focus.style.left = `${Math.max(8, rect.left - margin)}px`;
    focus.style.top = `${Math.max(8, rect.top - margin)}px`;
    focus.style.width = `${Math.min(vw - 16, rect.width + margin * 2)}px`;
    focus.style.height = `${Math.min(vh - 16, rect.height + margin * 2)}px`;

    arrow.classList.remove("hidden");
    arrow.style.left = `${rect.left + rect.width / 2}px`;
    arrow.style.top = `${rect.top - 18}px`;

    const popW = pop.offsetWidth || 320;
    const popH = pop.offsetHeight || 200;
    const gap = 28;

    // Espace disponible dans chaque direction
    const spaceBelow = vh - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const spaceRight = vw - rect.right - gap;
    const spaceLeft = rect.left - gap;

    let popTop, popLeft;

    // Priorité : en dessous si assez de place, sinon au dessus, sinon dans le coin opposé
    if (spaceBelow >= popH) {
      // Sous la cible
      popTop = rect.bottom + gap;
    } else if (spaceAbove >= popH) {
      // Au dessus de la cible
      popTop = rect.top - popH - gap;
      arrow.style.top = `${rect.bottom + 4}px`;
    } else {
      // Pas assez de place ni en haut ni en bas → corner le plus libre
      // Préférer le coin bas-gauche ou bas-droite selon où est la cible
      popTop = rect.top > vh * 0.5
        ? Math.max(16, rect.top - popH - gap)  // cible en bas → popup en haut
        : Math.min(vh - popH - 16, rect.bottom + gap); // cible en haut → popup en bas forcé
    }

    // Horizontal : centré sur la cible, recadré dans le viewport
    popLeft = rect.left + rect.width / 2 - popW / 2;
    popLeft = Math.max(16, Math.min(vw - popW - 16, popLeft));

    // Si la popup chevauche la cible horizontalement ET verticalement → décaler à droite ou gauche
    const popBottom = popTop + popH;
    const popRight = popLeft + popW;
    const overlapsH = popRight > rect.left - 8 && popLeft < rect.right + 8;
    const overlapsV = popBottom > rect.top - 8 && popTop < rect.bottom + 8;

    if (overlapsH && overlapsV) {
      if (spaceRight >= popW) {
        popLeft = rect.right + gap;
      } else if (spaceLeft >= popW) {
        popLeft = rect.left - popW - gap;
      } else {
        // En dernier recours : coin bas-gauche du viewport
        popLeft = 16;
        popTop = vh - popH - 16;
      }
    }

    pop.style.left = `${Math.max(16, Math.min(vw - popW - 16, popLeft))}px`;
    pop.style.top = `${Math.max(16, Math.min(vh - popH - 16, popTop))}px`;
    pop.style.transform = "";
  } else {
    overlay.classList.remove("tutorial-has-target");
    overlay.classList.add("tutorial-no-target");
    focus.classList.add("hidden");
    arrow.classList.add("hidden");
    pop.style.left = "50%";
    pop.style.top = "50%";
    pop.style.transform = "translate(-50%, -50%)";
  }
}

function showTutorialStep(index = tutorialState.index) {
  console.log("[AstreonDebug] showTutorialStep", index);
  let overlay = ensureTutorialOverlay();
  const steps = tutorialState.steps || [];
  const step = steps[index];
  if (!step) return endTutorialSequence(false);
  normalizeTutorialTargets();
  if (step && step.target) step.target = resolveTutorialTargetSelector(step.target);

  tutorialState.index = index;
  tutorialState.expectedMove = step.expectedMove || null;
  tutorialState.expectedSkillId = step.expectedSkillId || null;
  tutorialState.expectedItemSlot = Number.isInteger(step.expectedItemSlot) ? step.expectedItemSlot : null;
  tutorialState.skillJustUsed = false;
  tutorialState.itemJustUsed = false;

  if (!overlay.querySelector(".tutorial-kicker") || !overlay.querySelector(".tutorial-title") || !overlay.querySelector(".tutorial-body") || !overlay.querySelector(".tutorial-skip") || !overlay.querySelector(".tutorial-next")) {
    overlay.innerHTML = getTutorialOverlayMarkup();
    overlay = ensureTutorialOverlay();
  }

  overlay.classList.toggle("tutorial-wait-move", step.waitForMove === true);
  overlay.classList.toggle("tutorial-wait-skill", step.waitForSkill === true);
  overlay.classList.toggle("tutorial-wait-item", step.waitForItem === true);
  overlay.classList.toggle("tutorial-lock-input", step.waitForMove !== true && step.waitForSkill !== true && step.waitForItem !== true);
  overlay.classList.remove("hidden");
  const kicker = overlay.querySelector(".tutorial-kicker");
  const title = overlay.querySelector(".tutorial-title");
  const body = overlay.querySelector(".tutorial-body");
  const skip = overlay.querySelector(".tutorial-skip");
  const next = overlay.querySelector(".tutorial-next");

  if (!kicker || !title || !body || !skip || !next) {
    console.warn("[Tutorial] overlay incomplete");
    return;
  }

  kicker.textContent = step.kicker || tutorialText("Tutoriel", "Tutorial");
  title.textContent = step.title || "";
  body.innerHTML = step.html || "";
  const debugBanner = ensureTutorialDebugBanner();

  if (typeof step.onShow === "function") step.onShow();

  skip.textContent = tutorialText("Passer", "Skip");
  skip.style.pointerEvents = "auto";
  next.style.pointerEvents = "auto";
  next.textContent = step.nextLabel || (index >= steps.length - 1 ? tutorialText("Terminer", "Finish") : tutorialText("Suivant", "Next"));
  skip.classList.toggle("hidden", step.noSkip === true);
  next.classList.toggle("hidden", step.waitForMove === true || step.waitForSkill === true || step.waitForItem === true);
  const showNext = !(step.waitForMove === true || step.waitForSkill === true || step.waitForItem === true);
  const showSkip = step.noSkip !== true;
  debugBanner.innerHTML = `<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#9fe7ff;margin-bottom:6px">${step.kicker || tutorialText("Tutoriel", "Tutorial")}</div><div style="font-size:18px;line-height:1.25;color:#f7c86a;margin-bottom:8px">${step.title || "(no title)"}</div><div style="font-size:14px;color:#f5f7ff;font-weight:600">${step.html || ""}</div><div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px"><button type="button" id="tutorialDebugSkipBtn" style="display:${showSkip ? "inline-flex" : "none"};align-items:center;justify-content:center;padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:#243041;color:#fff;font:700 14px Inter,system-ui,sans-serif;cursor:pointer">${tutorialText("Passer", "Skip")}</button><button type="button" id="tutorialDebugNextBtn" style="display:${showNext ? "inline-flex" : "none"};align-items:center;justify-content:center;padding:10px 14px;border-radius:10px;border:1px solid rgba(247,200,106,.35);background:#f7c86a;color:#101726;font:800 14px Inter,system-ui,sans-serif;cursor:pointer">${next.textContent}</button></div>`;
  positionTutorialDebugBanner(step);
  syncTutorialSpotlight(step);
  console.log("[AstreonDebug] tutorial target present", !!document.querySelector(step.target || ""));
  if (!step.waitForMove && !step.waitForSkill && !step.waitForItem) {
    console.log("[AstreonDebug] info step ready", {index, nextHidden: next.classList.contains("hidden"), title: step.title || ""});
  }
  next.onclick = () => {
    console.log("[AstreonDebug] tutorial next clicked", {index});
    playSfxFile?.(SFX_FILES.button, 1);
    if (typeof step.onNext === "function") step.onNext();
    else showTutorialStep(index + 1);
  };
  skip.onclick = () => {
    playSfxFile?.(SFX_FILES.button, 1);
    endTutorialSequence(true);
  };

  const debugNextBtn = document.getElementById("tutorialDebugNextBtn");
  const debugSkipBtn = document.getElementById("tutorialDebugSkipBtn");
  if (debugNextBtn) debugNextBtn.onclick = next.onclick;
  if (debugSkipBtn) debugSkipBtn.onclick = skip.onclick;

  scheduleTutorialPosition(step);
  window.setTimeout(() => positionTutorialDebugBanner(step), 30);
  window.setTimeout(() => positionTutorialDebugBanner(step), 260);
}

function endTutorialSequence(skipped = false) {
  const overlay = ensureTutorialOverlay();
  const dimLayer = ensureTutorialDimLayer();
  dimLayer.classList.add("hidden");
  dimLayer.style.clipPath = "none";
  clearTutorialInlineHighlights();
  overlay.classList.add("hidden");
  document.body.classList.remove("tutorial-highlight-board", "tutorial-highlight-skill", "tutorial-highlight-item", "tutorial-highlight-player-card", "tutorial-highlight-enemy-card", "tutorial-highlight-turn-hud", "tutorial-highlight-log", "tutorial-highlight-level-list", "tutorial-highlight-gold", "tutorial-highlight-shop", "tutorial-highlight-equipment", "tutorial-highlight-skills", "tutorial-highlight-guide", "tutorial-highlight-options", "tutorial-highlight-legend");
  const debugBanner = document.getElementById("tutorialDebugBanner"); if (debugBanner) debugBanner.remove();
  syncTutorialBodyStateClasses();
  overlay.classList.remove("tutorial-wait-move", "tutorial-wait-skill", "tutorial-wait-item", "tutorial-lock-input");
  tutorialState.expectedMove = null;
  tutorialState.expectedSkillId = null;
  tutorialState.expectedItemSlot = null;
  tutorialState.skillJustUsed = false;
  tutorialState.itemJustUsed = false;

  if (tutorialState.mode === "battle") {
    if (skipped) completeTutorialBattle();
    return;
  }

  if (tutorialState.mode === "map") {
    if (state.save) {
      state.save.mapTutorialCompleted = true;
      saveCampaign();
    }
    tutorialState.mode = null;
  }
}

function tutorialTile(type, special = null) {
  return createTile(type, special);
}

function createTutorialBoard() {
  const rows = [
    ["fire", "water", "nature", "electric", "gold", "fire", "nature", "electric"],
    ["water", "skull", "fire", "nature", "electric", "gold", "water", "fire"],
    ["nature", "fire", "skull", "water", "gold", "electric", "fire", "nature"],
    ["electric", "gold", "water", "skull", "fire", "nature", "electric", "gold"],
    ["fire", "nature", "electric", "gold", "water", "fire", "nature", "electric"],
    ["water", "fire", "nature", "electric", "gold", "water", "fire", "nature"],
    ["nature", "electric", "gold", "fire", "water", "nature", "electric", "gold"],
    ["gold", "water", "fire", "nature", "electric", "gold", "water", "fire"]
  ];
  // Coup guidé : échanger (2,2) avec (3,2) crée 3 crânes horizontaux sur la ligne 3.
  rows[3][1] = "skull";
  rows[3][2] = "water";
  rows[3][3] = "skull";
  rows[2][2] = "skull";
  return rows.map((row) => row.map((type) => tutorialTile(type)));
}

function startFirstBattleTutorial() {
  if (!state.save) return showMap();
  ensureTutorialFlags();
  _vfxReleaseAll();
  _boardDirty = false;
  _hudDirty = false;
  state.battleEnding = false;
  state.active = true;
  state.turn = "player";
  state.extraTurn = false;
  state.animating = false;
  state.inputLocked = false;
  // Reset accumulateurs de logs
  state._logTurnCounter = 1;
  state._logLastSide = null;
  state._skillDamageBreakdowns = [];
  state._logCapture = null;
  state.selectedTile = null;
  state.currentLevel = TUTORIAL_LEVEL;
  state.combatGoldEarned = 0;
  state.tutorialBattleActive = true;

  const hero = HEROES.find((h) => h.id === state.save.heroId) || HEROES[0];
  state.player = createActor(hero, true);
  if (!state.player.skills?.length && hero.skills?.length) {
    state.player.skills = [hero.skills[0]];
  }
  state.player.hp = state.player.maxHp;
  ensureTutorialPotionReady();
  state.player.gold = 0;
  state.enemy = createActor(TUTORIAL_LEVEL.enemy, false);
  state.enemy.hp = state.enemy.maxHp;
  state.board = createTutorialBoard();

  const panel = document.querySelector(".panel.board-panel.center-column");
  if (panel) {
    panel.style.backgroundImage = `linear-gradient(180deg, rgba(10,14,24,.34), rgba(10,14,24,.82)), url("${TUTORIAL_LEVEL.boardBg}")`;
    panel.style.backgroundSize = "cover";
    panel.style.backgroundPosition = "center";
  }

  els.logBattle.innerHTML = "";
  hideEndMessage();
  closeShop();
  setScreen("game");
  syncTopbar();
  initHud();            // construit combat-cards (barrières, HP) + sidebars — même chemin que startLevel
  unlockBoardMetrics();
  requestAnimationFrame(() => {
    // S'assurer que --board-square-size est à jour AVANT de calculer les métriques
    if (typeof updateBoardSquareSize === "function") updateBoardSquareSize();
    refreshBoardMetrics();
    renderBoard();
    lockBoardMetrics();
    startBattleTutorialSteps();
  });
}

function startBattleTutorialSteps() {
  console.log("[AstreonDebug] startBattleTutorialSteps", {screen: state.screen, active: state.active, level: state.currentLevel?.id || null});
  tutorialState.mode = "battle";
  tutorialState.steps = [
    {
      noSkip: true,
      target: "#gameScreen .combatants",
      title: tutorialText("Bienvenue dans ton premier combat", "Welcome to your first battle"),
      html: tutorialText(
        "<p>Ce combat est entièrement guidé. Tu vas apprendre les PV, le plateau, les crânes, le mana, les compétences, les tours bonus et les objets sans risque de perdre.</p>",
        "<p>This guided battle teaches HP, the board, skulls, mana, skills, bonus turns and items with no risk of losing.</p>"
      )
    },
    {
      target: ".combat-card.player",
      title: tutorialText("Tes PV et tes statuts", "Your HP and statuses"),
      html: tutorialText(
        "<p>À gauche, tu surveilles ton héros : PV, barrière et effets comme brûlure, poison ou étourdissement.</p>",
        "<p>On the left, watch your hero: HP, barrier and effects such as burn, poison or stun.</p>"
      )
    },
    {
      target: ".combat-card.enemy",
      title: tutorialText("La cible", "The target"),
      html: tutorialText(
        "<p>Ton objectif est simple : faire tomber les PV ennemis à 0. Les faiblesses élémentaires augmentent fortement tes dégâts.</p>",
        "<p>Your goal is simple: reduce enemy HP to 0. Elemental weaknesses greatly increase your damage.</p>"
      )
    },
    {
      target: "#board",
      title: tutorialText("Le plateau de runes", "The rune board"),
      html: tutorialText(
        "<p>Échange deux runes adjacentes pour créer une ligne de 3 symboles ou plus. Un échange qui ne crée rien est annulé.</p>",
        "<p>Swap two adjacent runes to create a line of 3 or more. A swap that creates nothing is cancelled.</p>"
      )
    },
    {
      target: "#board",
      waitForMove: true,
      expectedMove: [{ r: 2, c: 2 }, { r: 3, c: 2 }],
      title: tutorialText("À toi : crée une ligne de crânes", "Your turn: make a skull match"),
      html: tutorialText(
        "<p>Suis la flèche : sélectionne le crâne indiqué puis échange-le avec la rune juste en dessous. Les crânes infligent des dégâts directs.</p>",
        "<p>Follow the arrow: select the highlighted skull and swap it with the rune directly below. Skulls deal direct damage.</p>"
      )
    },
    {
      target: ".legend",
      title: tutorialText("Mana, or et types de runes", "Mana, gold and rune types"),
      html: tutorialText(
        "<p>Feu, Eau, Nature et Foudre donnent du mana. L’or rejoint ta sauvegarde. Les crânes frappent directement l’ennemi.</p>",
        "<p>Fire, Water, Nature and Lightning give mana. Gold is saved. Skulls directly hit the enemy.</p>"
      )
    },
    {
      target: "#playerPanel",
      title: tutorialText("Compétences et affinités", "Skills and affinities"),
      html: tutorialText(
        "<p>Chaque héros gagne mieux certains manas et peut équiper 3 compétences actives. Utilise-les au bon moment pour attaquer, te soigner, poser une barrière ou contrôler le plateau.</p>",
        "<p>Each hero gains some mana more efficiently and can equip 3 active skills. Use them at the right time to attack, heal, shield or control the board.</p>"
      )
    },
    {
      target: "#playerPanel .skill-btn:first-child",
      mobileScroll: true,
      mobileScrollTarget: "#playerPanel .skill-btn:first-child",
      waitForSkill: true,
      expectedSkillId: state.player?.skills?.[0]?.id || null,
      title: tutorialText("À toi : lance une compétence", "Your turn: cast a skill"),
      html: tutorialText(
        "<p>Je viens d'ajouter le mana nécessaire à ta première compétence. Clique uniquement sur la compétence encadrée pour voir comment elle se lance en combat.</p>",
        "<p>I just added the mana required for your first skill. Click only the highlighted skill to see how casting works in battle.</p>"
      ),
      onShow: grantTutorialSkillMana
    },
    {
      target: "#playerPanel .skill-btn:first-child",
      title: tutorialText("Compétence utilisée", "Skill used"),
      html: tutorialText(
        "<p>Une compétence consomme le mana indiqué, déclenche son effet, puis le combat continue. Garde tes sorts pour les moments importants.</p>",
        "<p>A skill spends the listed mana, triggers its effect, then the fight continues. Save your powers for important moments.</p>"
      )
    },
    {
      target: "#inventoryPanel .inventory-item-btn:first-child",
      mobileScroll: true,
      mobileScrollTarget: "#inventoryPanel .inventory-item-btn:first-child",
      waitForItem: true,
      expectedItemSlot: 0,
      title: tutorialText("À toi : utilise une potion", "Your turn: use a potion"),
      html: tutorialText(
        "<p>J'ai équipé une Potion de soins I dans ton premier emplacement et retiré quelques PV à ton héros. Clique uniquement sur la potion encadrée pour apprendre à utiliser un objet en combat.</p>",
        "<p>I equipped a Healing Potion I in your first slot and removed some HP from your hero. Click only the highlighted potion to learn how to use an item in battle.</p>"
      ),
      onShow: prepareTutorialPotionUse
    },
    {
      target: "#inventoryPanel",
      title: tutorialText("Objet utilisé", "Item used"),
      html: tutorialText(
        "<p>Les consommables sont utilisés manuellement pendant ton tour. Une fois utilisés, ils disparaissent de l'inventaire : pense à en racheter et à les équiper depuis l'écran Équipement.</p>",
        "<p>Consumables are used manually during your turn. Once used, they leave your inventory: remember to buy and equip more from the Equipment screen.</p>"
      )
    },
    {
      target: ".turn-hud",
      title: tutorialText("Tours et tours bonus", "Turns and bonus turns"),
      html: tutorialText(
        "<p>Après ton action, l’ennemi joue. Mais un alignement de 4+ runes donne un tour bonus : c’est la base des gros combos.</p>",
        "<p>After your action, the enemy plays. But matching 4+ runes grants a bonus turn: this is the key to big combos.</p>"
      )
    },
    {
      target: "#logBattle",
      title: tutorialText("Journal de combat", "Battle log"),
      html: tutorialText(
        "<p>Le journal détaille les dégâts, le mana gagné, les passifs et les effets déclenchés. Il t’aide à comprendre chaque tour.</p>",
        "<p>The log details damage, mana gained, passives and triggered effects. It helps you understand each turn.</p>"
      )
    },
    {
      target: "#board",
      title: tutorialText("Runes spéciales", "Special runes"),
      html: tutorialText(
        "<p>Les grands alignements créent des runes explosives, majeures ou d’éclat. Détruis-les pour nettoyer des lignes, colonnes ou zones entières.</p>",
        "<p>Large matches create explosive, major or shard runes. Destroy them to clear lines, columns or whole areas.</p>"
      )
    },
    {
      noSkip: true,
      target: ".combat-card.enemy",
      title: tutorialText("Fin de l'entraînement", "End of training"),
      nextLabel: tutorialText("Terminer le combat", "Finish battle"),
      html: tutorialText(
        "<p>Tu as vu les mécaniques essentielles. La sentinelle va céder pour te laisser accéder à la carte.</p>",
        "<p>You have seen the core mechanics. The sentinel will yield and let you access the map.</p>"
      ),
      onNext: completeTutorialBattle
    }
  ];
  console.log("[AstreonDebug] tutorial steps count", tutorialState.steps.length);
  showTutorialStep(0);
}

function isSameTutorialMove(a, b, expected) {
  if (!expected || expected.length !== 2) return true;
  const [x, y] = expected;
  return (a.r === x.r && a.c === x.c && b.r === y.r && b.c === y.c) || (a.r === y.r && a.c === y.c && b.r === x.r && b.c === x.c);
}

function isTutorialExpectedCell(cell, expected = tutorialState.expectedMove) {
  if (!cell || !expected || expected.length !== 2) return false;
  return expected.some((pos) => pos.r === cell.r && pos.c === cell.c);
}

function getTutorialSkill() {
  return state.player?.skills?.[0] || null;
}

function grantTutorialSkillMana() {
  const skill = getTutorialSkill();
  if (!skill || !state.player) return;
  state.player.mana = state.player.mana || {};
  Object.entries(skill.cost || {}).forEach(([key, value]) => {
    if (key === "gold") {
      if (state.save) state.save.gold = Math.max(state.save.gold || 0, value);
    } else {
      state.player.mana[key] = Math.max(state.player.mana[key] || 0, value);
    }
  });
  addLog({
    fr: "Tutoriel : le mana nécessaire à ta compétence a été ajouté.",
    en: "Tutorial: the mana required for your skill has been added."
  }, "system");
  updateHud();
}

function ensureTutorialPotionReady() {
  if (!state.save) return;
  ensureInventoryShape();
  ensureEquipmentShape();

  const potionId = "potion_soins_1";
  const hasPotion = Object.values(state.save.inventory || {}).some((arr) =>
    Array.isArray(arr) && arr.some((entry) => inventoryEntryId(entry) === potionId)
  );

  if (!hasPotion) {
    state.save.inventory.consumables.push({
      id: potionId,
      uid: makeInventoryUid(potionId),
      rarity: "common"
    });
  }

  const potionEntry = state.save.inventory.consumables.find((entry) => inventoryEntryId(entry) === potionId);
  state.save.equipment.consumables[0] = potionEntry || potionId;
}

function prepareTutorialPotionUse() {
  ensureTutorialPotionReady();
  if (state.player) {
    state.player.hp = Math.max(1, Math.min(state.player.maxHp - 20, state.player.hp - 24));
  }
  state.turn = "player";
  state.active = true;
  state.animating = false;
  state.inputLocked = false;
  state._logTurnCounter = 1;
  state._logLastSide = null;
  state._skillDamageBreakdowns = [];
  state._logCapture = null;
  addLog({
    fr: "Tutoriel : une potion de soins a été équipée et ton héros a perdu quelques PV pour l'exemple.",
    en: "Tutorial: a healing potion has been equipped and your hero lost a few HP for the example."
  }, "system");
  updateHud();
  renderInventory();
}

function handleTutorialItemAttempt(categoryKey, index) {
  if (!state.tutorialBattleActive || tutorialState.mode !== "battle") return true;

  if (!Number.isInteger(tutorialState.expectedItemSlot)) {
    addLog({ fr: "Tutoriel : attends l'étape des objets.", en: "Tutorial: wait for the item step." }, "system");
    return false;
  }

  if (categoryKey === "equipped-consumable" && index === tutorialState.expectedItemSlot) {
    const overlay = ensureTutorialOverlay();
    overlay.classList.add("hidden");
    overlay.classList.remove("tutorial-wait-item");
    tutorialState.expectedItemSlot = null;
    tutorialState.itemJustUsed = true;
    window.setTimeout(() => showTutorialStep(tutorialState.index + 1), 1200);
    return true;
  }

  addLog({ fr: "Tutoriel : utilise uniquement la potion encadrée.", en: "Tutorial: use only the highlighted potion." }, "system");
  return false;
}

function handleTutorialSkillAttempt(skill) {
  if (!state.tutorialBattleActive || tutorialState.mode !== "battle") return true;

  if (!tutorialState.expectedSkillId) {
    addLog({ fr: "Tutoriel : attends l'étape des compétences.", en: "Tutorial: wait for the skill step." }, "system");
    return false;
  }

  if (skill?.id === tutorialState.expectedSkillId) {
    const overlay = ensureTutorialOverlay();
    overlay.classList.add("hidden");
    overlay.classList.remove("tutorial-wait-skill");
    tutorialState.expectedSkillId = null;
    tutorialState.skillJustUsed = true;
    window.setTimeout(() => showTutorialStep(tutorialState.index + 1), 1200);
    return true;
  }

  addLog({ fr: "Tutoriel : utilise uniquement la compétence encadrée.", en: "Tutorial: use only the highlighted skill." }, "system");
  return false;
}

function blockTutorialBoardInput(cell = null) {
  if (!state.tutorialBattleActive || tutorialState.mode !== "battle") return false;
  console.log("[AstreonDebug] blockTutorialBoardInput", {cell, expectedMove: tutorialState.expectedMove, mode: tutorialState.mode, tutorialBattleActive: state.tutorialBattleActive});

  if (!tutorialState.expectedMove) {
    state.selectedTile = null;
    resetBoardPointerDrag?.();
    return true;
  }

  if (cell && isTutorialExpectedCell(cell)) return false;

  addLog({ fr: "Tutoriel : attends l'étape indiquée et utilise uniquement les runes encadrées.", en: "Tutorial: wait for the indicated step and use only the highlighted runes." }, "system");
  state.selectedTile = null;
  scheduleRenderBoard();
  return true;
}

function handleTutorialMoveAttempt(a, b) {
  console.log("[AstreonDebug] handleTutorialMoveAttempt", {from: a, to: b, expectedMove: tutorialState.expectedMove, tutorialBattleActive: state.tutorialBattleActive});
  if (!state.tutorialBattleActive || !tutorialState.expectedMove) return true;
  if (isSameTutorialMove(a, b, tutorialState.expectedMove)) {
    const overlay = ensureTutorialOverlay();
    overlay.classList.add("hidden");
    tutorialState.expectedMove = null;
    window.setTimeout(() => showTutorialStep(tutorialState.index + 1), 900);
    return true;
  }
  addLog({ fr: "Tutoriel : suis la flèche pour ce coup guidé.", en: "Tutorial: follow the arrow for this guided move." }, "system");
  state.selectedTile = null;
  scheduleRenderBoard();
  return false;
}

function completeTutorialBattle() {
  const overlay = ensureTutorialOverlay();
  const dimLayer = ensureTutorialDimLayer();
  dimLayer.classList.add("hidden");
  dimLayer.style.clipPath = "none";
  clearTutorialInlineHighlights();
  overlay.classList.add("hidden");
  overlay.classList.remove("tutorial-wait-move", "tutorial-wait-skill", "tutorial-wait-item", "tutorial-lock-input");
  tutorialState.mode = null;
  tutorialState.expectedMove = null;
  tutorialState.expectedSkillId = null;
  tutorialState.expectedItemSlot = null;
  tutorialState.skillJustUsed = false;
  tutorialState.itemJustUsed = false;
  if (!state.save) return showMap();
  state.tutorialBattleActive = false;
  state.save.tutorialBattleCompleted = true;
  state.save.mapTutorialCompleted = false;
  saveCampaign();
  state.active = false;
  state.currentLevel = null;
  showMap();
}

function startMapTutorial() {
  if (!state.save || state.save.mapTutorialCompleted) return;
  tutorialState.mode = "map";
  tutorialState.steps = [
    {
      noSkip: true,
      target: "#mapTitle",
      title: tutorialText("Bienvenue sur la carte", "Welcome to the map"),
      html: tutorialText(
        "<p>C’est ton hub de campagne. Les niveaux se débloquent dans l’ordre après chaque victoire.</p>",
        "<p>This is your campaign hub. Levels unlock in order after each victory.</p>"
      )
    },
    {
      target: "#levelList",
      title: tutorialText("Choisir un niveau", "Choose a level"),
      html: tutorialText(
        "<p>Chaque carte indique la zone, la difficulté et le gardien. Clique sur un niveau débloqué pour lancer l’affrontement.</p>",
        "<p>Each card shows the area, difficulty and guardian. Click an unlocked level to start the encounter.</p>"
      )
    },
    {
      target: "#goldCounter",
      title: tutorialText("Ton or", "Your gold"),
      html: tutorialText(
        "<p>L’or gagné en combat est conservé ici. Il sert à acheter des potions, objets passifs et ressources utiles.</p>",
        "<p>Gold earned in battle is stored here. Use it to buy potions, passive items and useful resources.</p>"
      )
    },
    {
      target: "#shopBtn",
      title: tutorialText("Boutique", "Shop"),
      html: tutorialText(
        "<p>La boutique permet d’acheter, trier et revendre. Prépare tes consommables avant un combat difficile.</p>",
        "<p>The shop lets you buy, sort and sell. Prepare consumables before a difficult fight.</p>"
      )
    },
    {
      target: "#equipmentBtn",
      title: tutorialText("Inventaire et équipement", "Inventory and equipment"),
      html: tutorialText(
        "<p>Équipe tes objets passifs et jusqu’à 3 consommables de combat. Les amulettes et armes changent ton style de jeu.</p>",
        "<p>Equip passive items and up to 3 combat consumables. Amulets and weapons change your playstyle.</p>"
      )
    },
    {
      target: "#skillsBtn",
      title: tutorialText("Compétences", "Skills"),
      html: tutorialText(
        "<p>À chaque niveau, tu gagnes des points de compétence. Débloque des pouvoirs puis équipe seulement les 3 meilleurs pour ton build.</p>",
        "<p>Each level grants skill points. Unlock powers, then equip only the best 3 for your build.</p>"
      )
    },
    {
      target: "#helpBtn",
      target: "#guideBtn",
      title: tutorialText("Guide complet", "Complete guide"),
      html: tutorialText(
        "<p>Le bouton ? contient toutes les règles : chaînes, runes spéciales, statuts, mana, boutique et progression.</p>",
        "<p>The ? button contains all rules: chains, special runes, statuses, mana, shop and progression.</p>"
      )
    },
    {
      target: "#topbarOptionsBtn",
      title: tutorialText("Options", "Options"),
      html: tutorialText(
        "<p>Ici tu règles la langue, les volumes, les voix, la musique et les aides visuelles.</p>",
        "<p>Here you control language, volumes, voices, music and visual assists.</p>"
      )
    },
    {
      noSkip: true,
      target: "#levelList",
      title: tutorialText("Tu es prêt", "You are ready"),
      nextLabel: tutorialText("Commencer librement", "Start freely"),
      html: tutorialText(
        "<p>Le tutoriel ne se rejouera plus sur cette sauvegarde. Bonne chance, Porte-Rune.</p>",
        "<p>The tutorial will not replay on this save. Good luck, Rune-Bearer.</p>"
      )
    }
  ];
  console.log("[AstreonDebug] tutorial steps count", tutorialState.steps.length);
  showTutorialStep(0);
}

window.addEventListener("resize", () => {
  if (!tutorialState.overlay || tutorialState.overlay.classList.contains("hidden")) return;
  console.log("[AstreonDebug] resize reposition tutorial");
  positionTutorial(tutorialState.steps[tutorialState.index]);
}, { passive: true });

window.addEventListener("pointerdown", (e) => {
  const overlay = document.getElementById("firstRunTutorialOverlay");
  const visible = !!overlay && !overlay.classList.contains("hidden");
  if (visible) console.log("[AstreonDebug] pointerdown while tutorial visible", {targetId: e.target?.id || null, targetClass: e.target?.className || null});
}, true);

function showMap() {
  state.currentLevel = null;
  state.active = false;
  unlockBoardMetrics();

  if (pendingReturnToCharacter) {
    pendingReturnToCharacter = false;
    setScreen("character"); // Sélection héros
    return;
  }

  const panel = document.querySelector(".panel.board-panel.center-column");
  if (panel) panel.style.backgroundImage = "";

  setScreen("map");
  syncTopbar();
  renderLevelMap();
  if (shouldRunMapTutorial()) {
    requestAnimationFrame(() => startMapTutorial());
  }
}

function showLevel8To9UnlockMessage() {
  const lines = TRUE_END_MESSAGES.unlockAfterLevel8;
  els.endTitle.textContent = "Niveau 9 débloqué !";
  renderEndBattleDialogue(
    lines.map((text) => ({ speaker: "system", text })),
    "Niveau 9 débloqué",
  );
  openModal(els.endOverlay, els.closeEndBtn);
}

function showHiddenLevelIntro() {
  renderEndBattleDialogue(
    TRUE_END_MESSAGES.hiddenLevelIntro.map((text) => ({
      speaker: "system",
      text,
    })),
    "Au-delà du Trône",
  );
  openModal(els.endOverlay, els.closeEndBtn);
}

function showPostHiddenReturnMessage() {
  const count = getTrueEndCount();

  const lines = TRUE_END_MESSAGES.postHiddenVictory.map((line) =>
    localized(line).replace("{count}", count),
  );

  els.endTitle.textContent =
    currentLanguage === "fr" ? "Fragments de vérité" : "Fragments of Truth";

  renderEndBattleDialogue(
    lines.map((text) => ({ speaker: "system", text })),
    currentLanguage === "fr" ? "Fragments de vérité" : "Fragments of Truth",
  );

  pendingReturnToCharacter = true;
  state.save.unlockedLevel = 1;
  state.save.completedLevels = [];
  saveCampaign();

  updateCharacterGridLocks();

  openModal(els.endOverlay, els.closeEndBtn);
}

async function openSaveSlots() {
  playSfxFile(SFX_FILES.button, 1);
  await (window.ASTREON_BRIDGE_BOOT || Promise.resolve());
  renderSaveSlots();
  setScreen("saveSlots");
}

function openDeleteSaveModal(slot, details) {

  pendingDeleteSlot = slot;

  const overlay = document.getElementById("deleteSaveOverlay");
  const detailBox = document.getElementById("deleteSaveDetails");

  detailBox.innerHTML = `
  <strong>
    ${
      currentLanguage === "fr"
        ? `Sauvegarde ${slot}`
        : `Save ${slot}`
    }
  </strong>

  <span>
    ${
      currentLanguage === "fr"
        ? "Héros"
        : "Hero"
    } : ${localized(details.heroName)}
  </span>

  <span>
    ${
      currentLanguage === "fr"
        ? "Niveau joueur"
        : "Player Level"
    } : ${details.playerLevel}
  </span>

  <span>
    ${
      currentLanguage === "fr"
        ? "Campagne"
        : "Campaign"
    } : ${details.unlockedLevel}
  </span>

  <span>
    ${
      currentLanguage === "fr"
        ? "Or"
        : "Gold"
    } : ${details.gold}
  </span>
`;

  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
}

function closeDeleteSaveModal() {
  playSfxFile(SFX_FILES.button, 1);

  pendingDeleteSlot = null;

  const overlay = document.getElementById("deleteSaveOverlay");
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
}

const cancelDeleteSaveBtn = document.getElementById("cancelDeleteSaveBtn");
if (cancelDeleteSaveBtn) {
  cancelDeleteSaveBtn.onclick = closeDeleteSaveModal;
}

const confirmDeleteSaveBtn = document.getElementById("confirmDeleteSaveBtn");
if (confirmDeleteSaveBtn) {
  confirmDeleteSaveBtn.onclick = async () => {

    if (!pendingDeleteSlot) return;

    await deleteSlot(pendingDeleteSlot);

    if (state.activeSlot === pendingDeleteSlot) {
      state.activeSlot = null;
      state.save = null;
      state.currentLevel = null;
    }

    closeDeleteSaveModal();
    renderSaveSlots();
  };
}

let pendingDeleteSlot = null;

function renderSaveSlots() {
  els.saveSlotsGrid.innerHTML = "";

  for (let slot = 1; slot <= SAVE_SLOT_COUNT; slot++) {
    const data = loadSaveSlot(slot);

    const hero = data
  ? HEROES.find((h) => h.id === data.heroId)
  : null;

const heroName = hero
  ? localized(hero.name)
  : currentLanguage === "fr"
  ? "Aucun héros"
  : "No hero";

    const playerLevel = data?.playerLevel ?? 1;
    const playerXp = data?.playerXp ?? 0;
    const skillPoints = data?.skillPoints ?? 0;
    const unlockedLevel = data?.unlockedLevel ?? 1;
    const gold = data?.gold ?? 0;

    const row = document.createElement("div");
    row.className = "save-slot-card" + (data ? " filled" : " empty");
    row.tabIndex = 0;
    row.role = "button";

    row.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      selectSaveSlot(slot, data);
    };

    row.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        playSfxFile(SFX_FILES.button, 1);
        selectSaveSlot(slot, data);
      }
    };

    row.innerHTML = data
  ? `
    <div class="save-slot-main">
      <div class="save-slot-badge">
        ${
          currentLanguage === "fr"
            ? `Slot ${slot}`
            : `Slot ${slot}`
        }
      </div>

      <div class="save-slot-info">
        <strong class="save-slot-title">${localized(heroName)}</strong>

        <div class="save-slot-meta">
          ${
            currentLanguage === "fr"
              ? `Niveau joueur ${playerLevel} · ${playerXp} XP · ${skillPoints} pt(s)`
              : `Player Level ${playerLevel} · ${playerXp} XP · ${skillPoints} pt(s)`
          }
        </div>

        <div class="save-slot-meta">
          ${
            currentLanguage === "fr"
              ? `Campagne ${unlockedLevel} · Or ${gold}`
              : `Campaign ${unlockedLevel} · Gold ${gold}`
          }
        </div>
      </div>
    </div>

    <div class="save-slot-actions">
      <span class="save-slot-level">
        ${
          currentLanguage === "fr"
            ? `Niv. ${playerLevel}`
            : `Lvl. ${playerLevel}`
        }
      </span>

      <button
        class="save-delete-btn"
        type="button"
        title="${
          currentLanguage === "fr"
            ? "Supprimer la sauvegarde"
            : "Delete Save"
        }"
      >
        🗑
      </button>
    </div>
  `
  : `
    <div class="save-slot-main">
      <div class="save-slot-badge">
        ${
          currentLanguage === "fr"
            ? `Slot ${slot}`
            : `Slot ${slot}`
        }
      </div>

      <div class="save-slot-info">
        <strong class="save-slot-title">
          ${
            currentLanguage === "fr"
              ? "Emplacement vide"
              : "Empty Slot"
          }
        </strong>

        <div class="save-slot-meta">
          ${
            currentLanguage === "fr"
              ? "Créer une nouvelle sauvegarde"
              : "Create a New Save"
          }
        </div>
      </div>
    </div>

    <div class="save-slot-actions">
      <span class="save-slot-level empty">
        ${
          currentLanguage === "fr"
            ? "Nouveau"
            : "New"
        }
      </span>
    </div>
  `;

    const trash = row.querySelector(".save-delete-btn");
    if (trash) {
      trash.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        playSfxFile(SFX_FILES.button, 1);

        openDeleteSaveModal(slot, {
          heroName,
          playerLevel,
          gold,
          unlockedLevel
        });
      };
    }

    els.saveSlotsGrid.appendChild(row);
  }
}

function selectSaveSlot(slot, data) {
  if (data) {
    state.activeSlot = slot;
    state.save = data;

    ensureInventoryShape(state.save);
    state.save.equipment = normalizeEquipment(state.save.equipment);

    if (typeof state.save.unlockedLevel !== "number") {
      state.save.unlockedLevel = 1;
    }
    if (!Array.isArray(state.save.completedLevels)) {
      state.save.completedLevels = [];
    }
    if (typeof state.save.trueEndProgress !== "number") {
      state.save.trueEndProgress = 0;
    }
    if (!Array.isArray(state.save.lockedHeroes)) {
      state.save.lockedHeroes = [];
    }
    if (typeof state.save.trueEndUnlocked !== "boolean") {
      state.save.trueEndUnlocked = false;
    }
    if (typeof state.save.trueEndingSeen !== "boolean") {
      state.save.trueEndingSeen = false;
    }
    if (typeof state.save.level9BossSecretEncountered !== "boolean") {
      state.save.level9BossSecretEncountered = false;
    }
    if (typeof state.save.gold !== "number") {
      state.save.gold = 0;
    }

    state.pendingSlot = null;
    trueEndProgress = state.save.trueEndProgress;

    renderHeroCards();
    showMap();
  } else {
    state.pendingSlot = slot;
    state.selectedHeroId = HEROES[0].id;
    renderHeroCards();
    setScreen("character");
  }
}

function createSave() {
  playSfxFile(SFX_FILES.button, 1);

  if (!state.selectedHeroId || isHeroLockedForTrueEnd(state.selectedHeroId)) {
    const availableHero = HEROES.find((hero) => !isHeroLockedForTrueEnd(hero.id));
    if (availableHero) {
      state.selectedHeroId = availableHero.id;
      renderHeroCards?.({ animate: false });
    }
    return;
  }

  if (state.pendingSlot) {
    state.activeSlot = state.pendingSlot;
    const prevLockedHeroes = pendingReturnToCharacter ? (state.save?.lockedHeroes || []) : [];
    const prevTrueEndProgress = pendingReturnToCharacter ? (state.save?.trueEndProgress || 0) : 0;
    state.save = defaultSave(state.selectedHeroId, state.activeSlot);
    if (pendingReturnToCharacter) {
      state.save.lockedHeroes = prevLockedHeroes;
      state.save.trueEndProgress = prevTrueEndProgress;
    }
    normalizeSkillProgress(state.save);
    saveCampaign();
    state.pendingSlot = null;
  }

  if (!state.save) return;

  const isFirstCreation = !state.save.createdAt || Date.now() - state.save.createdAt < 1000;
  if (isFirstCreation && !pendingReturnToCharacter) {
    state.save.createdAt = Date.now();
    saveCampaign();
    openStoryIntro();
    return;
  }

  state.save.heroId = state.selectedHeroId;

  if (pendingReturnToCharacter) {
    state.save.unlockedLevel = 1;
    state.save.completedLevels = [];
    // trueEndUnlocked et lockedHeroes sont conservés :
    // les héros complétés restent grisés indéfiniment pour forcer la rotation
  }

  saveCampaign();

  pendingReturnToCharacter = false;
  closeModal(els.endOverlay);
  setScreen("map");
  syncTopbar();
  renderLevelMap();
  updateSaveSummary();
}

function ensureGlobalTileTooltip() {
  let tooltip = document.getElementById("globalTileTooltip");

  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "globalTileTooltip";
    tooltip.className = "global-tile-tooltip";
  }

  if (tooltip.parentElement !== document.body) {
    document.body.appendChild(tooltip);
  }

  return tooltip;
}

let globalTileTooltipTimer = null;
let globalTileTooltipAnchor = null;
let globalTileTooltipSource = null;
const SPECIAL_TILE_TOOLTIP_AUTO_CLOSE_MS = 4000;

function isBoardTooltipAllowedNow(source = "hover") {
  // Les popins de tuiles spéciales ne doivent jamais rester actives pendant
  // une résolution de match, une animation, un tour ennemi ou une fin de combat.
  // Dans ces moments, le DOM du plateau est souvent recréé sans déclencher mouseleave.
  if (state?.hoverPopupsDisabled && (source === "hover" || source === "focus")) return false;
  if (!document.getElementById("gameScreen")?.classList.contains("screen-active")) return false;
  if (!state?.active || state?.battleEnding) return false;
  if (state?.animating || state?.inputLocked) return false;
  return true;
}

function showGlobalTileTooltip(tileEl, autoHide = false, source = "hover") {
  if (!tileEl?.isConnected || !tileEl.matches?.(".tile.special-tile")) return;
  if (!isBoardTooltipAllowedNow(source)) {
    hideGlobalTileTooltip();
    return;
  }

  const text = tileEl.dataset.tooltip;
  if (!text) return;

  const tooltip = ensureGlobalTileTooltip();
  tooltip.textContent = text;
  tooltip.classList.add("visible");
  globalTileTooltipAnchor = tileEl;
  globalTileTooltipSource = source;

  const rect = tileEl.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();

  let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
  let top = rect.top - tooltipRect.height - 12;

  if (top < 8) {
    top = rect.bottom + 12;
  }

  left = Math.max(8, Math.min(left, window.innerWidth - tooltipRect.width - 8));

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;

  if (globalTileTooltipTimer) {
    clearTimeout(globalTileTooltipTimer);
    globalTileTooltipTimer = null;
  }

  const shouldAutoHide = autoHide || (shouldShowSpecialTooltipOnClick?.() && (source === "focus" || source === "tap" || source === "longpress"));
  if (shouldAutoHide) {
    globalTileTooltipTimer = setTimeout(hideGlobalTileTooltip, SPECIAL_TILE_TOOLTIP_AUTO_CLOSE_MS);
  }
}

function hideGlobalTileTooltip() {
  const tooltip = document.getElementById("globalTileTooltip");
  if (!tooltip) return;

  if (globalTileTooltipTimer) {
    clearTimeout(globalTileTooltipTimer);
    globalTileTooltipTimer = null;
  }

  tooltip.classList.remove("visible");
  globalTileTooltipAnchor = null;
  globalTileTooltipSource = null;
}


function ensureItemHoverTooltip() {
  let tooltip = document.getElementById("globalItemHoverTooltip");

  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "globalItemHoverTooltip";
    tooltip.className = "global-item-hover-tooltip";
    tooltip.setAttribute("role", "tooltip");
  }

  if (tooltip.parentElement !== document.body) {
    document.body.appendChild(tooltip);
  }

  return tooltip;
}

let globalItemHoverTooltipAnchor = null;

function itemContextToTooltipText(context = null, fallbackText = "") {
  const def = context?.def;
  if (!def) return fallbackText || "";

  const entry = context.entry || def;
  const rarity = rarityKeyOf(entry, def);
  const lines = [localized(def.name)];
  const category = categoryLabel(def.category || entry?.category || "all");
  const rarityLabel = typeof formatRarityLabel === "function" ? formatRarityLabel(rarity) : rarity;

  lines.push(`${category}${rarityLabel ? ` · ${rarityLabel}` : ""}`);

  const desc = getScaledItemDescription(def, entry);
  if (desc) lines.push(desc);

  if (context.resale !== null && context.resale !== undefined) {
    lines.push(`${t("resale")} : ${context.resale}`);
  }

  if (context.sourceLabel) lines.push(context.sourceLabel);
  return lines.filter(Boolean).join("\n");
}

function showItemHoverTooltip(anchor, source = "hover") {
  if (!anchor?.isConnected) return;
  // Les popins d'objets demandées pour équipement/boutique restent actives même si
  // l'option générale des popups au survol est désactivée.
  if (!anchor.matches?.(".equip-slot, .shop-owned-icon-tile")) return;

  const text = itemContextToTooltipText(anchor.__itemInfoContext, anchor.dataset.tooltip || "");
  if (!text) return;

  hideGlobalTileTooltip?.();
  const tooltip = ensureItemHoverTooltip();
  tooltip.textContent = text;
  tooltip.classList.add("visible");
  globalItemHoverTooltipAnchor = anchor;

  const rect = anchor.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  let left = rect.left + rect.width / 2 - tooltipRect.width / 2;
  let top = rect.top - tooltipRect.height - 12;

  if (top < 8) top = rect.bottom + 12;
  left = Math.max(8, Math.min(left, window.innerWidth - tooltipRect.width - 8));

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function hideItemHoverTooltip() {
  const tooltip = document.getElementById("globalItemHoverTooltip");
  if (!tooltip) return;
  tooltip.classList.remove("visible");
  globalItemHoverTooltipAnchor = null;
}


function installBrowserNativeMenuGuards() {
  if (window.__astreonBrowserNativeMenuGuardsInstalled) return;
  window.__astreonBrowserNativeMenuGuardsInstalled = true;

  const shouldAllowNativeSelection = (target) => {
    return !!target?.closest?.("input, textarea, select, [contenteditable='true'], [contenteditable=''], .allow-native-menu");
  };

  document.addEventListener("contextmenu", (event) => {
    if (shouldAllowNativeSelection(event.target)) return;
    event.preventDefault();
  }, { capture: true });

  document.addEventListener("selectstart", (event) => {
    if (shouldAllowNativeSelection(event.target)) return;
    event.preventDefault();
  }, { capture: true });

  document.addEventListener("dragstart", (event) => {
    if (shouldAllowNativeSelection(event.target)) return;
    event.preventDefault();
  }, { capture: true });
}

function installItemHoverTooltipDismissBehavior() {
  if (window.__astreonItemHoverTooltipDismissInstalled) return;
  window.__astreonItemHoverTooltipDismissInstalled = true;

  document.addEventListener("pointerdown", (event) => {
    const tooltip = document.getElementById("globalItemHoverTooltip");
    if (!tooltip?.classList.contains("visible")) return;
    const anchor = globalItemHoverTooltipAnchor;
    if (tooltip.contains(event.target) || anchor?.contains?.(event.target)) return;
    hideItemHoverTooltip();
  }, { capture: true, passive: true });

  document.addEventListener("pointermove", (event) => {
    const tooltip = document.getElementById("globalItemHoverTooltip");
    if (!tooltip?.classList.contains("visible")) return;
    const anchor = globalItemHoverTooltipAnchor;
    if (!anchor?.isConnected || ((event.pointerType || "mouse") === "mouse" && !anchor.contains(event.target))) {
      hideItemHoverTooltip();
    }
  }, { capture: true, passive: true });

  document.addEventListener("contextmenu", (event) => {
    if (event.target?.closest?.(".equip-slot, .shop-owned-icon-tile, .global-item-hover-tooltip, #itemPreviewOverlay")) {
      event.preventDefault();
    }
  }, { capture: true });
}

function installGlobalTileTooltipDismissBehavior() {
  if (window.__astreonGlobalTileTooltipDismissInstalled) return;
  window.__astreonGlobalTileTooltipDismissInstalled = true;

  document.addEventListener("pointerdown", (event) => {
    const tooltip = document.getElementById("globalTileTooltip");
    if (!tooltip?.classList.contains("visible")) return;
    if (!shouldShowSpecialTooltipOnClick?.()) return;

    const anchor = globalTileTooltipAnchor;
    if (tooltip.contains(event.target) || anchor?.contains?.(event.target)) return;
    hideGlobalTileTooltip();
  }, { capture: true, passive: true });

  document.addEventListener("pointermove", (event) => {
    const tooltip = document.getElementById("globalTileTooltip");
    if (!tooltip?.classList.contains("visible")) return;

    const anchor = globalTileTooltipAnchor;
    if (!anchor?.isConnected || !isBoardTooltipAllowedNow(globalTileTooltipSource || "hover")) {
      hideGlobalTileTooltip();
      return;
    }

    // Sécurité PC : si l'animation/re-render empêche mouseleave de partir,
    // le prochain mouvement de souris ferme la popin dès que le pointeur n'est plus sur la tuile.
    if ((globalTileTooltipSource === "hover" || globalTileTooltipSource === "focus") && !anchor.contains(event.target)) {
      hideGlobalTileTooltip();
    }
  }, { capture: true, passive: true });
}

function closeSpecialTileTooltipBeforeBoardMutation() {
  if (document.getElementById("globalTileTooltip")?.classList.contains("visible")) {
    hideGlobalTileTooltip();
  }
}

function forceCloseSpecialTileInfoPopins() {
  globalTileTooltipAnchor = null;
  globalTileTooltipSource = null;

  if (globalTileTooltipTimer) {
    clearTimeout(globalTileTooltipTimer);
    globalTileTooltipTimer = null;
  }

  document
    .querySelectorAll("#globalTileTooltip, .global-tile-tooltip, #globalItemHoverTooltip, .global-item-hover-tooltip")
    .forEach((tooltip) => {
      tooltip.classList.remove("visible");
      tooltip.remove();
    });

  hideItemHoverTooltip?.();

  document
    .querySelectorAll("[data-long-press-tooltip-open]")
    .forEach((tile) => delete tile.dataset.longPressTooltipOpen);

  window.clearTimeout(state?.sealedSkullPouchPopinTimer);
  if (state) state.sealedSkullPouchPopinTimer = null;
  document.getElementById("sealedSkullPouchRewardPopin")?.remove();
}

function shouldShowSpecialTooltipOnClick() {
  return isSmartphone?.() || window.matchMedia?.("(pointer: coarse)")?.matches || window.innerWidth <= 760;
}

function bindGlobalTileTooltip(tileEl) {
  if (!tileEl || tileEl.dataset.globalTooltipBound === "1") return;

  tileEl.dataset.globalTooltipBound = "1";
  tileEl.addEventListener("mouseenter", () => showGlobalTileTooltip(tileEl, false, "hover"));
  tileEl.addEventListener("mouseleave", hideGlobalTileTooltip);
  tileEl.addEventListener("focus", () => showGlobalTileTooltip(tileEl, false, "focus"));
  tileEl.addEventListener("blur", hideGlobalTileTooltip);
}


function bindMobileLongPressItemPopin(tileEl, itemInfoContext = null) {
  if (!tileEl) return;

  if (tileEl.classList?.contains("shop-inventory-item") || tileEl.classList?.contains("shop-item")) {
    tileEl.removeAttribute("data-tooltip");
    delete tileEl.dataset.tooltip;
    tileEl.__itemInfoContext = null;
    return;
  }

  if (itemInfoContext) {
    tileEl.__itemInfoContext = itemInfoContext;
  }

  installItemHoverTooltipDismissBehavior?.();

  if (tileEl.dataset.mobileLongPressPopinBound === "1") return;

  tileEl.dataset.mobileLongPressPopinBound = "1";
  let longPressTimer = null;
  let longPressTriggered = false;

  const isItemPopinTarget = () => tileEl.matches?.(".equip-slot, .shop-owned-icon-tile") && !!tileEl.__itemInfoContext;

  tileEl.addEventListener("mouseenter", (event) => {
    if (shouldShowSpecialTooltipOnClick()) return;
    if (!isItemPopinTarget()) return;
    showItemHoverTooltip(tileEl, "hover");
  });

  tileEl.addEventListener("mouseleave", hideItemHoverTooltip);
  tileEl.addEventListener("focus", () => {
    if (shouldShowSpecialTooltipOnClick()) return;
    if (!isItemPopinTarget()) return;
    showItemHoverTooltip(tileEl, "focus");
  });
  tileEl.addEventListener("blur", hideItemHoverTooltip);

  const clearLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  // Important : les slots d'équipement / icônes boutique ont leur propre popin d'objet.
  // Ne pas aussi leur attacher le tooltip global des runes, sinon deux popins
  // peuvent se superposer sur PC après un mouseenter.
  if (!tileEl.matches?.(".equip-slot, .shop-owned-icon-tile")) {
    bindGlobalTileTooltip(tileEl);
  }

  tileEl.addEventListener("pointerdown", (event) => {
    if (!shouldShowSpecialTooltipOnClick()) return;
    if (event.pointerType === "mouse") return;
    if (!tileEl.__itemInfoContext && !tileEl.dataset.tooltip) return;

    if (isItemPopinTarget()) {
      event.preventDefault();
      hideItemHoverTooltip?.();
    }

    longPressTriggered = false;
    clearLongPress();

    longPressTimer = setTimeout(() => {
      longPressTriggered = true;
      tileEl.dataset.longPressTooltipOpen = "1";

      if (tileEl.__itemInfoContext) {
        hideGlobalTileTooltip?.();
        openMobileItemInfoPopin(tileEl.__itemInfoContext);
      } else {
        showGlobalTileTooltip(tileEl, true, "longpress");
      }
    }, 650);
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
    tileEl.addEventListener(eventName, clearLongPress);
  });

  tileEl.addEventListener("click", (event) => {
    if (!longPressTriggered && tileEl.dataset.longPressTooltipOpen !== "1") return;

    event.preventDefault();
    event.stopImmediatePropagation();
    delete tileEl.dataset.longPressTooltipOpen;
    longPressTriggered = false;
  }, true);

  tileEl.addEventListener("contextmenu", (event) => {
    if (tileEl.matches?.(".equip-slot, .shop-owned-icon-tile") || shouldShowSpecialTooltipOnClick() || longPressTriggered || tileEl.dataset.longPressTooltipOpen === "1") {
      event.preventDefault();
      event.stopPropagation();
    }
  });
}

function bindSpecialTileTooltip(tileEl) {
  let longPressTimer = null;
  let longPressTriggered = false;

  const clearLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  // Les tuiles du plateau n'ont pas de contexte d'objet.
  // On garde uniquement le tooltip global des runes spéciales.
  bindGlobalTileTooltip(tileEl);

  tileEl.addEventListener("pointerdown", (event) => {
    if (!shouldShowSpecialTooltipOnClick()) return;
    if (event.pointerType === "mouse") return;

    longPressTriggered = false;
    clearLongPress();

    longPressTimer = setTimeout(() => {
      longPressTriggered = true;
      tileEl.dataset.longPressTooltipOpen = "1";
      showGlobalTileTooltip(tileEl, true, "longpress");
    }, 850);
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
    tileEl.addEventListener(eventName, clearLongPress);
  });

  tileEl.addEventListener("contextmenu", (event) => {
    if (!shouldShowSpecialTooltipOnClick()) return;
    if (longPressTriggered || tileEl.dataset.longPressTooltipOpen === "1") {
      event.preventDefault();
    }
  });
}

function getBoardCorruptionMode(tileData) {
  const levelId = Number(state.currentLevel?.id || 0);

  if (levelId === 9) return "all";
  if (levelId === 8 && tileData?.special) return "special";

  return "";
}

let boardPointerDragState = null;

function resetBoardPointerDrag() {
  boardPointerDragState = null;
}

function isMobileBoardTapInput(event = null) {
  return (
    event?.pointerType === "touch" ||
    event?.pointerType === "pen" ||
    event?.changedTouches?.length > 0 ||
    isSmartphone?.() ||
    window.matchMedia?.("(pointer: coarse)")?.matches ||
    window.innerWidth <= 760
  );
}

function handleBoardTileTap(div, r, c, event = null) {
  const shouldRestoreSpecialTooltip = !!(
    div?.classList?.contains("special-tile") &&
    div?.dataset?.tooltip &&
    isMobileBoardTapInput(event)
  );

  closeSpecialTileTooltipBeforeBoardMutation?.();

  if (!div || div.dataset.longPressTooltipOpen === "1") {
    if (div) delete div.dataset.longPressTooltipOpen;
    return;
  }

  if (event) {
    event.preventDefault?.();
    event.stopPropagation?.();
  }

  div.dataset.pointerTapHandled = "1";
  onTileClick(r, c);

  // Mobile : un tap court doit aussi afficher la popin d'aide des runes spéciales.
  // On la rouvre après onTileClick, car la sélection peut re-render le plateau
  // et remplacer l'élément DOM qui servait d'ancre.
  if (shouldRestoreSpecialTooltip) {
    window.setTimeout(() => {
      if (!isBoardTooltipAllowedNow?.("tap")) return;
      const currentTile = els.board?.querySelector?.(`.tile[data-row="${r}"][data-col="${c}"].special-tile`);
      showGlobalTileTooltip(currentTile || div, true, "tap");
    }, 0);
  }

  window.setTimeout(() => {
    if (div.isConnected) delete div.dataset.pointerTapHandled;
  }, 120);
}

function getTileCellFromElement(element) {
  const tileEl = element?.closest?.(".tile");
  if (!tileEl || !els.board?.contains(tileEl)) return null;

  const r = Number(tileEl.dataset.row);
  const c = Number(tileEl.dataset.col);

  if (!Number.isFinite(r) || !Number.isFinite(c)) return null;
  return { r, c, el: tileEl };
}

function findAdjacentCellFromPointer(origin, clientX, clientY) {
  if (!origin || !els.board) return null;

  const { step, tile } = getBoardMetrics();
  const threshold = Math.max(12, Math.min(step || tile || 48, tile || 48) * 0.34);
  const dx = clientX - origin.clientX;
  const dy = clientY - origin.clientY;

  if (Math.max(Math.abs(dx), Math.abs(dy)) < threshold) return null;

  let target = null;
  if (Math.abs(dx) >= Math.abs(dy)) {
    target = { r: origin.r, c: origin.c + (dx > 0 ? 1 : -1) };
  } else {
    target = { r: origin.r + (dy > 0 ? 1 : -1), c: origin.c };
  }

  return isInsideBoard(target.r, target.c) ? target : null;
}

function getTileCoordsFromDataset(div, fallbackR = 0, fallbackC = 0) {
  return {
    r: Number.isFinite(Number(div?.dataset?.row)) ? Number(div.dataset.row) : fallbackR,
    c: Number.isFinite(Number(div?.dataset?.col)) ? Number(div.dataset.col) : fallbackC,
  };
}

function bindBoardTileInput(div, r, c) {
  div.dataset.row = String(r);
  div.dataset.col = String(c);

  // Les tuiles sont désormais réutilisées entre deux renderBoard().
  // On installe donc les listeners une seule fois, puis on lit row/col depuis dataset.
  if (div.dataset.boardInputBound === "1") return;
  div.dataset.boardInputBound = "1";

  div.addEventListener("dragstart", (event) => event.preventDefault());

  div.addEventListener("pointerdown", (event) => {
    const { r, c } = getTileCoordsFromDataset(div);
    if (event.button != null && event.button !== 0) return;
    const inputAllowed = isPlayerBoardInputAllowed();
    console.log("[AstreonDebug] board pointerdown", {r, c, inputAllowed, tutorialBattleActive: state.tutorialBattleActive, expectedMove: tutorialState.expectedMove, turn: state.turn, active: state.active, animating: state.animating, inputLocked: state.inputLocked});
    if (!inputAllowed) return;
    if (div.dataset.longPressTooltipOpen === "1") return;
    if (blockTutorialBoardInput({ r, c })) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    boardPointerDragState = {
      pointerId: event.pointerId,
      r,
      c,
      clientX: event.clientX,
      clientY: event.clientY,
      moved: false,
      handled: false,
      target: div,
    };

    div.classList.add("tile-pointer-active");
    event.preventDefault();

    if (event.pointerId != null && div.isConnected && event.isPrimary !== false) {
      try { div.setPointerCapture?.(event.pointerId); } catch (_) {}
    }
  });

  div.addEventListener("pointermove", (event) => {
    const drag = boardPointerDragState;
    if (!drag || drag.pointerId !== event.pointerId || drag.handled) return;

    const targetCell = findAdjacentCellFromPointer(drag, event.clientX, event.clientY);
    if (!targetCell) return;

    drag.moved = true;
    drag.handled = true;
    drag.target?.classList.remove("tile-pointer-active");
    try { drag.target?.releasePointerCapture?.(event.pointerId); } catch (_) {}
    resetBoardPointerDrag();

    state.selectedTile = null;
    const inputAllowed = isPlayerBoardInputAllowed();
    console.log("[AstreonDebug] board pointermove swap attempt", {from: {r: drag.r, c: drag.c}, to: targetCell, inputAllowed, expectedMove: tutorialState.expectedMove, tutorialBattleActive: state.tutorialBattleActive});
    if (!inputAllowed) return;
    if (!handleTutorialMoveAttempt({ r: drag.r, c: drag.c }, targetCell)) return;
    attemptSwap({ r: drag.r, c: drag.c }, targetCell);
  });

  const finishPointer = (event) => {
    const drag = boardPointerDragState;
    if (!drag || drag.pointerId !== event.pointerId) return;

    drag.target?.classList.remove("tile-pointer-active");
    try { drag.target?.releasePointerCapture?.(event.pointerId); } catch (_) {}

    if (!drag.handled && !drag.moved) {
      drag.handled = true;
      handleBoardTileTap(div, drag.r, drag.c, event);
    }

    resetBoardPointerDrag();
  };

  div.addEventListener("pointerup", finishPointer);
  div.addEventListener("pointercancel", (event) => {
    if (boardPointerDragState?.pointerId === event.pointerId) {
      boardPointerDragState.target?.classList.remove("tile-pointer-active");
      resetBoardPointerDrag();
    }
  });

  let touchTapStart = null;
  div.addEventListener("touchstart", (event) => {
    if (!isMobileBoardTapInput(event) || event.touches.length !== 1) return;

    const touch = event.touches[0];
    touchTapStart = {
      x: touch.clientX,
      y: touch.clientY,
      time: performance.now(),
    };
  }, { passive: true });

  div.addEventListener("touchend", (event) => {
    if (!touchTapStart || div.dataset.pointerTapHandled === "1") {
      touchTapStart = null;
      return;
    }

    const touch = event.changedTouches?.[0];
    if (!touch) {
      touchTapStart = null;
      return;
    }

    const dx = touch.clientX - touchTapStart.x;
    const dy = touch.clientY - touchTapStart.y;
    const distance = Math.hypot(dx, dy);
    const elapsed = performance.now() - touchTapStart.time;
    touchTapStart = null;

    if (distance <= 14 && elapsed <= 450) {
      const { r, c } = getTileCoordsFromDataset(div);
      handleBoardTileTap(div, r, c, event);
    }
  }, { passive: false });

  div.addEventListener("touchcancel", () => {
    touchTapStart = null;
  }, { passive: true });

  div.addEventListener("lostpointercapture", () => {
    if (boardPointerDragState?.target === div && !boardPointerDragState.handled) {
      div.classList.remove("tile-pointer-active");
    }
  });

  div.onclick = (event) => {
    if (div.dataset.pointerTapHandled === "1") return;
    const { r, c } = getTileCoordsFromDataset(div);
    handleBoardTileTap(div, r, c, event);
  };
}

function boardTileSignature(tileData) {
  if (!tileData) return "empty";
  return [
    tileData.type,
    tileData.special || "",
    getBoardCorruptionMode(tileData) || "",
  ].join("|");
}

function updateBoardTileElement(div, tileData) {
  const signature = boardTileSignature(tileData);
  if (div.dataset.tileSignature === signature) return;

  div.dataset.tileSignature = signature;
  div.className = `tile ${tileData.type}`;
  div.removeAttribute("data-special");
  div.removeAttribute("data-tooltip");
  div.removeAttribute("data-corruption-letter");
  div.textContent = "";

  if (tileData.special) {
    div.classList.add("special-tile", `special-${tileData.special}`);
    div.dataset.special = tileData.special;

    const specialHelp = {
      explosive: currentLanguage === "fr"
        ? "Rune explosive : créée par un alignement de 4 blocs, détruit toute sa ligne et sa colonne lorsqu'elle est détruite."
        : "Explosive rune: created by a 4-block match, destroys its entire row and column when triggered.",
      major: currentLanguage === "fr"
        ? "Rune majeure : détruit toutes les runes du même type lorsqu'elle est détruite."
        : "Major rune: destroys all runes of the same type when triggered.",
      unstable: currentLanguage === "fr"
        ? "Rune instable : apparaît naturellement, change régulièrement de nature et détruit les 8 cases autour d'elle lorsqu'elle est détruite."
        : "Unstable rune: appears naturally, regularly changes its type and destroys the 8 surrounding tiles when triggered.",
      shard: currentLanguage === "fr"
        ? "Rune d'éclat : créée par un T, un L ou un +. Lorsqu'elle est détruite, elle brise seulement les 4 cases orthogonales proches."
        : "Shard rune: created by a T, L or + alignment. When triggered, it breaks only the 4 nearby orthogonal tiles.",
      "sealed-skull-pouch": currentLanguage === "fr"
        ? "Bourse-crâne scellée : se détruit uniquement dans une ligne de 4+ avec n'importe quel élément. Donne la bourse et les 3 autres manas."
        : "Sealed Skull Pouch: can only be triggered in a match of 4+ with any element. Grants the pouch and the 3 other manas."
    };

    div.dataset.tooltip = specialHelp[tileData.special] || "";
    bindSpecialTileTooltip(div);
  }

  const icon = tileData.special === SPECIAL_TILES.SEALED_SKULL_POUCH
    ? LOOTBOX_ITEM_BASE.icon
    : BOARD_TILE_IMAGES[tileData.type];
  const corruptionMode = getBoardCorruptionMode(tileData);

  if (corruptionMode) {
    const letterData = CORRUPTION_RUNE_LETTERS[tileData.type] || { plain: "?", zalgo: "?" };
    const letter = document.createElement("span");
    letter.className = "tile-corruption-letter";
    letter.setAttribute("aria-label", `${BOARD_TILE_LABELS[tileData.type] || tileData.type} corrompu`);
    letter.textContent = letterData.zalgo;
    div.classList.add("corrupted-rune", `corruption-${corruptionMode}`);
    div.dataset.corruptionLetter = letterData.plain;
    div.appendChild(letter);
  } else if (icon) {
    const img = document.createElement("img");
    img.className = "tile-icon";
    img.src = icon;
    img.alt = tileData.type;
    img.draggable = false;
    img.decoding = "async";
    div.appendChild(img);
  } else {
    div.textContent = tileData.type;
  }
}

// Dirty flag — évite les appels renderBoard multiples dans la même frame
let _boardDirty = false;
function scheduleRenderBoard() {
  if (_boardDirty) return;
  _boardDirty = true;
  requestAnimationFrame(() => { _boardDirty = false; renderBoard(); });
}

function renderBoard(animatedMap = {}) {
  if (!els.board) return;

  closeSpecialTileTooltipBeforeBoardMutation?.();
  resetBoardPointerDrag();

  const cache = els.board.__tileCache || (els.board.__tileCache = new Map());
  const seen = new Set();
  const fragment = document.createDocumentFragment();
  const tiles = [];
  const metrics = getBoardMetrics();
  const { tile, step, offsetX, offsetY } = metrics;

  state.board.forEach((row, r) => {
    row.forEach((tileData, c) => {
      if (!tileData) return;

      const key = tileData.id || `${r}:${c}`;
      seen.add(key);
      let div = cache.get(key);
      if (!div) {
        div = document.createElement("button");
        div.type = "button";
        cache.set(key, div);
      }

      updateBoardTileElement(div, tileData);
      div.dataset.row = String(r);
      div.dataset.col = String(c);

      div.classList.toggle("pulse-transform", !!tileData.pulse);
      div.classList.toggle("removing", !!tileData.removing);
      div.classList.toggle("spawn", !!tileData.justSpawned);
      div.classList.toggle(
        "selected",
        !!(state.selectedTile && state.selectedTile.r === r && state.selectedTile.c === c),
      );

      div.style.left = `${offsetX + c * step}px`;
      div.style.top = `${offsetY + r * step}px`;
      div.style.width = `${tile}px`;
      div.style.height = `${tile}px`;

      const anim = animatedMap[tileData.id];
      const tileTransform = anim
        ? `translate3d(${anim.dx}px, ${anim.dy}px, 0px)`
        : "translate3d(0px, 0px, 0px)";
      div.style.transform = tileTransform;
      div.style.setProperty("--tile-transform", tileTransform);

      bindBoardTileInput(div, r, c);
      fragment.appendChild(div);
      tiles.push({ div, tileData, anim });
    });
  });

  for (const [key, div] of cache.entries()) {
    if (!seen.has(key)) {
      div.remove();
      cache.delete(key);
    }
  }

  els.board.appendChild(fragment);

  const animatedTiles = tiles.filter(({ anim }) => !!anim);

  if (animatedTiles.length) {
    setBoardMotionClass(true);
    animatedTiles.forEach(({ div }) => {
      div.classList.add("tile-animating");
      div.style.transition = "none";
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        animatedTiles.forEach(({ div }) => {
          if (!div.isConnected) return;
          div.style.transition = "";
          div.style.transform = "translate3d(0px, 0px, 0px)";
          div.style.setProperty("--tile-transform", "translate3d(0px, 0px, 0px)");
        });
      });
    });
  }
}

function applyFogToLevel9(isFogged = shouldFogLevel9BossSecret()) {
  const levelId = state.currentLevel?.id;
  if (levelId !== 9) return;

  const combatEnemy = document.querySelector(
    ".combat-card.enemy .combat-portrait",
  );
  if (combatEnemy) combatEnemy.classList.toggle("fogged-portrait", isFogged);

  const sideEnemy = document.querySelector("#enemyPanelTitle .side-portrait");
  if (sideEnemy) sideEnemy.classList.toggle("fogged-portrait", isFogged);

  if (els.battleIntroEnemyImg) {
    els.battleIntroEnemyImg.classList.toggle("fogged-portrait", isFogged);
  }

  const portraits = document.querySelectorAll("#endOverlay .end-battle-enemy");

  if (portraits.length > 0) {
    portraits[0].classList.toggle("fogged-portrait", isFogged);
  }
}


function actorHasActiveStatus(actor, type) {
  return !!(actor?.statuses || []).some((s) => s.type === type && (s.turns || 0) > 0);
}

function syncCombatCardStatusFx(card, actor) {
  if (!card) return;

  const hasBurn = actorHasActiveStatus(actor, "burn");
  const hasPoison = actorHasActiveStatus(actor, "poison");
  const hasStun = actorHasActiveStatus(actor, "stun");

  card.classList.toggle("status-fx-burn", hasBurn);
  card.classList.toggle("status-fx-poison", hasPoison);
  card.classList.toggle("status-fx-stun", hasStun);
  card.classList.toggle("status-fx-active", hasBurn || hasPoison || hasStun);
}

function initHud() {
  if (!state.player || !state.enemy) return;
  setBarrier(state.player, state.player.barrier || 0);
  setBarrier(state.enemy, state.enemy.barrier || 0);

  applyEnemyTheme(state.enemy);

const playerImg = getActorImage(state.player);

const enemyImg =
  state.currentLevel?.enemyPortrait ||
  getActorImage(state.enemy);

const playerCard = document.querySelector(".combat-card.player");
const enemyCard = document.querySelector(".combat-card.enemy");

  const battleLayout = document.querySelector(".battle-layout");
  if (battleLayout) battleLayout.style.height = "calc(100vh - 108px)";

  if (playerCard) {
    playerCard.innerHTML = `
      <h3 class="combat-title" id="playerName">
        <span class="combat-portrait-wrap" aria-hidden="true">
          ${playerImg ? `<img class="combat-portrait" src="${playerImg}" alt="${localized(state.player.name)}">` : ""}
        </span>
        <span class="combat-name">${localized(state.player.name)} • ${runeIcon(state.player.attackElement)}</span>
        <span id="playerStatus" class="combat-statuses"></span>
      </h3>
      <div class="hp-bar hp-bar-labeled">
        <span id="playerHpBar" style="width:${(Math.max(0, state.player.hp) / state.player.maxHp) * 100}%"></span>
        <em id="playerHpText">
  ${state.player.hp}/${state.player.maxHp} ${t("hp")}
  • ${t("weakTo")} ${runeIcon(state.player.weakTo)}
  · ${t("strongAgainst")} ${runeIcon(strongAgainst(state.player))}
</em>
      </div>
      ${barrierBarMarkup(state.player, "player-barrier-meter")}
    `;
  }

  if (enemyCard) {
  enemyCard.classList.add("enemy-themed");

  enemyCard.innerHTML = `
    <h3 class="combat-title enemy-themed-name" id="enemyName">
      <span class="combat-portrait-wrap" aria-hidden="true">
        ${enemyImg ? `<img class="combat-portrait" src="${enemyImg}" alt="${localized(state.enemy.name)}">` : ""}
      </span>

      <span class="combat-name">
        ${localized(state.enemy.name)} • ${runeIcon(state.enemy.attackElement)}
      </span>

      <span id="enemyStatus" class="combat-statuses"></span>
    </h3>

    <div class="hp-bar hp-bar-labeled enemy-themed-bar">
      <span
        id="enemyHpBar"
        style="width:${(Math.max(0, state.enemy.hp) / state.enemy.maxHp) * 100}%"
      ></span>

      <em id="enemyHpText">
        ${state.enemy.hp}/${state.enemy.maxHp} ${t("hp")}
        • ${t("weakTo")} ${runeIcon(state.enemy.weakTo)}
        · ${t("strongAgainst")} ${runeIcon(strongAgainst(state.enemy))}
      </em>
    </div>
    ${barrierBarMarkup(state.enemy, "enemy-barrier-meter")}
  `;
}

  applyFogToLevel9();

  els.playerHpBar = document.getElementById("playerHpBar");
  els.enemyHpBar = document.getElementById("enemyHpBar");
  els.playerHpText = document.getElementById("playerHpText");
  els.enemyHpText = document.getElementById("enemyHpText");
  els.playerStatus = document.getElementById("playerStatus");
  els.enemyStatus = document.getElementById("enemyStatus");
  els.playerName = document.getElementById("playerName");
  els.enemyName = document.getElementById("enemyName");

  renderStatuses(els.playerStatus, state.player.statuses);
  renderStatuses(els.enemyStatus, state.enemy.statuses);

  syncCombatCardStatusFx(playerCard, state.player);
  syncCombatCardStatusFx(enemyCard, state.enemy);

  const stunnedTurnOverlay = Boolean(
    state.active &&
    state.turn === "player" &&
    (state.playerStunnedTurn || actorHasActiveStatus(state.player, "stun"))
  );

  els.app.classList.toggle(
    "enemy-turn",
    (state.turn === "enemy" && state.active) || stunnedTurnOverlay,
  );
  els.app.classList.toggle("player-stunned-turn", stunnedTurnOverlay);

  renderSidePanels();
  syncGoldCounter();
  updateTurnVisuals();
  maybeTriggerEnemyHpPhrase();
}

// PERF: mise a jour chirurgicale du mana et de l'XP sans reconstruire les panels
function updateSidePanelValues() {
  if (!state.player || !state.enemy || !state.save) return;

  // --- Mana joueur ---
  const playerManaRows = els.playerPanel?.querySelectorAll('.mini-mana-row strong');
  if (playerManaRows?.length) {
    ELEMENTS.forEach((el, i) => {
      if (playerManaRows[i]) playerManaRows[i].textContent = state.player.mana?.[el] ?? 0;
    });
  }

  // --- Mana ennemi ---
  const enemyManaRows = els.enemyPanel?.querySelectorAll('.mini-mana-row strong');
  if (enemyManaRows?.length) {
    ELEMENTS.forEach((el, i) => {
      if (enemyManaRows[i]) enemyManaRows[i].textContent = state.enemy.mana?.[el] ?? 0;
    });
  }

  // --- Barre XP ---
  normalizePlayerProgress();
  const level = state.save.playerLevel ?? 1;
  const xp    = state.save.playerXp ?? 0;
  const next  = level >= PLAYER_MAX_LEVEL ? 0 : xpToNextLevel(level);
  const pct   = level >= PLAYER_MAX_LEVEL ? 100 : Math.min(100, Math.floor((xp / next) * 100));

  const xpBarSpan = els.playerPanel?.querySelector('.xp-bar span');
  const xpBarEm   = els.playerPanel?.querySelector('.xp-bar em');
  const levelHead = els.playerPanel?.querySelector('.player-level-head strong');
  const spHead    = els.playerPanel?.querySelector('.player-level-head span');

  if (xpBarSpan) xpBarSpan.style.width = pct + '%';
  if (xpBarEm) xpBarEm.textContent = level >= PLAYER_MAX_LEVEL
    ? (currentLanguage === 'fr' ? 'Niveau max' : 'Max Level')
    : `${xp}/${next} XP`;
  if (levelHead) levelHead.textContent = currentLanguage === 'fr' ? `Niveau ${level}` : `Level ${level}`;
  if (spHead) spHead.textContent = currentLanguage === 'fr'
    ? `${state.save.skillPoints ?? 0} point(s) de compétence`
    : `${state.save.skillPoints ?? 0} skill point(s)`;
}


// Dirty flag updateHud — coalescence dans la même frame
let _hudDirty = false;
function scheduleUpdateHud() {
  if (_hudDirty) return;
  _hudDirty = true;
  requestAnimationFrame(() => { _hudDirty = false; updateHud(); });
}

function updateHud() {
  if (!state.player || !state.enemy) return;
  setBarrier(state.player, state.player.barrier||0);
  setBarrier(state.enemy,  state.enemy.barrier||0);
  if (els.playerHpBar) els.playerHpBar.style.width = Math.max(0,state.player.hp/state.player.maxHp*100)+"%";
  if (els.enemyHpBar)  els.enemyHpBar.style.width  = Math.max(0,state.enemy.hp /state.enemy.maxHp *100)+"%";
  if (els.playerHpText) els.playerHpText.textContent = state.player.hp+"/"+state.player.maxHp+" "+t("hp");
  if (els.enemyHpText)  els.enemyHpText.textContent  = state.enemy.hp +"/"+state.enemy.maxHp +" "+t("hp");
  syncBarrierMeter(".player-barrier-meter", state.player);
  syncBarrierMeter(".enemy-barrier-meter",  state.enemy);
  if (els.playerStatus) renderStatuses(els.playerStatus, state.player.statuses);
  if (els.enemyStatus)  renderStatuses(els.enemyStatus,  state.enemy.statuses);
  const pCard=document.querySelector(".combat-card.player");
  const eCard=document.querySelector(".combat-card.enemy");
  if (pCard) syncCombatCardStatusFx(pCard, state.player);
  if (eCard) syncCombatCardStatusFx(eCard,  state.enemy);
  const stunned=Boolean(state.active&&state.turn==="player"&&(state.playerStunnedTurn||actorHasActiveStatus(state.player,"stun")));
  if (els.app) {
    els.app.classList.toggle("enemy-turn",(state.turn==="enemy"&&state.active)||stunned);
    els.app.classList.toggle("player-stunned-turn",stunned);
  }
  const pM=document.getElementById("playerSkillsMirror");
  const eM=document.getElementById("enemySkillsMirror");
  if (pM) renderSkillsFor(state.player,state.enemy,pM,"player");
  if (eM) renderSkillsFor(state.enemy,state.player,eM,"enemy");
  syncGoldCounter?.();
  updateTurnVisuals();
  maybeTriggerEnemyHpPhrase?.();
  updateSidePanelValues();
}

function renderSidePanels() {
  const mobileMode = applySmartphoneMode();

  const playerImg = getActorImage(state.player);
  const enemyImg = state.currentLevel?.enemyPortrait || getActorImage(state.enemy);

els.playerPanelTitle.innerHTML = mobileMode
  ? `${localized(state.player.name)}`
  : `
  <div class="panel-actor-head">
    ${playerImg ? `<img class="side-portrait" src="${playerImg}" alt="${localized(state.player.name)}">` : ""}
    <div>
      <div>${localized(state.player.name)}</div>
      <div class="panel-actor-sub">${runeIcon(state.player.attackElement)} Joueur</div>
    </div>
  </div>
  ${equippedItemsHeaderMarkup()}
`;

  els.playerPanelTitle
    ?.querySelectorAll(".equipped-mini-item[data-item-preview-id]")
    .forEach((btn) => {
      const def = itemDef(btn.dataset.itemPreviewId);
      if (!def) return;
      btn.dataset.tooltip = shopItemTooltip(def, def);
      btn.setAttribute("aria-label", btn.dataset.tooltip.replace(/\n/g, " — "));
      bindMobileLongPressItemPopin(btn, {
        def,
        entry: def,
        sourceLabel: currentLanguage === "fr" ? "Équipement" : "Equipment"
      });
    });

  els.enemyPanelTitle.innerHTML = `
  <div class="panel-actor-head enemy-panel-head">
    ${enemyImg ? `<img class="side-portrait" src="${enemyImg}" alt="${localized(state.enemy.name)}">` : ""}
    <div class="panel-actor-info">
      <div class="enemy-themed-name">${localized(state.enemy.name)}</div>
      <div class="panel-actor-sub">${runeIcon(state.enemy.attackElement)} Ennemi</div>
    </div>
  </div>
`;

  applyFogToLevel9();

const playerStatsMarkup = "";

els.playerPanel.innerHTML = `
  ${playerStatsMarkup}

  ${playerXpBarMarkup()}

  <div class="side-block">
    ${mobileMode ? "" : "<h3>Mana</h3>"}
    <div class="mini-mana">
      ${ELEMENTS.map(el => `
        <div class="mini-mana-row">
          <span>${iconHtmlOf(el)}</span>
          <strong>${state.player.mana?.[el] ?? 0}</strong>
        </div>
      `).join("")}
    </div>
  </div>

  <div class="side-block">
    ${mobileMode ? "" : "<h3>Skills</h3>"}
    <div id="playerSkillsMirror"></div>
  </div>

  <div class="side-block inventory-block">
    <h3>${currentLanguage === "fr" ? "Consommables" : "Consumables"} (${(state.save?.equipment?.consumables || []).filter(s => s && (typeof s === "string" ? s : s?.id)).length})</h3>
    <div id="inventoryPanel" class="inventory-panel"></div>
  </div>
`;
els.enemyPanel.innerHTML = `
    <div class="side-block enemy-mobile-mana-block">
      ${mobileMode ? "" : `<h3>${t("mana")}</h3>`}

      <div class="mini-mana">
        ${ELEMENTS.map((el) => `
          <div class="mini-mana-row">
            <span>${iconHtmlOf(el)}</span>
            <strong>${state.enemy.mana?.[el] ?? 0}</strong>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="side-block enemy-mobile-skills-block">
      ${mobileMode ? "" : `<h3>${t("skills")}</h3>`}
      <div id="enemySkillsMirror"></div>
    </div>
  `;

  renderSkillsFor(
    state.player,
    state.enemy,
    document.getElementById("playerSkillsMirror"),
    "player",
  );
  renderSkillsFor(
    state.enemy,
    state.player,
    document.getElementById("enemySkillsMirror"),
    "enemy",
  );
  renderInventory();
}

function renderStatuses(container, statuses = []) {
  if (!container) return;

  container.innerHTML = "";

  statuses.forEach((s) => {
    if (!s || s.turns <= 0) return;

    const badge = document.createElement("span");

    badge.className = `status-badge status-badge-${s.type}`;

    // IMPORTANT :
    // on garde la logique réelle intacte,
    // mais on décale uniquement l'affichage visuel
    let visualTurns = s.turns;

    if (
      ["burn", "poison", "stun"].includes(s.type) &&
      state.turnOwnerProcessing === true
    ) {
      visualTurns += 1;
    }

    badge.textContent = visualTurns;

    switch (s.type) {
      case "burn":
        badge.title = "Brûlure";
        break;

      case "poison":
        badge.title = "Poison";
        break;

      case "stun":
        badge.title = "Stun";
        break;

      default:
        badge.title = s.type;
        break;
    }

    container.appendChild(badge);
  });
}

function statusLabel(type) {
  return (
    {
      power: "Puissance",
      burn: "Brûlure",
      poison: "Poison",
      ward: "Voile",
      stun: "Stun",
    }[type] || type
  );
}

const _skillsDirtyMap={player:true,enemy:true};
function markSkillsDirty(side){if(side)_skillsDirtyMap[side]=true;else{_skillsDirtyMap.player=true;_skillsDirtyMap.enemy=true;}}
function updateSkillButtonStates(actor,container,side){
  if(!container)return;
  const skills=actor.skills||[];
  container.querySelectorAll(".skill-btn").forEach((btn,i)=>{
    const skill=skills[i];if(!skill)return;
    const canUse=side==="player"?canAfford(actor,skill.cost)&&state.active&&state.turn==="player"&&!state.animating&&!state.inputLocked:canAfford(actor,skill.cost);
    btn.disabled=side==="player"?!canUse:true;
    if(side==="player")btn.classList.toggle("ready",canUse);
  });
}

function renderSkillsFor(actor, target, container, side) {
  if (!container) return;
  if (!_skillsDirtyMap[side] && container.querySelector(".skill-btn")) { updateSkillButtonStates(actor,container,side); return; }
  _skillsDirtyMap[side] = false;
  container.innerHTML = "";
  const skills = actor.skills || [];
  skills.forEach((skill) => {
    const canUse =
  side === "player"
    ? canAfford(actor, skill.cost) &&
      state.active &&
      state.turn === "player" &&
      !state.animating &&
      !state.inputLocked
    : canAfford(actor, skill.cost);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skill-btn";
    if (side === "enemy") btn.classList.add("enemy-skill");
    btn.disabled = side === "player" ? !canUse : true;
        if (side === "player" && canUse) btn.classList.add("ready");
    const combatGoldBadge =
      side === "player" && skill.id === "silver_broker_interest_rate"
        ? `<span class="skill-combat-gold-badge" title="${currentLanguage === "fr" ? "Or gagné pendant ce combat" : "Gold earned this battle"}">${goldIconHtml()}${Math.max(0, Math.floor(Number(state.combatGoldEarned || 0)))}</span>`
        : "";

    btn.innerHTML = `
  ${combatGoldBadge}
  ${skillImageMarkup(skill, "skill-btn-icon")}
  <span class="skill-btn-body">
    <strong>${localized(skill.name)}</strong>
    <div class="cost">Coût: ${Object.entries(skill.cost)
      .map(([k, v]) => `<span class="cost-part">${v} ${iconMarkup(iconOf(k), k, "cost-icon")}</span>`)
      .join("")}</div>
    <div class="desc">${localized(skill.desc)}</div>
  </span>`;
    if (side === "player") {
      btn.onclick = async (ev) => {
  ev.preventDefault();
  ev.stopPropagation();

  const caster = state.player;
  const skillTarget = state.enemy;

  if (!handleTutorialSkillAttempt(skill)) {
    ev.preventDefault();
    ev.stopPropagation();
    return;
  }

  debugSkillState("CLICK_START", {
    skill: localized(skill.name),
    side,
    canAffordActor: canAfford(actor, skill.cost),
    canAffordCaster: canAfford(caster, skill.cost),
    cost: skill.cost,
    actorName: localized(actor.name),
    casterName: localized(caster.name),
    targetName: localized(skillTarget.name),
    buttonDisabled: btn.disabled,
    buttonReady: btn.classList.contains("ready")
  });

  const blockedReason =
    !state.active ? "BATTLE_NOT_ACTIVE" :
    state.turn !== "player" ? "NOT_PLAYER_TURN" :
    state.animating ? "STATE_ANIMATING" :
    state.inputLocked ? "INPUT_LOCKED" :
    state.battleEnding ? "BATTLE_ENDING" :
    !canAfford(caster, skill.cost) ? "NOT_ENOUGH_MANA_OR_GOLD" :
    null;

  if (blockedReason) {
    debugSkillState("CLICK_BLOCKED", {
      reason: blockedReason,
      skill: localized(skill.name),
      caster: localized(caster.name),
      target: localized(skillTarget.name),
      cost: skill.cost,
      casterMana: { ...caster.mana },
      gold: state.save?.gold
    });

    return;
  }

  state.inputLocked = true;
  btn.disabled = true;
  btn.classList.remove("ready");

  debugSkillState("BEFORE_USE_SKILL", {
    skill: localized(skill.name)
  });

  let ok = false;

  try {
    ok = await useSkill(skill, caster, skillTarget, {
      autoAdvanceTurn: false
    });

    debugSkillState("AFTER_USE_SKILL", {
      skill: localized(skill.name),
      ok
    });
  } catch (err) {
addLog({ fr: "Erreur interne : compétence annulée.", en: "Internal error: skill canceled." }, "system");
  }

  if (!ok) {
    debugSkillState("SKILL_RETURNED_FALSE", {
      skill: localized(skill.name)
    });

    state.inputLocked = false;
    state.animating = false;
    scheduleRenderBoard();
    scheduleUpdateHud();
    return;
  }

  if (state.tutorialBattleActive && tutorialState.skillJustUsed) {
    tutorialState.skillJustUsed = false;
    state.turn = "player";
    state.inputLocked = false;
    state.animating = false;
    scheduleRenderBoard();
    scheduleUpdateHud();
    return;
  }

if (checkWin()) {
  debugSkillState("CHECKWIN_AFTER_SKILL", {
    skill: localized(skill.name)
  });

  state.animating = false;

  if (!state.battleEnding && state.active) {
    state.inputLocked = false;
  }

  scheduleRenderBoard();
  scheduleUpdateHud();
  return;
}

  debugSkillState("BEFORE_END_STATUSES", {
    skill: localized(skill.name)
  });

  processEndTurnStatuses(state.player, state.enemy);

  debugSkillState("AFTER_END_STATUSES", {
    skill: localized(skill.name)
  });

if (checkWin()) {
  debugSkillState("CHECKWIN_AFTER_STATUSES", {
    skill: localized(skill.name)
  });

  state.animating = false;

  if (!state.battleEnding && state.active) {
    state.inputLocked = false;
  }

  scheduleRenderBoard();
  scheduleUpdateHud();
  return;
}

  if (state.extraTurn) {
    debugSkillState("EXTRA_TURN_AFTER_SKILL", {
      skill: localized(skill.name)
    });

    state.extraTurn = false;
    addLog({
    fr: `${localized(state.player.name)} obtient un tour bonus.`,
    en: `${localized(state.player.name)} gains a bonus turn.`
  }, "player");

    state.inputLocked = false;
    state.animating = false;
    scheduleRenderBoard();
    scheduleUpdateHud();
    return;
  }

debugSkillState("PASS_TO_ENEMY", {
  skill: localized(skill.name)
});

state.inputLocked = true;
state.animating = false; // important : sinon enemyTurn() bloque
state.turn = "enemy";

scheduleRenderBoard();
scheduleUpdateHud();

await runTurnCycle();

if (state.active && !state.battleEnding && state.turn === "player") {
  state.animating = false;
  state.inputLocked = false;
  forceUnlockPlayerBoardInput("after-run-turn-cycle");

  scheduleRenderBoard();
  scheduleUpdateHud();
}

debugSkillState("AFTER_RUN_TURN_CYCLE", {
  skill: localized(skill.name)
});
};
    }
    container.appendChild(btn);
  });
}

function debugSkillState(label, extra = {}) {
}

function canAfford(actor, cost) {
  return Object.entries(cost).every(([k, v]) => {
    if (k === "gold") return (state.save?.gold || 0) >= v;
    return (actor.mana[k] || 0) >= v;
  });
}

function spendMana(actor, cost) {
  Object.entries(cost).forEach(([k, v]) => {
    if (k === "gold") {
      spendGold(v);
    } else {
      actor.mana[k] -= v;
    }
  });
}

function executeEffect(effect, s, caster, target) {
  const marker = effect[0];
  const action = marker === "e" ? effect[1] : effect[0];

  if (action === "elementalDamage") {
    const amount = marker === "e" ? effect[3] : effect[3];
    const element = marker === "e" ? effect[4] : effect[4];

    // Les bonus de compétence / première attaque sont centralisés dans elementalDamage(),
    // afin que les skills déclarées en tableau et les skills avec effect() utilisent la même logique.
    elementalDamage(caster, target, amount, element);
    return;
  }

  if (action === "addStatus") {
    const rawTarget = marker === "addStatus" ? effect[1] : effect[2];
    const type = marker === "addStatus" ? effect[3] : effect[3];
    const turns = marker === "addStatus" ? effect[4] : effect[4];
    const power = marker === "addStatus" ? effect[5] : effect[5];

    const realTarget =
      rawTarget === "self"
        ? caster
        : rawTarget === "target" || rawTarget == null
          ? target
          : rawTarget;

    if (!realTarget) return;

    addStatus(realTarget, type, turns, power, caster);
    return;
  }

  if (action === "heal") {
    const amount = effect[2];
    heal(caster, amount, caster);
    return;
  }

  if (action === "barrier" || action === "addBarrier") {
    const rawTarget = action === "addBarrier" ? effect[1] : "self";
    const amount = action === "addBarrier" ? effect[2] : effect[2];

    const realTarget =
      rawTarget === "self"
        ? caster
        : rawTarget === "target" || rawTarget == null
          ? target
          : rawTarget;

    if (!realTarget) return;

    state._suppressAutoBarrierLog = true;
    const beforeBarrier = realTarget.barrier || 0;
    addBarrier(realTarget, amount);
    state._suppressAutoBarrierLog = false;

    const gained = Math.max(0, (realTarget.barrier || 0) - beforeBarrier);
    if (gained > 0) logBarrierEffect(caster, realTarget, gained);
    return;
  }
}


function gainMana(actor, gains) {
  Object.entries(gains).forEach(([k, v]) => (actor.mana[k] += v));
}

function getActorPassiveName(actor, withIcon = false) {
  const name = localized(actor?.passiveName) || (currentLanguage === "fr" ? "Passif" : "Passive");
  if (withIcon && actor?.passiveIcon) {
    return `<img src="${actor.passiveIcon}" class="log-passive-icon" alt=""> ${name}`;
  }
  return name;
}

function getHeroPassiveIcon(hero) {
  return hero?.passiveIcon || "/wp-content/themes/astreon-theme/game/img/skills/test.webp";
}

function shouldDoubleAppliedPoison(source) {
  return source?.id === "moss_oracle";
}

function applyStormSavantStunManaLoss(stunnedActor) {
  const player = state?.player;
  if (!player || player.id !== "storm_savant" || stunnedActor !== state.enemy) return;

  const mana = stunnedActor.mana || {};
  const pools = ELEMENTS.filter((element) => (mana[element] || 0) > 0);
  if (!pools.length) return;

  const element = pools[Math.floor(Math.random() * pools.length)];
  mana[element] = Math.max(0, (mana[element] || 0) - 1);

  addLog({
    fr: `${getActorPassiveName(player)} : ${localized(stunnedActor.name)} perd 1 mana ${iconHtml(element)}.`,
    en: `${getActorPassiveName(player)}: ${localized(stunnedActor.name)} loses 1 ${iconHtml(element)} mana.`
  }, "player");
}
function addStatus(actor, type, turns, power = 0, source = null, options = {}) {
  const statusSource = source || state?._currentItemSource || null;
if (!actor) {
    addLog({
    fr: `Erreur interne : statut ${type} annulé.`,
    en: `Internal error: status ${type} canceled.`
  }, "system");
return;
  }

  if (!actor.statuses) {
    actor.statuses = [];
  }

  // Poison = stack indépendant
  if (type === "poison") {
    const finalPower = shouldDoubleAppliedPoison(statusSource) ? Math.max(0, power || 0) * 2 : power;

    actor.statuses.push({
      id: uid(),
      type,
      turns,
      power: finalPower,
      sourceId: statusSource?.id || null,
      justApplied: true,
    });
if (!options.silent) {
      logStatusEffect(statusSource, actor, type, turns, finalPower);
    }

    return;
  }

  // Recherche status existant
  const existing = actor.statuses.find((s) => s.type === type);

  if (existing) {
// IMPORTANT :
    // stun / freeze / silence => refresh uniquement
    // pas de stack infini
    existing.turns = Math.max(existing.turns || 0, turns);
    existing.power = Math.max(existing.power || 0, power);
} else {

    const newStatus = {
      id: uid(),
      type,
      turns,
      power,
      justApplied: true,
    };

    actor.statuses.push(newStatus);
}

  // Nettoyage sécurité
  actor.statuses = actor.statuses.filter((s) => {
    return (s.turns || 0) > 0;
  });
if (!options.silent) {
    logStatusEffect(statusSource, actor, type, turns, power);
  }
}
function hasStatus(actor, type) {
  return actor.statuses.find((s) => s.type === type);
}
function elementalMultiplier(element, target) {
  if (!element || !target) return 1;
  if (target.weakTo === element) return 1.5;
  if (ELEMENT_BEATS[target.attackElement] === element) return 0.75;
  return 1;
}
function elementalDamage(source, target, amount, element = null, options = {}) {
  const originalAmount = Math.max(0, Math.floor(amount || 0));
  let effectiveAmount = originalAmount;
  const bonusDetails = [];

  if (source?.isPlayer && state?._currentDamageAction?.type === "skill" && !options.skipAutoSkillBonuses) {
    const skillBonus = getPassiveValueCapped("skill_damage_bonus");
    if (skillBonus > 0) {
      effectiveAmount += skillBonus;
      bonusDetails.push(...passiveContributorDetails("skill_damage_bonus"));
    }

    if (source._firstStrikeBonus && !source._firstStrikeConsumed) {
      effectiveAmount += source._firstStrikeBonus;
      bonusDetails.push({
        fr: `Bonus première attaque équipé : +${source._firstStrikeBonus}`,
        en: `Equipped first-strike bonus: +${source._firstStrikeBonus}`
      });
      bonusDetails.push(...passiveContributorDetails("first_strike_bonus"));
      source._firstStrikeConsumed = true;
    }
  }

  if (Array.isArray(options.bonusDetails)) {
    bonusDetails.push(...options.bonusDetails);
  }

  const b = getDamageBreakdown(source, target, effectiveAmount, element);
  const dealt = damage(target, b.afterElement, {
    source,
    element: b.usedElement,
    baseAmount: effectiveAmount,
    silent: options.silent,
    skipDamageImpactSfx: !!options.skipDamageImpactSfx
  });

  // logDamageBreakdown uniquement hors skill (dans un skill, les dégâts sont dans le tooltip du bloc)
  const _inSkill = state?._currentDamageAction?.type === "skill";
  if (!options.silent && !_inSkill) {
    logDamageBreakdown(source, target, {
      originalAmount,
      effectiveAmount,
      bonusDetails
    }, b.usedElement, dealt);
  }
  // Pendant un skill : stocker le breakdown pour l'injecter dans le tooltip du bloc skill
  if (_inSkill) {
    if (!state._skillDamageBreakdowns) state._skillDamageBreakdowns = [];
    state._skillDamageBreakdowns.push({
      source, target, originalAmount, element: b.usedElement, dealt, bonusDetails
    });
  }

  return dealt;
}

function combatImpactText(card, text, type = "damage") {
  if (!card || !text) return;

  const fx = document.createElement("div");
  fx.className = `combat-impact-text combat-impact-text--global ${type}`;
  fx.setAttribute("aria-hidden", "true");
  fx.textContent = text;

  const mobileCentered =
    isSmartphone?.() ||
    window.matchMedia?.("(pointer: coarse)")?.matches ||
    window.innerWidth <= 760;

  if (mobileCentered) {
    fx.classList.add("combat-impact-text--mobile-center");
    fx.style.left = "50vw";
    fx.style.top = "50dvh";
  } else {
    const rect = getCombatCardRect(card);
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height * 0.42;

    fx.style.left = `${x}px`;
    fx.style.top = `${y}px`;
  }

  document.body.appendChild(fx);

  setTimeout(() => {
    fx.remove();
  }, 1550);
}

function damage(target, amount, context = {}) {
  let final = Math.max(0, Math.floor(amount || 0));
  const rawAmount = final;

  if (target.isPlayer) {
    const reduction =
      typeof getPassiveValueCapped === "function"
        ? getPassiveValueCapped("damage_reduction")
        : getPassiveValue("damage_reduction");

    final = Math.max(0, final - reduction);
  }

  if (hasStatus(target, "ward")) {
    final = Math.ceil(final / 2);
  }

  let absorbed = 0;
  setBarrier(target, target.barrier || 0);

  if (target.barrier > 0 && final > 0) {
    absorbed = Math.min(target.barrier, final);
    target.barrier -= absorbed;
    final -= absorbed;
  }

  target.hp = Math.max(0, target.hp - final);

  updateHud();

  const side = target.isPlayer ? "player" : "enemy";
  const card = document.querySelector(`.combat-card.${side}`);

  const intensity =
    final >= 24 ? 3 :
    final >= 12 ? 2 :
    final > 0 ? 1 :
    0;

  if (final > 0) {
    premiumSpawnCombatShockwave(target, context?.element || context?.attackElement || context?.type || "skull", intensity);
    pulseActor(side, "flash-hit");
    hitStopPulse(target);
    shakeActor(side, intensity);
    popBar(target.isPlayer ? els.playerHpBar : els.enemyHpBar, "hp-damage");

    combatImpactText(card, `-${final}`, "damage");

    // Son d'impact des dégâts généraux.
    // Les dégâts issus d'un match de skulls le désactivent pour éviter un doublon
    // avec le SFX skull déjà joué lors de la destruction des tuiles skull.
    if (!context?.skipDamageImpactSfx) {
      playSfxFile(SFX_FILES?.skull, 1);
    }

    shakeBoard(intensity);
    playSfx(
      intensity >= 3 ? 90 : intensity >= 2 ? 120 : 180,
      intensity >= 3 ? 0.14 : 0.09,
      intensity >= 3 ? "sawtooth" : "square"
    );
  } else if (absorbed > 0) {
    combatImpactText(card, `-${absorbed}`, "block");

    shakeActor(side, 1);
    popBar(target.isPlayer ? els.playerHpBar : els.enemyHpBar, "hp-damage");
    playSfx(240, 0.06, "triangle");
  } else {
    combatImpactText(card, "Résisté", "block");
    playSfx(260, 0.045, "triangle");
  }


  checkWin();

  return final;
}

function spawnGroupedFloatingText(cells = [], text, className = "fx-mana") {
  if (!cells.length || !els.boardFxLayer) return;

  const avg = cells.reduce(
    (acc, cell) => {
      acc.r += cell.r;
      acc.c += cell.c;
      return acc;
    },
    { r: 0, c: 0 }
  );

  avg.r /= cells.length;
  avg.c /= cells.length;

  boardFloatingText(avg.r, avg.c, text, className);
}

function heal(target, amount, source = null, options = {}) {
  const before = target.hp;
  target.hp = Math.min(target.maxHp, target.hp + amount);
  const healed = target.hp - before;

  if (healed > 0) {
    playSfx(660, 0.12, "sine");
    pulseActor(target.isPlayer ? "player" : "enemy", "flash-heal");
    popBar(target.isPlayer ? els.playerHpBar : els.enemyHpBar, "hp-heal");
    combatImpactText(
  target.isPlayer
    ? document.querySelector(".combat-card.player")
    : document.querySelector(".combat-card.enemy"),
  `+${healed}`,
  "heal",
);

    if (!options.silent) {
      logHealEffect(source || target, target, amount, healed);
    }
  }

  return healed;
}

function forceUnlockPlayerBoardInput(reason = "") {
  if (!state.active || state.battleEnding || state.turn !== "player" || state.animating) return false;

  // Correctif stabilité : après certaines cascades/bonus de l'ennemi, le tour revient bien
  // au joueur mais inputLocked ou les classes visuelles enemy-turn peuvent rester bloqués.
  state.inputLocked = false;
  resetBoardPointerDrag?.();

  const app = document.querySelector(".app");
  const gameScreen = document.getElementById("gameScreen");
  [app, gameScreen].forEach((el) => {
    if (!el) return;
    el.classList.remove("enemy-turn", "player-stunned-turn");
    el.classList.add("player-turn");
  });

  // Sécurité : une intro déjà fermée ne doit jamais laisser une couche invisible capter les clics.
  if (state.battleIntroClosed && els.battleIntroOverlay && !els.battleIntroOverlay.classList.contains("hidden")) {
    closeModal?.(els.battleIntroOverlay);
  }

  return true;
}

function getBoardInputBlockedReason() {
  if (state.active && !state.battleEnding && state.turn === "player" && !state.animating && state.inputLocked) {
    forceUnlockPlayerBoardInput("board-input-check");
  }

  return !state.active ? "BATTLE_NOT_ACTIVE" :
    state.battleEnding ? "BATTLE_ENDING" :
    state.turn !== "player" ? "NOT_PLAYER_TURN" :
    state.animating ? "STATE_ANIMATING" :
    state.inputLocked ? "INPUT_LOCKED" :
    null;
}

function isPlayerBoardInputAllowed() {
  return getBoardInputBlockedReason() === null;
}

function onTileClick(r, c) {
    debugSkillState("TILE_CLICK", { r, c });

  const tileBlockedReason = getBoardInputBlockedReason();

if (tileBlockedReason) {

  debugSkillState("TILE_CLICK_BLOCKED", {
    reason: tileBlockedReason,
    r,
    c
  });

  return;
}

  if (blockTutorialBoardInput({ r, c })) return;

  const pos = { r, c };

  if (!state.selectedTile) {
    state.selectedTile = pos;
    scheduleRenderBoard();
    return;
  }

  if (state.selectedTile.r === r && state.selectedTile.c === c) {
    state.selectedTile = null;
    renderBoard();
    return;
  }

  if (!adjacent(state.selectedTile, pos)) {
    state.selectedTile = pos;
    renderBoard();
    return;
  }

  if (!handleTutorialMoveAttempt(state.selectedTile, pos)) {
    return;
  }

  attemptSwap(state.selectedTile, pos);
  state.selectedTile = null;
}

async function animateSwap(a, b) {
  const tileA = state.board[a.r][a.c];
  const tileB = state.board[b.r][b.c];
  const metrics = lockBoardMetrics();
  const posA = { x: metrics.offsetX + a.c * metrics.step, y: metrics.offsetY + a.r * metrics.step };
  const posB = { x: metrics.offsetX + b.c * metrics.step, y: metrics.offsetY + b.r * metrics.step };

  premiumSpawnSwapTrail(a, b);

  try {
    renderBoard({
      [tileA.id]: { dx: posB.x - posA.x, dy: posB.y - posA.y },
      [tileB.id]: { dx: posA.x - posB.x, dy: posA.y - posB.y },
    });

    await sleep(SWAP_MS);
  } finally {
    setBoardMotionClass(false);
    unlockBoardMetrics();
  }
}

async function attemptSwap(a, b) {
  const blockedReason = getBoardInputBlockedReason();
  if (blockedReason) {
    debugSkillState("SWAP_BLOCKED", { reason: blockedReason, a, b });
    return false;
  }

  state.animating = true;
  state.inputLocked = true;

  try {
    swap(state.board, a, b);
    playSfx(420, 0.07, "triangle");
    await animateSwap(a, b);

    const matches = findMatches(state.board);

    if (!matches.length) {
      swap(state.board, a, b);
      await animateSwap(a, b);
      addLog({ fr: "Échange invalide.", en: "Invalid swap." }, "system");
      playSfx(180, 0.12, "sawtooth");
      return false;
    }

    await resolveMatches(matches, state.player, state.enemy);

    if (checkWin()) {
      return true;
    }

    processEndTurnStatuses(state.player, state.enemy);
    if (checkWin()) return true;

    if (state.extraTurn) {
  state.extraTurn = false;
  addLog({
    fr: `${localized(state.player.name)} obtient un tour bonus.`,
    en: `${localized(state.player.name)} gains a bonus turn.`
  }, "player");

  state.animating = false;
  state.inputLocked = false;
  updateHud();

  return true;
}

    state.animating = false;
state.inputLocked = true;

state.turn = "enemy";
updateHud();

await runTurnCycle();
return true;

  } catch (err) {
if (state?._logCapture) endCompactLogCapture();
console.error("Movement resolution failed", err);
addLog({ fr: "Erreur interne : mouvement annulé.", en: "Internal error: move canceled." }, "system");
    return false;

  } finally {
    state.animating = false;

if (state.active && !state.battleEnding && state.turn === "player" && !state.animating) {
  state.inputLocked = false;
}

state.selectedTile = null;
renderBoard();
updateHud();
  }
}

function finishDefeat() {
  forceCloseSpecialTileInfoPopins?.();

  addLog({
    fr: `${localized(state.player?.name) || "Le héros"} est vaincu.`,
    en: `${localized(state.player?.name) || "The hero"} has been defeated.`
  }, "system");
  refreshShopMarketAfterResolvedBattle();
  saveCampaign?.();
  showEndMessage(false);
}

function cellKey(r, c) {
  return `${r},${c}`;
}

function parseCellKey(key) {
  const [r, c] = key.split(",").map(Number);
  return { r, c };
}

function isInsideBoard(r, c) {
  return r >= 0 && r < SIZE && c >= 0 && c < SIZE;
}

function cellsAround(r, c, radius = 1) {
  const cells = [];

  for (let rr = r - radius; rr <= r + radius; rr++) {
    for (let cc = c - radius; cc <= c + radius; cc++) {
      if (isInsideBoard(rr, cc)) cells.push({ r: rr, c: cc });
    }
  }

  return cells;
}

function crossCells(r, c) {
  const cells = [];

  for (let i = 0; i < SIZE; i++) {
    cells.push({ r, c: i });
    cells.push({ r: i, c });
  }

  return dedupeCells(cells);
}

function orthogonalNeighborCells(r, c) {
  return [
    { r, c },
    { r: r - 1, c },
    { r: r + 1, c },
    { r, c: c - 1 },
    { r, c: c + 1 }
  ].filter((cell) => isInsideBoard(cell.r, cell.c));
}

function allCellsOfType(type) {
  const cells = [];

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (state.board[r][c]?.type === type) {
        cells.push({ r, c });
      }
    }
  }

  return cells;
}

function getMatchOrientation(group) {
  if (!Array.isArray(group) || group.length < 2) return "single";

  const sameRow = group.every(({ r }) => r === group[0].r);
  if (sameRow) return "horizontal";

  const sameColumn = group.every(({ c }) => c === group[0].c);
  if (sameColumn) return "vertical";

  return "shape";
}

function getGroupTileType(group) {
  const first = group?.[0];
  return first ? state.board[first.r]?.[first.c]?.type : null;
}

function classifyBentMatchShape(horizontalGroup, verticalGroup, intersection) {
  const horizontalColumns = horizontalGroup.map(({ c }) => c);
  const verticalRows = verticalGroup.map(({ r }) => r);

  const atHorizontalEnd = intersection.c === Math.min(...horizontalColumns) || intersection.c === Math.max(...horizontalColumns);
  const atVerticalEnd = intersection.r === Math.min(...verticalRows) || intersection.r === Math.max(...verticalRows);

  if (atHorizontalEnd && atVerticalEnd) return "L";
  if (!atHorizontalEnd && !atVerticalEnd) return "+";
  return "T";
}

function getSpecialTileCreation(matches) {
  const creations = new Map();
  const horizontalGroups = [];
  const verticalGroups = [];

  matches.forEach((group) => {
    if (!Array.isArray(group) || group.length < 3) return;

    const orientation = getMatchOrientation(group);
    const type = getGroupTileType(group);
    if (!type) return;

    if (orientation === "horizontal") horizontalGroups.push({ group, type });
    if (orientation === "vertical") verticalGroups.push({ group, type });
  });

  horizontalGroups.forEach((horizontal) => {
    verticalGroups.forEach((vertical) => {
      if (horizontal.type !== vertical.type) return;

      const intersection = horizontal.group.find((hCell) =>
        vertical.group.some((vCell) => vCell.r === hCell.r && vCell.c === hCell.c)
      );

      if (!intersection) return;

      const combinedCells = dedupeCells([...horizontal.group, ...vertical.group]);
      if (combinedCells.length < 5) return;

      const alreadyHasSpecial = combinedCells.some(({ r, c }) => state.board[r][c]?.special);
      if (alreadyHasSpecial) return;

      const key = cellKey(intersection.r, intersection.c);
      creations.set(key, {
        type: horizontal.type,
        special: SPECIAL_TILES.SHARD,
        shape: classifyBentMatchShape(horizontal.group, vertical.group, intersection)
      });
    });
  });

  matches.forEach((group) => {
    if (group.length < 4) return;

    const alreadyHasSpecial = group.some(({ r, c }) => state.board[r][c]?.special);
    if (alreadyHasSpecial) return;

    const anchor = group[Math.floor(group.length / 2)];
    const key = cellKey(anchor.r, anchor.c);
    if (creations.has(key)) return;

    const baseTile = state.board[anchor.r][anchor.c];
    if (!baseTile) return;

    creations.set(key, {
      type: baseTile.type,
      special: group.length >= 5 ? SPECIAL_TILES.MAJOR : SPECIAL_TILES.EXPLOSIVE
    });
  });

  return creations;
}

function expandSpecialCells(baseCells) {
  const result = new Map();
  const queue = [...baseCells];
  let explosiveCount = 0;
  let majorCount = 0;
  let unstableCount = 0;
  let shardCount = 0;
  let sealedSkullPouchCount = 0;

  while (queue.length) {
    const cell = queue.shift();
    if (!isInsideBoard(cell.r, cell.c)) continue;

    const key = cellKey(cell.r, cell.c);
    if (result.has(key)) continue;

    result.set(key, cell);

    const tile = state.board[cell.r][cell.c];
    if (!tile?.special) continue;

    if (tile.special === SPECIAL_TILES.EXPLOSIVE) {
      explosiveCount++;
      crossCells(cell.r, cell.c).forEach((next) => queue.push(next));
    }

    if (tile.special === SPECIAL_TILES.MAJOR) {
      majorCount++;
      allCellsOfType(tile.type).forEach((next) => queue.push(next));
    }

    if (tile.special === SPECIAL_TILES.UNSTABLE) {
      unstableCount++;
      cellsAround(cell.r, cell.c, 1).forEach((next) => queue.push(next));
    }

    if (tile.special === SPECIAL_TILES.SHARD) {
      shardCount++;
      orthogonalNeighborCells(cell.r, cell.c).forEach((next) => queue.push(next));
    }

    if (tile.special === SPECIAL_TILES.SEALED_SKULL_POUCH) {
      sealedSkullPouchCount++;
    }
  }

  return {
    cells: [...result.values()],
    explosiveCount,
    majorCount,
    unstableCount,
    shardCount,
    sealedSkullPouchCount
  };
}

function mutateUnstableTiles() {
  let changed = false;

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const tile = state.board[r][c];
      if (!tile || tile.special !== SPECIAL_TILES.UNSTABLE) continue;

      tile.unstableAge = (tile.unstableAge || 0) + 1;

      if (tile.unstableAge >= 2) {
        const oldType = tile.type;
        let newType = oldType;

        while (newType === oldType) {
          newType = TILE_TYPES[rand(TILE_TYPES.length)].key;
        }

        tile.type = newType;
        tile.unstableAge = 0;
        tile.pulse = true;
        changed = true;
      }
    }
  }

  if (changed) {
    addLog({ fr: "Des runes instables changent de nature.", en: "Unstable runes change their nature." }, "system");
  }

  return changed;
}

async function resolveMatches(initialMatches, actor, target) {
  let matches = initialMatches;
  let gotExtra = false;
  // Buffer de tour : accumule silencieusement, flush en fin de résolution
  const _tl = {
    skullDamage: 0,
    skullDetails: [],  // détails des calculs skull
    mana: {},
    manaDetails: {},   // { fire: ["3 matched", "+2 affinity"] }
    gold: 0,
    cascades: 0,
    specialRunes: new Set(),
    creations: new Set(),
    extraTurn: false,
    matchedElements: {},  // { fire: 3, skull: 1, ... } — pour le résumé log
  };

  while (matches.length) {
    const cascadeIndex = (state._premiumCascadeIndex || 0) + 1;
    state._premiumCascadeIndex = cascadeIndex;
    const specialCreations = getSpecialTileCreation(matches);
    const baseCells = dedupeCells(matches.flat());
    // Tracker les éléments matchés pour le résumé log
    baseCells.forEach(({ r, c }) => {
      const tile = state.board[r]?.[c];
      if (!tile) return;
      const elType = tile.special === SPECIAL_TILES.SKULL || tile.type === "skull" ? "skull"
        : tile.type || "unknown";
      _tl.matchedElements[elType] = (_tl.matchedElements[elType] || 0) + 1;
    });
    const sealedPouchMatchKeys = new Set();
    matches.forEach((group) => {
      if (!Array.isArray(group) || group.length < 4) return;
      group.forEach(({ r, c }) => {
        if (state.board[r]?.[c]?.special === SPECIAL_TILES.SEALED_SKULL_POUCH) {
          sealedPouchMatchKeys.add(cellKey(r, c));
        }
      });
    });
    const expanded = expandSpecialCells(baseCells);
    if (expanded.sealedSkullPouchCount > 0) {
      expanded.cells = expanded.cells.filter(({ r, c }) => {
        const tile = state.board[r]?.[c];
        return tile?.special !== SPECIAL_TILES.SEALED_SKULL_POUCH || sealedPouchMatchKeys.has(cellKey(r, c));
      });
      expanded.sealedSkullPouchCount = expanded.cells.filter(({ r, c }) => state.board[r]?.[c]?.special === SPECIAL_TILES.SEALED_SKULL_POUCH).length;
    }
    const specialDestroyedThisCascade =
      expanded.explosiveCount > 0 ||
      expanded.majorCount > 0 ||
      expanded.unstableCount > 0 ||
      expanded.shardCount > 0;
    const naturalBonusThisCascade =
      !specialDestroyedThisCascade && matches.some((group) => group.length >= 4);
    if (naturalBonusThisCascade) gotExtra = true;
    const allCells = dedupeCells(expanded.cells);
    premiumSpawnComboBanner(cascadeIndex, allCells);
    premiumSpawnSpecialActivation(allCells, expanded);
    const sealedPouchDestroyedThisCascade = expanded.sealedSkullPouchCount > 0;

    const tally = {};
    const cellsByType = {};

    allCells.forEach(({ r, c }) => {
      const tile = state.board[r][c];
      if (!tile) return;

      tile.removing = true;

      if (tile.special === SPECIAL_TILES.SEALED_SKULL_POUCH) {
        return;
      }

      tally[tile.type] = (tally[tile.type] || 0) + 1;
      if (!cellsByType[tile.type]) cellsByType[tile.type] = [];
      cellsByType[tile.type].push({ r, c });
    });

    if (expanded.explosiveCount > 0) {
      _tl.specialRunes.add(currentLanguage === "fr" ? "Rune explosive" : "Explosive rune");
      shakeBoard(2);
      playSfx(120, 0.14, "square");
    }

    if (expanded.majorCount > 0) {
      _tl.specialRunes.add(currentLanguage === "fr" ? "Rune majeure" : "Major rune");
      shakeBoard(3);
      playSfx(90, 0.16, "sawtooth");
    }

    if (expanded.unstableCount > 0) {
      _tl.specialRunes.add(currentLanguage === "fr" ? "Rune instable" : "Unstable rune");
      shakeBoard(3);
      playSfx(70, 0.16, "triangle");
    }

    if (expanded.shardCount > 0) {
      _tl.specialRunes.add(currentLanguage === "fr" ? "Rune d’éclat" : "Shard rune");
      shakeBoard(1);
      playSfx(180, 0.12, "triangle");
    }

    if (sealedPouchDestroyedThisCascade) {
      shakeBoard(2);
      playSfx(220, 0.16, "triangle");
    }

    for (const [type, count] of Object.entries(tally)) {
      playMatchElementSfx(type, count);
    }

    if (actor.isPlayer) {
      for (const [type, count] of Object.entries(tally)) {
        gainBlockXp(type, count, cellsByType[type]);
      }
    }

    for (const [type, count] of Object.entries(tally)) {
      if (type === "skull") {
        spawnGroupedFloatingText(cellsByType[type], `-${count}`, "fx-damage");
      } else if (type === "gold") {
        spawnGroupedFloatingText(cellsByType[type], `+${count} or`, "fx-gold");
      } else if (ELEMENTS.includes(type)) {
        const manaFxClass =
          type === "fire"
            ? "fx-fire"
            : type === "water"
              ? "fx-water"
              : type === "nature"
                ? "fx-nature"
                : type === "electric"
                  ? "fx-electric"
                  : "fx-mana";

        spawnGroupedFloatingText(cellsByType[type], `+${count} mana`, manaFxClass);

        const manaTarget = getManaTargetEl(actor, type);
        const metrics = getBoardMetrics();
  const { tile, step, offsetX, offsetY } = metrics;

        cellsByType[type].slice(0, 3).forEach(({ r, c }, index) => {
          const pos = boardPos(r, c);
          setTimeout(() => {
            spawnManaTrail(pos.x + tile / 2, pos.y + tile / 2, manaTarget, type);
          }, index * 45);
        });
      }
    }

    for (const [type, cells] of Object.entries(cellsByType)) {
      premiumSpawnElementExplosion(cells, type, Math.max(1, Math.ceil((tally[type] || 1) / 3)));
    }

    renderBoard();
    shakeBoard(1);
    await sleep(REMOVE_MS);

    allCells.forEach(({ r, c }) => {
      const key = cellKey(r, c);
      const creation = specialCreations.get(key);
      const removedTile = state.board[r][c];

      if (creation && removedTile?.special !== SPECIAL_TILES.SEALED_SKULL_POUCH) {
        state.board[r][c] = createTile(creation.type, creation.special);
        state.board[r][c].pulse = true;
        state.board[r][c].justSpawned = true;

        const creationLog =
          creation.special === SPECIAL_TILES.SHARD
            ? {
                fr: `Un alignement en ${creation.shape || "forme"} forge une rune d’éclat.`,
                en: `A ${creation.shape || "shaped"} match forges a shard rune.`
              }
            : creation.special === SPECIAL_TILES.UNSTABLE
              ? { fr: "Une rune instable apparaît.", en: "An unstable rune appears." }
              : creation.special === SPECIAL_TILES.MAJOR
                ? { fr: "Une rune majeure apparaît.", en: "A major rune appears." }
                : { fr: "Une rune explosive apparaît.", en: "An explosive rune appears." };

        _tl.creations.add(localized(creationLog));
        premiumSpawnRuneCreation(r, c, creation.type, creation.special);
      } else {
        state.board[r][c] = null;
      }
    });

    // Les cases détruites doivent être tassées et remplacées immédiatement.
    // Avant, le plateau restait avec des valeurs null jusqu'à la fin du calcul des gains/dégâts ;
    // si une étape intermédiaire interrompait la résolution, seules les runes restantes étaient affichées.
    await collapseAndRefillAnimated();

    if (sealedPouchDestroyedThisCascade && actor.isPlayer && !state.sealedSkullPouchObtained) {
      const added = addItemToInventory(createLootboxItem());
      if (added) {
        state.sealedSkullPouchObtained = true;
        addLog(
          { fr: SEALED_SKULL_POUCH_OBTAINED_MESSAGE, en: "Sealed Skull Pouch obtained" },
          "player",
          {
            type: "reward",
            title: { fr: "Récompense rare obtenue", en: "Rare reward obtained" },
            details: [
              { fr: "Inventaire : +1 Bourse-crâne scellée", en: "Inventory: +1 Sealed Skull Pouch" },
              { fr: "Les 3 autres runes de la ligne ont aussi donné leur mana normalement.", en: "The 3 other runes in the line also granted their mana normally." }
            ]
          }
        );
        showSealedSkullPouchRewardPopin?.();
        spawnGroupedFloatingText(allCells, SEALED_SKULL_POUCH_OBTAINED_MESSAGE, "fx-gold");
        renderInventory?.();
        updateLootboxNotificationBadges?.();
      }
    }

    // PERF: accumulation silencieuse des gains/degats, flush unique apres
    let _batchSkullDamage = 0;
    let _batchSkullBonusDetails = [];
    let _batchGoldGain = 0;
    const _batchManaGains = {};

    for (const [type, count] of Object.entries(tally)) {
      if (type === "skull") {
        const skullBaseDamage = count >= 5 ? 10 : count === 4 ? 7 : 5;
        let skullDamage = skullBaseDamage;
        const skullBonusDetails = [
          { fr: `Skulls alignés : ${count} → ${skullBaseDamage}`, en: `Matched skulls: ${count} → ${skullBaseDamage}` }
        ];
        const specialBonus =
          expanded.explosiveCount * 3 +
          expanded.majorCount * 5 +
          expanded.unstableCount * 4 +
          expanded.shardCount * 2;
        skullDamage += specialBonus;
        if (specialBonus > 0) {
          skullBonusDetails.push({
            fr: `Runes spéciales détruites : +${specialBonus}`,
            en: `Destroyed special runes: +${specialBonus}`
          });
        }
        if (actor.isPlayer) {
          const skullPassiveBonus = getPassiveValueCapped("skull_bonus_flat");
          skullDamage += skullPassiveBonus;
          if (skullPassiveBonus > 0) skullBonusDetails.push(...passiveContributorDetails("skull_bonus_flat"));
        }
        const power = hasStatus(actor, "power");
        if (power) {
          skullDamage += power.power;
          skullBonusDetails.push({ fr: `Statut Puissance : +${power.power}`, en: `Power status: +${power.power}` });
        }
        if (actor.isPlayer && actor._firstStrikeBonus && !actor._firstStrikeConsumed) {
          skullDamage += actor._firstStrikeBonus;
          skullBonusDetails.push({
            fr: `Bonus première attaque équipé : +${actor._firstStrikeBonus}`,
            en: `Equipped first-strike bonus: +${actor._firstStrikeBonus}`
          });
          skullBonusDetails.push(...passiveContributorDetails("first_strike_bonus"));
          actor._firstStrikeConsumed = true;
        }
        _batchSkullDamage += skullDamage;
        _batchSkullBonusDetails.push(...skullBonusDetails);

      } else if (type === "gold") {
        let goldGain = count;
        goldGain += expanded.explosiveCount;
        goldGain += expanded.majorCount * 2;
        _batchGoldGain += goldGain;

      } else if (ELEMENTS.includes(type)) {
        let manaGain = count;
        manaGain += expanded.explosiveCount;
        manaGain += expanded.majorCount * 2;
        manaGain += expanded.unstableCount;
        if (actor.affinities[type]) manaGain += actor.affinities[type];
        _batchManaGains[type] = (_batchManaGains[type] || 0) + manaGain;
      }
    }

    // PERF: flush unique - un seul updateHud() par etape de cascade
    if (_batchSkullDamage > 0) {
      elementalDamage(actor, target, _batchSkullDamage, actor.attackElement, {
        bonusDetails: _batchSkullBonusDetails,
        skipDamageImpactSfx: true
      });
      _tl.skullDamage += _batchSkullDamage;
      _tl.cascades += 1;
      if (_batchSkullBonusDetails?.length) _tl.skullDetails.push(..._batchSkullBonusDetails);
      if (checkWin()) {
        state.extraTurn = false;
        state._premiumCascadeIndex = 0;
        return;
      }
    }
    // Appliquer les gains + accumuler dans _tl (pas de log ici)
    if (_batchGoldGain > 0 && actor.isPlayer) addGold(_batchGoldGain);
    for (const [type, gain] of Object.entries(_batchManaGains)) gainMana(actor, { [type]: gain });
    _tl.gold += _batchGoldGain;
    for (const [type, gain] of Object.entries(_batchManaGains)) {
      _tl.mana[type] = (_tl.mana[type] || 0) + gain;
      if (!_tl.manaDetails[type]) _tl.manaDetails[type] = [];
      _tl.manaDetails[type].push(currentLanguage === "fr" ? `+${gain} ce tour` : `+${gain} this step`);
    }
    if (naturalBonusThisCascade) _tl.extraTurn = true;

    updateHud();

    mutateUnstableTiles();
    renderBoard();

    matches = findMatches(state.board);
  }

  if (!hasPossibleMove(state.board)) {
    state.board = createBoard();
    addLog({ fr: "Le plateau est épuisé : nouveau plateau.", en: "The board is exhausted: new board." }, "system");
    renderBoard();
  }

  // === LOG CONDENSÉ DE FIN DE TOUR ===
  const _side = actor.isPlayer ? "player" : "enemy";

  // -- Ligne d'action : éléments déplacés --
  const _elemOrder = ["fire","water","nature","electric","gold","skull"];
  const _moveIconParts = _elemOrder
    .filter(el => (_tl.matchedElements[el] || 0) > 0)
    .map(el => `${iconHtml(el)}<span class="log-elem-count">×${_tl.matchedElements[el]}</span>`);
  // Éléments non-standard
  Object.keys(_tl.matchedElements).filter(el => !_elemOrder.includes(el)).forEach(el => {
    _moveIconParts.push(`${iconHtml(el)}<span class="log-elem-count">×${_tl.matchedElements[el]}</span>`);
  });
  const _moveActionLine = _moveIconParts.length > 0
    ? (currentLanguage === "fr" ? `▸ Déplace ` : `▸ Moves `) + _moveIconParts.join(" ")
    : "";

  // -- SUMMARY (ligne compacte visible) --
  const _summaryParts = [];
  if (_tl.skullDamage > 0) _summaryParts.push(`⚔️ ${_tl.skullDamage}`);
  const _manaSummary = Object.entries(_tl.mana)
    .filter(([,g]) => g > 0)
    .map(([type, gain]) => `${gain}${iconHtml(type)}`)
    .join(" ");
  if (_manaSummary) _summaryParts.push(_manaSummary);
  if (_tl.gold > 0) _summaryParts.push(`${_tl.gold}${goldIconHtml()}`);
  if (_tl.extraTurn) _summaryParts.push("↩️");
  if (_tl.specialRunes.size > 0) _summaryParts.push("✨");

  // -- DETAILS (tooltip au hover) --
  const _detailLines = [];
  if (_tl.cascades > 1) {
    _detailLines.push(currentLanguage === "fr"
      ? `🔗 ${_tl.cascades} cascades`
      : `🔗 ${_tl.cascades} cascades`);
  }
  if (_tl.skullDamage > 0) {
    _detailLines.push(currentLanguage === "fr"
      ? `⚔️ ${_tl.skullDamage} dégâts totaux`
      : `⚔️ ${_tl.skullDamage} total damage`);
    // Dédupliquer les détails skull
    const _seenSkull = new Set();
    for (const d of _tl.skullDetails) {
      const txt = typeof d === "object" ? localized(d) : d;
      if (txt && !_seenSkull.has(txt)) { _seenSkull.add(txt); _detailLines.push(`  · ${txt}`); }
    }
  }
  for (const [type, gain] of Object.entries(_tl.mana)) {
    if (gain <= 0) continue;
    _detailLines.push(`${gain} mana ${iconHtml(type)}`);
    const steps = _tl.manaDetails[type] || [];
    if (steps.length > 1) steps.forEach(s => _detailLines.push(`  · ${s}`));
  }
  if (_tl.gold > 0) {
    _detailLines.push(currentLanguage === "fr"
      ? `${_tl.gold} ${goldIconHtml()} or gagné`
      : `${_tl.gold} ${goldIconHtml()} gold gained`);
  }
  if (_tl.specialRunes.size > 0) {
    _detailLines.push(`✨ ${[..._tl.specialRunes].join(", ")}`);
  }
  if (_tl.creations.size > 0) {
    _detailLines.push(currentLanguage === "fr"
      ? `🔮 ${[..._tl.creations].join(", ")} créée(s)`
      : `🔮 ${[..._tl.creations].join(", ")} created`);
  }
  if (_tl.extraTurn) {
    _detailLines.push(currentLanguage === "fr" ? "↩️ Tour supplémentaire" : "↩️ Extra turn");
  }

  if (_summaryParts.length > 0 || _moveActionLine) {
    addTurnSummaryLog({
      side: _side,
      actorName: actorLabel(actor),
      actionLine: _moveActionLine,
      summary: _summaryParts.join(" · "),
      details: _detailLines,
    });
  }
  // === FIN LOG ===

  state.extraTurn = gotExtra;
  state._premiumCascadeIndex = 0;
  saveCampaign();
}

async function collapseAndRefillAnimated() {
  const metrics = lockBoardMetrics();
  const oldPos = new Map();

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const tile = state.board[r][c];
      if (tile) oldPos.set(tile.id, { r, c });
    }
  }

  const newBoard = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  for (let c = 0; c < SIZE; c++) {
    let writeRow = SIZE - 1;
    for (let r = SIZE - 1; r >= 0; r--) {
      const tile = state.board[r][c];
      if (tile) {
        tile.removing = false;
        tile.justSpawned = false;
        tile.pulse = false;
        newBoard[writeRow][c] = tile;
        writeRow--;
      }
    }
    for (let r = writeRow; r >= 0; r--) {
      const tile = randomTile({ allowUnstable: true, allowSealedSkullPouch: true });
      tile.justSpawned = true;
      newBoard[r][c] = tile;
    }
  }

  state.board = newBoard;

  const animMap = {};
  const tilePixelPos = (r, c) => ({
    x: metrics.offsetX + c * metrics.step,
    y: metrics.offsetY + r * metrics.step
  });

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const tile = state.board[r][c];
      const old = oldPos.get(tile.id);
      const newPixelPos = tilePixelPos(r, c);

      if (old) {
        const oldPixelPos = tilePixelPos(old.r, old.c);
        animMap[tile.id] = {
          dx: oldPixelPos.x - newPixelPos.x,
          dy: oldPixelPos.y - newPixelPos.y,
        };
      } else {
        animMap[tile.id] = { dx: 0, dy: -metrics.step };
      }
    }
  }

  try {
    renderBoard(animMap);
    await sleep(FALL_MS);
  } finally {
    setBoardMotionClass(false);
    unlockBoardMetrics();
  }

  clearVisualFlags();
  renderBoard();
}

function clearVisualFlags() {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) {
      state.board[r][c].justSpawned = false;
      state.board[r][c].pulse = false;
      state.board[r][c].removing = false;
    }
}

async function pulseTransforms() {
  renderBoard();
  await sleep(800);
  clearVisualFlags();
  renderBoard();
}

function checkWin() {

  if (!state.player || !state.enemy) {
    return false;
  }

  const enemyDead = Number(state.enemy.hp) <= 0;
  const playerDead = Number(state.player.hp) <= 0;

  if (!enemyDead && !playerDead) {
    return false;
  }
// empêche double déclenchement
  if (state.battleEnding) {
return true;
  }

  state.enemy.hp = Math.max(0, state.enemy.hp);
  state.player.hp = Math.max(0, state.player.hp);

  state.battleEnding = true;

  // arrêt immédiat du gameplay
  state.active = false;
  state.inputLocked = true;
  state.animating = false;
  state.selectedTile = null;
  forceCloseSpecialTileInfoPopins?.();

  if (!state.animating) {
  renderBoard();
}

updateHud();

  setTimeout(() => {
if (enemyDead) {
      finishVictory();
    } else {
      finishDefeat();
    }

  }, 180);

  return true;
}

function finishVictory(ctx = null) {
  forceCloseSpecialTileInfoPopins?.();

  const level = ctx?.level || state.currentLevel;
  const xpResult = {};
  if (!level || !state.player || !state.save) return;

  if (state.tutorialBattleActive || level.tutorial || level.id === 0) {
    completeTutorialBattle();
    return;
  }

  const lvl = level.id;
  const enemyName = ctx?.enemyName || state.enemy?.name || localized(level.enemy?.name) || "Ennemi inconnu";
  const playerName = ctx?.playerName || state.player?.name || "Héros";

  if (!state.save.completedLevels.includes(lvl)) {
    state.save.completedLevels.push(lvl);
  }

  unlockAchievement(`level_${lvl}`);
  if (lvl >= TRUE_END_LEVEL_ID && state.save.heroId) {
    unlockAchievement(`hero_complete_${state.save.heroId}`);
  }
  if (lvl > TRUE_END_LEVEL_ID) {
    unlockAchievement("true_ending");
  }

  state.save.unlockedLevel = Math.max(
    state.save.unlockedLevel || 1,
    Math.min(LEVELS.length, lvl + 1)
  );

  if (lvl === 8) {
    state.save.trueEndUnlocked = true;
  }

  ensureInventoryShape();

  const victoryChest = createLootboxItem();
  const added = addItemToInventory(victoryChest);

  refreshShopMarketAfterResolvedBattle();

  saveCampaign();
  updateSaveSummary();
  renderInventory?.();
  renderShopInventory?.();
  renderEquipmentOverlay?.(state.equipmentActiveTab || "all");
  updateLootboxNotificationBadges?.();

  addLog({
    fr: `${playerName} triomphe de ${enemyName}.`,
    en: `${playerName} triumphs over ${enemyName}.`
  }, "system");

  const levelUpText = xpResult.levelsGained > 0
    ? ` Niveau supérieur ! +${xpResult.levelsGained} point(s) de compétence.`
    : "";

  const rewardLine = {
  speaker: "system",
  text: {
    fr: added
      ? `Récompense obtenue : Bourse-crâne scellée.${levelUpText}`
      : `Récompense non ajoutée : impossible de stocker la Bourse-crâne scellée.${levelUpText}`,

    en: added
      ? `Reward obtained: Sealed Skull Pouch.${levelUpText}`
      : `Reward not added: unable to store the Sealed Skull Pouch.${levelUpText}`,
  },
};

  const baseLines = getEndBattleDialogue("victory", lvl).map(line => ({ ...line }));
  const insertAt = Math.max(0, baseLines.length - 1);
  baseLines.splice(insertAt, 0, rewardLine);

  els.endTitle.textContent =
  lvl === 8
    ? currentLanguage === "fr"
      ? "Victoire majeure"
      : "Major Victory"
    : currentLanguage === "fr"
      ? "Victoire"
      : "Victory";

  if (lvl === 9) {
    renderEndBattleDialogue(
      baseLines,
      els.endTitle.textContent,
      () => handleHiddenLevelResult(true)
    );
  } else {
    renderEndBattleDialogue(baseLines, els.endTitle.textContent, lvl === 8);
  }

  openModal(els.endOverlay, els.closeEndBtn);
}

function stopCorruptionWhispers() {
  clearTimeout(corruptionWhisperTimer);
  corruptionWhisperTimer = null;

  document
    .querySelectorAll(".corruption-whisper")
    .forEach((el) => el.remove());

  if (Array.isArray(state.corruptionGlitchSounds)) {
    state.corruptionGlitchSounds.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
      audio.src = "";
      audio.load();
    });
    state.corruptionGlitchSounds = [];
  }

  if (Array.isArray(state.corruptionGlitchNodes)) {
    state.corruptionGlitchNodes.forEach(({ gain, oscillators }) => {
      try {
        gain.gain.cancelScheduledValues(0);
        gain.gain.setValueAtTime(0.0001, getAudioCtx().currentTime);
      } catch (_) {}

      oscillators.forEach((osc) => {
        try {
          osc.stop();
        } catch (_) {}
        try {
          osc.disconnect();
        } catch (_) {}
      });

      try {
        gain.disconnect();
      } catch (_) {}
    });
    state.corruptionGlitchNodes = [];
  }
}

function showTrueFinalReward() {
  stopCorruptionWhispers();
  playMusic("/wp-content/themes/astreon-theme/game/music/ash_rain_ember.mp3");

  const modal = els.endOverlay;
  if (!modal) return;

  modal.querySelector(".end-true-final-reward")?.remove();

  const rewardDiv = document.createElement("div");
  rewardDiv.className = "end-true-final-reward";

  rewardDiv.innerHTML = `
  <div class="true-final-card">
    <div class="true-final-text">
      <h2 class="true-final-title">Fin véritable</h2>
      <p class="true-final-desc">
        Le sceau est brisé. Les fragments se rappellent enfin leur forme.
        Astréon n'était pas un royaume à sauver. C'était une prison à refermer.
      </p>
      <p class="true-final-unlock">Fin véritable débloquée</p>
    </div>

    <div class="true-final-image">
      <img src="/wp-content/themes/astreon-theme/game/img/enemies/au_dela_trone_dead.webp"
           alt="Trône vaincu"
           loading="lazy">
    </div>

    <div class="true-final-actions">
      <button id="openTrueCreditsBtn" class="primary true-final-btn" type="button">
        Voir les crédits
      </button>
    </div>
  </div>
`;

  modal.querySelector(".end-true-final-reward")?.remove();

const defaultCard = modal.querySelector(".modal-card.end-card");
if (defaultCard) {
  defaultCard.style.display = "none";
}

modal.appendChild(rewardDiv);

  const btn = rewardDiv.querySelector("#openTrueCreditsBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");

      const credits = document.getElementById("trueEndingCreditsOverlay");
      if (credits) {
        stopCorruptionWhispers();
        credits.classList.remove("hidden");
        credits.setAttribute("aria-hidden", "false");
      }
    });
  }
}

function showTrueFinaleIntro() {
  const lines = TRUE_END_MESSAGES.trueFinaleIntro.map((text) => ({
    speaker: "enemy",
    text,
  }));

  renderEndBattleDialogue(lines, "La vérité se révèle", () => {
    // Après le dialogue, lance la vraie finale
    setTimeout(() => {
      showTrueFinaleBattle();
    }, 1000);
  });
}

function showTrueFinaleBattle() {
  // Combat spécial finale vraie (optionnel : ennemi plus fort)
  state.currentLevel = {
    id: 10,
    name: { fr: "Le Trône assemblé", en: "The Assembled Throne" },
    enemy: {
      name: { fr: "Le Trône", en: "The Throne" },
      maxHp: 280,
      hp: 280,
      affinities: { fire: 1, water: 1, nature: 1, electric: 1 },
      attackElement: "nature",
      ai: "control",
      skills: [
        {
          id: "throne_grip",
          name: { fr: "Étreinte du trône", en: "Throne’s Grasp" },
          cost: { nature: 12, water: 8 },
          desc: { fr: "Poison + stun massif.", en: "Massive poison + stun." },
          effects: [
            ["addStatus", null, null, "poison", 4, 6],
            ["addStatus", null, null, "stun", 2, 0],
          ],
        },
        {
          id: "eternal_call",
          name: { fr: "Appel éternel", en: "Eternal Call" },
          cost: { electric: 12 },
          desc: { fr: "Dégâts massifs.", en: "Massive damage." },
          effects: [["e", "elementalDamage", null, 28, "nature"]],
        },
      ],
    },
  };

  startLevel(state.currentLevel);
}

function processEndTurnStatuses(activeActor, opposingActor) {
  if (!activeActor) return;

  activeActor.statuses = activeActor.statuses.filter((status) => {
    if (status.type === "burn") {
      const dmg = status.power || 3;
      const dealt = elementalDamage(opposingActor, activeActor, dmg, "fire", { silent: true });
      const tooltip = buildDamageTooltip(opposingActor, activeActor, dmg, "fire", dealt);
      addTurnSummaryLog({
        side: actorSide(activeActor),
        actorName: actorLabel(activeActor),
        actionLine: `▸ <strong>${t("logSuffersBurn")}</strong>`,
        summary: `🔥 <strong>-${dealt} ${t("logHpUnit")}</strong>${status.turns > 1 ? ` · ${t("logTurnsLeft")} ${status.turns - 1} tour(s)` : ` · ${t("logLastTurn")}`}`,
        details: tooltip,
      });
      status.turns -= 1;
    }

    else if (status.type === "poison") {
      const dmg = status.power || 4;
      const dealt = elementalDamage(opposingActor, activeActor, dmg, "nature", { silent: true });
      const tooltip = buildDamageTooltip(opposingActor, activeActor, dmg, "nature", dealt);
      addTurnSummaryLog({
        side: actorSide(activeActor),
        actorName: actorLabel(activeActor),
        actionLine: `▸ <strong>${t("logSuffersPoison")}</strong>`,
        summary: `☠️ <strong>-${dealt} ${t("logHpUnit")}</strong>${status.turns > 1 ? ` · ${t("logTurnsLeft")} ${status.turns - 1} tour(s)` : ` · ${t("logLastTurn")}`}`,
        details: tooltip,
      });
      status.turns -= 1;
    }

    else if (status.type === "ward") {
      status.turns -= 1;
    }

    else if (status.type === "power") {
      status.turns -= 1;
    }

    return status.turns > 0;
  });

  updateHud();
}

async function useSkill(skill, caster, target, options = {}) {
  debugSkillState("USE_SKILL_ENTER", {
  skill: localized(skill.name),
  caster: localized(caster.name),
  target: localized(target.name),
  cost: skill.cost,
  casterMana: { ...caster.mana },
  canAffordCaster: canAfford(caster, skill.cost),
  options
});
  const { autoAdvanceTurn = true } = options;

  const useSkillBlockedReason =
  !canAfford(caster, skill.cost) ? "NOT_ENOUGH_MANA_OR_GOLD" :
  !state.active ? "BATTLE_NOT_ACTIVE" :
  state.battleEnding ? "BATTLE_ENDING" :
  caster.isPlayer && state.animating ? "PLAYER_SKILL_WHILE_ANIMATING" :
  null;

if (useSkillBlockedReason) {
  debugSkillState("USE_SKILL_BLOCKED", {
    reason: useSkillBlockedReason,
    skill: localized(skill.name),
    caster: localized(caster.name),
    target: localized(target.name),
    cost: skill.cost,
    casterMana: { ...caster.mana },
    gold: state.save?.gold
  });

  return false;
}

  const beforeCaster = snapshotActor(caster);
  const beforeTarget = snapshotActor(target);

  spendMana(caster, skill.cost);
  state._skillDamageBreakdowns = [];
  beginCompactLogCapture();

  castAnticipation(caster);
  premiumSpawnSkillScreenPulse(skill, caster);
  playSfx(caster.isPlayer ? 620 : 300, 0.05, "triangle");

  if (caster.isPlayer) {
    await showPlayerSkillCastAnimation(skill);
  } else {
    await showEnemySkillCastAnimation(skill);
  }

  let wonDuringSkill = false;

  const previousDamageAction = state._currentDamageAction;
  const previousAutoLogBarrierGains = state._autoLogBarrierGains;
  const previousCurrentSkillCaster = state._currentSkillCaster;
  const previousSuppressAutoBarrierLog = state._suppressAutoBarrierLog;
  state._currentDamageAction = {
    type: "skill",
    name: localized(skill.name),
    skill
  };
  state._autoLogBarrierGains = true;
  state._currentSkillCaster = caster;
  state._suppressAutoBarrierLog = false;

  try {
    if (typeof skill.effect === "function") {
      const result = skill.effect(state, caster, target);
      if (result instanceof Promise) await result;

      updateHud();
      wonDuringSkill = checkWin();

    } else if (skill.effects && Array.isArray(skill.effects)) {
      for (const effect of skill.effects) {
        executeEffect(effect, state, caster, target);

        updateHud();
        if (checkWin()) {
          wonDuringSkill = true;
          break;
        }

        await sleep(300);
      }
    } else {
      endCompactLogCapture();
      addLog({
      fr: `Erreur : skill ${localized(skill.name)} invalide.`,
      en: `Error: invalid skill ${localized(skill.name)}.`
    }, "system");
      return false;
    }
  } finally {
    state._currentDamageAction = previousDamageAction || null;
    state._autoLogBarrierGains = previousAutoLogBarrierGains || false;
    state._currentSkillCaster = previousCurrentSkillCaster || null;
    state._suppressAutoBarrierLog = previousSuppressAutoBarrierLog || false;
    // Garantir que la capture est toujours nettoyée même en cas d'exception
    if (state._logCapture && !state._logCapture._ended) {
      state._logCapture = null;
    }
  }

  const capturedLogs = endCompactLogCapture();
  const hasCapturedBarrierGain = capturedLogs.some((entry) => entry?.options?.type === "barrier");
  // Tooltip : coût + résumé captures + breakdowns dégâts + diffs détaillés
  const _dmgBreakdowns = (state._skillDamageBreakdowns || []).flatMap(bd => {
    const lines = buildDamageTooltip(bd.source, bd.target, bd.originalAmount, bd.element, bd.dealt, bd.bonusDetails);
    // Séparateur si plusieurs hits
    return lines.length ? [`── ${t("logDmgOnTarget")} ${actorLabel(bd.target)} ──`, ...lines] : [];
  });
  state._skillDamageBreakdowns = [];

  const tooltipDetails = [
    { fr: `Coût payé : ${costLogHtml(skill.cost) || "Aucun"}`, en: `Cost paid: ${costLogHtml(skill.cost) || "None"}` },
    ..._dmgBreakdowns,
    ...summarizeCapturedActionLogs(capturedLogs),
    ...actorDiffDetails(beforeCaster, caster, { skipBarrierGain: hasCapturedBarrierGain }),
    ...actorDiffDetails(beforeTarget, target, { skipBarrierGain: hasCapturedBarrierGain })
  ];

  // Summary icônes : diffs visuels compacts
  const _skillSummary = buildSummaryIcons(beforeCaster, caster, beforeTarget, target);

  const _skillIconHtml = skillImageMarkup ? skillImageMarkup(skill, "log-skill-icon") : "";
  const _skillDescLine = skill.desc ? localized(skill.desc) : null;

  addTurnSummaryLog({
    side: actorSide(caster),
    actorName: actorLabel(caster),
    actionLine: `▸ ${_skillIconHtml} <strong>${localized(skill.name)}</strong>`,
    summary: [_skillDescLine, _skillSummary].filter(Boolean).join("<br>"),
    details: tooltipDetails.map(d => (typeof d === "object" && (d.fr || d.en)) ? localized(d) : d),
  });

  if (wonDuringSkill || checkWin()) return true;

  if (autoAdvanceTurn && caster.isPlayer) {
    processEndTurnStatuses(state.player, state.enemy);
    if (checkWin()) return true;

    state.turn = "enemy";
    updateHud();
    await runTurnCycle();
  }

  return true;
}

function transformRandom(type, count) {
  const cells = [];
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (state.board[r][c].type !== "skull") cells.push({ r, c });
  for (let i = 0; i < count && cells.length; i++) {
    const idx = rand(cells.length);
    const { r, c } = cells.splice(idx, 1)[0];
    state.board[r][c].type = type;
    state.board[r][c].pulse = true;
  }
}

async function runTurnCycle() {
  if (!state.active || checkWin()) return;

  if (state.turn === "enemy") {
    state.inputLocked = true;
    state.selectedTile = null;
    // Watchdog : si enemyTurn prend plus de 15s → débloquer le joueur
    const enemyTurnResult = await Promise.race([
      enemyTurn(),
      new Promise(resolve => setTimeout(() => {
        console.warn("[runTurnCycle] enemyTurn timeout — déblocage forcé");
        state.animating = false;
        state.inputLocked = false;
        resolve({ finished: false, skipped: true });
      }, 15000))
    ]);
    const result = enemyTurnResult;
    if (checkWin() || result?.finished) return;

    if (state.extraTurn) {
      state.extraTurn = false;
      addLog({
    fr: `${localized(state.enemy.name)} obtient un tour bonus.`,
    en: `${localized(state.enemy.name)} gains a bonus turn.`
  }, "enemy");
      await sleep(600);
      return runTurnCycle();
    }

    state.turn = "player";
    state.animating = false;
    state.inputLocked = false;
    state.selectedTile = null;
    updateTurnVisuals?.();
    updateHud();

    const playerResult = await playerTurn();
    if (checkWin() || playerResult?.finished) return;

    if (playerResult?.skipped) {
      state.inputLocked = true;
      state.turn = "enemy";
      updateHud();
      return runTurnCycle();
    }

    if (state.active && !state.battleEnding && state.turn === "player") {
      state.animating = false;
      state.inputLocked = false;
      state.selectedTile = null;
      renderBoard();
      updateHud();
    }

    return;
  }

  if (state.turn === "player") {
    const result = await playerTurn();
    if (checkWin() || result?.finished) return;

    if (result?.skipped) {
      state.inputLocked = true;
      state.turn = "enemy";
      updateHud();
      return runTurnCycle();
    }

    if (state.active && !state.battleEnding && state.turn === "player") {
      state.animating = false;
      state.inputLocked = false;
      state.selectedTile = null;
      renderBoard();
    }

    forceUnlockPlayerBoardInput("run-turn-cycle-player-ready");
    updateHud();
    return;
  }
}

async function playerTurn(actionResolver = null) {
  if (!state.active || state.animating || state.turn !== "player") {
    return { finished: false, skipped: false };
  }

  const player = state.player;
  const enemy = state.enemy;

  state.inputLocked = true;
  state.selectedTile = null;
  renderBoard();

  if (actorHasActiveStatus(player, "stun")) {
    state.playerStunnedTurn = true;
    updateHud();
  }

  if (handleStun(player)) {
    addLog({
    fr: `${localized(player.name)} est étourdi et perd son tour.`,
    en: `${localized(player.name)} is stunned and loses their turn.`
  }, "player", { type: "status", title: { fr: "Tour perdu", en: "Turn lost" } });
    showTurnBanner("Tour perdu", true);
    updateHud();
    await sleep(1200);

    state.playerStunnedTurn = false;
    state.inputLocked = false;
    renderBoard();
    updateHud();

    return { finished: false, skipped: true };
  }

  state.playerStunnedTurn = false;
  addTurnSeparator("player");
  applyPlayerTurnPassiveBonuses();
  showTurnBanner("Ton tour", false);

  state.inputLocked = false;
  forceUnlockPlayerBoardInput("player-turn-ready");
  renderBoard();
  updateHud();

  return { finished: false, skipped: false };
}

async function enemyTurn(retry = 0) {
  if (!state.active || state.animating) {
    return { finished: false, skipped: false };
  }

  const enemy = state.enemy;
  const player = state.player;

  addTurnSeparator("enemy");
  showTurnBanner("Tour ennemi", true);
  await sleep(800);

  if (handleStun(enemy)) {
  addLog({
    fr: `${localized(enemy.name)} est étourdi et perd son tour.`,
    en: `${localized(enemy.name)} is stunned and loses their turn.`
  }, "enemy", { type: "status", title: { fr: "Tour perdu", en: "Turn lost" } });
  updateHud();

  await sleep(800);

  processEndTurnStatuses(enemy, player);

  if (checkWin()) {
    return { finished: true, skipped: true };
  }

  return { finished: false, skipped: true };
}

const skill = enemy.skills?.find((s) => canAfford(enemy, s.cost));

if (skill) {
  state.animating = true;

  try {
    await useSkill(skill, enemy, player, {
      autoAdvanceTurn: false
    });
  } catch (e) {
    console.warn("[enemyTurn] useSkill exception:", e);
  } finally {
    state.animating = false;
  }

  updateHud();

  if (checkWin()) {
    return { finished: true, skipped: false };
  }

  processEndTurnStatuses(enemy, player);

  if (checkWin()) {
    return { finished: true, skipped: false };
  }

  return { finished: false, skipped: false };
}

    let best = null;

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      for (const [dr, dc] of [
        [1, 0],
        [0, 1],
      ]) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue;

        swap(state.board, { r, c }, { r: nr, c: nc });
        const matches = findMatches(state.board);

        if (matches.length) {
          const score = evaluateMove(matches, enemy);
          if (!best || score > best.score) {
            best = { a: { r, c }, b: { r: nr, c: nc }, score };
          }
        }

        swap(state.board, { r, c }, { r: nr, c: nc });
      }
    }
  }

  if (!best) {
    const validSwaps = [];

    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        for (const [dr, dc] of [
          [1, 0],
          [0, 1],
        ]) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) continue;

          swap(state.board, { r, c }, { r: nr, c: nc });
          const matches = findMatches(state.board);
          if (matches.length) {
            validSwaps.push({ a: { r, c }, b: { r: nr, c: nc } });
          }
          swap(state.board, { r, c }, { r: nr, c: nc });
        }
      }
    }

    if (validSwaps.length > 0) {
      best = validSwaps[Math.floor(Math.random() * validSwaps.length)];
      addLog({
    fr: `${localized(enemy.name)} joue un coup opportuniste.`,
    en: `${localized(enemy.name)} makes an opportunistic move.`
  }, "enemy");
    }
  }

  if (!best) {
    state.board = createBoard();
    addLog({ fr: "L'ennemi remélange le champ de bataille.", en: "The enemy reshuffles the battlefield." }, "enemy");
    renderBoard();
    updateHud();
    await sleep(500);

    if (retry >= 3) {
      addLog({
    fr: `${localized(enemy.name)} ne trouve aucun coup.`,
    en: `${localized(enemy.name)} cannot find a move.`
  }, "enemy");
      processEndTurnStatuses(enemy, player);
      return { finished: false, skipped: true };
    }

    return enemyTurn(retry + 1);
  }

  state.animating = true;

try {
  /* Donne au joueur le temps de voir que l’ennemi joue */
  renderBoard();
  await sleep(420);

  swap(state.board, best.a, best.b);
  playSfx(300, 0.08, "triangle");
  await animateSwap(best.a, best.b);

  const matches = findMatches(state.board);
  await resolveMatches(matches, enemy, player);
} catch(e) {
  console.warn("[enemyTurn] move exception:", e);
} finally {
  state.animating = false;
}
  updateHud();

  if (checkWin()) return { finished: true, skipped: false };

  processEndTurnStatuses(enemy, player);
  if (checkWin()) return { finished: true, skipped: false };

  return { finished: false, skipped: false };
}

function evaluateMove(matches, enemy) {
  let score = 0;
  const counts = {};
  dedupeCells(matches.flat()).forEach(({ r, c }) => {
    const t = state.board[r][c].type;
    counts[t] = (counts[t] || 0) + 1;
  });
  score += (counts.skull || 0) * 10;
  ELEMENTS.forEach(
    (color) =>
      (score += (counts[color] || 0) * (enemy.affinities[color] ? 4 : 2)),
  );
  score += counts.gold || 0;
  if (Object.values(counts).some((v) => v >= 4)) score += 8;
  return score;
}

function applyHeroStartPassiveBonuses() {
  if (!state.player) return;

  if (state.player.id === "amber_guard") {
    addBarrier(state.player, 5);
    addLog({
      fr: `${getActorPassiveName(state.player)} : +5 barrière au début du combat.`,
      en: `${getActorPassiveName(state.player)}: +5 barrier at the start of battle.`
    }, "player");
  }
}

function applyHeroTurnPassiveBonuses() {
  if (state.turn !== "player" || !state.player || !state.save) return;

  if (state.player.id === "azure_arcanist") {
    gainMana(state.player, { water: 1 });
    addLog({
      fr: `${getActorPassiveName(state.player)} : +1 mana eau.`,
      en: `${getActorPassiveName(state.player)}: +1 water mana.`
    }, "player");
  }

  if (state.player.id === "silver_broker") {
    addGold(2);
    addLog({
      fr: `${getActorPassiveName(state.player)} : +2 or.`,
      en: `${getActorPassiveName(state.player)}: +2 gold.`
    }, "player");
  }
}

function applyPassiveLoadoutBonuses() {
  if (!state.player) return;

  const maxHpBonus = getPassiveValueCapped("max_hp_bonus");
  if (maxHpBonus > 0) {
    state.player.maxHp += maxHpBonus;
    state.player.hp += maxHpBonus;
  }

  const barrierStart = getPassiveValueCapped("start_barrier");
  if (barrierStart > 0) {
    addBarrier(state.player, barrierStart);
  }

  applyHeroStartPassiveBonuses();

  state.player._firstStrikeBonus = getPassiveValueCapped("first_strike_bonus");
  state.player._firstStrikeConsumed = false;
}

function applyPlayerTurnPassiveBonuses() {
  if (state.turn !== "player" || !state.player || !state.save) return;

  const details = [];
  beginCompactLogCapture();
  applyHeroTurnPassiveBonuses();
  const heroPassiveLogs = endCompactLogCapture();
  heroPassiveLogs.map(compactLogEntryToDetail).filter(Boolean).forEach((line) => {
    details.push({ fr: line, en: line });
  });

  const fireTurnGain = getPassiveValueCapped("fire_turn_gain");
  const waterTurnGain = getPassiveValueCapped("water_turn_gain");
  const natureTurnGain = getPassiveValueCapped("nature_turn_gain");
  const electricTurnGain = getPassiveValueCapped("electric_turn_gain");
  const goldOnTurn = getPassiveValueCapped("gold_on_turn");

  if (fireTurnGain > 0) {
    gainMana(state.player, { fire: fireTurnGain });
    details.push({ fr: `+${fireTurnGain} mana feu ${iconHtml("fire")}`, en: `+${fireTurnGain} fire mana ${iconHtml("fire")}` });
  }
  if (waterTurnGain > 0) {
    gainMana(state.player, { water: waterTurnGain });
    details.push({ fr: `+${waterTurnGain} mana eau ${iconHtml("water")}`, en: `+${waterTurnGain} water mana ${iconHtml("water")}` });
  }
  if (natureTurnGain > 0) {
    gainMana(state.player, { nature: natureTurnGain });
    details.push({ fr: `+${natureTurnGain} mana nature ${iconHtml("nature")}`, en: `+${natureTurnGain} nature mana ${iconHtml("nature")}` });
  }
  if (electricTurnGain > 0) {
    gainMana(state.player, { electric: electricTurnGain });
    details.push({ fr: `+${electricTurnGain} mana électrique ${iconHtml("electric")}`, en: `+${electricTurnGain} electric mana ${iconHtml("electric")}` });
  }
  if (goldOnTurn > 0) {
    addGold(goldOnTurn);
    details.push({ fr: `+${goldOnTurn} or`, en: `+${goldOnTurn} gold` });
  }

  if (details.length) {
    // Résumé compact passifs — infos directement visibles, tooltip pour détails
    const _passifSummary = details.map(d => localized(d)).join("  •  ");
    const _passiveIconHtml = state.player.passiveIcon
      ? `<img src="${state.player.passiveIcon}" class="log-passive-icon" alt=""> `
      : "";
    addTurnSummaryLog({
      side: "player",
      actorName: actorLabel(state.player),
      actionLine: `▸ <strong>${getActorPassiveName(state.player) || t("logStartPassives")}</strong>`,
      summary: _passifSummary,
      details: [],
    });
  }
}

function updateBoardPanelBackground() {
  const panel = document.querySelector(".panel.board-panel.center-column");
  if (!panel) return;

  const bg = state.currentLevel?.boardBg;
  if (!bg) {
    panel.style.backgroundImage = "";
    panel.style.backgroundSize = "";
    panel.style.backgroundPosition = "";
    panel.style.backgroundRepeat = "";
    return;
  }

  panel.style.backgroundImage = `
    linear-gradient(180deg, rgba(10,14,24,.30), rgba(10,14,24,.78)),
    url("${bg}")
  `;

  panel.style.backgroundSize = "100% 100%, cover";
  panel.style.backgroundPosition = "center, center";
  panel.style.backgroundRepeat = "no-repeat, no-repeat";
}

function startLevel(levelId) {
_vfxReleaseAll();
_boardDirty = false;
_hudDirty = false;
state.battleEnding = false;
state.active = true;
state.turn = "player";
state.animating = false;
state.inputLocked = false;
state.extraTurn = false;
state.playerStunnedTurn = false;
state.selectedTile = null;
state.sealedSkullPouchSpawned = false;
state.sealedSkullPouchObtained = false;
state.combatGoldEarned = 0;
// Reset accumulateurs de logs entre combats
state._logTurnCounter = 1;
state._logLastSide = null;
state._skillDamageBreakdowns = [];
state._logCapture = null;

  const level = LEVELS.find((l) => l.id === levelId);
  if (!level || !state.save) return;

  if (level.hidden && level.id !== 9 && !state.save.trueEndUnlocked) {
    return;
  }

  const hero = HEROES.find((h) => h.id === state.save.heroId);
  if (!hero) return;

  state.currentLevel = level;
  markLevel9BossSecretEncounteredIfReady(level.id);
  resetEnemyBattlePhrases();
  applyEnemyColor();
  updateBoardPanelBackground();

  state.player = createActor(hero, true);
  state.player.gold = 0;
  applyPassiveLoadoutBonuses();

  state.enemy = createActor(level.enemy, false);
  applyFogToLevel9();
  applyEnemyTheme(state.enemy);

  state.board = createBoard();
  state.active = true;
  state.turn = "player";
  state.extraTurn = false;
  state.selectedTile = null;
  state.animating = false;

  els.logBattle.innerHTML = "";
  hideEndMessage();
  closeShop();
  setScreen("game");
  syncTopbar();
  state.inputLocked = true;
  markSkillsDirty();
  initHud();
  openBattleIntro();
  scheduleCorruptionWhisper();

  unlockBoardMetrics();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (typeof updateBoardSquareSize === "function") updateBoardSquareSize();
      refreshBoardMetrics();
      renderBoard();
      lockBoardMetrics();
    });
  });
}

function openItemPreview(itemId) {
  ensureInventoryShape();
  ensureEquipmentShape();

  const item = itemDef(itemId);
  if (!item || !els.itemPreviewOverlay || !els.itemPreviewContent) return;

  let entry = null;

  Object.values(state.save?.inventory || {}).some((arr) => {
    if (!Array.isArray(arr)) return false;

    entry = arr.find((candidate) => {
      const candidateId =
        typeof candidate === "string"
          ? candidate
          : candidate?.id;

      return String(candidateId) === String(itemId);
    });

    return !!entry;
  });

  const rarity =
    entry?.rolledRarity ||
    entry?.rarity ||
    item.rolledRarity ||
    item.rarity ||
    "common";

  const rarityMarkup = formatRarityBadge(rarity);

  const scaledDesc = getScaledItemDescription(item, entry || {
    id: itemId,
    rarity,
    rolledRarity: rarity
  });

  const tagsMarkup = Array.isArray(item.tags) && item.tags.length
    ? `<div class="tags">${item.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>`
    : "";

  els.itemPreviewContent.innerHTML = `
    <div class="item-preview-layout">
      <div class="item-preview-visual">
        <img src="${item.icon}" alt="${escapeHtml(item.name)}" class="item-preview-icon">
      </div>

      <div class="item-preview-body">
        <div class="item-preview-name">${escapeHtml(localized(item.name))}</div>
        <div class="item-preview-category">
          ${escapeHtml(ITEM_CATEGORIES[item.category]?.label || item.category || "Objet")}
          ${rarityMarkup}
        </div>
        <div class="item-preview-desc">${escapeHtml(scaledDesc || "Aucun effet.")}</div>
        ${tagsMarkup}
      </div>
    </div>
  `;

  const title = document.getElementById("itemPreviewTitle");
  if (title) title.textContent = t("equippedItem");

  const closeBtn = document.getElementById("closeItemPreviewBtn");
  const overlay = els.itemPreviewOverlay;

  if (closeBtn) {
    closeBtn.onclick = () => {
  playSfxFile(SFX_FILES.button, 1);
  closeItemPreview();
};
  }

  overlay.onclick = e => {
    if (e.target === overlay) closeItemPreview();
  };

  els.itemPreviewOverlay.classList.remove("hidden");
  els.itemPreviewOverlay.setAttribute("aria-hidden", "false");
}

function closeItemPreview() {
  if (!els.itemPreviewOverlay) return;
  els.itemPreviewOverlay.classList.add("hidden");
  els.itemPreviewOverlay.setAttribute("aria-hidden", "true");
}


function openMobileItemInfoPopin({ def, entry = null, resale = null, sourceLabel = "" } = {}) {
  if (!def || !els.itemPreviewOverlay || !els.itemPreviewContent) return;

  const rarity = rarityKeyOf(entry, def);
  const rarityMarkup = formatRarityBadge(rarity);
  const scaledDesc = getScaledItemDescription(def, entry || def);
  const categoryText = categoryLabel(def.category || entry?.category || "all");

  const tagsMarkup = Array.isArray(def.tags) && def.tags.length
    ? `<div class="tags">${def.tags.map(tag => `<span class="tag">${escapeHtml(localizedTag(tag))}</span>`).join("")}</div>`
    : "";

  const resaleMarkup = resale !== null && resale !== undefined
    ? `<div class="item-preview-price"><span>${escapeHtml(t("resale"))}</span><strong>${itemPreviewGoldIconHtml()} ${escapeHtml(String(resale))}</strong></div>`
    : "";

  const sourceMarkup = sourceLabel
    ? `<div class="item-preview-source">${escapeHtml(sourceLabel)}</div>`
    : "";

  els.itemPreviewContent.innerHTML = `
    <div class="item-preview-layout mobile-item-info-layout">
      <div class="item-preview-visual">
        <span class="rarity-icon-glow ${rarityClassOf(rarity)}">
          ${iconMarkup(def.icon, def.name, "item-preview-icon")}
        </span>
      </div>

      <div class="item-preview-body">
        ${sourceMarkup}
        <div class="item-preview-name">${escapeHtml(localized(def.name))}</div>
        <div class="item-preview-category">
          ${escapeHtml(categoryText)}
          ${rarityMarkup}
        </div>
        <div class="item-preview-desc">${escapeHtml(scaledDesc || t("noDescriptionAvailable"))}</div>
        ${tagsMarkup}
        ${resaleMarkup}
      </div>
    </div>
  `;

  const title = document.getElementById("itemPreviewTitle");
  if (title) title.textContent = currentLanguage === "fr" ? "Informations de l’objet" : "Item information";

  const closeBtn = document.getElementById("closeItemPreviewBtn");
  const overlay = els.itemPreviewOverlay;

  if (closeBtn) {
    closeBtn.onclick = () => {
      playSfxFile?.(SFX_FILES.button, 1);
      closeItemPreview();
    };
  }

  overlay.onclick = e => {
    if (e.target === overlay) closeItemPreview();
  };

  els.itemPreviewOverlay.classList.remove("hidden");
  els.itemPreviewOverlay.setAttribute("aria-hidden", "false");
  playSfxFile?.(SFX_FILES.button, 0.8);
}

async function consumeInventoryItem(categoryKey, index) {
  if (!handleTutorialItemAttempt(categoryKey, index)) return false;
  if (!state.active || state.turn !== "player") return false;

  ensureInventoryShape();
  ensureEquipmentShape();

  let itemId = null;
  let def = null;
  let entry = null;
  let fromEquippedSlot = false;

  if (categoryKey === "equipped-consumable") {
    const equippedEntry = state.save.equipment?.consumables?.[index] ?? null;
    itemId = inventoryEntryId(equippedEntry);
    fromEquippedSlot = true;

    const sourceKeys = ["consumables", "spells"];

    for (const key of sourceKeys) {
      const arr = state.save.inventory?.[key];
      if (!Array.isArray(arr)) continue;

      entry = arr.find((candidate) => sameInventoryInstance(candidate, equippedEntry));

      if (entry) break;
    }

    if (!entry) entry = equippedEntry;
  } else {
    const arr = state.save.inventory?.[categoryKey];
    if (!Array.isArray(arr) || index < 0 || index >= arr.length) return false;

    entry = arr[index];
    itemId =
      typeof entry === "string"
        ? entry
        : entry?.id;
  }

  def = itemDef(itemId);
  if (!def || def.combatUse !== true || typeof def.effect !== "function") return false;

  const rarity = getInventoryEntryRarity(entry, def);
  const multiplier = getRarityMultiplier(rarity);

  const itemContext = {
    entry,
    def,
    itemId,
    rarity,
    multiplier,
    source: state.player || null,
    scaledValue(value) {
      return getScaledItemValue(value, entry, def);
    }
  };

  castAnticipation(state.player);
  playSfx(620, 0.05, "triangle");
  await showSkillCastAnimation({
    id: def.id,
    name: def.name,
    image: def.icon,
    isItem: true
  }, state.player || { isPlayer: true });

  let ok = false;
  state._currentItemSource = state.player || null;
  try {
    ok = await def.effect(state, itemContext);
  } finally {
    state._currentItemSource = null;
  }

  if (!ok) return false;

  if (fromEquippedSlot) {
    const sourceKey = def.category === "spells" ? "spells" : "consumables";
    const sourceArr = state.save.inventory?.[sourceKey];

    if (Array.isArray(sourceArr)) {
      const equippedEntry = state.save.equipment?.consumables?.[index] ?? null;
      const invIndex = sourceArr.findIndex((candidate) => sameInventoryInstance(candidate, equippedEntry));

      if (invIndex !== -1) {
        sourceArr.splice(invIndex, 1);
      }
    }

    state.save.equipment.consumables[index] = null;
  } else {
    state.save.inventory[categoryKey].splice(index, 1);
  }

  saveCampaign();
  updateHud();
  updateSaveSummary();
  renderInventory();

  pulseActor("player", "item-pop");
  hitStopPulse?.(90);
  processEndTurnStatuses(state.player, state.enemy);

  if (checkWin()) return true;

  if (state.extraTurn) {
  state.extraTurn = false;
  addLog({
    fr: `${localized(state.player.name)} obtient un tour bonus.`,
    en: `${localized(state.player.name)} gains a bonus turn.`
  }, "player");

  state.animating = false;
  state.inputLocked = false;
  updateHud();

  return true;
}

  state.turn = "enemy";
  updateHud();
  await runTurnCycle();
  return true;
}

function shouldScaleItemDescriptionNumber(desc, offset, length) {
  const after = String(desc || "")
    .slice(offset + length)
    .trimStart()
    .toLowerCase();

  // Les valeurs de durée ne sont pas des statistiques de puissance :
  // elles doivent rester identiques quelle que soit la rareté.
  if (/^(tour|tours|turn|turns)\b/.test(after)) return false;

  return true;
}

function getScaledItemDescription(def, entry = null) {
  if (!def) return "";

  const multiplier = getRarityMultiplier(
    getInventoryEntryRarity(entry, def)
  );

  let desc = localized(def.desc || "");

  if (multiplier <= 1) return desc;

  return desc.replace(/\d+/g, (match, offset) => {
    if (!shouldScaleItemDescriptionNumber(desc, offset, match.length)) return match;

    const value = Number(match);
    if (!Number.isFinite(value)) return match;
    return String(Math.round(value * multiplier));
  });
}

function itemMetaTags(def, categoryKey, extraMarkup = "") {
  const normalizedCategory = String(categoryKey || "").toLowerCase();

  const tagsMarkup = Array.isArray(def.tags)
    ? def.tags
        .filter((tag) => String(tag).toLowerCase() !== normalizedCategory)
        .filter((tag) => String(tag).toLowerCase() !== "consommable")
        .map((tag) => `<span class="tag">${localizedTag(tag)}</span>`)
        .join("")
    : "";

  return `
    <div class="item-meta-row">
      ${extraMarkup}
      ${tagsMarkup}
    </div>
  `;
}

function renderInventory() {
  const panel = document.getElementById("inventoryPanel");
  if (!panel || !state.save) return;

  ensureInventoryShape();
  ensureEquipmentShape();

  panel.innerHTML = "";

  const equippedEntries = Array.isArray(state.save.equipment?.consumables)
    ? state.save.equipment.consumables
    : [];

  const equippedConsumables = equippedEntries
    .map((slotEntry, slotIndex) => {
      const itemId = typeof slotEntry === "string" ? slotEntry : slotEntry?.id || null;
      if (!itemId) return null;

      const def = itemDef(itemId);
      if (!def || def.combatUse !== true || typeof def.effect !== "function") return null;

      const sourceKeys = ["consumables", "spells"];
      let inventoryEntry = null;

      for (const key of sourceKeys) {
        const arr = state.save.inventory?.[key];
        if (!Array.isArray(arr)) continue;

        // Important : deux exemplaires d'un même objet peuvent avoir des raretés
        // différentes. On doit donc retrouver l'INSTANCE équipée (uid/instanceId),
        // pas simplement le premier objet qui possède le même id. Sinon la barre
        // de combat peut afficher 2 fois la rareté du premier exemplaire trouvé.
        inventoryEntry = arr.find((entry) => sameInventoryInstance(entry, slotEntry));

        if (inventoryEntry) break;
      }

      return { slotIndex, itemId, def, entry: inventoryEntry || slotEntry };
    })
    .filter(Boolean);

  const title = document.createElement("div");
  title.className = "inventory-title";
  panel.appendChild(title);

  const list = document.createElement("div");
  list.className = "inventory-items";

  if (!equippedConsumables.length) {
    const empty = document.createElement("span");
    empty.className = "status-pill";
    empty.textContent = t("noEquippedConsumable");
    list.appendChild(empty);
    panel.appendChild(list);
    return;
  }

  equippedConsumables.forEach(({ def, entry, slotIndex }) => {
    const rarity = rarityKeyOf(entry, def);
    const rarityClass = rarityClassOf(rarity);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `inventory-item-btn ${rarityClass}`;

    btn.innerHTML = `
      <span class="inventory-item-head item-row-layout">
        <span class="rarity-icon-glow ${rarityClass}">
          ${iconMarkup(def.icon, def.name, "ui-icon")}
        </span>

        <span class="inventory-item-body">
          <span class="inventory-item-name">${localized(def.name)}</span>
          <span class="inventory-item-desc">${getScaledItemDescription(def, entry)}</span>
          ${itemMetaTags(def, def.category, `${formatRarityBadge(rarity)}<span class="inventory-item-use">${t("use")}</span>`)}
        </span>
      </span>
    `;

    // En combat, on retire la popin au survol sur PC pour les consommables.
    // Sur mobile/tablette, la fiche reste accessible uniquement par appui long.
    const combatConsumableTooltip = shopItemTooltip(def, entry);
    btn.removeAttribute("data-tooltip");
    delete btn.dataset.tooltip;
    btn.setAttribute("aria-label", combatConsumableTooltip.replace(/\n/g, " — "));
    bindMobileLongPressItemPopin(btn, {
      def,
      entry,
      sourceLabel: currentLanguage === "fr" ? "Combat" : "Combat"
    });

    btn.disabled =
      !state.active ||
      state.turn !== "player" ||
      def.combatUse !== true ||
      typeof def.effect !== "function";

    btn.onclick = () => consumeInventoryItem("equipped-consumable", slotIndex);

    list.appendChild(btn);
    requestAnimationFrame(() => revealElement?.(btn));
  });

  panel.appendChild(list);
}

function canBuy(item) {
  return totalGold() >= Number(item.price);
}

function spendGold(amount) {
  amount = Number(amount);
  if (totalGold() < amount) return false;
  state.save.gold = Math.max(0, totalGold() - amount);
  if (state.player) state.player.gold = 0;
  saveCampaign();
  syncGoldCounter();
  return true;
}

function sellPriceFor(itemLike) {
  const def = typeof itemLike === "string" ? itemDef(itemLike) : itemLike;
  if (!def) return 0;
  const rarity = getItemRarity(def);
  const basePrice = Number(def.originalPrice ?? def.price ?? 0);
  return Math.max(1, Math.floor(priceWithRarityMultiplier(basePrice, rarity) / 2));
}

function addGold(amount) {
  amount = Number(amount || 0);
  if (!state.save) return;
  state.save.gold = Number(state.save.gold || 0) + amount;
  trackCombatGoldEarned(amount);
  saveCampaign();
  syncGoldCounter();
}

function findEquippedSlotKey(itemId) {
  ensureEquipmentShape();
  const eq = state.save.equipment;

  if (eq.earring === itemId) return "earring";
  if (eq.necklace === itemId) return "necklace";
  if (eq.rune === itemId) return "rune";

  const ringIndex = Array.isArray(eq.rings) ? eq.rings.indexOf(itemId) : -1;
  if (ringIndex !== -1) return `ring-${ringIndex}`;

  const weaponIndex = Array.isArray(eq.weapons) ? eq.weapons.indexOf(itemId) : -1;
  if (weaponIndex !== -1) return `weapon-${weaponIndex}`;

  const consumableIndex = Array.isArray(eq.consumables) ? eq.consumables.indexOf(itemId) : -1;
  if (consumableIndex !== -1) return `consumable-${consumableIndex}`;

  return null;
}

function removeOneOwnedItem(itemId) {
  ensureInventoryShape();
  ensureEquipmentShape();

  const inventoryKeys = [
    "consumables",
    "spells",
    "earrings",
    "necklaces",
    "rings",
    "weapons",
    "runes",
    "lootboxes"
  ];

  for (const key of inventoryKeys) {
    const arr = state.save.inventory?.[key];
    if (!Array.isArray(arr)) continue;

    const idx = arr.findIndex((entry) => {
      const entryId = typeof entry === "string" ? entry : entry?.id;
      return String(entryId) === String(itemId);
    });

    if (idx !== -1) {
      arr.splice(idx, 1);
      return "inventory";
    }
  }

  const equippedSlotKey = findEquippedSlotKey(itemId);
  if (equippedSlotKey) {
    unequipSlot(equippedSlotKey);
    return "equipment";
  }

  return null;
}


async function showEquippedSellError() {
  playSfx(170, 0.12, "sawtooth");
  await showShopConfirmModal({
    title: t("sellEquippedTitle"),
    html: `<p style="text-align:center;padding:8px 0">🔒 ${t("sellEquippedBody")}</p>`,
    confirmLabel: t("sellEquippedBtn"),
    hideCancel: true,
  });
}
async function sellInventoryItem(itemId) {
  if (!state.save) return;

  ensureInventoryShape();
  ensureEquipmentShape();

  const def = itemDef(itemId);
  if (!def) return;

  // Bloquer la vente si l'objet est équipé
  if (isEquipped(itemId)) {
    await showEquippedSellError();
    return;
  }

  const removedFrom = removeOneOwnedItem(itemId);
  if (!removedFrom) return;

  const resale = sellPriceFor(itemId);
  addGold(resale);

  playSfxFile(SFX_FILES.accept, 1);
  addLog({
    fr: `${localized(def.name)} revendu pour ${resale} or${removedFrom === "equipment" ? " (retiré de l’équipement)." : "."}`,
    en: `${localized(def.name)} sold for ${resale} gold${removedFrom === "equipment" ? " (removed from equipment)." : "."}`
  }, "system");

  if (state.active) {
    updateHud();
    renderInventory();
  }

  renderEquipmentOverlay(state.equipmentActiveTab || "all");
  renderShop(state.shopActiveTab || "all");
  renderShopInventory();
  updateSaveSummary();
  saveCampaign();
}


function selectedShopSellKeys() {
  if (!(state.shopSellSelection instanceof Set)) state.shopSellSelection = new Set();
  return state.shopSellSelection;
}

function shopSellSelectionKey(entry, itemId, groupKey, index, equipped = false) {
  const uid = inventoryEntryUid(entry);
  return `${equipped ? "equipped" : "inventory"}:${groupKey}:${uid || `${itemId}:${index}`}`;
}

function removeSpecificInventoryEntry(groupKey, entry, itemId) {
  const arr = state.save?.inventory?.[groupKey];
  if (!Array.isArray(arr)) return false;

  const idx = arr.findIndex((candidate) => {
    if (entry && typeof entry === "object") return sameInventoryInstance(candidate, entry);
    return String(inventoryEntryId(candidate)) === String(itemId);
  });

  if (idx === -1) return false;
  arr.splice(idx, 1);
  return true;
}

async function sellSelectedShopItems(entries = []) {
  if (!state.save || !entries.length) return;

  ensureInventoryShape();
  ensureEquipmentShape();

  const selected = selectedShopSellKeys();
  const toSell = entries.filter((entry) => selected.has(entry.selectionKey) && entry.groupKey !== "lootboxes");
  if (!toSell.length) return;

  // Alerter si des objets équipés sont dans la sélection
  const equippedInSelection = toSell.filter(e => isEquipped(e.itemId));
  if (equippedInSelection.length > 0) {
    const names = equippedInSelection.map(e => localized(e.def.name)).join(", ");
    await showShopConfirmModal({
      title: t("sellEquippedTitle"),
      html: `<p style="text-align:center;padding:8px 0">🔒 ${t("sellEquippedBody")}<br><br><strong>${names}</strong></p>`,
      confirmLabel: t("sellEquippedBtn"),
      hideCancel: true,
    });
    return;
  }

  const projectedTotal = toSell.reduce((sum, entry) => sum + sellPriceFor(entry.def), 0);
  const sellListMarkup = toSell.map((entry) => shopItemConfirmationMarkup(entry.def, entry.entry, sellPriceFor(entry.def))).join("");
  const confirmed = await showShopConfirmModal({
    title: currentLanguage === "fr" ? "Confirmer la vente" : "Confirm sale",
    html: `
      <p>${currentLanguage === "fr" ? "Voulez-vous vraiment vendre les éléments suivants :" : "Do you really want to sell the following items:"}</p>
      <div class="shop-confirm-list">${sellListMarkup}</div>
      <p class="shop-confirm-total">${currentLanguage === "fr" ? "Montant total" : "Total price"} : <strong>${projectedTotal} ${t("gold").toLowerCase()}</strong></p>
    `,
    confirmLabel: currentLanguage === "fr" ? "Vendre" : "Sell"
  });
  if (!confirmed) return;

  let total = 0;
  let sold = 0;
  const soldNames = [];

  toSell.forEach(({ entry, itemId, def, groupKey, equipped }) => {
    const removed = equipped
      ? !!removeOneOwnedItem(itemId)
      : removeSpecificInventoryEntry(groupKey, entry, itemId);

    if (!removed) return;

    const resale = sellPriceFor(def);
    total += resale;
    sold += 1;
    soldNames.push(localized(def.name));
  });

  if (!sold) {
    selected.clear();
    renderShopInventory();
    return;
  }

  addGold(total);
  selected.clear();

  playSfxFile(SFX_FILES.accept, 1);
  addLog({
    fr: `${sold} objet${sold > 1 ? "s" : ""} revendu${sold > 1 ? "s" : ""} pour ${total} or : ${soldNames.join(", ")}.`,
    en: `${sold} item${sold > 1 ? "s" : ""} sold for ${total} gold: ${soldNames.join(", ")}.`
  }, "system");

  if (state.active) {
    updateHud();
    renderInventory();
  }

  renderEquipmentOverlay(state.equipmentActiveTab || "all");
  renderShop(state.shopActiveTab || "all");
  renderShopInventory();
  updateSaveSummary();
  saveCampaign();
}


const SHOP_MARKET_ITEM_COUNT = Infinity;
const SHOP_MARKET_PROMO_CHANCE = 0.32;
const SHOP_MARKET_PROMO_MIN = 10;
const SHOP_MARKET_PROMO_MAX = 45;
const SHOP_MARKET_RARITY_MOD_CHANCE = 0.28;
const SHOP_MARKET_VERSION = 3;
const SHOP_MARKET_RARITY_WEIGHTS = {
  common: 56,
  rare: 26,
  epic: 13,
  legendary: 5
};

function randomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function weightedRandomKey(weights) {
  const entries = Object.entries(weights || {}).filter(([, weight]) => Number(weight) > 0);
  const total = entries.reduce((sum, [, weight]) => sum + Number(weight), 0);
  if (!total) return entries[0]?.[0] || "common";

  let roll = Math.random() * total;
  for (const [key, weight] of entries) {
    roll -= Number(weight);
    if (roll <= 0) return key;
  }
  return entries[entries.length - 1][0];
}

function baseShopCatalog() {
  return SHOP_ITEMS.filter((item) => !item.notSoldInShop);
}

function ensureShopMarket(forceRefresh = false) {
  if (!state.save) return null;

  const catalog = baseShopCatalog();
  const catalogIds = new Set(catalog.map((item) => item.id));
  const current = state.save.shopMarket;
  const validCurrent = current &&
    current.version === SHOP_MARKET_VERSION &&
    Array.isArray(current.itemIds) &&
    current.itemIds.length > 0 &&
    current.itemIds.every((id) => catalogIds.has(id));

  if (!forceRefresh && validCurrent) {
    if (!current.promotions || typeof current.promotions !== "object") current.promotions = {};
    if (!current.rarityOverrides || typeof current.rarityOverrides !== "object") current.rarityOverrides = {};
    return current;
  }

  const byRarity = catalog.reduce((acc, item) => {
    const rarity = String(item.rarity || "common").toLowerCase();
    if (!acc[rarity]) acc[rarity] = [];
    acc[rarity].push(item);
    return acc;
  }, {});

  const selected = [];
  const selectedIds = new Set();
  const targetCount = Math.min(SHOP_MARKET_ITEM_COUNT, catalog.length);

  while (selected.length < targetCount && selectedIds.size < catalog.length) {
    const rarity = weightedRandomKey(SHOP_MARKET_RARITY_WEIGHTS);
    let pool = (byRarity[rarity] || []).filter((item) => !selectedIds.has(item.id));

    if (!pool.length) {
      pool = catalog.filter((item) => !selectedIds.has(item.id));
    }

    const item = pool[Math.floor(Math.random() * pool.length)];
    if (!item) break;
    selected.push(item.id);
    selectedIds.add(item.id);
  }

  const promotions = {};
  const rarityOverrides = {};
  selected.forEach((id) => {
    if (Math.random() <= SHOP_MARKET_PROMO_CHANCE) {
      promotions[id] = randomIntInclusive(SHOP_MARKET_PROMO_MIN, SHOP_MARKET_PROMO_MAX);
    }

    const baseItem = catalog.find((item) => item.id === id);
    const baseRarity = String(baseItem?.rarity || "common").toLowerCase();
    const rolledRarity = weightedRandomKey(SHOP_MARKET_RARITY_WEIGHTS);
    if (rolledRarity && rolledRarity !== baseRarity && Math.random() <= SHOP_MARKET_RARITY_MOD_CHANCE) {
      rarityOverrides[id] = rolledRarity;
    }
  });

  state.save.shopMarket = {
    version: SHOP_MARKET_VERSION,
    itemIds: selected,
    promotions,
    rarityOverrides,
    refreshedAt: Date.now()
  };

  return state.save.shopMarket;
}

function refreshShopMarketAfterResolvedBattle() {
  if (!state.save) return;
  ensureShopMarket(true);
  saveCampaign?.();
  renderShop?.(state.shopActiveTab || "all");
  renderShopInventory?.();
}

function getCurrentShopItems() {
  const market = ensureShopMarket(false);
  const catalogById = new Map(baseShopCatalog().map((item) => [item.id, item]));
  const ids = market?.itemIds || [];

  return ids
    .map((id) => {
      const item = catalogById.get(id);
      if (!item) return null;

      const promoPercent = Math.max(0, Number(market?.promotions?.[id] || 0));
      const originalRarity = String(item.rarity || "common").toLowerCase();
      const rolledRarity = String(market?.rarityOverrides?.[id] || originalRarity).toLowerCase();
      const rarityModified = rolledRarity !== originalRarity;
      const rarityAdjustedPrice = priceWithRarityMultiplier(item.price, rolledRarity);

      const enrichedItem = {
        ...item,
        rarity: rolledRarity,
        rolledRarity,
        originalRarity,
        rarityModified,
        originalPrice: item.price,
        price: rarityAdjustedPrice
      };

      if (!promoPercent) return enrichedItem;

      const discountedPrice = Math.max(1, Math.floor(rarityAdjustedPrice * (100 - promoPercent) / 100));
      return {
        ...enrichedItem,
        basePrice: rarityAdjustedPrice,
        price: discountedPrice,
        promotionPercent: promoPercent
      };
    })
    .filter(Boolean);
}

function shopBuyButtonMarkup(item, disabledByGold = false) {
  const priceLabel = `${goldIconHtml(t("price"))} ${item.price}`;
  const buyLabel = t("buy");
  const priceClass = `shop-buy-price ${disabledByGold ? "locked" : "ready"}`;

  if (!item?.promotionPercent || !Number.isFinite(Number(item.basePrice))) {
    return `<span class="shop-buy-label">${buyLabel}</span><span class="shop-buy-separator">•</span><span class="${priceClass}">${priceLabel}</span>`;
  }

  return `<span class="shop-buy-label">${buyLabel}</span><span class="shop-buy-separator">•</span><span class="${priceClass}">${priceLabel}</span> <span class="shop-buy-promo">-${item.promotionPercent}%</span> <s>${item.basePrice}</s>`;
}

function shopItemConfirmationMarkup(item, entry = null, resale = null) {
  const rarity = item?.rarity ? localizedRarityLabel(item.rarity) : t("unknown");
  const tags = Array.isArray(item?.tags) && item.tags.length
    ? item.tags.map(localizedTag).join(" • ")
    : "";
  const desc = getScaledItemDescription(item, entry || item) || "";
  const priceLine = resale !== null
    ? `${t("resale")} : ${resale} ${t("gold").toLowerCase()}`
    : item?.promotionPercent
      ? `${t("price")} : ${item.price} ${t("gold").toLowerCase()} (-${item.promotionPercent}%, ancien prix ${item.basePrice})`
      : `${t("price")} : ${item?.price || 0} ${t("gold").toLowerCase()}`;
  const rarityLine = item?.rarityModified && item?.originalRarity
    ? `${rarity} (${currentLanguage === "fr" ? "base" : "base"} : ${localizedRarityLabel(item.originalRarity)})`
    : rarity;

  return `
    <div class="shop-confirm-item ${rarityClassOf(item?.rarity || "common")}">
      <span class="rarity-icon-glow ${rarityClassOf(item?.rarity || "common")}">${iconMarkup(item?.icon, item?.name, "ui-icon")}</span>
      <div>
        <strong>${escapeHtml(localized(item?.name) || t("unknown"))}</strong>
        <p>${escapeHtml(desc)}</p>
        <small>${escapeHtml(rarityLine)}${tags ? ` • ${escapeHtml(tags)}` : ""}</small>
        <em>${escapeHtml(priceLine)}</em>
      </div>
    </div>
  `;
}

function ensureShopConfirmOverlay() {
  let overlay = document.getElementById("shopConfirmOverlay");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = "shopConfirmOverlay";
  overlay.className = "overlay hidden";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <section class="modal-card shop-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="shopConfirmTitle">
      <h2 id="shopConfirmTitle"></h2>
      <div id="shopConfirmContent" class="shop-confirm-content"></div>
      <div class="shop-confirm-actions">
        <button id="shopConfirmCancelBtn" type="button">${escapeHtml(currentLanguage === "fr" ? "Annuler" : "Cancel")}</button>
        <button id="shopConfirmAcceptBtn" type="button" class="primary">${escapeHtml(currentLanguage === "fr" ? "Confirmer" : "Confirm")}</button>
      </div>
    </section>
  `;
  document.body.appendChild(overlay);
  return overlay;
}

function openShopStackedConfirmModal(overlay, focusTarget) {
  if (!overlay) return;

  lastFocusedElement = document.activeElement;
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  overlay.style.display = "grid";
  overlay.style.zIndex = "100000";
  armMobilePopinAutoClose?.(overlay);

  document.body.classList.add("modal-open");
  requestAnimationFrame(() => playModalOpenAnimation(overlay));

  const target = focusTarget || getFocusableElements(overlay)[0];
  requestAnimationFrame(() => {
    if (target) target.focus();
  });
}

function closeShopStackedConfirmModal(overlay) {
  if (!overlay) return;

  overlay.classList.add("hidden");
  overlay.style.display = "";
  overlay.style.zIndex = "";
  overlay.setAttribute("aria-hidden", "true");

  const hasOpenModal = document.querySelector(".overlay:not(.hidden)");
  if (!hasOpenModal) document.body.classList.remove("modal-open");

  if (
    lastFocusedElement &&
    typeof lastFocusedElement.focus === "function" &&
    document.contains(lastFocusedElement)
  ) {
    lastFocusedElement.focus();
  }
}

function showShopConfirmModal({ title, html, confirmLabel, hideCancel = false }) {
  const overlay = ensureShopConfirmOverlay();
  const titleEl = overlay.querySelector("#shopConfirmTitle");
  const contentEl = overlay.querySelector("#shopConfirmContent");
  const acceptBtn = overlay.querySelector("#shopConfirmAcceptBtn");
  const cancelBtn = overlay.querySelector("#shopConfirmCancelBtn");
  titleEl.textContent = title;
  contentEl.innerHTML = html;
  acceptBtn.textContent = confirmLabel || (currentLanguage === "fr" ? "Confirmer" : "Confirm");
  cancelBtn.textContent = currentLanguage === "fr" ? "Annuler" : "Cancel";
  cancelBtn.style.display = hideCancel ? "none" : "";

  return new Promise((resolve) => {
    const cleanup = (value) => {
      acceptBtn.onclick = null;
      cancelBtn.onclick = null;
      cancelBtn.style.display = "";
      closeShopStackedConfirmModal(overlay);
      resolve(value);
    };

    acceptBtn.onclick = () => cleanup(true);
    cancelBtn.onclick = () => cleanup(false);
    openShopStackedConfirmModal(overlay, cancelBtn);
  });
}


function syncMobileShopResourceCard() {
  const resourceCard = document.querySelector("#shopOverlay .shop-topbar .shop-side-card:not(.shop-inventory-card), #shopOverlay .shop-pane-head .shop-side-card:not(.shop-inventory-card)");
  const shopPaneHead = document.querySelector("#shopOverlay .shop-pane-left .shop-pane-head");
  const topbarText = document.querySelector("#shopOverlay .shop-topbar > div:not(.mobile-overlay-tabs)");
  const shopTitleDesc = document.getElementById("shopDescription");
  if (!resourceCard || !shopPaneHead || !topbarText) return;

  const mobile = isSmartphone?.() || window.matchMedia?.("(max-width: 760px)")?.matches || window.innerWidth <= 760;

  if (mobile) {
    if (resourceCard.parentElement !== shopPaneHead) {
      shopPaneHead.appendChild(resourceCard);
    }
  } else if (resourceCard.parentElement !== topbarText) {
    if (shopTitleDesc?.nextSibling) topbarText.insertBefore(resourceCard, shopTitleDesc.nextSibling);
    else topbarText.appendChild(resourceCard);
  }
}

function shopItemTooltip(def, entry, resale = null) {
  const parts = [
    localized(def.name),
    getScaledItemDescription(def, entry),
    resale !== null ? `${t("resale")} ${resale} ${t("gold").toLowerCase()}` : "",
    Array.isArray(def.tags) && def.tags.length ? def.tags.map(localizedTag).join(" • ") : ""
  ].filter(Boolean);

  return parts.join("\n");
}

function renderShop(activeCategory = "all") {
  if (!els.shopItems || !state.save) return;

  const inventory = ensureInventoryShape(state.save);
  if (!inventory) return;

  syncGoldCounter();
  syncMobileShopResourceCard();

  state.shopActiveTab = activeCategory;

  const categories = [
    { key: "all" },
    { key: "promos", label: t("shopTabPromos") },
    { key: "alteredRarity", label: t("shopTabAlteredRarity") },
    { key: "consumables" },
    { key: "spells" },
    { key: "earrings" },
    { key: "necklaces" },
    { key: "rings" },
    { key: "weapons" },
    { key: "runes" }
  ];

  const getCategoryOf = (item) => item.category || "consumables";
  const shopCatalog = getCurrentShopItems();

  const grouped = {
    all: shopCatalog.slice(),
    promos: shopCatalog.filter(item => Number(item.promotionPercent || 0) > 0),
    alteredRarity: shopCatalog.filter(item => item.rarityModified),
    consumables: shopCatalog.filter(item => getCategoryOf(item) === "consumables"),
    spells: shopCatalog.filter(item => getCategoryOf(item) === "spells"),
    earrings: shopCatalog.filter(item => getCategoryOf(item) === "earrings"),
    necklaces: shopCatalog.filter(item => getCategoryOf(item) === "necklaces"),
    rings: shopCatalog.filter(item => getCategoryOf(item) === "rings"),
    weapons: shopCatalog.filter(item => getCategoryOf(item) === "weapons"),
    runes: shopCatalog.filter(item => getCategoryOf(item) === "runes")
  };

  if (!grouped[activeCategory]) activeCategory = "all";
  state.shopActiveTab = activeCategory;

  if (els.shopInventoryCount) {
    els.shopInventoryCount.textContent = `${t("inventoryCount")} ${inventoryCount()} ${t("itemPlural")}`;
  }

  els.shopItems.innerHTML = "";

  const tabs = document.createElement("div");
  tabs.className = "shop-category-tabs";

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `shop-category-tab ${activeCategory === cat.key ? "active" : ""}`;
    btn.dataset.tabKey = cat.key;
    btn.textContent = `${cat.label || categoryLabel(cat.key)} (${(grouped[cat.key] || []).length})`;
    btn.onclick = () => renderShop(cat.key);
    tabs.appendChild(btn);
  });

  els.shopItems.appendChild(tabs);

  const grid = document.createElement("div");
  grid.className = "shop-items-grid";

  (grouped[activeCategory] || []).forEach(item => {
    const card = document.createElement("div");
    const itemRarityClass = rarityClassOf(item.rarity || "common");
    card.className = `shop-item shop-inventory-item ${itemRarityClass}${item.rarityModified ? " shop-rarity-modified" : ""}`;
    card.removeAttribute("data-tooltip");
    card.setAttribute("aria-label", item.name || t("unknown"));

    const stockLeft = remainingStock(item);
    const disabledByGold = !canBuy(item);
    const disabledByStock = isOutOfStock(item);
    const disabledByOwned =
      Number.isFinite(item.maxOwned) && ownedItemCount(item.id) >= item.maxOwned;
    const disabled = disabledByGold || disabledByStock || disabledByOwned;

    const rarityMarkup = item.rarity
      ? `<span class="status-pill rarity-${String(item.rarity).toLowerCase()}">${localizedRarityLabel(item.rarity)}${item.rarityModified ? ` <em class="rarity-shift-label">↑</em>` : ""}</span>`
      : "";

    const tagsMarkup = (item.tags || [])
      .map(tag => `<span class="tag">${localizedTag(tag)}</span>`)
      .join("");

    card.innerHTML = `
      <div class="shop-inventory-head item-row-layout">
        <span class="rarity-icon-glow ${itemRarityClass}">
          ${iconMarkup(item.icon, item.name, "ui-icon")}
        </span>

        <div class="shop-inventory-body">
          <div class="shop-inventory-name">${localized(item.name)}</div>
          <div class="shop-inventory-desc">${getScaledItemDescription(item, item) || ""}</div>
          <div class="item-meta-row">
            ${rarityMarkup}
            ${tagsMarkup}
          </div>
        </div>
      </div>
    `;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `primary ${itemRarityClass}`;

    if (disabledByStock) btn.textContent = t("unavailable");
    else if (disabledByOwned) btn.textContent = t("limitReached");
    else btn.innerHTML = shopBuyButtonMarkup(item, disabledByGold);

    btn.disabled = disabled;

btn.onclick = async (e) => {
  e.preventDefault();
  e.stopPropagation();

  if (!state.save) return;

  ensureInventoryShape(state.save);

  const confirmed = await showShopConfirmModal({
    title: currentLanguage === "fr" ? "Confirmer l’achat" : "Confirm purchase",
    html: `
      <p>${currentLanguage === "fr" ? "Voulez-vous vraiment acheter l'objet suivant :" : "Do you really want to buy the following item:"}</p>
      ${shopItemConfirmationMarkup(item)}
    `,
    confirmLabel: currentLanguage === "fr" ? "Acheter" : "Buy"
  });
  if (!confirmed) return;

  if (isOutOfStock(item)) {
    addLog({
    fr: `${localized(item.name)} n'est plus disponible.`,
    en: `${localized(item.name)} is no longer available.`
  }, "system");
    pressFeedback(btn, "fail");
    renderShop(activeCategory);
    return;
  }

  if (Number.isFinite(item.maxOwned) && ownedItemCount(item.id) >= item.maxOwned) {
    addLog({
    fr: `Tu possèdes déjà le maximum pour ${localized(item.name)}.`,
    en: `You already own the maximum amount for ${localized(item.name)}.`
  }, "system");
    pressFeedback(btn, "fail");
    renderShop(activeCategory);
    return;
  }

  if (!spendGold(item.price)) {
    addLog({
    fr: `Pas assez d'or pour acheter ${localized(item.name)}.`,
    en: `Not enough gold to buy ${localized(item.name)}.`
  }, "system");
    pressFeedback(btn, "fail");
    renderShop(activeCategory);
    return;
  }

  const added = addItemToInventory(item);

if (!added) {
  addGold(item.price);
  addLog({
    fr: `Impossible de stocker ${localized(item.name)}.`,
    en: `Unable to store ${localized(item.name)}.`
  }, "system");
  pressFeedback(btn, "fail");
  renderShop(activeCategory);
  return;
}

addLog({
    fr: `${localized(item.name)} ajouté à l'inventaire.`,
    en: `${localized(item.name)} added to inventory.`
  }, "system");
playSfxFile(SFX_FILES.accept, 1);
pressFeedback(btn, "success");

card.classList.remove("shop-purchase-pop");
  requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.add("shop-purchase-pop")));

updateSaveSummary?.();
renderShop(activeCategory);
renderShopInventory();
if (state.active) updateHud();
};

    const actions = document.createElement("div");
    actions.className = "shop-item-actions";
    actions.appendChild(btn);
    card.appendChild(actions);
    grid.appendChild(card);
  });

  if (!(grouped[activeCategory] || []).length) {
    const empty = document.createElement("div");
    empty.className = "shop-empty";
    empty.textContent = t("emptyCategory");
    grid.appendChild(empty);
  }

  els.shopItems.appendChild(grid);
  renderShopInventory();
}

function renderShopInventory() {
  if (!els.shopInventory || !state.save) return;

  ensureInventoryShape(state.save);
  ensureEquipmentShape();

  const inventory = state.save.inventory;
  const equippedIds = getEquippedIds();
  const selected = selectedShopSellKeys();

  const groups = [
    { key: "consumables", items: inventory.consumables || [] },
    { key: "spells", items: inventory.spells || [] },
    { key: "earrings", items: inventory.earrings || [] },
    { key: "necklaces", items: inventory.necklaces || [] },
    { key: "rings", items: inventory.rings || [] },
    { key: "weapons", items: inventory.weapons || [] },
    { key: "runes", items: inventory.runes || [] },
    { key: "lootboxes", items: inventory.lootboxes || [] }
  ];

  els.shopInventory.innerHTML = "";
  let hasAny = false;
  const selectableEntries = [];

  const sellBar = document.createElement("div");
  sellBar.className = "shop-sell-selection-bar";
  const sellSummary = document.createElement("span");
  sellSummary.className = "shop-sell-selection-summary";
  const sellBtn = document.createElement("button");
  sellBtn.type = "button";
  sellBtn.className = "primary shop-sell-selected-btn";
  sellBar.appendChild(sellSummary);
  sellBar.appendChild(sellBtn);

  groups.forEach((group) => {
    const ownedItems = Array.isArray(group.items) ? [...group.items] : [];
    const ownedItemIds = ownedItems.map((entry) => inventoryEntryId(entry)).filter(Boolean);

    const equippedOnly = group.key === "lootboxes"
      ? []
      : equippedIds
          .filter((itemId) => {
            const def = inventoryEntryToItem(itemId);
            return def && def.category === group.key && !ownedItemIds.includes(itemId);
          })
          .map((itemId) => ({ entry: findInventoryEntryById(itemId) || itemId, equipped: true }));

    const mergedItems = [
      ...ownedItems.map((entry) => ({ entry, equipped: false })),
      ...equippedOnly
    ];

    if (!mergedItems.length) return;

    hasAny = true;

    const section = document.createElement("div");
    section.className = "inventory-section shop-sell-icon-section";

    const title = document.createElement("div");
    title.className = "inventory-title";
    title.textContent = `${categoryLabel(group.key)} (${mergedItems.length})`;
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "shop-owned-icons-grid";

    mergedItems.forEach(({ entry, equipped }, index) => {
      const def = inventoryEntryToItem(entry);
      const itemId = inventoryEntryId(entry);
      if (!def || !itemId) return;

      const resale = sellPriceFor(def);
      const rarityKey = rarityKeyOf(entry, def);
      const rarityClass = rarityClassOf(rarityKey);
      const selectionKey = shopSellSelectionKey(entry, itemId, group.key, index, equipped);
      const isLootbox = group.key === "lootboxes";
      const isSelected = selected.has(selectionKey);
      const equippedNow = equipped || isEquippedEntry(entry) || isEquipped(itemId);
      const tooltip = shopItemTooltip(def, entry, isLootbox ? null : resale);

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `shop-owned-icon-tile ${rarityClass} ${isSelected ? "selected" : ""} ${equippedNow ? "is-equipped" : ""}`;
      tile.dataset.tooltip = tooltip;
      tile.setAttribute("aria-label", tooltip.replace(/\n/g, " — "));

      tile.innerHTML = `
        <span class="rarity-icon-glow ${rarityClass}">
          ${iconMarkup(def.icon, def.name, "ui-icon")}
        </span>
        <span class="shop-owned-icon-price">${isLootbox ? t("open") : `${goldIconHtml()} ${resale}`}</span>
        ${equippedNow ? `<span class="shop-owned-equipped-dot" aria-label="${currentLanguage === "fr" ? "Équipé" : "Equipped"}">E</span>` : ""}
      `;

      bindMobileLongPressItemPopin(tile, {
        def,
        entry,
        resale: isLootbox ? null : resale,
        sourceLabel: equippedNow
          ? (currentLanguage === "fr" ? "Équipé" : "Equipped")
          : (currentLanguage === "fr" ? "Inventaire" : "Inventory")
      });

      if (isLootbox) {
        tile.onclick = () => openLootboxMiniGame(index);
      } else {
        const selectable = { selectionKey, entry, itemId, def, groupKey: group.key, equipped };
        selectableEntries.push(selectable);
        tile.onclick = () => {
          if (selected.has(selectionKey)) selected.delete(selectionKey);
          else selected.add(selectionKey);
          renderShopInventory();
        };
      }

      grid.appendChild(tile);
    });

    section.appendChild(grid);
    els.shopInventory.appendChild(section);
  });

  if (!hasAny) {
    selected.clear();
    const empty = document.createElement("div");
    empty.className = "shop-empty";
    empty.textContent = t("emptyInventory");
    els.shopInventory.appendChild(empty);
    return;
  }

  const validKeys = new Set(selectableEntries.map((entry) => entry.selectionKey));
  Array.from(selected).forEach((key) => {
    if (!validKeys.has(key)) selected.delete(key);
  });

  const selectedEntries = selectableEntries.filter((entry) => selected.has(entry.selectionKey));
  const total = selectedEntries.reduce((sum, entry) => sum + sellPriceFor(entry.def), 0);
  sellSummary.textContent = selectedEntries.length
    ? t("shopSellSelectionSummary")
        .replace("{count}", selectedEntries.length)
        .replace("{plural}", selectedEntries.length > 1 ? "s" : "")
        .replace("{total}", total)
        .replace("{gold}", t("gold").toLowerCase())
    : t("shopSellSelectItems");
  sellBtn.textContent = selectedEntries.length
    ? `${t("shopSellSelectionButton")} (${total})`
    : t("shopSellButton");
  sellBtn.disabled = !selectedEntries.length;
  sellBtn.onclick = () => sellSelectedShopItems(selectableEntries);

  els.shopInventory.prepend(sellBar);
}

function ensureInventoryShape(save = state.save) {
  if (!save || typeof save !== "object") return null;

  if (!save.inventory || typeof save.inventory !== "object") {
    save.inventory = createEmptyInventory();
  }

  const keys = [
    "consumables",
    "spells",
    "earrings",
    "necklaces",
    "rings",
    "weapons",
    "runes",
    "lootboxes"
  ];

  // 🔹 Initialise les tableaux
  keys.forEach((key) => {
    if (!Array.isArray(save.inventory[key])) {
      save.inventory[key] = [];
    }
  });

  // 🔹 Migration anciens noms
  if (Array.isArray(save.inventory.potions)) {
    save.inventory.consumables.push(...save.inventory.potions);
  }

  if (Array.isArray(save.inventory.amulets)) {
    save.inventory.necklaces.push(...save.inventory.amulets);
  }

  delete save.inventory.potions;
  delete save.inventory.amulets;

  // 🔹 NORMALISATION FORCÉE (clé du fix)
  keys.forEach((key) => {
    save.inventory[key] = save.inventory[key]
      .map((entry) => {
        if (!entry) return null;

        let id = null;
        let rarity = "common";
        let rolledRarity = "common";

        // ✅ cas string → conversion en objet
        if (typeof entry === "string") {
          id = entry;
        }

        // ✅ cas objet
        else if (typeof entry === "object") {
          id = entry.id;
          rarity = entry.rarity || entry.rolledRarity || "common";
          rolledRarity = entry.rolledRarity || entry.rarity || "common";
        }

        if (!id) return null;

        // 🔹 Cas spécial lootbox
        if (id === LOOTBOX_ITEM_BASE.id || key === "lootboxes") {
          return {
            id,
            uid: entry?.uid || entry?.instanceId || makeInventoryUid(id),
            category: "lootboxes",
            rarity,
            rolledRarity
          };
        }

        const def = itemDef(id);
        if (!def) return null;

        return {
          id,
          uid: entry?.uid || entry?.instanceId || makeInventoryUid(id),
          category: def.category || key,
          rarity: rarity || def.rarity || "common",
          rolledRarity: rolledRarity || def.rarity || "common"
        };
      })
      .filter(Boolean);
  });

  return save.inventory;
}

function getEquippedIds() {
  ensureEquipmentShape();

  if (!state.save || !state.save.equipment) return [];

  const eq = state.save.equipment;

  const extractId = (entry) => {
    if (!entry) return null;
    if (typeof entry === "string") return entry;
    if (typeof entry === "object") return entry.id || null;
    return null;
  };

  const rings = Array.isArray(eq.rings) ? eq.rings : [];
  const weapons = Array.isArray(eq.weapons) ? eq.weapons : [];
  const consumables = Array.isArray(eq.consumables) ? eq.consumables : [];

  return [
    extractId(eq.earring),
    extractId(eq.necklace),
    ...rings.map(extractId),
    ...weapons.map(extractId),
    extractId(eq.rune),
    ...consumables.map(extractId)
  ].filter(Boolean);
}

function isEquipped(itemId) {
  ensureEquipmentShape();

  if (!state.save || !state.save.equipment || !itemId) return false;

  const itemIdString = String(itemId);
  const eq = state.save.equipment;

  const sameItemId = (entry) => String(inventoryEntryId(entry) || "") === itemIdString;

  if (sameItemId(eq.earring)) return true;
  if (sameItemId(eq.necklace)) return true;
  if (sameItemId(eq.rune)) return true;

  const arrays = [eq.rings, eq.weapons, eq.consumables];

  for (const arr of arrays) {
    if (!Array.isArray(arr)) continue;
    if (arr.some(sameItemId)) return true;
  }

  return false;
}

function isEquippedEntry(entry) {
  ensureEquipmentShape();

  if (!state.save || !state.save.equipment || !entry) return false;

  const eq = state.save.equipment;
  const equippedEntries = [
    eq.earring,
    eq.necklace,
    eq.rune,
    ...(Array.isArray(eq.rings) ? eq.rings : []),
    ...(Array.isArray(eq.weapons) ? eq.weapons : []),
    ...(Array.isArray(eq.consumables) ? eq.consumables : [])
  ];

  return equippedEntries.some((equippedEntry) => sameInventoryInstance(equippedEntry, entry));
}

function getVisibleInventoryItems(items = []) {
  if (!Array.isArray(items)) return [];

  return items.filter((entry) => entry && !isEquippedEntry(entry));
}


function canEquipItemToSlot(item, slotKey) {
  if (!item) return false;
  if (slotKey === "earring") return item.category === "earrings";
  if (slotKey === "necklace") return item.category === "necklaces";
  if (slotKey === "rune") return item.category === "runes";
  if (slotKey.startsWith("ring-")) return item.category === "rings";
  if (slotKey.startsWith("weapon-")) return item.category === "weapons";
  if (slotKey.startsWith("consumable-")) return item.category === "consumables" || item.category === "spells";
  return false;
}

function getAutoEquipSlotKey(item) {
  if (!item) return null;

  ensureEquipmentShape();
  const eq = state.save.equipment;

  if (item.category === "earrings") return "earring";
  if (item.category === "necklaces") return "necklace";
  if (item.category === "runes") return "rune";

  if (item.category === "rings") {
    const freeIndex = eq.rings.findIndex(slot => !slot);
    return freeIndex !== -1 ? `ring-${freeIndex}` : null;
  }

  if (item.category === "weapons") {
    const freeIndex = eq.weapons.findIndex(slot => !slot);
    return freeIndex !== -1 ? `weapon-${freeIndex}` : null;
  }

  if (item.category === "consumables" || item.category === "spells") {
    const freeIndex = eq.consumables.findIndex(slot => !slot);
    return freeIndex !== -1 ? `consumable-${freeIndex}` : null;
  }

  return null;
}

function getRarityMultiplier(rarity = "common") {
  const key = String(rarity || "common").toLowerCase();

  switch (key) {
    case "rare": return 1.25;
    case "epic": return 1.5;
    case "legendary": return 1.75;
    default: return 1; // common
  }
}

function getAutoEquipLabel(item) {
  const slotKey = getAutoEquipSlotKey(item);
  if (!slotKey) return t("equip");

  if (slotKey.startsWith("ring-")) {
    return `${t("equip")} (${slotKey === "ring-0" ? t("leftRing") : t("rightRing")})`;
  }

  if (slotKey.startsWith("weapon-")) {
    return `${t("equip")} (${slotKey === "weapon-0" ? t("leftWeapon") : t("rightWeapon")})`;
  }

  if (slotKey.startsWith("consumable-")) {
    const n = Number(slotKey.split("-")[1]) + 1;
    return `${t("equip")} (${t("slot")} ${n})`;
  }

  return t("equip");
}
function unequipItemEverywhere(itemId) {
  ensureEquipmentShape();

  if (!state.save || !state.save.equipment || !itemId) return;

  const eq = state.save.equipment;

  const sameItem = (entry) => {
    if (!entry) return false;
    if (typeof entry === "string") return entry === itemId;
    if (typeof entry === "object") return entry.id === itemId;
    return false;
  };

  if (sameItem(eq.earring)) eq.earring = null;
  if (sameItem(eq.necklace)) eq.necklace = null;
  if (sameItem(eq.rune)) eq.rune = null;

  if (!Array.isArray(eq.rings)) eq.rings = [];
  if (!Array.isArray(eq.weapons)) eq.weapons = [];
  if (!Array.isArray(eq.consumables)) eq.consumables = [];

  eq.rings = eq.rings.map((entry) => sameItem(entry) ? null : entry);
  eq.weapons = eq.weapons.map((entry) => sameItem(entry) ? null : entry);
  eq.consumables = eq.consumables.map((entry) => sameItem(entry) ? null : entry);
}

function findInventoryEntryInstance(itemId, entryUid = null) {
  ensureInventoryShape();

  const wantedId = String(itemId || "");
  const wantedUid = entryUid ? String(entryUid) : null;

  for (const arr of Object.values(state.save?.inventory || {})) {
    if (!Array.isArray(arr)) continue;

    const found = arr.find((entry) => {
      if (String(inventoryEntryId(entry) || "") !== wantedId) return false;
      if (!wantedUid) return true;
      return String(inventoryEntryUid(entry) || "") === wantedUid;
    });

    if (found) return found;
  }

  return null;
}

function unequipInventoryEntryEverywhere(targetEntry) {
  ensureEquipmentShape();

  if (!state.save || !state.save.equipment || !targetEntry) return;

  const eq = state.save.equipment;
  const sameEntry = (entry) => sameInventoryInstance(entry, targetEntry);

  if (sameEntry(eq.earring)) eq.earring = null;
  if (sameEntry(eq.necklace)) eq.necklace = null;
  if (sameEntry(eq.rune)) eq.rune = null;

  if (!Array.isArray(eq.rings)) eq.rings = [];
  if (!Array.isArray(eq.weapons)) eq.weapons = [];
  if (!Array.isArray(eq.consumables)) eq.consumables = [];

  eq.rings = eq.rings.map((entry) => sameEntry(entry) ? null : entry);
  eq.weapons = eq.weapons.map((entry) => sameEntry(entry) ? null : entry);
  eq.consumables = eq.consumables.map((entry) => sameEntry(entry) ? null : entry);
}

function equipItem(slotKey, itemId, entryUid = null) {
  ensureEquipmentShape();
  ensureInventoryShape();

  const def = itemDef(itemId);
  if (!def || !canEquipItemToSlot(def, slotKey)) return;

  const equippedEntry = findInventoryEntryInstance(itemId, entryUid) || {
    id: itemId,
    uid: entryUid || makeInventoryUid(itemId),
    category: def.category || "misc",
    rarity: def.rarity || "common",
    rolledRarity: def.rolledRarity || def.rarity || "common"
  };

  // 🔹 Retire seulement cette instance de tous les slots existants
  unequipInventoryEntryEverywhere(equippedEntry);

  const eq = state.save.equipment;

  // 🔹 Sécurisation des tableaux
  if (!Array.isArray(eq.rings)) eq.rings = [];
  if (!Array.isArray(eq.weapons)) eq.weapons = [];
  if (!Array.isArray(eq.consumables)) eq.consumables = [];

  // 🔹 Assignation sécurisée
  if (slotKey === "earring") {
    eq.earring = equippedEntry;

  } else if (slotKey === "necklace") {
    eq.necklace = equippedEntry;

  } else if (slotKey === "rune") {
    eq.rune = equippedEntry;

  } else if (slotKey.startsWith("ring-")) {
    const index = Number(slotKey.split("-")[1]);
    if (!Number.isNaN(index)) {
      eq.rings[index] = equippedEntry;
    }

  } else if (slotKey.startsWith("weapon-")) {
    const index = Number(slotKey.split("-")[1]);
    if (!Number.isNaN(index)) {
      eq.weapons[index] = equippedEntry;
    }

  } else if (slotKey.startsWith("consumable-")) {
    const index = Number(slotKey.split("-")[1]);
    if (!Number.isNaN(index)) {
      eq.consumables[index] = equippedEntry;
    }
  }

  // 🔹 Refresh UI propre
  saveCampaign();
  renderEquipmentOverlay(state.equipmentActiveTab || "all");
}

function unequipSlot(slotKey) {
  ensureEquipmentShape();

  if (!state.save || !state.save.equipment || !slotKey) return;

  const eq = state.save.equipment;

  if (!Array.isArray(eq.rings)) eq.rings = [];
  if (!Array.isArray(eq.weapons)) eq.weapons = [];
  if (!Array.isArray(eq.consumables)) eq.consumables = [];

  if (slotKey === "earring") {
    eq.earring = null;

  } else if (slotKey === "necklace") {
    eq.necklace = null;

  } else if (slotKey === "rune") {
    eq.rune = null;

  } else if (slotKey.startsWith("ring-")) {
    const index = Number(slotKey.split("-")[1]);
    if (!Number.isNaN(index)) eq.rings[index] = null;

  } else if (slotKey.startsWith("weapon-")) {
    const index = Number(slotKey.split("-")[1]);
    if (!Number.isNaN(index)) eq.weapons[index] = null;

  } else if (slotKey.startsWith("consumable-")) {
    const index = Number(slotKey.split("-")[1]);
    if (!Number.isNaN(index)) eq.consumables[index] = null;
  }

  saveCampaign();
  renderEquipmentOverlay(state.equipmentActiveTab || "all");
}


function equipmentCategoryFromSlotKey(slotKey) {
  if (!slotKey) return "all";
  if (slotKey === "earring") return "earrings";
  if (slotKey === "necklace") return "necklaces";
  if (slotKey === "rune") return "runes";
  if (slotKey.startsWith("ring-")) return "rings";
  if (slotKey.startsWith("weapon-")) return "weapons";
  if (slotKey.startsWith("consumable-")) return "consumables";
  return "all";
}

function focusEquipmentInventoryCategory(slotKey) {
  const tabKey = equipmentCategoryFromSlotKey(slotKey);
  state.equipmentActiveTab = tabKey;
  renderEquipmentOverlay(tabKey);
  setMobileOverlayPanel("equipment", "inventory");

  const targetTab = els.equipmentTabs?.querySelector(`[data-tab-key="${tabKey}"]`);
  if (targetTab) {
    targetTab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  if (els.equipmentInventoryList) {
    els.equipmentInventoryList.scrollTop = 0;
  }
}

function renderEquipmentOverlay(activeTab = "all") {
  if (!els.equipmentInventoryList || !state.save) return;

  ensureInventoryShape();
  ensureEquipmentShape();

  const inventory = state.save.inventory || {};
  const allItems = [];

  Object.entries(inventory).forEach(([sectionKey, items]) => {
    if (!Array.isArray(items)) return;

    items.forEach((entry, index) => {
      const itemId = typeof entry === "string" ? entry : entry?.id || null;
      if (!itemId) return;

      const def = sectionKey === "lootboxes"
        ? inventoryEntryToItem(entry)
        : itemDef(itemId);

      if (!def) return;

      if (
        typeof isEquippedEntry === "function" &&
        isEquippedEntry(entry) &&
        sectionKey !== "lootboxes"
      ) {
        return;
      }

      allItems.push({
        itemId,
        def,
        entry,
        sectionKey,
        lootboxIndex: sectionKey === "lootboxes" ? index : null
      });
    });
  });

  const grouped = {
    all: [...allItems],
    consumables: [],
    spells: [],
    earrings: [],
    necklaces: [],
    rings: [],
    weapons: [],
    runes: [],
    lootboxes: []
  };

  allItems.forEach((item) => {
    const cat = item.sectionKey || item.def.category || "misc";
    if (grouped[cat]) grouped[cat].push(item);
  });

  if (!Object.prototype.hasOwnProperty.call(grouped, activeTab)) {
    activeTab = "all";
  }

  state.equipmentActiveTab = activeTab;

  const tabs = [
    { key: "all" },
    { key: "consumables" },
    { key: "spells" },
    { key: "earrings" },
    { key: "necklaces" },
    { key: "rings" },
    { key: "weapons" },
    { key: "runes" },
    { key: "lootboxes" }
  ];

  if (els.equipmentTabs) {
    els.equipmentTabs.innerHTML = "";

    tabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `shop-category-tab ${activeTab === tab.key ? "active" : ""}`;
      btn.dataset.tabKey = tab.key;
      btn.textContent = `${categoryLabel(tab.key)} (${(grouped[tab.key] || []).length})`;
      btn.onclick = () => renderEquipmentOverlay(tab.key);

      if (tab.key === "lootboxes") {
        setNotificationBadge(
          btn,
          sealedSkullPouchCount(),
          currentLanguage === "fr" ? "Bourse-crâne scellée" : "Sealed Skull Pouch"
        );
      }

      els.equipmentTabs.appendChild(btn);
    });
  }

  updateLootboxNotificationBadges();

  els.equipmentInventoryList.innerHTML = "";
  const activeItems = grouped[activeTab] || [];

  if (!activeItems.length) {
    const empty = document.createElement("div");
    empty.className = "shop-empty";
    empty.textContent = t("emptyCategory");
    els.equipmentInventoryList.appendChild(empty);
  } else {
    activeItems.forEach(({ itemId, def, entry, sectionKey, lootboxIndex }) => {
      const rarity = rarityKeyOf(entry, def);
      const rarityClass = rarityClassOf(rarity);

      const card = document.createElement("div");
      card.className = `shop-inventory-item ${rarityClass}`;
      card.removeAttribute("data-tooltip");
      card.setAttribute("aria-label", def?.name || t("unknown"));

      const metaMarkup = sectionKey === "lootboxes" ? "" : formatRarityBadge(rarity);

      card.innerHTML = `
        <div class="shop-inventory-head item-row-layout">
          <span class="rarity-icon-glow ${rarityClass}">
            ${iconMarkup(def.icon, def.name, "ui-icon")}
          </span>

          <div class="shop-inventory-body">
            <div class="shop-inventory-name">${localized(def.name)}</div>
            <div class="shop-inventory-desc">${getScaledItemDescription(def, entry)}</div>
            ${itemMetaTags(def, sectionKey, metaMarkup)}
          </div>
        </div>
      `;

      const actions = document.createElement("div");
      actions.className = "shop-item-actions";

      if (sectionKey === "lootboxes") {
        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = `primary ${rarityClass}`;
        openBtn.textContent = t("open");
        openBtn.onclick = () => openLootboxMiniGame(lootboxIndex);
        actions.appendChild(openBtn);
      } else {
        const autoSlotKey =
          typeof getAutoEquipSlotKey === "function"
            ? getAutoEquipSlotKey(def)
            : null;

        if (autoSlotKey) {
          const equipBtn = document.createElement("button");
          equipBtn.type = "button";
          equipBtn.className = `primary ${rarityClass}`;
          equipBtn.textContent =
            typeof getAutoEquipLabel === "function"
              ? getAutoEquipLabel(def)
              : t("equip");

          equipBtn.onclick = () => equipItem(
            autoSlotKey,
            itemId,
            inventoryEntryUid(entry)
          );

          actions.appendChild(equipBtn);
        }
      }

      if (actions.children.length) card.appendChild(actions);
      els.equipmentInventoryList.appendChild(card);
    });
  }

  renderEquipmentSlots();
}

function renderEquipmentSlots() {
  const eq = state.save?.equipment;
  if (!eq) return;

  document.querySelectorAll(".equip-slot").forEach((btn) => {
    const slotKey = btn.dataset.slot;

    let itemId = null;

    if (slotKey === "earring") itemId = eq.earring;
    else if (slotKey === "necklace") itemId = eq.necklace;
    else if (slotKey === "rune") itemId = eq.rune;
    else if (slotKey.startsWith("ring-")) itemId = eq.rings?.[Number(slotKey.split("-")[1])];
    else if (slotKey.startsWith("weapon-")) itemId = eq.weapons?.[Number(slotKey.split("-")[1])];
    else if (slotKey.startsWith("consumable-")) itemId = eq.consumables?.[Number(slotKey.split("-")[1])];

    btn.classList.remove("rarity-common", "rarity-rare", "rarity-epic", "rarity-legendary");

    const entry = itemId || null;
    const defId = inventoryEntryId(itemId);
    const def = defId ? itemDef(defId) : null;
    const inventoryEntry = defId ? (findInventoryEntryInstance(defId, inventoryEntryUid(itemId)) || findInventoryEntryById(defId)) : null;

    if (def) {
      const rarity = rarityKeyOf(inventoryEntry || entry, def);
      const rarityClass = rarityClassOf(rarity);

      btn.classList.remove("empty", "slot-hover-ready");
      btn.classList.add("filled", rarityClass);
      btn.innerHTML = `
  <span class="equip-slot-content">
    <span class="rarity-icon-glow ${rarityClass}">
      ${iconMarkup(def.icon, def.name, "ui-icon")}
    </span>
    <span class="equip-slot-text">
      <span class="equip-slot-kicker">${equipSlotLabel(slotKey)}</span>
      <span class="equip-slot-name">${localized(def.name)}</span>
    </span>
  </span>
`;
      const tooltipText = shopItemTooltip(def, inventoryEntry || entry);
      btn.dataset.tooltip = tooltipText;
      btn.setAttribute("aria-label", tooltipText.replace(/\n/g, " — "));
      const slotContent = btn.querySelector(".equip-slot-content");
      if (slotContent) {
        slotContent.setAttribute("aria-label", tooltipText.replace(/\n/g, " — "));
      }
      bindMobileLongPressItemPopin(btn, {
        def,
        entry: inventoryEntry || entry,
        sourceLabel: currentLanguage === "fr" ? "Équipement" : "Equipment"
      });
      btn.onclick = () => unequipSlot(slotKey);
    } else {
      btn.classList.remove("filled", "rarity-common", "rarity-rare", "rarity-epic", "rarity-legendary");
      btn.classList.add("empty", "slot-hover-ready");
      btn.innerHTML = `
  <span class="equip-slot-content equip-slot-empty-content">
    <span class="equip-slot-empty-mark" aria-hidden="true">+</span>
    <span class="equip-slot-text">
      <span class="equip-slot-kicker">${equipSlotLabel(slotKey)}</span>
      <span class="equip-slot-name">${currentLanguage === "fr" ? "Vide" : "Empty"}</span>
    </span>
  </span>
`;
      delete btn.dataset.tooltip;
      btn.__itemInfoContext = null;
      btn.removeAttribute("aria-label");
      hideGlobalTileTooltip?.();
      btn.onclick = () => focusEquipmentInventoryCategory(slotKey);
    }
  });
}

function setMobileOverlayPanel(kind, panel) {
  const overlay = kind === "shop" ? els.shopOverlay : els.equipmentOverlay;
  if (!overlay) return;

  overlay.dataset.mobilePanel = panel;

  if (kind === "shop") {
    els.shopTabShopBtn?.classList.toggle("active", panel === "shop");
    els.shopTabInventoryBtn?.classList.toggle("active", panel === "inventory");
  } else {
    els.equipmentTabGearBtn?.classList.toggle("active", panel === "equipment");
    els.equipmentTabInventoryBtn?.classList.toggle("active", panel === "inventory");
  }
}



// Correctif mobile v19 : sécurise l'ouverture de la bibliothèque musicale sur smartphone
function bindMobileJukeboxFallback() {
  const btn = document.getElementById("jukeboxBtn");
  if (!btn || btn.dataset.mobileJukeboxBound === "true") return;
  btn.dataset.mobileJukeboxBound = "true";

  const openFromTouch = (e) => {
    if (!document.documentElement.classList.contains("is-smartphone")) return;
    e.preventDefault();
    e.stopPropagation();
    try { playSfxFile?.(SFX_FILES.button, 1); } catch (_) {}
    openMusicRoom?.();
  };

  btn.addEventListener("touchend", openFromTouch, { passive: false });
  btn.addEventListener("pointerup", (e) => {
    if (e.pointerType === "touch") openFromTouch(e);
  });
}

function setupMobileOverlayTabs() {
  if (els.shopTabShopBtn) {
    if (els.shopTabShopBtn) els.shopTabShopBtn.onclick = (e) => {
      e.preventDefault();
      playSfxFile?.(SFX_FILES.button, 1);
      setMobileOverlayPanel("shop", "shop");
    };
  }

  if (els.shopTabInventoryBtn) {
    if (els.shopTabInventoryBtn) els.shopTabInventoryBtn.onclick = (e) => {
      e.preventDefault();
      playSfxFile?.(SFX_FILES.button, 1);
      renderShopInventory?.();
      setMobileOverlayPanel("shop", "inventory");
    };
  }

  if (els.equipmentTabGearBtn) {
    if (els.equipmentTabGearBtn) els.equipmentTabGearBtn.onclick = (e) => {
      e.preventDefault();
      playSfxFile?.(SFX_FILES.button, 1);
      setMobileOverlayPanel("equipment", "equipment");
    };
  }

  if (els.equipmentTabInventoryBtn) {
    if (els.equipmentTabInventoryBtn) els.equipmentTabInventoryBtn.onclick = (e) => {
      e.preventDefault();
      playSfxFile?.(SFX_FILES.button, 1);
      setMobileOverlayPanel("equipment", "inventory");
    };
  }
}

function openEquipment() {
  if (!state.save) return;

  ensureInventoryShape(state.save);
  ensureEquipmentShape();

  state.equipmentActiveTab = state.equipmentActiveTab || "all";
  renderEquipmentOverlay(state.equipmentActiveTab);
  setMobileOverlayPanel("equipment", "equipment");
  openModal(els.equipmentOverlay, els.closeEquipmentBtn);

  if (audioUnlocked) {
    playMusic(MUSIC_TRACKS.inventory, { fade: true });
  }
}

function closeEquipment() {
  closeModal(els.equipmentOverlay);

  if (audioUnlocked) {
    restartMusicForCurrentScreen();
  }
}

function openCodex() {
  openModal(els.codexOverlay, els.closeCodexBtn);
}

function closeCodex() {
  closeModal(els.codexOverlay);
}

function openHelp() {
  openModal(els.helpOverlay, els.closeHelpBtn);
}

function closeHelp() {
  closeModal(els.helpOverlay);
}

function openOptions() {
  openModal(els.optionsOverlay, els.closeOptionsBtn);
}

function closeOptions() {
  closeModal(els.optionsOverlay);
}

const LOOTBOXRUNEPOOL = ["fire", "water", "nature", "electric", "skull"];
const LOOTBOX_PATH_POSITIONS = ["top", "right", "bottom", "left", "center"];
const LOOTBOX_NODE_TYPES = {
  top: "fire",
  right: "electric",
  bottom: "water",
  left: "nature",
  center: "skull"
};
const LOOTBOX_NODE_COORDS = {
  top: { x: 50, y: 14.5 },
  right: { x: 85.5, y: 50 },
  bottom: { x: 50, y: 85.5 },
  left: { x: 14.5, y: 50 },
  center: { x: 50, y: 50 }
};
const LOOTBOXSEQUENCELENGTH = LOOTBOX_PATH_POSITIONS.length;
const LOOTBOX_NODE_VALIDATE_RADIUS = 10.5;
const LOOTBOX_SEGMENT_VALIDATE_T = 0.84;
const LOOTBOX_SEGMENT_VALIDATE_DISTANCE = 22;

function createLootboxItem() {
  return {
    ...LOOTBOX_ITEM_BASE,
    uid: `lootbox-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  };
}

function buildLootboxTargetSequence() {
  const pool = [...LOOTBOX_PATH_POSITIONS];
  const sequence = [];

  while (pool.length) {
    const index = Math.floor(Math.random() * pool.length);
    sequence.push(pool[index]);
    pool.splice(index, 1);
  }

  return sequence;
}

function lootboxTargetSegments(path = state.lootboxMiniGame.target) {
  return path.slice(0, -1).map((from, index) => ({ from, to: path[index + 1] }));
}

function lootboxSvgLine(segment, className = "") {
  const from = LOOTBOX_NODE_COORDS[segment.from];
  const to = LOOTBOX_NODE_COORDS[segment.to];
  if (!from || !to) return "";
  return `<line class="${className}" x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" />`;
}

function currentLootboxPathNode() {
  const progress = state.lootboxMiniGame.progress;
  return progress[progress.length - 1] || state.lootboxMiniGame.target[0];
}

function rollRarity() {
  const rand = Math.random() * 100;
  let cumulative = 0;

  for (const rarity of Object.values(ITEM_RARITIES)) {
    cumulative += rarity.dropRate;
    if (rand < cumulative) {
      return rarity.key;
    }
  }

  return "common"; // fallback
}

function resetLootboxMiniGameState() {
  state.lootboxMiniGame = {
    active: false,
    boxIndex: null,
    target: [],
    progress: [],
    rewardPreview: null,
    solved: false,
    revealing: false
  };
}

function openLootboxMiniGame(index) {
  ensureInventoryShape();

  const entry = state.save?.inventory?.lootboxes?.[index];
  if (!entry) return;

  const lootboxCard = document.querySelector(".lootbox-card");
  const chestStage = document.getElementById("lootboxChestStage");
  const chestImage = document.getElementById("lootboxChestImage");
  const resultEl = document.getElementById("lootboxResult");

  lootboxCard?.classList.remove(
    "lootbox-focus",
    "lootbox-opening",
    "lootbox-revealed",
    "lootbox-unlocked-layout"
  );

  chestStage?.classList.remove(
    "lootbox-chest-open",
    "lootbox-chest-opening"
  );
  chestStage?.classList.add("lootbox-chest-closed");

  if (chestImage) {
    chestImage.src = "/wp-content/themes/astreon-theme/game/img/ui/case_close.webp";
    chestImage.classList.remove("opened", "lootbox-chest-hidden");
  }

  if (resultEl) {
    delete resultEl.dataset.persist;
    resultEl.innerHTML = "";
  }

  state.lootboxMiniGame = {
    active: true,
    boxIndex: index,
    target: buildLootboxTargetSequence(),
    progress: [],
    rewardPreview: rollLootboxReward(),
    solved: false,
    revealing: false
  };

  openModal(els.lootboxOverlay, els.closeLootboxBtn);

  if (audioUnlocked) {
    playMusic(MUSIC_TRACKS.lootbox);
  }

  renderLootboxMiniGame();
}

function closeLootboxMiniGame() {
  document.querySelector(".lootbox-card")?.classList.remove(
    "lootbox-focus",
    "lootbox-opening",
    "lootbox-revealed",
    "lootbox-unlocked-layout"
  );
  resetLootboxMiniGameState();
  closeModal(els.lootboxOverlay);
  restartMusicForCurrentScreen();
}

function arraysEqual(a = [], b = []) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function setLootboxFeedbackState(mode = "") {
  const progressEl = document.getElementById("lootboxProgressRunes");
  if (!progressEl) return;
  progressEl.classList.remove("lootbox-runes-error", "lootbox-progress-wipe");
  if (mode) {
    requestAnimationFrame(() => requestAnimationFrame(() => progressEl.classList.add(mode)));
  }
}

function clearLootboxResult() {
  const resultEl = document.getElementById("lootboxResult");
  if (resultEl) resultEl.innerHTML = "";
}

function renderLootboxMiniGame() {
  const progressEl = document.getElementById("lootboxProgressRunes");
  const choicesEl = document.getElementById("lootboxRuneChoices");
  const unlockBtn = document.getElementById("lootboxUnlockBtn");
  const resultEl = document.getElementById("lootboxResult");

  if (!progressEl || !choicesEl || !unlockBtn) return;

  document.getElementById("lootboxTargetRunes")?.style.setProperty("display", "none");
  document.getElementById("lootboxRewardHint")?.style.setProperty("display", "none");
  document.getElementById("lootboxAttempts")?.style.setProperty("display", "none");

  const target = state.lootboxMiniGame.target;
  const progress = state.lootboxMiniGame.progress;
  const currentNode = currentLootboxPathNode();
  const progressSet = new Set(progress);
  const targetLines = lootboxTargetSegments(target).map((segment) => lootboxSvgLine(segment, "lootbox-symbol-line")).join("");
  const progressLines = lootboxTargetSegments(progress).map((segment) => lootboxSvgLine(segment, "lootbox-symbol-line-progress")).join("");

  const slots = LOOTBOX_PATH_POSITIONS.map((position) => {
    const type = LOOTBOX_NODE_TYPES[position] || "gold";
    const stepIndex = target.indexOf(position);
    const stepLabel = stepIndex >= 0 ? stepIndex + 1 : "";
    const isStart = target[0] === position;
    const isEnd = target[target.length - 1] === position;
    const isVisited = progressSet.has(position);
    const isCurrent = currentNode === position;

    const shouldShowRuneIcon = !isVisited || isCurrent;

    return `
      <button
        class="lootbox-delock-slot lootbox-delock-slot-${position} ${isVisited ? "filled" : ""} ${isStart ? "start" : ""} ${isEnd ? "end" : ""} ${isCurrent ? "current" : ""}"
        type="button"
        data-lootbox-node="${position}"
        aria-label="Point ${stepLabel || position} du symbole"
      >
        ${shouldShowRuneIcon ? iconMarkup(iconOf(type), type, "ui-icon") : ""}
        ${stepLabel ? `<span class="lootbox-node-order">${stepLabel}</span>` : ""}
      </button>
    `;
  }).join("");

  const markerCoord = LOOTBOX_NODE_COORDS[currentNode] || LOOTBOX_NODE_COORDS[target[0]] || LOOTBOX_NODE_COORDS.center;

  progressEl.innerHTML = `
    <div class="lootbox-delock-panel" aria-label="Serrure runique : trace le symbole lumineux">
      <img class="lootbox-delock-image" src="/wp-content/themes/astreon-theme/game/img/ui/delock.webp" alt="" aria-hidden="true">
      <svg class="lootbox-symbol-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${targetLines}
        ${progressLines}
      </svg>
      <div class="lootbox-delock-slots">
        ${slots}
      </div>
    </div>
  `;

  bindLootboxPathControls();

  const chestStage = document.getElementById("lootboxChestStage");
  const chestImage = document.getElementById("lootboxChestImage");
  if (chestStage && chestImage && !state.lootboxMiniGame.revealing) {
    chestStage.classList.remove("lootbox-chest-opening", "lootbox-chest-open");
    chestStage.classList.add("lootbox-chest-closed");
    chestImage.src = "/wp-content/themes/astreon-theme/game/img/ui/case_close.webp";
    chestImage.classList.remove("opened");
  }

  choicesEl.classList.add("lootbox-path-help-wrap");
  choicesEl.innerHTML = `
    <p class="lootbox-path-help">
      ${currentLanguage === "fr"
        ? "Maintiens la rune lumineuse puis fais-la glisser de point en point, dans l'ordre du symbole tracé. Tu peux aussi toucher les points dans l'ordre."
        : "Hold the glowing rune and drag it from point to point, following the traced symbol. You can also tap the points in order."}
    </p>
  `;

  const isReady = progress.length === LOOTBOXSEQUENCELENGTH;
  unlockBtn.disabled = !isReady || !state.lootboxMiniGame.solved || state.lootboxMiniGame.revealing;
  unlockBtn.classList.toggle("ready", isReady && state.lootboxMiniGame.solved);
  unlockBtn.classList.toggle("unlocking", state.lootboxMiniGame.revealing);
  unlockBtn.onclick = unlockLootbox;

  if (!state.lootboxMiniGame.revealing && resultEl && !resultEl.dataset.persist) {
    resultEl.innerHTML = "";
  }

  const oldRates = document.getElementById("lootboxDropRates");
  if (oldRates) oldRates.remove();

  const ratesWrap = document.createElement("div");
  ratesWrap.id = "lootboxDropRates";
  ratesWrap.innerHTML = lootboxDropRatesHtml();

  choicesEl.parentNode.insertBefore(ratesWrap, choicesEl.nextSibling);
}

function lootboxPointFromPointer(panel, event) {
  const rect = panel?.getBoundingClientRect?.();
  if (!rect || !rect.width || !rect.height) return null;
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  return {
    x: Math.max(0, Math.min(100, x)),
    y: Math.max(0, Math.min(100, y))
  };
}

function lootboxProjectPointToSegment(point, fromNode, toNode) {
  const from = LOOTBOX_NODE_COORDS[fromNode];
  const to = LOOTBOX_NODE_COORDS[toNode];
  if (!point || !from || !to) return null;

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const lenSq = dx * dx + dy * dy;
  if (!lenSq) return { x: from.x, y: from.y, t: 0, distance: 0 };

  const rawT = ((point.x - from.x) * dx + (point.y - from.y) * dy) / lenSq;
  const t = Math.max(0, Math.min(1, rawT));
  const x = from.x + dx * t;
  const y = from.y + dy * t;
  const distance = Math.hypot(point.x - x, point.y - y);
  return { x, y, t, distance };
}

function resetLootboxMovingRuneStyles(panel = document.querySelector(".lootbox-delock-panel")) {
  if (!panel) return;

  if (panel._lootboxRuneFrame) {
    cancelAnimationFrame(panel._lootboxRuneFrame);
    panel._lootboxRuneFrame = 0;
  }

  panel._lootboxMovingRune = null;
  panel._lootboxRuneTarget = null;

  panel.querySelectorAll(".lootbox-delock-slot").forEach((slot) => {
    slot.classList.remove("rune-moving");
    const rune = slot.querySelector(".ui-icon, img");
    if (!rune) return;
    rune.style.removeProperty("transform");
    rune.style.removeProperty("z-index");
  });
}

function setLootboxMarkerPosition(x, y, node = null) {
  const panel = document.querySelector(".lootbox-delock-panel");
  const movingNode = node || currentLootboxPathNode();
  const origin = LOOTBOX_NODE_COORDS[movingNode];
  if (!panel || !movingNode || !origin || !Number.isFinite(x) || !Number.isFinite(y)) return;

  const slot = panel.querySelector(`[data-lootbox-node="${CSS.escape(movingNode)}"]`);
  const rune = slot?.querySelector(".ui-icon, img");
  const rect = panel.getBoundingClientRect?.();
  if (!slot || !rune || !rect || !rect.width || !rect.height) return;

  if (panel._lootboxMovingRune && panel._lootboxMovingRune !== rune) {
    const previousSlot = panel._lootboxMovingRune.closest?.(".lootbox-delock-slot");
    previousSlot?.classList.remove("rune-moving");
    panel._lootboxMovingRune.style.removeProperty("transform");
    panel._lootboxMovingRune.style.removeProperty("z-index");
  }

  const dx = ((x - origin.x) / 100) * rect.width;
  const dy = ((y - origin.y) / 100) * rect.height;

  panel._lootboxMovingRune = rune;
  panel._lootboxRuneTarget = { dx, dy };
  slot.classList.add("rune-moving");
  rune.style.zIndex = "8";

  if (panel._lootboxRuneFrame) return;

  panel._lootboxRuneFrame = requestAnimationFrame(() => {
    panel._lootboxRuneFrame = 0;
    const target = panel._lootboxRuneTarget;
    const movingRune = panel._lootboxMovingRune;
    if (!target || !movingRune) return;
    movingRune.style.transform = `translate3d(${target.dx}px, ${target.dy}px, 0) scale(1.12)`;
  });
}

function lootboxPointerDistanceToNode(point, node) {
  const coord = LOOTBOX_NODE_COORDS[node];
  if (!point || !coord) return Infinity;
  return Math.hypot(point.x - coord.x, point.y - coord.y);
}

function lootboxNodeReachedByPointer(point, projected) {
  if (!projected?.nextNode) return null;
  const pointerNearNode = lootboxPointerDistanceToNode(point, projected.nextNode) <= LOOTBOX_NODE_VALIDATE_RADIUS;
  const markerNearNode = projected.t >= LOOTBOX_SEGMENT_VALIDATE_T && projected.distance <= LOOTBOX_SEGMENT_VALIDATE_DISTANCE;
  return pointerNearNode || markerNearNode ? projected.nextNode : null;
}

function moveLootboxMarkerAlongCurrentSegment(panel, event) {
  const target = state.lootboxMiniGame.target || [];
  const progress = state.lootboxMiniGame.progress || [];
  const currentNode = currentLootboxPathNode();
  const nextNode = target[progress.length];

  if (!currentNode || !nextNode) {
    const coord = LOOTBOX_NODE_COORDS[currentNode] || LOOTBOX_NODE_COORDS[target[0]];
    if (coord) setLootboxMarkerPosition(coord.x, coord.y, currentNode);
    return null;
  }

  const point = lootboxPointFromPointer(panel, event);
  const projected = lootboxProjectPointToSegment(point, currentNode, nextNode);
  if (!projected) return null;

  const reachedNode = lootboxNodeReachedByPointer(point, { ...projected, nextNode });
  const visualPoint = reachedNode ? LOOTBOX_NODE_COORDS[reachedNode] : projected;
  setLootboxMarkerPosition(visualPoint.x, visualPoint.y, currentNode);
  return { ...projected, nextNode, point, reachedNode };
}

function bindLootboxPathControls() {
  const panel = document.querySelector(".lootbox-delock-panel");
  if (!panel) return;

  let dragging = false;
  let movedDuringDrag = false;
  let suppressClickNode = null;

  panel.querySelectorAll("[data-lootbox-node]").forEach((slot) => {
    slot.addEventListener("click", (event) => {
      // Après un vrai tracé au pointeur, le click synthétique ne doit pas rejouer le dernier point.
      if (movedDuringDrag || suppressClickNode === slot.dataset.lootboxNode) {
        event.preventDefault();
        movedDuringDrag = false;
        suppressClickNode = null;
        return;
      }
      advanceLootboxPath(slot.dataset.lootboxNode);
    });
  });

  panel.addEventListener("pointerdown", (event) => {
    const node = event.target.closest("[data-lootbox-node]")?.dataset.lootboxNode;
    if (node && node !== currentLootboxPathNode()) return;

    dragging = true;
    movedDuringDrag = false;

    if (node) {
      advanceLootboxPath(node, { render: false });
      const coord = LOOTBOX_NODE_COORDS[node];
      if (coord) setLootboxMarkerPosition(coord.x, coord.y, node);
      suppressClickNode = node;
    } else {
      moveLootboxMarkerAlongCurrentSegment(panel, event);
    }

    if (event.pointerId != null && panel.isConnected && event.isPrimary !== false) {
      try {
        panel.setPointerCapture?.(event.pointerId);
      } catch (_) {
        // Certains navigateurs lèvent InvalidStateError si le pointeur n'est plus actif.
      }
    }
    event.preventDefault();
  });

  panel.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    const projected = moveLootboxMarkerAlongCurrentSegment(panel, event);
    const targetAtPointer = document.elementFromPoint(event.clientX, event.clientY);
    const hoveredNode = targetAtPointer?.closest?.("[data-lootbox-node]")?.dataset.lootboxNode;
    const nodeToTry = hoveredNode || projected?.reachedNode || null;

    if (nodeToTry) {
      const before = state.lootboxMiniGame.progress.length;
      advanceLootboxPath(nodeToTry, { render: false });
      if (state.lootboxMiniGame.progress.length !== before) {
        movedDuringDrag = true;
        moveLootboxMarkerAlongCurrentSegment(panel, event);
      }
    }

    event.preventDefault();
  });

  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    try { panel.releasePointerCapture?.(event.pointerId); } catch (_) {}
    const projected = moveLootboxMarkerAlongCurrentSegment(panel, event);
    if (projected?.reachedNode) {
      advanceLootboxPath(projected.reachedNode, { render: false });
    }
    renderLootboxMiniGame();
    setTimeout(() => {
      movedDuringDrag = false;
      suppressClickNode = null;
    }, 0);
  };
  panel.addEventListener("pointerup", endDrag);
  panel.addEventListener("pointercancel", endDrag);
}

function updateLootboxPathVisuals() {
  const panel = document.querySelector(".lootbox-delock-panel");
  if (!panel) return;

  const target = state.lootboxMiniGame.target;
  const progress = state.lootboxMiniGame.progress;
  const currentNode = currentLootboxPathNode();
  const progressSet = new Set(progress);

  const svg = panel.querySelector(".lootbox-symbol-svg");
  if (svg) {
    const targetLines = lootboxTargetSegments(target).map((segment) => lootboxSvgLine(segment, "lootbox-symbol-line")).join("");
    const progressLines = lootboxTargetSegments(progress).map((segment) => lootboxSvgLine(segment, "lootbox-symbol-line-progress")).join("");
    svg.innerHTML = `${targetLines}${progressLines}`;
  }

  panel.querySelectorAll("[data-lootbox-node]").forEach((slot) => {
    const position = slot.dataset.lootboxNode;
    const stepIndex = target.indexOf(position);
    const isStart = target[0] === position;
    const isEnd = target[target.length - 1] === position;
    const isVisited = progressSet.has(position);
    const isCurrent = currentNode === position;
    slot.classList.toggle("filled", isVisited);
    slot.classList.toggle("start", isStart);
    slot.classList.toggle("end", isEnd);
    slot.classList.toggle("current", isCurrent);

    if (isVisited && !isCurrent) {
      slot.querySelector(".ui-icon, img")?.remove();
    } else if (!slot.querySelector(".ui-icon, img")) {
      const type = LOOTBOX_NODE_TYPES[position] || "gold";
      slot.insertAdjacentHTML("afterbegin", iconMarkup(iconOf(type), type, "ui-icon"));
    }

    const order = slot.querySelector(".lootbox-node-order");
    if (order) order.textContent = stepIndex >= 0 ? String(stepIndex + 1) : "";
  });

  const markerCoord = LOOTBOX_NODE_COORDS[currentNode] || LOOTBOX_NODE_COORDS[target[0]] || LOOTBOX_NODE_COORDS.center;
  if (markerCoord) {
    setLootboxMarkerPosition(markerCoord.x, markerCoord.y, currentNode);
  }

  const unlockBtn = document.getElementById("lootboxUnlockBtn");
  const isReady = progress.length === LOOTBOXSEQUENCELENGTH;
  if (unlockBtn) {
    unlockBtn.disabled = !isReady || !state.lootboxMiniGame.solved || state.lootboxMiniGame.revealing;
    unlockBtn.classList.toggle("ready", isReady && state.lootboxMiniGame.solved);
    unlockBtn.classList.toggle("unlocking", state.lootboxMiniGame.revealing);
  }
}

function advanceLootboxPath(node, options = {}) {
  const shouldRender = options.render !== false;
  if (!state.lootboxMiniGame.active || state.lootboxMiniGame.revealing || !node) return;
  if (state.lootboxMiniGame.solved) return;

  const target = state.lootboxMiniGame.target;
  const progress = state.lootboxMiniGame.progress;
  const expected = target[progress.length];
  const current = currentLootboxPathNode();

  if (node === current && progress.length === 0) {
    state.lootboxMiniGame.progress.push(node);
    clearLootboxResult();
    if (SFX_FILES?.accept) playSfxFile(SFX_FILES.accept, 0.55);
    if (shouldRender) renderLootboxMiniGame();
    else updateLootboxPathVisuals();
    return;
  }

  if (node !== expected || progress.includes(node)) {
    setLootboxFeedbackState("lootbox-runes-error");
    setTimeout(() => setLootboxFeedbackState(""), 260);
    return;
  }

  state.lootboxMiniGame.progress.push(node);
  clearLootboxResult();
  const runeType = LOOTBOX_NODE_TYPES[node];
  if (SFX_FILES?.[runeType]) playSfxFile(SFX_FILES[runeType], 0.85);

  if (state.lootboxMiniGame.progress.length >= LOOTBOXSEQUENCELENGTH) {
    state.lootboxMiniGame.solved = true;
    const unlockBtn = document.getElementById("lootboxUnlockBtn");
    if (unlockBtn) {
      unlockBtn.disabled = false;
      unlockBtn.classList.add("ready");
      pressFeedback(unlockBtn, "success");
    }
    addLog({
      fr: "Le symbole est reproduit. Le sceau peut être brisé.",
      en: "The symbol is complete. The seal can now be broken."
    }, "system");
    if (SFX_FILES?.accept) playSfxFile(SFX_FILES.accept, 1);
  }

  if (shouldRender) renderLootboxMiniGame();
  else updateLootboxPathVisuals();
}

function playLootboxRune(type, buttonEl = null) {
  if (!state.lootboxMiniGame.active || state.lootboxMiniGame.revealing) return;
  if (state.lootboxMiniGame.progress.length >= LOOTBOXSEQUENCELENGTH) return;

  const nextIndex = state.lootboxMiniGame.progress.length;
  const expectedType = state.lootboxMiniGame.target[nextIndex];

  if (buttonEl) pressFeedback(buttonEl, "success");
  if (SFX_FILES?.[type]) playSfxFile(SFX_FILES[type], 0.9);

  state.lootboxMiniGame.progress.push(type);
  state.lootboxMiniGame.solved = false;
  clearLootboxResult();
  renderLootboxMiniGame();

  if (type !== expectedType) {
    setLootboxFeedbackState("lootbox-runes-error");

    setTimeout(() => {
      setLootboxFeedbackState("lootbox-progress-wipe");
    }, 140);

    setTimeout(() => {
      state.lootboxMiniGame.progress = [];
      state.lootboxMiniGame.solved = false;
      renderLootboxMiniGame();
      setLootboxFeedbackState("");
    }, 420);

    return;
  }

  if (state.lootboxMiniGame.progress.length < LOOTBOXSEQUENCELENGTH) return;

  state.lootboxMiniGame.solved = true;

  const unlockBtn = document.getElementById("lootboxUnlockBtn");
  if (unlockBtn) {
    unlockBtn.disabled = false;
    unlockBtn.classList.add("ready");
    pressFeedback(unlockBtn, "success");
  }

  addLog({
  fr: "La serrure runique réagit. Le sceau peut être brisé.",
  en: "The runic lock reacts. The seal can now be broken."
}, "system");
  if (SFX_FILES?.accept) playSfxFile(SFX_FILES.accept, 1);
  renderLootboxMiniGame();
}

function completeLootboxOpening(reward) {
  if (!reward || !state.lootboxMiniGame.active) return;
  unlockAchievement("first_lootbox_opened");

  const boxIndex = state.lootboxMiniGame.boxIndex;
  const lootboxes = state.save?.inventory?.lootboxes || [];
  if (boxIndex == null || !lootboxes[boxIndex]) return;

const rewardEntry = {
  ...reward,
  rarity: reward.rolledRarity || reward.rarity || "common",
  rolledRarity: reward.rolledRarity || reward.rarity || "common"
};

// Vérifier si l'inventaire peut accueillir la récompense AVANT de retirer le coffre
const added = addItemToInventory(rewardEntry);

if (!added) {
  addLog({
    fr: `Inventaire plein — impossible d'ajouter ${localized(reward.name)}. Libère de la place et réessaie.`,
    en: `Inventory full — unable to add ${localized(reward.name)}. Free up space and try again.`
  }, "system");
  // Le coffre reste dans l'inventaire, le joueur peut réessayer
  saveCampaign();
  return;
}

removeInventoryItem("lootboxes", boxIndex);

saveCampaign();

addLog({
  fr: `Le coffre s'ouvre : ${localized(reward.name)} rejoint ton inventaire.`,
  en: `The chest opens: ${localized(reward.name)} has been added to your inventory.`
}, "system");

  renderInventory();
  renderShopInventory();
  renderEquipmentOverlay(state.equipmentActiveTab || "all");
  updateLootboxNotificationBadges();
  updateSaveSummary();

  if (state.active) scheduleUpdateHud?.();
}

function unlockLootbox() {
  const unlockBtn = document.getElementById("lootboxUnlockBtn");
  const resultEl = document.getElementById("lootboxResult");
  const lootboxCard = document.querySelector(".lootbox-card");

  if (!state.lootboxMiniGame.active || state.lootboxMiniGame.revealing) return;
  if (!state.lootboxMiniGame.solved) return;
  if (!unlockBtn || unlockBtn.disabled) return;

  const reward = state.lootboxMiniGame.rewardPreview || rollLootboxReward();
  if (!reward) {
    addLog({ fr: "Le coffre est vide.", en: "The chest is empty." }, "system");
    closeLootboxMiniGame();
    return;
  }

  const chestStage = document.getElementById("lootboxChestStage");
const chestImage = document.getElementById("lootboxChestImage");

state.lootboxMiniGame.revealing = true;

if (chestImage) {
  chestImage.classList.remove("lootbox-chest-hidden");
}

  if (lootboxCard) {
    lootboxCard.classList.add("lootbox-unlocked-layout");
    lootboxCard.classList.add("lootbox-focus");
    lootboxCard.classList.remove("lootbox-opening", "lootbox-revealed");
    requestAnimationFrame(() => requestAnimationFrame(() => lootboxCard.classList.add("lootbox-opening")));
  }

  if (chestStage && chestImage) {
    chestStage.classList.remove("lootbox-chest-closed", "lootbox-chest-open");
    chestStage.classList.add("lootbox-chest-opening");
    chestImage.src = "/wp-content/themes/astreon-theme/game/img/ui/case_close.webp";
    chestImage.classList.remove("opened");
  }

  unlockBtn.disabled = true;
  unlockBtn.classList.add("unlocking");

  if (ambientAudio) {
    ambientAudio.pause();
  }

  playLootboxDrumroll();

  if (resultEl) {
    resultEl.dataset.persist = "true";
    resultEl.innerHTML = `
      <div class="lootbox-casino-reveal lootbox-chest-reveal" aria-live="polite">
        <div class="lootbox-reward-overlay" aria-hidden="true">
          <img
            id="lootboxRewardChest"
            class="lootbox-reward-chest"
            src="/wp-content/themes/astreon-theme/game/img/ui/case_close.webp"
            alt=""
          >
        </div>

        <div class="lootbox-casino-text">
          ${
            currentLanguage === "fr"
              ? "Les sceaux s'activent..."
              : "The seals awaken..."
          }
        </div>
      </div>
    `;
  }

  setTimeout(() => {
    if (resultEl) {
      resultEl.querySelector(".lootbox-casino-text")?.replaceChildren(
        document.createTextNode(
          currentLanguage === "fr"
            ? "Le sceau se fissure..."
            : "The seal is cracking..."
        )
      );
    }
  }, 650);

  setTimeout(() => {
    if (resultEl) {
      resultEl.querySelector(".lootbox-casino-text")?.replaceChildren(
        document.createTextNode(
          currentLanguage === "fr"
            ? "Révélation imminente..."
            : "Reveal incoming..."
        )
      );
    }
  }, 1250);

  setTimeout(() => {
    stopLootboxDrumroll();

    if (SFX_FILES?.tada) {
      playSfxFile(SFX_FILES.tada, 1);
    }

    if (lootboxCard) {
      lootboxCard.classList.remove("lootbox-opening");
      lootboxCard.classList.add("lootbox-revealed");
    }

    if (chestStage && chestImage) {
      chestStage.classList.remove("lootbox-chest-closed", "lootbox-chest-opening");
      chestStage.classList.add("lootbox-chest-open");
      chestImage.src = "/wp-content/themes/astreon-theme/game/img/ui/case_open.webp";
      chestImage.classList.add("opened");
    }

    const rewardChest = document.getElementById("lootboxRewardChest");
    if (rewardChest) {
      rewardChest.src = "/wp-content/themes/astreon-theme/game/img/ui/case_open.webp";
      rewardChest.classList.add("opened");
    }

    if (resultEl) {
      resultEl.querySelector(".lootbox-casino-text")?.replaceChildren(
        document.createTextNode(
          currentLanguage === "fr"
            ? "Le coffre s'ouvre !"
            : "The chest opens!"
        )
      );
    }

    setTimeout(() => {
      completeLootboxOpening(reward);

      if (resultEl) {
        const rarityKey = reward.rolledRarity || reward.rarity || "common";
        const rarity = rarityDef(rarityKey);

        resultEl.innerHTML = `
          <div
            class="lootbox-result-card-show rarity-reward rarity-${rarity.key}"
            style="--rarity-color:${rarity.color}"
          >
            <div class="lootbox-result-burst"></div>

            <div class="lootbox-result-icon-wrap">
              <img
                class="lootbox-result-icon"
                src="${reward.icon}"
                alt="${localized(reward.name)}"
              >
            </div>

            <div class="lootbox-result-name" style="color:${rarity.color}">
              ${localized(reward.name)}
            </div>

            <div class="lootbox-result-rarity">
              ${formatRarityBadge(rarityKey)}
            </div>

            <div class="lootbox-result-desc">
              ${getScaledItemDescription(reward, reward)}
            </div>

            <button
              type="button"
              class="primary lootbox-close-result-btn"
              id="lootboxCloseResultBtn"
            >
              ${t("close")}
            </button>
          </div>
        `;

        const closeBtn = document.getElementById("lootboxCloseResultBtn");
        if (closeBtn) {
          closeBtn.onclick = () => {
            delete resultEl.dataset.persist;

            const lootboxCard = document.querySelector(".lootbox-card");
            lootboxCard?.classList.remove("lootbox-focus");

            stopLootboxDrumroll();
            closeLootboxMiniGame();

            if (audioUnlocked) {
              restartMusicForCurrentScreen();
            }
          };
        }
      }

      state.lootboxMiniGame.revealing = false;
    }, 900);
  }, 3000);
}

function openShopIntro() {
  if (!state.save) return;

  openModal(els.shopVendorOverlay, els.enterShopBtn);
}

function openShop() {
  if (!state.save) return;

  renderShop();
  setMobileOverlayPanel("shop", "shop");
  openModal(els.shopOverlay, els.closeShopBtn);

  if (audioUnlocked) {
    // musique principale
    playMusic(MUSIC_TRACKS.shop, { fade: true });

    // ambiance foule : considérée comme musique pour les options mute/volume
    if (!state.mutedMusic && state.musicVolume > 0) {
      if (!ambientAudio) {
        ambientAudio = new Audio(MUSIC_TRACKS.foule);
        ambientAudio.loop = true;
      }

      refreshAmbientVolume();
      ambientAudio.currentTime = 0;
      ambientAudio.play().catch(() => {});
    } else {
      stopAmbientAudio();
    }
  }
}

function closeShop() {
  closeModal(els.shopOverlay);

  if (audioUnlocked) {
    restartMusicForCurrentScreen();
  }

  // stop ambiance
  stopAmbientAudio();
}

let currentMusic = null;
let currentTrackName = null;
let audioUnlocked = false;

// ← REMPLACE stopMusic()
function stopMusic() {
  if (state.musicTimer) {
    clearInterval(state.musicTimer);
    state.musicTimer = null;
  }

  if (currentMusic) {
    currentMusic.pause();
    currentMusic.currentTime = 0;
    currentMusic.src = "";
    currentMusic.load();
    currentMusic = null;
  }

  currentTrackName = null;
}

function refreshSfxVolume() {
  currentSfxVoices = currentSfxVoices.filter((audio) => !audio.ended);

  currentSfxVoices.forEach((audio) => {
    audio.volume = Math.max(0, Math.min(1, state.sfxVolume));
  });
}

// ← REMPLACE playMusic()
function playMusic(src) {
  if (!src || state.mutedMusic || state.musicVolume <= 0) {
    stopMusic();
    return;
  }

  if (currentMusic && currentTrackName === src) {
    currentMusic.volume = Math.max(0, Math.min(1, state.musicVolume));
    return;
  }

  stopMusic();

  currentMusic = new Audio(src);
  currentMusic.loop = true;
  currentMusic.volume = Math.max(0, Math.min(1, state.musicVolume));
  currentTrackName = src;

  currentMusic.play().catch((e) => {
});
}

function refreshMusicVolume() {
  if (currentMusic) {
    currentMusic.volume = Math.max(0, Math.min(1, state.musicVolume));
  }
}

function refreshAmbientVolume() {
  if (!ambientAudio) return;
  ambientAudio.volume = Math.max(0, Math.min(1, state.musicVolume * 0.4));
}

function stopAmbientAudio() {
  if (!ambientAudio) return;
  ambientAudio.pause();
  ambientAudio.currentTime = 0;
}

function restartMusicForCurrentScreen() {
  if (state.mutedMusic || state.musicVolume <= 0 || !audioUnlocked) {
    stopMusic();
    return;
  }
  let screenName = "mainMenu";
  if (state.currentLevel) screenName = "game";
  else if (state.save) screenName = "map";
  const track = getMusicForScreen(screenName);
  if (audioUnlocked) playMusic(track);
}


const CREDITS_MUSIC_SRC = "/wp-content/themes/astreon-theme/game/music/ash_rain_ember.mp3";
let creditsPreviousTrackName = null;

function playCreditsMusic() {
  creditsPreviousTrackName = currentTrackName;
  if (audioUnlocked) playMusic(CREDITS_MUSIC_SRC);
}

function stopCreditsMusicAndResume() {
  if (audioUnlocked) {
    restartMusicForCurrentScreen();
  }
}

function getMusicForScreen(screenName) {
  if (screenName === "mainMenu") {
    return MUSIC_TRACKS.main;
  }

  if (
    screenName === "saveSlots" ||
    screenName === "character" ||
    screenName === "map"
  ) {
    return MUSIC_TRACKS.menu;
  }

  if (screenName === "game" && state.currentLevel) {
    return MUSIC_TRACKS[`level${state.currentLevel.id}`] || MUSIC_TRACKS.menu;
  }

  return MUSIC_TRACKS.menu;
}

function unlockAudioAndStartMusic(event) {
  if (!event || !event.isTrusted) return;

  audioUnlocked = true;

  const ctx = getAudioCtx();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }

  if (state.mutedMusic || state.musicVolume <= 0) {
    return;
  }

  const screenName = state.currentLevel
    ? "game"
    : state.save
      ? "map"
      : "mainMenu";
  const track = getMusicForScreen(screenName);

  playMusic(track);
}

function showEndMessage(victory, showUnlockAfter = false) {
  const lines = getEndBattleDialogue(
    victory ? "victory" : "defeat",
    state.currentLevel.id,
  );

  renderEndBattleDialogue(
  lines,
  victory
    ? currentLanguage === "fr"
      ? "Victoire !"
      : "Victory!"
    : currentLanguage === "fr"
      ? "Défaite..."
      : "Defeat...",
  showUnlockAfter,
);

  openModal(els.endOverlay, els.closeEndBtn);
}

function hideEndMessage() {
  closeModal(els.endOverlay);
}

function getAudioCtx() {
  if (!state.audioCtx)
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return state.audioCtx;
}

function cleanupFinishedSfx() {
  currentSfxVoices = currentSfxVoices.filter(
    (audio) => !audio.ended && !audio.paused,
  );
}

function playSfxFile(src, volumeMultiplier = 1) {
  if (state.mutedSfx || state.sfxVolume <= 0 || !src) return;

  cleanupFinishedSfx();

  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = Math.max(0, Math.min(1, state.sfxVolume * volumeMultiplier));

  audio.addEventListener("ended", () => {
    currentSfxVoices = currentSfxVoices.filter((a) => a !== audio);
  });

  audio.play().catch((err) => {
});

  currentSfxVoices.push(audio);
}

function playSfx(freq = 440, duration = 0.08, type = "sine") {
  if (state.mutedSfx) return;
  const ctx = getAudioCtx();
  if (ctx.state === "suspended") ctx.resume();

  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = 0.0001;
  o.connect(g);
  g.connect(ctx.destination);

  const now = ctx.currentTime;
  const targetGain = Math.max(0.0001, 0.07 * state.sfxVolume);
  g.gain.exponentialRampToValueAtTime(targetGain, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  o.start(now);
  o.stop(now + duration + 0.02);
}

function playGlitchSfx() {
  if (state.mutedSfx || state.sfxVolume <= 0) return;

  // Si un fichier dédié existe dans le projet, il sera utilisé ; sinon on génère un glitch synthétique.
  if (SFX_FILES?.glitch) {
    const probe = new Audio(SFX_FILES.glitch);
    probe.preload = "auto";
    probe.volume = Math.max(0, Math.min(1, state.sfxVolume * 0.18));
    state.corruptionGlitchSounds.push(probe);
    probe.play().catch(() => {
      state.corruptionGlitchSounds = state.corruptionGlitchSounds.filter((a) => a !== probe);
      playGeneratedGlitchSfx();
    });
    currentSfxVoices.push(probe);
    probe.addEventListener("ended", () => {
      currentSfxVoices = currentSfxVoices.filter((a) => a !== probe);
      state.corruptionGlitchSounds = state.corruptionGlitchSounds.filter((a) => a !== probe);
    });
    return;
  }

  playGeneratedGlitchSfx();
}

function playGeneratedGlitchSfx() {
  if (state.mutedSfx || state.sfxVolume <= 0) return;

  const ctx = getAudioCtx();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const now = ctx.currentTime;
  const duration = 0.18;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, 0.018 * state.sfxVolume), now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  gain.connect(ctx.destination);

  const nodes = { gain, oscillators: [] };
  state.corruptionGlitchNodes.push(nodes);

  [110, 220, 880].forEach((base, index) => {
    const osc = ctx.createOscillator();
    osc.type = index === 1 ? "square" : "sawtooth";
    osc.frequency.setValueAtTime(base + Math.random() * 180, now);
    osc.frequency.exponentialRampToValueAtTime(base * (1.8 + Math.random()), now + 0.04 + index * 0.02);
    osc.frequency.exponentialRampToValueAtTime(Math.max(55, base * 0.45), now + duration);
    osc.connect(gain);
    nodes.oscillators.push(osc);
    osc.start(now + index * 0.012);
    osc.stop(now + duration + 0.04);
  });

  window.setTimeout(() => {
    state.corruptionGlitchNodes = state.corruptionGlitchNodes.filter((entry) => entry !== nodes);
  }, Math.ceil((duration + 0.1) * 1000));
}

function ensureCorruptionWhisperLayer() {
  let layer = document.getElementById("corruptionWhispers");
  if (layer) return layer;

  layer = document.createElement("div");
  layer.id = "corruptionWhispers";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  return layer;
}

function getCompletedLevelCount() {
  const list = state.save?.completedLevels;
  if (!Array.isArray(list)) return 0;
  return new Set(list).size;
}

function isEnemyPhraseAllowed() {
  const gameScreen = document.getElementById("gameScreen");
  return Boolean(
    !state.enemyBattlePhrasesDisabled &&
    state.active &&
    !state.battleEnding &&
    state.currentLevel &&
    state.enemy &&
    state.enemy.hp > 0 &&
    gameScreen?.classList.contains("screen-active")
  );
}

function getCurrentEnemyPhrasePack() {
  const levelId = Number(state.currentLevel?.id || 0);
  return ENEMY_BATTLE_PHRASES_BY_LEVEL[levelId] || {
    regular: DEFAULT_ENEMY_BATTLE_PHRASES,
    hp: {},
  };
}

function getNextEnemyBattlePhrase() {
  const pack = getCurrentEnemyPhrasePack();
  const phrases = Array.isArray(pack.regular) && pack.regular.length
    ? pack.regular
    : DEFAULT_ENEMY_BATTLE_PHRASES;
  const phrase = phrases[enemyPhraseIndex % phrases.length];
  enemyPhraseIndex += 1;

  return localized(phrase);
}

function resetEnemyBattlePhrases() {
  enemyPhraseIndex = 0;
  enemyTriggeredHpPhrases = new Set();
}

function scheduleCorruptionWhisper() {
  clearTimeout(corruptionWhisperTimer);

  if (!isEnemyPhraseAllowed()) return;

  corruptionWhisperTimer = window.setTimeout(() => {
    maybeSpawnCorruptionWhisper();
    scheduleCorruptionWhisper();
  }, ENEMY_PHRASE_INTERVAL_MS);
}

function maybeSpawnCorruptionWhisper() {
  if (!isEnemyPhraseAllowed()) return;
  spawnCorruptionWhisper(getNextEnemyBattlePhrase());
}

function maybeTriggerEnemyHpPhrase() {
  if (!isEnemyPhraseAllowed()) return;

  const maxHp = Number(state.enemy?.maxHp || 0);
  const hp = Number(state.enemy?.hp || 0);
  if (maxHp <= 0 || hp <= 0) return;

  const hpPercent = (hp / maxHp) * 100;
  const pack = getCurrentEnemyPhrasePack();
  const hpPhrases = pack.hp || {};

  ENEMY_HP_PHRASE_THRESHOLDS.forEach((threshold) => {
    if (hpPercent <= threshold && !enemyTriggeredHpPhrases.has(threshold)) {
      enemyTriggeredHpPhrases.add(threshold);
      const phrase = hpPhrases[threshold];
      if (phrase) spawnCorruptionWhisper(localized(phrase), true);
    }
  });
}

function spawnCorruptionWhisper(text = null, isHpTrigger = false) {
  if (isSmartphone()) return;
  if (!isEnemyPhraseAllowed()) return;

  const layer = ensureCorruptionWhisperLayer();
  const whisper = document.createElement("span");

  const left = 18 + Math.random() * 64;

  const top = isHpTrigger
    ? 18 + Math.random() * 18
    : 16 + Math.random() * 46;

  const tilt = -7 + Math.random() * 14;

  whisper.className = `corruption-whisper enemy-battle-phrase${isHpTrigger ? " hp-trigger" : ""}`;
  whisper.textContent = text || getNextEnemyBattlePhrase();

  whisper.style.left = `${left}vw`;
  whisper.style.top = `${top}vh`;

  whisper.style.fontSize = isHpTrigger ? "34px" : "30px";

  whisper.style.setProperty("--corruption-opacity", isHpTrigger ? "0.95" : "0.88");
  whisper.style.setProperty("--corruption-tilt", `${tilt}deg`);
  whisper.style.setProperty("--corruption-life", isHpTrigger ? "7000ms" : "6000ms");
const levelId = Number(state.currentLevel?.id || 1);

const enemyColor = `var(--enemy-color-${Math.min(9, Math.max(1, levelId))})`;

whisper.style.setProperty("--enemy-phrase-color", enemyColor);
  layer.appendChild(whisper);

  window.setTimeout(() => whisper.remove(), isHpTrigger ? 7300 : 6300);
}

function playMatchElementSfx(type, count = 3) {
  const sfxMap = {
    fire: SFX_FILES.fire,
    water: SFX_FILES.water,
    nature: SFX_FILES.nature,
    electric: SFX_FILES.electric,
    skull: SFX_FILES.skull,
    gold: SFX_FILES.gold,
  };

  const src = sfxMap[type];
  if (!src) return;

  playSfxFile(src, 1);
}

function unlockAudioContext() {
  const ctx = getAudioCtx();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

function openSkillsMenu() {
  if (!state.save) return;
  if (audioUnlocked) {
  playMusic(MUSIC_TRACKS.skill, { fade: true });
}
  normalizeSkillProgress();
  renderSkillsMenu();
  openModal(els.skillsOverlay, els.closeSkillsBtn);
}

function closeSkillsMenu() {
  if (audioUnlocked) {
    restartMusicForCurrentScreen();
  }
  closeModal(els.skillsOverlay);
}

function unlockHeroSkill(skillId) {
  if (!state.save) return;

  normalizeSkillProgress();

  const heroId = state.save.heroId;
  const unlocked = state.save.unlockedHeroSkills[heroId];
  const skill = getHeroAllSkills(heroId).find((s) => s.id === skillId);

  if (!skill) return;
  if (unlocked.includes(skillId)) return;

  const price = Number(skill.skillPointCost || 1);

  if (Number(state.save.skillPoints || 0) < price) return;

  state.save.skillPoints -= price;
  unlocked.push(skillId);

  saveCampaign();
  updateSaveSummary?.();
  updateSkillNotificationBadges?.();
  renderSkillsMenu();
}

function equipHeroSkill(skillId, slotIndex) {
  if (!state.save) return;

  normalizeSkillProgress();

  const heroId = state.save.heroId;
  const unlocked = state.save.unlockedHeroSkills[heroId];

  if (!unlocked.includes(skillId)) return;

  const active = state.save.activeHeroSkills[heroId];

  active[slotIndex] = skillId;
  state.save.activeHeroSkills[heroId] = [...new Set(active)].slice(0, 3);

  while (state.save.activeHeroSkills[heroId].length < 3) {
    const fallback = unlocked.find((id) => !state.save.activeHeroSkills[heroId].includes(id));
    if (!fallback) break;
    state.save.activeHeroSkills[heroId].push(fallback);
  }

  if (state.player?.isPlayer && state.player.id === heroId) {
    state.player.skills = getActiveHeroSkills(heroId);
    updateHud?.();
  }

  saveCampaign();
  renderSkillsMenu();
}

function renderSkillsMenu() {
  if (!els.skillsContent || !state.save) return;

  normalizeSkillProgress();
  normalizePlayerProgress?.();

  const hero = getHeroTemplateById();
  const allSkills = getHeroAllSkills(hero.id);
  const unlocked = state.save.unlockedHeroSkills[hero.id] || [];
  const active = state.save.activeHeroSkills[hero.id] || [];
  const skillPoints = Number(state.save.skillPoints || 0);
  const playerLevel = Math.max(1, Math.min(PLAYER_MAX_LEVEL || 50, Number(state.save.playerLevel || 1)));
  const playerXp = Math.max(0, Math.floor(Number(state.save.playerXp || 0)));
  const playerXpNext = playerLevel >= PLAYER_MAX_LEVEL ? 0 : xpToNextLevel(playerLevel);
  const playerXpPct = playerLevel >= PLAYER_MAX_LEVEL
    ? 100
    : Math.max(0, Math.min(100, Math.floor((playerXp / Math.max(1, playerXpNext)) * 100)));
  const playerXpText = playerLevel >= PLAYER_MAX_LEVEL
    ? (currentLanguage === "fr" ? "Niveau max" : "Max level")
    : `${playerXp}/${playerXpNext} XP`;
  const equippedSlots = Array.from({ length: 3 }, (_, index) => active[index] || "");
  const unlockedCount = allSkills.filter((skill) => unlocked.includes(skill.id)).length;
  const unlockableCount = unlockableHeroSkillCount();

  if (els.skillsSubtitle) {
    els.skillsSubtitle.textContent =
      currentLanguage === "fr"
        ? `${localized(hero.name)} · ${skillPoints} point(s) de compétence disponible(s).`
        : `${localized(hero.name)} · ${skillPoints} skill point(s) available.`;
  }

  const label = {
    mastery: currentLanguage === "fr" ? "Maîtrise runique" : "Runic Mastery",
    points: currentLanguage === "fr" ? "Points" : "Points",
    equipped: currentLanguage === "fr" ? "Équipées" : "Equipped",
    learned: currentLanguage === "fr" ? "Débloquées" : "Unlocked",
    equippedTitle: currentLanguage === "fr" ? "Build actif" : "Active Build",
    arsenalTitle: currentLanguage === "fr" ? "Arsenal runique" : "Runic Arsenal",
    empty: currentLanguage === "fr" ? "Emplacement vide" : "Empty slot",
    choose: currentLanguage === "fr" ? "Choisis une compétence débloquée." : "Choose an unlocked skill.",
    equip: currentLanguage === "fr" ? "Équiper" : "Equip",
    unlock: currentLanguage === "fr" ? "Débloquer" : "Unlock",
    slot: currentLanguage === "fr" ? "Emplacement" : "Slot"
  };

  els.skillsContent.innerHTML = `
    <section class="skills-hero-panel" aria-label="${label.mastery}">
      <div class="skills-hero-copy">
        <span class="skills-kicker">${label.mastery}</span>
        <h3 class="skills-hero-title">
          <span>${localized(hero.name)}</span>
          <span class="skills-hero-level-badge">${t("level")} ${playerLevel}</span>
        </h3>
        <div
          class="skills-hero-xp"
          role="status"
          aria-label="${currentLanguage === "fr" ? "Expérience du joueur" : "Player experience"}"
        >
          <span class="skills-hero-xp-fill" style="width:${playerXpPct}%"></span>
          <em>${playerXpText}</em>
        </div>
      </div>
      <div class="skills-hero-stats" aria-label="Résumé des compétences">
        <span class="skill-points-stat"><strong>${skillPoints}</strong><em>${label.points}</em>${skillUnlockBadgeMarkup(unlockableCount)}</span>
        <span><strong>${active.length}/3</strong><em>${label.equipped}</em></span>
        <span><strong>${unlockedCount}/${allSkills.length}</strong><em>${label.learned}</em></span>
      </div>
    </section>

    <aside class="skills-side-column">
      <section class="skills-equipped premium-block">
        <h3 class="skills-equipped-title">
          <span>${label.equippedTitle}</span>
          <span class="skill-points-inline has-notification-badge">${skillPoints} ${t("skillPointAbbrev")}${skillUnlockBadgeMarkup(unlockableCount)}</span>
        </h3>

        <div class="skills-equipped-grid">
          ${equippedSlots.map((id, index) => {
            const skill = allSkills.find((s) => s.id === id);
            return `
              <div class="skill-slot-card ${skill ? "filled" : "empty"}">
                ${skill ? skillImageMarkup(skill, "skill-slot-icon") : `<span class="skill-slot-icon-wrap empty-rune" aria-hidden="true">✦</span>`}
                <div class="skill-slot-copy">
                  <span>${label.slot} ${index + 1}</span>
                  <strong>${skill ? localized(skill.name) : label.empty}</strong>
                  <small>${skill ? localized(skill.desc) : label.choose}</small>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <section class="skills-passive-card premium-block" aria-label="${t("skillsPassiveTitle")}">
        <img src="${getHeroPassiveIcon(hero)}" alt="" class="skills-passive-icon">
        <div>
          <h3>${t("skillsPassiveTitle")}</h3>
          <strong>${localized(hero.passiveName) || t("skillsPassiveFallback")}</strong>
          <p>${localized(hero.passive) || t("skillsPassiveFallback")}</p>
        </div>
      </section>
    </aside>

    <section class="skills-list premium-block">
      <h3>${label.arsenalTitle}</h3>

      <div class="skills-list-grid">
        ${allSkills.map((skill) => {
          const isUnlocked = unlocked.includes(skill.id);
          const isActive = active.includes(skill.id);
          const canUnlock = skillPoints >= Number(skill.skillPointCost || 1);

          return `
            <article class="skill-manage-card ${isUnlocked ? "unlocked" : "locked"} ${isActive ? "active" : ""}">
              <div class="skill-card-topline">
                ${skillImageMarkup(skill, "skill-manage-icon")}
                <span class="status-pill">${isActive ? t("skillEquipped") : isUnlocked ? t("skillUnlocked") : t("skillLocked")}</span>
              </div>

              <div class="skill-manage-head">
                <strong>${localized(skill.name)}</strong>
              </div>

              <p>${localized(skill.desc)}</p>

              <div class="skill-cost-row">
                <span class="skill-cost-combined">${t("manaCost")} : ${costToHtml(skill.cost)} <b class="skill-point-inline">· ${Number(skill.skillPointCost || 0)} ${t("skillPointAbbrev")}</b></span>
              </div>

              <div class="skill-manage-actions">
                ${
                  isUnlocked
                    ? equippedSlots.map((activeId, index) => `
                        <button
                          type="button"
                          ${activeId === skill.id ? "disabled" : ""}
                          onclick="equipHeroSkill('${skill.id}', ${index})"
                        >
                          ${label.equip} ${index + 1}
                        </button>
                      `).join("")
                    : `
                      <button
                        type="button"
                        class="primary unlock-skill-btn"
                        ${!canUnlock ? "disabled" : ""}
                        onclick="unlockHeroSkill('${skill.id}')"
                      >
                        ${label.unlock} · ${Number(skill.skillPointCost || 1)} ${t("skillPointAbbrev")}
                        ${canUnlock ? skillUnlockBadgeMarkup(1) : ""}
                      </button>
                    `
                }
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;

  updateSkillNotificationBadges?.();
}

function setup() {
  ["pointerdown", "keydown", "touchstart"].forEach((evt) => {
    document.addEventListener(evt, unlockAudioAndStartMusic, { once: true });
  });

  installMobilePopinDismissBehavior?.();
  installGlobalTileTooltipDismissBehavior?.();
  installBrowserNativeMenuGuards?.();
  installItemHoverTooltipDismissBehavior?.();
  renderHeroCards();
  setScreen("mainMenu");
  syncTopbar();

  if (els.sfxVolume) els.sfxVolume.value = state.sfxVolume;
  if (els.musicVolume) els.musicVolume.value = state.musicVolume;
  if (els.voiceVolume) els.voiceVolume.value = state.voiceVolume;
  applyPerformanceProfile();
  startFpsCounter();

  refreshVoiceVolume();

  if (els.fullscreenBtn) {
  if (els.fullscreenBtn) els.fullscreenBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    toggleFullscreen();
  };
}

if (els.equipmentBtn) els.equipmentBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  openEquipment();
};

if (els.skillsBtn) els.skillsBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  openSkillsMenu();
};

if (els.closeSkillsBtn) els.closeSkillsBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  closeSkillsMenu();
};

if (els.skillsOverlay) {
  els.skillsOverlay.addEventListener("click", (e) => {
    playSfxFile(SFX_FILES.button, 1);
    if (e.target === els.skillsOverlay) closeSkillsMenu();
  });
}

if (els.closeEquipmentBtn) els.closeEquipmentBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  closeEquipment();
};

if (els.equipmentOverlay) {
  els.equipmentOverlay.addEventListener("click", (e) => {
    playSfxFile(SFX_FILES.button, 1);
    if (e.target === els.equipmentOverlay) closeEquipment();
  });
}

document.addEventListener("fullscreenchange", syncFullscreenButton);
syncFullscreenButton();

  syncAudioButtons();
  applyHoverPopupPreference();
  syncHoverPopupOption();
  applyFpsPreference();
  syncFpsOption();

  if (state.mutedMusic || state.musicVolume <= 0) stopMusic();
  else if (audioUnlocked) restartMusicForCurrentScreen();

  if (state.mutedSfx) {
    currentSfxVoices.forEach((audio) => {
      playSfxFile(SFX_FILES.button, 1);
      audio.pause();
      audio.currentTime = 0;
    });
    currentSfxVoices = [];
  } else {
    refreshSfxVolume();
  }

  if (els.startBtn) els.startBtn.onclick = (e) => {
  openSaveSlots();
};

  if (els.optionsBtn) {
  if (els.optionsBtn) els.optionsBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    openOptions();
  };
}

if (els.topbarOptionsBtn) {
  if (els.topbarOptionsBtn) els.topbarOptionsBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    openOptions();
  };
}

if (els.closeOptionsBtn) {
  if (els.closeOptionsBtn) els.closeOptionsBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    closeOptions();
  };
}

if (els.optionsOverlay) {
  els.optionsOverlay.addEventListener("click", (e) => {
    if (e.target === els.optionsOverlay) closeOptions();
  });
}

  const topbarBrand = document.querySelector(".topbar-brand");
  if (topbarBrand) {
    topbarBrand.style.cursor = "pointer";
    topbarBrand.onclick = (e) => {
      e.preventDefault();
      window.location.reload();
    };
  }
  if (els.confirmCharacterBtn) els.confirmCharacterBtn.onclick = (e) => {
    e.preventDefault();
    if (els.confirmCharacterBtn.disabled) return;
    createSave();
  };

  const closeTrueCreditsBtn = document.getElementById("closeTrueCreditsBtn");
if (closeTrueCreditsBtn) closeTrueCreditsBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();

  const credits = document.getElementById("trueEndingCreditsOverlay");
  if (credits) {
    closeModal(credits);
    stopCreditsMusicAndResume();
  }

  if (els.endOverlay && !els.endOverlay.classList.contains("hidden")) {
    closeModal(els.endOverlay);
  }

  if (state.save) {
    showMap();
  } else {
    setScreen("mainMenu");
    syncTopbar?.();
  }
};

  if (els.shopBtn)
    if (els.shopBtn) els.shopBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
      e.preventDefault();
      openShopIntro();
    };
  if (els.enterShopBtn)
    if (els.enterShopBtn) els.enterShopBtn.onclick = (e) => {
      playSfxFile(SFX_FILES.button, 1);
      e.preventDefault();
      closeModal(els.shopVendorOverlay);
      openShop();
    };
  if (els.shopVendorOverlay)
    if (els.shopVendorOverlay) els.shopVendorOverlay.onclick = (e) => {
      if (e.target === els.shopVendorOverlay) closeModal(els.shopVendorOverlay);
    };
  if (els.closeShopBtn)
    if (els.closeShopBtn) els.closeShopBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
      e.preventDefault();
      closeShop();
    };
  if (els.shopOverlay)
    if (els.shopOverlay) els.shopOverlay.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
      if (e.target === els.shopOverlay) closeShop();
    };

  if (els.helpBtn)
    if (els.helpBtn) els.helpBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
      e.preventDefault();
      openHelp();
    };
  if (els.closeHelpBtn)
    if (els.closeHelpBtn) els.closeHelpBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
      e.preventDefault();
      closeHelp();
    };

if (els.helpBtn) els.helpBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  openHelp();
};

if (els.closeHelpBtn) els.closeHelpBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  closeHelp();
};

if (els.homeHelpBtn) {
  if (els.homeHelpBtn) els.homeHelpBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    openHelp();
  };
}

if (els.menuCreditsBtn) {
  if (els.menuCreditsBtn) els.menuCreditsBtn.onclick = (e) => {
    e.preventDefault();
    const credits = document.getElementById("trueEndingCreditsOverlay");
    const closeTrueCreditsBtn = document.getElementById("closeTrueCreditsBtn");
    if (!credits) return;
    playSfxFile(SFX_FILES.button, 1);
    playCreditsMusic();
    openModal(credits, closeTrueCreditsBtn);
  };
}

if (els.menuCodexBtn) els.menuCodexBtn.onclick = (e) => {
  playSfxFile(SFX_FILES.button, 1);
  e.preventDefault();
  openCodex("heroes");
  setCodexTab("heroes");
};

if (els.menuAchievementsBtn) {
  if (els.menuAchievementsBtn) els.menuAchievementsBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    openAchievements();
  };
}

if (els.closeAchievementsBtn) {
  if (els.closeAchievementsBtn) els.closeAchievementsBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    closeAchievements();
  };
}

if (els.achievementsOverlay) {
  els.achievementsOverlay.addEventListener("click", (e) => {
    if (e.target === els.achievementsOverlay) closeAchievements();
  });
}

if (els.closeCodexBtn) {
  if (els.closeCodexBtn) els.closeCodexBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    closeCodex();
  };
}

if (els.codexOverlay) {
  els.codexOverlay.addEventListener("click", (e) => {
    playSfxFile(SFX_FILES.button, 1);
    if (e.target === els.codexOverlay) closeCodex();
  });
}

if (els.codexTabHeroes) {
  if (els.codexTabHeroes) els.codexTabHeroes.onclick = () => setCodexTab("heroes");
}

if (els.codexTabMonsters) {
  if (els.codexTabMonsters) els.codexTabMonsters.onclick = () => setCodexTab("monsters");
}

if (els.codexTabLevels) {
  if (els.codexTabLevels) els.codexTabLevels.onclick = () => setCodexTab("levels");
}

els.closeHeroLoreBtn?.addEventListener("click", () => {
  playSfxFile(SFX_FILES.button, 1);
  closeHeroLore();
});

if (els.closeCodexLightboxBtn) {
  if (els.closeCodexLightboxBtn) els.closeCodexLightboxBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    closeCodexLightbox();
  };
}

els.closeCodexLoreBtn?.addEventListener("click", () => {
  playSfxFile(SFX_FILES.button, 1);
  closeCodexLore();
});

if (els.codexLoreOverlay) {
  els.codexLoreOverlay.addEventListener("click", (e) => {
    if (e.target === els.codexLoreOverlay) {
      closeCodexLore();
    }
  });
}

if (els.codexLightboxOverlay) {
  els.codexLightboxOverlay.addEventListener("click", (e) => {
    if (e.target === els.codexLightboxOverlay) closeCodexLightbox();
  });
}

if (els.codexOverlay) {
  els.codexOverlay.addEventListener("click", (e) => {
    if (e.target === els.codexOverlay) closeCodex();
  });
}
  if (els.helpOverlay)
    els.helpOverlay.addEventListener("click", (e) => {
      if (e.target === els.helpOverlay) closeHelp();
    });

  if (els.closeEndBtn) {
    if (els.closeEndBtn) els.closeEndBtn.onclick = () => {
      closeModal(els.endOverlay);
      const defaultCard = els.endOverlay.querySelector(".modal-card.end-card");
      if (defaultCard) defaultCard.style.display = "";
      if (state.currentLevel?.id === 1) {
        state.currentLevel = null;
        state.active = false;

        if (state.save?.trueEndingSeen) {
          setScreen("mainMenu");
          return;
        }

        setScreen("character");
        renderHeroCards();
        return;
      }

      showMap();
    };
  }

  els.languageSelect?.addEventListener("change", async (e) => {
  await setLanguage(e.target.value);
});

  els.performanceProfileSelect?.addEventListener("change", (e) => {
    const value = e.target.value;
    state.performanceProfile = ["performance", "balanced", "quality"].includes(value) ? value : "balanced";
    applyPerformanceProfile();
    saveAudioSettings();
  });

  els.performanceProfileRange?.addEventListener("input", (e) => {
    const index = Number(e.target.value);
    const profiles = ["performance", "balanced", "quality"];
    const value = profiles[index] || "balanced";
    state.performanceProfile = value;
    if (els.performanceProfileSelect) els.performanceProfileSelect.value = value;
    applyPerformanceProfile();
  });

  els.performanceProfileRange?.addEventListener("change", (e) => {
    const index = Number(e.target.value);
    const profiles = ["performance", "balanced", "quality"];
    const value = profiles[index] || "balanced";
    state.performanceProfile = value;
    if (els.performanceProfileSelect) els.performanceProfileSelect.value = value;
    applyPerformanceProfile();
    saveAudioSettings();
  });



  if (els.backToMapBtn) {
  if (els.backToMapBtn) els.backToMapBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);

    if (state.currentLevel && state.active) {
      openQuitBattleConfirm();
      return;
    }

    showMap();
  };
}

  if (els.confirmQuitBattleBtn) {
    if (els.confirmQuitBattleBtn) els.confirmQuitBattleBtn.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      closeModal(els.quitBattleOverlay);
      showMap();
    };
  }

  if (els.cancelQuitBattleBtn) {
    if (els.cancelQuitBattleBtn) els.cancelQuitBattleBtn.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      closeModal(els.quitBattleOverlay);
    };
  }

  if (els.sfxVolume) {
    els.sfxVolume.oninput = (e) => {
      state.sfxVolume = Number(e.target.value);
      state.mutedSfx = state.sfxVolume === 0;
      syncAudioButtons();
      refreshSfxVolume();
      saveAudioSettings();
    };
  }

  if (els.musicVolume) {
    els.musicVolume.oninput = (e) => {
      state.musicVolume = Number(e.target.value);
      const wasMuted = state.mutedMusic;
      state.mutedMusic = state.musicVolume <= 0;

      refreshMusicVolume();
      refreshAmbientVolume();
      syncAudioButtons();

      if (state.mutedMusic) {
        stopMusic();
        stopAmbientAudio();
      } else if (wasMuted) {
        restartMusicForCurrentScreen();
      }

      saveAudioSettings();
    };
  }

  if (els.voiceVolume) {
    els.voiceVolume.oninput = (e) => {
      state.voiceVolume = Number(e.target.value);
      state.mutedVoices = state.voiceVolume <= 0;

      refreshVoiceVolume();
      syncAudioButtons();
      saveAudioSettings();
    };
  }

  if (els.muteVoiceBtn) {
    if (els.muteVoiceBtn) els.muteVoiceBtn.onclick = () => {
      state.mutedVoices = !state.mutedVoices;

      if (!state.mutedVoices && state.voiceVolume <= 0) {
        state.voiceVolume = 0.5;
      }

      if (els.voiceVolume) {
        els.voiceVolume.value = state.voiceVolume;
      }

      refreshVoiceVolume();
      syncAudioButtons();
      saveAudioSettings();
    };
  }

  if (els.toggleHoverPopupsBtn) {
    if (els.toggleHoverPopupsBtn) els.toggleHoverPopupsBtn.onclick = () => {
      state.hoverPopupsDisabled = !state.hoverPopupsDisabled;
      applyHoverPopupPreference();
      syncHoverPopupOption();
      saveAudioSettings();
    };
  }

  if (els.toggleEnemyPhrasesBtn) {
    if (els.toggleEnemyPhrasesBtn) els.toggleEnemyPhrasesBtn.onclick = () => {
      state.enemyBattlePhrasesDisabled = !state.enemyBattlePhrasesDisabled;
      applyEnemyPhrasePreference();
      syncEnemyPhraseOption();
      saveAudioSettings();
    };
  }

  if (els.toggleFpsBtn) {
    if (els.toggleFpsBtn) els.toggleFpsBtn.onclick = () => {
      state.showFps = !state.showFps;
      applyFpsPreference();
      syncFpsOption();
      saveAudioSettings();
    };
  }

  if (els.muteSfxBtn)
    if (els.muteSfxBtn) els.muteSfxBtn.onclick = () => {
      state.mutedSfx = !state.mutedSfx;

      if (!state.mutedSfx && state.sfxVolume <= 0) {
        state.sfxVolume = 0.5;
      }

      if (els.sfxVolume) {
        els.sfxVolume.value = state.sfxVolume;
      }

      if (state.mutedSfx) {
        currentSfxVoices.forEach((audio) => {
          audio.pause();
          audio.currentTime = 0;
        });
        currentSfxVoices = [];
      } else {
        refreshSfxVolume();
      }

      syncAudioButtons();
      saveAudioSettings();
    };

  if (els.muteMusicBtn)
    if (els.muteMusicBtn) els.muteMusicBtn.onclick = () => {
      state.mutedMusic = !state.mutedMusic;

      if (!state.mutedMusic && state.musicVolume <= 0) {
        state.musicVolume = 0.5;
      }

      if (els.musicVolume) {
        els.musicVolume.value = state.musicVolume;
      }

      if (state.mutedMusic) {
        stopMusic();
        stopAmbientAudio();
      } else {
        restartMusicForCurrentScreen();
        refreshMusicVolume();
        refreshAmbientVolume();
      }

      syncAudioButtons();
      saveAudioSettings();
    };

  if (els.skipStoryBtn)
    if (els.skipStoryBtn) els.skipStoryBtn.onclick = () => {
  playSfxFile(SFX_FILES.button, 1);
      if (!storyDone) finishStoryText();
      else closeStoryIntro();
    };

  if (els.continueStoryBtn) {
  if (els.continueStoryBtn) els.continueStoryBtn.onclick = () => {
    playSfxFile(SFX_FILES.button, 1);
    closeStoryIntro();
  };
}
  if (els.skipBattleIntroBtn) {
  if (els.skipBattleIntroBtn) els.skipBattleIntroBtn.onclick = () => {
    playSfxFile(SFX_FILES.button, 1);
    closeBattleIntro(true);
  };
}

  if (els.levelConfirmNoBtn) {
    if (els.levelConfirmNoBtn) els.levelConfirmNoBtn.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      state.pendingConfirmedLevelId = null;
      closeModal(els.levelConfirmOverlay);
    };
  }

  if (els.levelConfirmYesBtn) {
    if (els.levelConfirmYesBtn) els.levelConfirmYesBtn.onclick = () => {
      playSfxFile(SFX_FILES.button, 1);
      const levelId = state.pendingConfirmedLevelId;
      state.pendingConfirmedLevelId = null;
      closeModal(els.levelConfirmOverlay);
      if (levelId) launchLevelWithIntroDelay(levelId);
    };
  }

  if (els.battleIntroNextBtn)
    if (els.battleIntroNextBtn) els.battleIntroNextBtn.onclick = () => {
  playSfxFile(SFX_FILES.button, 1);
      if (battleIntroIndex < battleIntroLines.length - 1) {
        battleIntroIndex++;
        renderBattleIntroLine();
      }
    };

  if (els.battleIntroStartBtn)
    if (els.battleIntroStartBtn) els.battleIntroStartBtn.onclick = () => closeBattleIntro(true);

  setupMobileOverlayTabs();

  const refreshSmartphoneLayout = () => {
    const wasMobile = document.documentElement.classList.contains("is-smartphone");
    const isMobile = applySmartphoneMode();

    if (state.board?.length) {
      unlockBoardMetrics();
      lockBoardMetrics();
      renderBoard();
    }

    if (wasMobile !== isMobile) {
      updateHud?.();
      renderLevelMap?.();
      setupMobileOverlayTabs?.();
    }

    syncMobileShopResourceCard?.();
  };

  // Important : initialise le mode smartphone dès le démarrage,
  // pas uniquement après un changement de résolution.
  refreshSmartphoneLayout();
  requestAnimationFrame(refreshSmartphoneLayout);
  window.addEventListener("load", refreshSmartphoneLayout, { once: true });
  window.addEventListener("pageshow", refreshSmartphoneLayout);

  window.addEventListener("resize", refreshSmartphoneLayout);
  window.addEventListener("orientationchange", () => {
    setTimeout(refreshSmartphoneLayout, 80);
  });

  // Déblocage audio au premier clic
  ["pointerdown", "keydown", "touchstart", "click"].forEach((evt) => {
    document.addEventListener(evt, unlockAudioAndStartMusic, { once: true });
  });

  injectSpecialTileBadgeOverrides();

  state.board = createBoard();
  renderBoard();

  if (els.jukeboxBtn) {
  if (els.jukeboxBtn) els.jukeboxBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    openMusicRoom();
  };
}

if (els.closeMusicRoomBtn) {
  if (els.closeMusicRoomBtn) els.closeMusicRoomBtn.onclick = (e) => {
    playSfxFile(SFX_FILES.button, 1);
    e.preventDefault();
    closeMusicRoom();
  };
}

if (els.musicRoomOverlay) {
  els.musicRoomOverlay.addEventListener("click", (e) => {
    if (e.target === els.musicRoomOverlay) closeMusicRoom();
  });
}

bindMobileJukeboxFallback();

if (els.closeLootboxBtn) els.closeLootboxBtn.addEventListener("click", closeLootboxMiniGame);
if (els.lootboxOverlay) {
  els.lootboxOverlay.addEventListener("click", e => {
    if (e.target === els.lootboxOverlay) closeLootboxMiniGame();
  });
}
}
refreshTranslations();

setup();

// Correctif mobile v20 : déclenchement robuste du bouton Musique sur mobile.
(function hardBindMobileMusicButton() {
  const openMusicFromMobileMenu = (event) => {
    const target = event.target?.closest?.('#jukeboxBtn');
    if (!target) return;
    if (!document.documentElement.classList.contains('is-smartphone')) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation?.();

    try { unlockAudioAndStartMusic?.(); } catch (_) {}
    try { playSfxFile?.(SFX_FILES.button, 1); } catch (_) {}
    try { openMusicRoom?.(); } catch (_) {}
  };

  ['pointerdown', 'touchstart', 'click'].forEach((type) => {
    document.addEventListener(type, openMusicFromMobileMenu, { capture: true, passive: false });
  });
})();


// Correctif mobile v21 : liaison directe et robuste du bouton jukeboxBtn.
function forceBindJukeboxButtonV21() {
  const btn = document.getElementById("jukeboxBtn");
  if (!btn || btn.dataset.jukeboxV21Bound === "true") return;
  btn.dataset.jukeboxV21Bound = "true";

  const openJukebox = (event) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();

    try {
      if (typeof applySmartphoneMode === "function") applySmartphoneMode();
      if (typeof unlockAudioAndStartMusic === "function") unlockAudioAndStartMusic();
      if (typeof playSfxFile === "function" && typeof SFX_FILES !== "undefined") {
        playSfxFile(SFX_FILES.button, 1);
      }
    } catch (_) {}

    if (typeof openMusicRoom === "function") {
      openMusicRoom();
    } else {
      const overlay = document.getElementById("musicRoomOverlay");
      const closeBtn = document.getElementById("closeMusicRoomBtn");
      if (typeof openModal === "function" && overlay) openModal(overlay, closeBtn || undefined);
    }
  };

  btn.onclick = openJukebox;
  btn.addEventListener("click", openJukebox, { passive: false });
  btn.addEventListener("touchend", openJukebox, { passive: false });
  btn.addEventListener("pointerup", (event) => {
    if (!event.pointerType || event.pointerType === "touch" || event.pointerType === "pen") {
      openJukebox(event);
    }
  }, { passive: false });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", forceBindJukeboxButtonV21, { once: true });
} else {
  forceBindJukeboxButtonV21();
}
window.addEventListener("pageshow", forceBindJukeboxButtonV21);

// Correctif mobile v22 : jukeboxBtn doit réagir dès le touchstart en mode smartphone.
(function forceMobileJukeboxV22() {
  function openJukeboxV22(event) {
    const target = event?.target?.closest?.("#jukeboxBtn");
    if (!target) return;

    event.preventDefault?.();
    event.stopPropagation?.();
    event.stopImmediatePropagation?.();

    // Sécurité : si une ancienne version a déjà écrit un z-index inline, on le nettoie.
    target.style.removeProperty("position");
    target.style.removeProperty("z-index");

    try { applySmartphoneMode?.(); } catch (_) {}
    try { unlockAudioAndStartMusic?.(); } catch (_) {}
    try { playSfxFile?.(SFX_FILES?.button, 1); } catch (_) {}

    try {
      if (typeof openMusicRoom === "function") {
        openMusicRoom();
        return;
      }
    } catch (_) {}

    const overlay = document.getElementById("musicRoomOverlay");
    const closeBtn = document.getElementById("closeMusicRoomBtn");
    if (overlay) {
      overlay.classList.remove("hidden");
      overlay.setAttribute("aria-hidden", "false");
      overlay.style.display = "grid";
      overlay.style.zIndex = "99999";
      document.body.classList.add("modal-open");
      closeBtn?.focus?.();
    }
  }

  function bindJukeboxV22() {
    const btn = document.getElementById("jukeboxBtn");
    if (!btn) return;
    btn.disabled = false;
    btn.removeAttribute("disabled");
    btn.setAttribute("aria-disabled", "false");
    btn.style.pointerEvents = "auto";
    btn.style.touchAction = "manipulation";
    // Ne jamais forcer le bouton Musiques au-dessus des modales.
    // L'ancien z-index inline (2147483000) le faisait passer devant toutes les fenêtres.
    btn.style.removeProperty("position");
    btn.style.removeProperty("z-index");

    if (btn.dataset.jukeboxV22Bound === "true") return;
    btn.dataset.jukeboxV22Bound = "true";
    btn.addEventListener("touchstart", openJukeboxV22, { capture: true, passive: false });
    btn.addEventListener("touchend", openJukeboxV22, { capture: true, passive: false });
    btn.addEventListener("pointerdown", openJukeboxV22, { capture: true, passive: false });
    btn.addEventListener("click", openJukeboxV22, { capture: true, passive: false });
  }

  document.addEventListener("touchstart", openJukeboxV22, { capture: true, passive: false });
  document.addEventListener("pointerdown", openJukeboxV22, { capture: true, passive: false });
  document.addEventListener("click", openJukeboxV22, { capture: true, passive: false });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindJukeboxV22, { once: true });
  } else {
    bindJukeboxV22();
  }
  window.addEventListener("load", bindJukeboxV22, { once: true });
  window.addEventListener("pageshow", bindJukeboxV22);
})();

// Les phrases ennemies sont lancées uniquement par startLevel(), donc seulement en combat.



(function setupMobileTabDropdowns() {
  const MOBILE_QUERY = "(max-width: 768px)";
  const tabSelectors = [".shop-category-tabs", "#equipmentTabs", ".equipment-tabs"];

  function getTabLabel(button) {
    const clone = button.cloneNode(true);
    clone.querySelectorAll?.(".notification-badge").forEach((badge) => badge.remove());
    return (clone.textContent || button.getAttribute("aria-label") || "").trim();
  }

  function syncSelect(select, tabs) {
    const active =
      tabs.find((tab) =>
        tab.classList.contains("active") ||
        tab.classList.contains("selected") ||
        tab.getAttribute("aria-selected") === "true"
      ) || tabs[0];

    if (active) {
      select.value = active.dataset.mobileTabValue || "";
    }
  }

  function buildDropdown(tabGroup) {
    if (!tabGroup || tabGroup.id === "equipmentTabs" || tabGroup.dataset.mobileDropdownReady === "true") return;

    const tabs = Array.from(tabGroup.querySelectorAll("button"));
    if (!tabs.length) return;

    const wrapper = document.createElement("div");
    wrapper.className = "mobile-tab-select-wrap";
    wrapper.setAttribute("aria-hidden", "true");

    const select = document.createElement("select");
    select.className = "mobile-tab-select";
    select.setAttribute("aria-label", tabGroup.getAttribute("aria-label") || "Navigation");

    tabs.forEach((tab, index) => {
      const value =
        tab.dataset.category ||
        tab.dataset.tab ||
        tab.dataset.filter ||
        tab.id ||
        `tab-${index}`;

      tab.dataset.mobileTabValue = value;

      const option = document.createElement("option");
      option.value = value;
      option.textContent = getTabLabel(tab) || `Onglet ${index + 1}`;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      const target = tabs.find((tab) => tab.dataset.mobileTabValue === select.value);
      if (target) target.click();
      requestAnimationFrame(() => syncSelect(select, tabs));
    });

    const observer = new MutationObserver(() => syncSelect(select, tabs));
    tabs.forEach((tab) => {
      observer.observe(tab, {
        attributes: true,
        attributeFilter: ["class", "aria-selected"]
      });
    });

    wrapper.appendChild(select);
    tabGroup.parentNode.insertBefore(wrapper, tabGroup);
    tabGroup.dataset.mobileDropdownReady = "true";
    syncSelect(select, tabs);
  }

  function refreshMobileTabDropdowns() {
    tabSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach(buildDropdown);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshMobileTabDropdowns);
  } else {
    refreshMobileTabDropdowns();
  }

  window.addEventListener("resize", refreshMobileTabDropdowns);
  document.addEventListener("click", () => setTimeout(refreshMobileTabDropdowns, 0));
  window.refreshMobileTabDropdowns = refreshMobileTabDropdowns;
})();





(function detachMobileTabGroupsFromFlow() {
  const mobileQuery = window.matchMedia("(max-width: 768px)");
  // Ne pas détacher #equipmentTabs : il sert de source au dropdown mobile équipement.
  // Les autres .shop-category-tabs, notamment la boutique, gardent le comportement existant.
  const selectors = [".shop-category-tabs:not(#equipmentTabs)"];
  const records = new Map();

  function isGeneratedSelectWrap(node) {
    return node && node.classList && node.classList.contains("mobile-tab-select-wrap");
  }

  function detach() {
    selectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (records.has(el)) return;

        const parent = el.parentNode;
        if (!parent || parent === document.body) return;

        const placeholder = document.createComment("mobile detached tab group");
        parent.insertBefore(placeholder, el.nextSibling);

        records.set(el, { parent, placeholder });
        el.classList.add("mobile-detached-tab-group");
        el.setAttribute("aria-hidden", "true");
        document.body.appendChild(el);
      });
    });
  }

  function restore() {
    records.forEach(({ parent, placeholder }, el) => {
      if (placeholder.parentNode === parent) {
        parent.insertBefore(el, placeholder);
        placeholder.remove();
      }
      el.classList.remove("mobile-detached-tab-group");
      el.removeAttribute("aria-hidden");
    });
    records.clear();
  }

  function refresh() {
    const existingSelects = document.querySelectorAll(".mobile-tab-select-wrap");
    existingSelects.forEach((wrap) => {
      if (mobileQuery.matches) {
        wrap.style.display = "";
      }
    });

    if (mobileQuery.matches) {
      detach();
    } else {
      restore();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh);
  } else {
    refresh();
  }

  mobileQuery.addEventListener?.("change", refresh);
  window.addEventListener("resize", refresh);
  document.addEventListener("click", () => setTimeout(refresh, 0));
})();





/*
  Anciennes tentatives de dropdown équipement supprimées.
  Elles recréaient #equipmentMobileDropdownTabs sur chaque clic et empêchaient
  le <select> natif de s'ouvrir correctement sur mobile.
*/



(function fixEquipmentCategoryMobileSelect() {
  const mobileQuery = window.matchMedia("(max-width: 768px)");
  let observer = null;

  function getEquipmentTabGroup() {
    const tabGroup = document.getElementById("equipmentTabs");
    const overlay = document.getElementById("equipmentOverlay");
    const inventoryList = document.getElementById("equipmentInventoryList");

    // Sécurité : une ancienne logique mobile pouvait déplacer #equipmentTabs dans <body>.
    // On le remet dans le panneau équipement avant de créer le select.
    if (tabGroup && overlay && inventoryList && !overlay.contains(tabGroup)) {
      inventoryList.parentNode.insertBefore(tabGroup, inventoryList);
      tabGroup.classList.remove("mobile-detached-tab-group");
      tabGroup.removeAttribute("aria-hidden");
    }

    return tabGroup && overlay && overlay.contains(tabGroup) ? tabGroup : null;
  }

  function getTabValue(tab, index) {
    return (
      tab.dataset.tabKey ||
      tab.dataset.category ||
      tab.dataset.filter ||
      tab.dataset.tab ||
      tab.id ||
      `equipment-category-${index}`
    );
  }

  function isTabActive(tab) {
    return (
      tab.classList.contains("active") ||
      tab.classList.contains("selected") ||
      tab.classList.contains("is-active") ||
      tab.getAttribute("aria-selected") === "true"
    );
  }

  function syncSelect(select, tabs) {
    const active = tabs.find(isTabActive) || tabs[0];
    if (active && active.dataset.equipmentCategoryMobileValue) {
      select.value = active.dataset.equipmentCategoryMobileValue;
    }
  }

  function ensureDropdown() {
    const tabGroup = getEquipmentTabGroup();
    if (!tabGroup) return;

    const tabs = Array.from(tabGroup.querySelectorAll("button"));
    if (!tabs.length) return;

    let wrap = document.getElementById("equipmentMobileDropdownTabs");
    let select = wrap?.querySelector("select");

    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "equipmentMobileDropdownTabs";
      wrap.className = "mobile-tab-select-wrap equipment-mobile-tab-select-wrap";

      select = document.createElement("select");
      select.className = "mobile-tab-select equipment-mobile-tab-select";
      select.setAttribute("aria-label", "Choisir une catégorie d'objet");

      wrap.appendChild(select);
    }

    if (wrap.parentNode !== tabGroup.parentNode || wrap.nextSibling !== tabGroup) {
      tabGroup.parentNode.insertBefore(wrap, tabGroup);
    }

    const currentValue = select.value;
    select.innerHTML = "";

    tabs.forEach((tab, index) => {
      const value = getTabValue(tab, index);
      tab.dataset.equipmentCategoryMobileValue = value;

      const option = document.createElement("option");
      option.value = value;
      const clone = tab.cloneNode(true);
      clone.querySelectorAll?.(".notification-badge").forEach((badge) => badge.remove());
      option.textContent = (clone.textContent || `Catégorie ${index + 1}`).trim();
      select.appendChild(option);
    });

    select.onchange = () => {
      const target = tabs.find(
        (tab) => tab.dataset.equipmentCategoryMobileValue === select.value
      );

      if (target) target.click();
      requestAnimationFrame(() => syncSelect(select, tabs));
    };

    if (currentValue && tabs.some((tab) => tab.dataset.equipmentCategoryMobileValue === currentValue)) {
      select.value = currentValue;
    }

    syncSelect(select, tabs);

    wrap.style.display = mobileQuery.matches ? "block" : "none";
    tabGroup.classList.toggle("equipment-tabs-hidden-mobile-source", mobileQuery.matches);
    tabGroup.setAttribute("aria-hidden", mobileQuery.matches ? "true" : "false");
  }

  function setupObserver() {
    const tabGroup = getEquipmentTabGroup();
    if (!tabGroup || observer) return;

    observer = new MutationObserver(() => {
      requestAnimationFrame(ensureDropdown);
    });

    observer.observe(tabGroup, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "aria-selected"]
    });
  }

  function refresh() {
    ensureDropdown();
    setupObserver();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh);
  } else {
    refresh();
  }

  mobileQuery.addEventListener?.("change", refresh);
  window.addEventListener("resize", refresh);

  document.addEventListener("click", (event) => {
    if (event.target.closest("#equipmentMobileDropdownTabs")) return;
    setTimeout(refresh, 0);
  });

  window.refreshEquipmentCategoriesMobileDropdown = refresh;
})();


/* Combat intro swords now use img/ui/epee.webp directly */

/* Board 1/1 size guard
   Keeps .board-wrap perfectly square on every viewport, including large
   desktop screens where CSS grid height can otherwise stretch it vertically. */
(function setupBoardSquareSizeGuard() {
  const MAX_BOARD_SIZE = 610;
  const MIN_BOARD_SIZE = 240;

  function getOuterHeight(el) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const styles = window.getComputedStyle(el);
    return rect.height
      + parseFloat(styles.marginTop || 0)
      + parseFloat(styles.marginBottom || 0);
  }

  function updateBoardSquareSize() {
    const gameScreen = document.getElementById("gameScreen");
    const panel = document.querySelector("#gameScreen .board-panel");
    const wrap = document.querySelector("#gameScreen .board-wrap");

    if (!gameScreen || !panel || !wrap || !gameScreen.classList.contains("screen-active")) {
      document.documentElement.style.removeProperty("--board-square-size");
      return;
    }

    const panelRect = panel.getBoundingClientRect();
    if (!panelRect.width || !panelRect.height) return;

    const styles = window.getComputedStyle(panel);
    const verticalPadding = parseFloat(styles.paddingTop || 0) + parseFloat(styles.paddingBottom || 0);
    const horizontalPadding = parseFloat(styles.paddingLeft || 0) + parseFloat(styles.paddingRight || 0);

    let reservedHeight = verticalPadding;
    Array.from(panel.children).forEach((child) => {
      if (child === wrap) return;
      if (child.id === "firstRunTutorialOverlay") return; // exclu du calcul — overlay tutoriel hors flux
      const childStyles = window.getComputedStyle(child);
      if (childStyles.display === "none" || childStyles.position === "absolute" || childStyles.position === "fixed") return;
      reservedHeight += getOuterHeight(child);
    });

    const availableHeight = Math.max(0, panelRect.height - reservedHeight - 2);
    const availableWidth = Math.max(0, panelRect.width - horizontalPadding - 2);
    const isSmartphone = document.body.classList.contains("is-smartphone")
      || window.matchMedia("(max-width: 720px), (pointer: coarse)").matches;
    const cap = isSmartphone ? Math.min(MAX_BOARD_SIZE, 440) : MAX_BOARD_SIZE;
    const size = Math.floor(Math.max(MIN_BOARD_SIZE, Math.min(availableWidth, availableHeight, cap)));

    document.documentElement.style.setProperty("--board-square-size", `${size}px`);
  }

  const scheduleUpdate = () => requestAnimationFrame(updateBoardSquareSize);

  window.updateBoardSquareSize = updateBoardSquareSize;
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(updateBoardSquareSize, 150), { passive: true });
  window.addEventListener("load", scheduleUpdate, { passive: true });

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleUpdate, { passive: true });
  }

  const observer = new MutationObserver(scheduleUpdate);
  observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class", "style", "aria-hidden"] });

  scheduleUpdate();
})();


document.addEventListener("DOMContentLoaded", () => {
  (window.ASTREON_BRIDGE_BOOT || Promise.resolve()).finally(() => {
    const currentLang =
      ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) ||
      document.documentElement.dataset.lang ||
      "fr";

    console.info("[AstreonLang] dom:ready", {
      currentLang,
      cookieLang: ((document.cookie.match(/(?:^|; )astreon_site_lang=(fr|en)/) || [])[1]) || null,
      datasetLang: document.documentElement.dataset.lang || null,
      bridgeCached: window.AstreonBridge?.getCachedItem?.(LANGUAGE_KEY) || null
    });
    currentLanguage = currentLang;
    document.documentElement.lang = currentLang;
    document.documentElement.dataset.lang = currentLang;
    refreshTranslations?.();
    refreshLogTranslations?.();
    renderEquipmentOverlay?.();
    updateHud?.();
    renderLevelMap?.();
    updateSaveSummary?.();
    renderAchievementsOverlay?.();
    renderCodex?.();
    renderShop?.(state?.shopCategory || "all");
    renderShopInventory?.();
    renderMusicRoom?.();
    updateLanguageLogo(currentLang);

    const observer = new MutationObserver(() => {
      const lang =
        document.documentElement.dataset.lang ||
        (window.AstreonBridge?.getCachedItem?.(LANGUAGE_KEY)) ||
        "fr";

      updateLanguageLogo(lang);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang", "lang"]
    });
  });
});

// Tooltips log — téléportés dans body, position:fixed garanti (backdrop-filter safe)
(function() {
  let _currentEntry = null;
  let _currentTooltip = null;

  function getTooltip(entry) {
    const id = entry.dataset.tooltipId;
    return id ? document.getElementById(id) : null;
  }

  function positionTooltip(entry, tooltip) {
    const rect = entry.getBoundingClientRect();
    const tipW = Math.min(320, window.innerWidth - 16);
    const margin = 8;

    tooltip.style.width = tipW + 'px';
    tooltip.style.left = '-9999px';
    tooltip.style.top = '0';
    tooltip.style.visibility = 'hidden';
    tooltip.classList.add('is-visible');
    const tipH = tooltip.offsetHeight || 180;

    let left = rect.left;
    if (left + tipW > window.innerWidth - margin) left = window.innerWidth - tipW - margin;
    if (left < margin) left = margin;

    let top = rect.top - tipH - margin;
    if (top < margin) top = rect.bottom + margin;

    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    tooltip.style.visibility = '';
  }

  function showTooltip(entry) {
    const tooltip = getTooltip(entry);
    if (!tooltip) return;
    if (_currentTooltip && _currentTooltip !== tooltip) hideTooltip();
    _currentEntry = entry;
    _currentTooltip = tooltip;
    entry.classList.add('tooltip-open');
    positionTooltip(entry, tooltip);
  }

  function hideTooltip() {
    if (_currentTooltip) _currentTooltip.classList.remove('is-visible');
    if (_currentEntry) _currentEntry.classList.remove('tooltip-open');
    _currentEntry = null;
    _currentTooltip = null;
  }

  // Clic sur un bloc avec tooltip : toggle
  document.addEventListener('click', function(e) {
    const entry = e.target.closest('.log-turn-summary.has-tooltip');
    if (entry) {
      e.stopPropagation();
      if (_currentEntry === entry) { hideTooltip(); return; }
      showTooltip(entry);
      return;
    }
    // Clic en dehors : fermer
    if (_currentTooltip && !e.target.closest('.log-tooltip')) hideTooltip();
  });

  // Hover desktop (confort souris) — ne pas bloquer le clic
  document.addEventListener('mouseover', function(e) {
    const entry = e.target.closest('.log-turn-summary.has-tooltip');
    if (entry && _currentEntry !== entry) showTooltip(entry);
  });
  document.addEventListener('mouseout', function(e) {
    if (!_currentEntry) return;
    const to = e.relatedTarget;
    if (to && (_currentEntry.contains(to) || (_currentTooltip && _currentTooltip.contains(to)))) return;
    hideTooltip();
  });

  document.addEventListener('scroll', hideTooltip, true);
})();