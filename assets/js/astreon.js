/* ═══════════════════════════════════════════════════════════════
   ASTREON — Frontend JS
   i18n, cursor glow, VFX particles, board demo, lang switch
   ═══════════════════════════════════════════════════════════════ */

/* ── i18n dictionary ─────────────────────────────────────────── */
const I18N = {
  fr: {
    navStory:'Histoire', navGameplay:'Gameplay', navHeroes:'Héros',
    navLevels:'Niveaux', navShop:'Boutique', navSkills:'Compétences',
    navPlay:'Jouer', navAccount:'Compte', navLogin:'Connexion', navLogout:'Déconnexion',
    script:'Le silence appelle les Porte-Runes',
    heroKicker:'Puzzle RPG tactique — Runes · Combats · Progression',
    gameName:'ASTREON', gameSubtitle:'Le Silence du Trône',
    heroLead:'Traverse un royaume brisé, restaure les sceaux anciens et affronte les gardiens corrompus dans des combats match-3 tactiques où chaque rune peut déclencher une réaction en chaîne.',
    ctaPlay:'Jouer maintenant', ctaDiscover:'Découvrir le jeu', ctaCombat:'Voir les combats',
    badge1:'Match-3 stratégique', badge2:'Builds de héros', badge3:'Loot & Équipement', badge4:'FR / EN intégré',
    storyKicker:'Chroniques d\'Astreon', storyTitle:'Le Royaume Brisé',
    storyLead:'Depuis la Nuit de Verre, le Cœur-Rune s\'est tu. Les routes sacrées se sont effondrées, les anciens gardiens ont perdu la raison et les survivants se cachent derrière des murs de pierre et de cendres.',
    gameplayKicker:'Boucle de jeu', gameplayTitle:'Prépare · Aligne · Déclenche · Progresse',
    gameplayLead:'Astreon mélange puzzle match-3, gestion de mana, équipement passif, compétences actives et progression RPG dans une boucle tactique lisible et spectaculaire.',
    combatKicker:'Combat tactique', combatTitle:'Un plateau vivant, explosif, lisible',
    combatLead:'Les runes élémentaires génèrent le mana, les crânes infligent des dégâts directs, l\'or nourrit la progression, et les runes spéciales transforment un simple alignement en déluge d\'effets.',
    playerTitle:'Porte-Rune', enemyTitle:'Gardien',
  },
  en: {
    navStory:'Story', navGameplay:'Gameplay', navHeroes:'Heroes',
    navLevels:'Levels', navShop:'Shop', navSkills:'Skills',
    navPlay:'Play', navAccount:'Account', navLogin:'Login', navLogout:'Logout',
    script:'The silence calls the Rune-Bearers',
    heroKicker:'Tactical puzzle RPG — Runes · Battles · Progression',
    gameName:'ASTREON', gameSubtitle:'The Silence of the Throne',
    heroLead:'Cross a broken kingdom, restore ancient seals, and face corrupted guardians in tactical match-3 battles where every rune can trigger a chain reaction.',
    ctaPlay:'Play now', ctaDiscover:'Discover the game', ctaCombat:'See battles',
    badge1:'Strategic match-3', badge2:'Hero builds', badge3:'Loot & Gear', badge4:'Built-in FR / EN',
    storyKicker:'Chronicles of Astreon', storyTitle:'The Broken Kingdom',
    storyLead:'Since the Glass Night, the Rune-Heart has fallen silent. Sacred roads collapsed, ancient guardians lost their minds, and survivors hide behind walls of stone and ash.',
    gameplayKicker:'Game loop', gameplayTitle:'Prepare · Match · Unleash · Progress',
    gameplayLead:'Astreon blends match-3 puzzles, mana management, passive equipment, active skills, and RPG progression into a readable and spectacular tactical loop.',
    combatKicker:'Tactical combat', combatTitle:'A living, explosive, readable board',
    combatLead:'Elemental runes generate mana, skulls deal direct damage, gold fuels progression, and special runes turn a simple match into a storm of effects.',
    playerTitle:'Rune-Bearer', enemyTitle:'Guardian',
  }
};

/* ── Language management ─────────────────────────────────────── */
let currentLang = document.documentElement.dataset.lang || 'fr';

function setLang(lang) {
  if (!['fr','en'].includes(lang)) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  // Update i18n text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  // Update logo
  const logo = document.getElementById('brandLogo');
  if (logo) {
    const base = logo.src.replace(/logo(fr|en)\.webp$/, '');
    logo.src = base + 'logo' + lang + '.webp';
  }

  // Update lang button states
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });

  // Persist via cookie (1 year)
  document.cookie = 'astreon_lang=' + lang + ';path=/;max-age=31536000;SameSite=Lax';

  // Notify game iframe if on game page
  const frame = document.getElementById('game-frame');
  if (frame && frame.contentWindow) {
    try { frame.contentWindow.postMessage({ type:'astreon_set_lang', lang }, '*'); } catch(e) {}
  }
}

// Lang button clicks
document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-lang-btn]');
  if (btn) setLang(btn.dataset.langBtn);
});

/* ── Cursor glow ─────────────────────────────────────────────── */
const glow = document.querySelector('.cursor-glow');
if (glow) {
  document.addEventListener('pointermove', e => {
    document.documentElement.style.setProperty('--mx', e.clientX + 'px');
    document.documentElement.style.setProperty('--my', e.clientY + 'px');
  }, { passive: true });
}

/* ── Scroll reveal ───────────────────────────────────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ── VFX Canvas particles ────────────────────────────────────── */
(function initVFX() {
  const canvas = document.getElementById('vfxCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  const dpr = window.devicePixelRatio || 1;

  function resize() {
    w = canvas.width  = innerWidth  * dpr;
    h = canvas.height = innerHeight * dpr;
    canvas.style.width  = innerWidth  + 'px';
    canvas.style.height = innerHeight + 'px';
  }

  function seedParticles() {
    particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: (Math.random() * 2 + 0.6) * dpr,
      v: (Math.random() * 0.35 + 0.12) * dpr,
      a: Math.random() * Math.PI * 2,
      h: Math.random()
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y -= p.v;
      p.x += Math.sin(p.a) * 0.01 * 1.25 * dpr;
      if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
      const col = p.h > .66 ? '114,236,255' : p.h > .33 ? '247,200,106' : '185,128,255';
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
      grd.addColorStop(0, `rgba(${col},.52)`);
      grd.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => { resize(); seedParticles(); }, { passive: true });
  resize(); seedParticles(); tick();
})();

/* ── Demo board builder ──────────────────────────────────────── */
(function buildBoard() {
  const board = document.getElementById('demoBoard');
  if (!board) return;
  const themeUri = (typeof astreonData !== 'undefined') ? astreonData.homeUrl.replace(/\/$/, '') : '';
  // We'll use relative img path from theme
  const imgBase = document.querySelector('link[rel="stylesheet"][href*="astreon.css"]');
  let base = '';
  if (imgBase) {
    base = imgBase.href.replace('/assets/css/astreon.css', '');
  }

  const runes = ['fire','water','nature','electric','skull','gold'];
  for (let i = 0; i < 64; i++) {
    const d = document.createElement('div');
    d.className = 'tile' + ([10,11,12,13,28,36].includes(i) ? ' combo' : '');
    const img = document.createElement('img');
    img.src = base + '/img/runes/' + runes[i % 5 + (i % 3)] + '.webp';
    img.onerror = () => { img.style.display = 'none'; };
    img.alt = '';
    d.style.animationDelay = -(i * .12) + 's';
    d.appendChild(img);
    board.appendChild(d);
  }
})();

/* ── Logout button (header) ──────────────────────────────────── */
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn && typeof astreonData !== 'undefined') {
  logoutBtn.addEventListener('click', async () => {
    const res = await fetch(astreonData.ajaxUrl, {
      method:'POST',
      body: new URLSearchParams({ action:'astreon_logout', nonce:astreonData.nonce })
    }).then(r => r.json());
    if (res.success) location.href = res.data.redirect || '/';
  });
}
