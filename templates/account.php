<?php
/**
 * Template: Compte / Account — ASTREON
 */
defined('ABSPATH') || exit;
$lang = astreon_lang();
$is_fr = ($lang === 'fr');
get_header();
$user = wp_get_current_user();
$logged = is_user_logged_in();
$play_url = home_url('/jouer/');
$home_url = home_url('/');
$logout_url = wp_logout_url(home_url('/'));
?>
<main class="astreon-account-page">
  <section class="aa-shell">
    <?php if ($logged): ?>
      <div class="aa-grid">
        <aside class="aa-card aa-hero">
          <p class="aa-kicker"><?php echo $is_fr ? 'Espace joueur' : 'Player space'; ?></p>
          <h1><?php echo esc_html($user->display_name ?: $user->user_login); ?></h1>
          <p class="aa-muted"><?php echo esc_html($user->user_email); ?></p>
          <div class="aa-actions">
            <a href="<?php echo esc_url($play_url); ?>" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Jouer maintenant' : 'Play now'; ?></a>
            <a href="<?php echo esc_url($logout_url); ?>" class="aa-btn"><?php echo $is_fr ? 'Déconnexion' : 'Logout'; ?></a>
          </div>
        </aside>

        <section class="aa-card">
          <p class="aa-kicker"><?php echo $is_fr ? 'Profil' : 'Profile'; ?></p>
          <h2><?php echo $is_fr ? 'Informations du compte' : 'Account details'; ?></h2>
          <form id="astreonProfileForm" class="aa-form">
            <input type="hidden" name="action" value="astreon_auth_action">
            <input type="hidden" name="auth_action" value="profile">
            <input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <label><?php echo $is_fr ? 'Nom affiché' : 'Display name'; ?><input type="text" name="display_name" value="<?php echo esc_attr($user->display_name); ?>"></label>
            <label><?php echo $is_fr ? 'E-mail' : 'Email'; ?><input type="email" name="email" value="<?php echo esc_attr($user->user_email); ?>"></label>
            <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Enregistrer' : 'Save changes'; ?></button>
            <p class="aa-feedback" id="profileFeedback"></p>
          </form>
        </section>

        <section class="aa-card">
          <p class="aa-kicker"><?php echo $is_fr ? 'Sécurité' : 'Security'; ?></p>
          <h2><?php echo $is_fr ? 'Mot de passe' : 'Password'; ?></h2>
          <form id="astreonPasswordForm" class="aa-form">
            <input type="hidden" name="action" value="astreon_auth_action">
            <input type="hidden" name="auth_action" value="password">
            <input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <label><?php echo $is_fr ? 'Nouveau mot de passe' : 'New password'; ?><input type="password" name="password" minlength="8" required></label>
            <button type="submit" class="aa-btn"><?php echo $is_fr ? 'Mettre à jour le mot de passe' : 'Update password'; ?></button>
            <p class="aa-feedback" id="passwordFeedback"></p>
          </form>
        </section>

        <section class="aa-card aa-card-wide">
          <p class="aa-kicker"><?php echo $is_fr ? 'Sauvegardes cloud' : 'Cloud saves'; ?></p>
          <h2><?php echo $is_fr ? 'Résumé du compte joueur' : 'Player account summary'; ?></h2>
          <div class="aa-player-stats">
            <div><span><?php echo $is_fr ? 'Nom du héros' : 'Hero name'; ?></span><strong id="playerName">—</strong></div>
            <div><span><?php echo $is_fr ? 'Classe' : 'Class'; ?></span><strong id="playerClass">—</strong></div>
            <div><span><?php echo $is_fr ? 'Niveau' : 'Level'; ?></span><strong id="playerLevel">—</strong></div>
            <div><span><?php echo $is_fr ? 'Or' : 'Gold'; ?></span><strong id="playerGold">—</strong></div>
          </div>
          <div class="aa-save-grid">
            <div><span><?php echo $is_fr ? 'Entrées synchronisées' : 'Synced entries'; ?></span><strong id="saveCount">—</strong></div>
            <div><span><?php echo $is_fr ? 'Dernière mise à jour' : 'Last update'; ?></span><strong id="saveUpdated">—</strong></div>
            <div><span><?php echo $is_fr ? 'Clés détectées' : 'Detected keys'; ?></span><strong id="saveKeys">—</strong></div>
            <div><span><?php echo $is_fr ? 'Chapitre' : 'Chapter'; ?></span><strong id="playerChapter">—</strong></div>
            <div><span><?php echo $is_fr ? 'Écran actif' : 'Current screen'; ?></span><strong id="playerScreen">—</strong></div>
          </div>
        </section>

        <section class="aa-card aa-card-danger">
          <p class="aa-kicker"><?php echo $is_fr ? 'Zone sensible' : 'Danger zone'; ?></p>
          <h2><?php echo $is_fr ? 'Suppression définitive' : 'Permanent deletion'; ?></h2>
          <p class="aa-muted"><?php echo $is_fr ? 'Cette action supprime définitivement le compte WordPress et son accès aux sauvegardes liées.' : 'This action permanently deletes the WordPress account and access to linked saves.'; ?></p>
          <form id="astreonDeleteForm" class="aa-form">
            <input type="hidden" name="action" value="astreon_auth_action">
            <input type="hidden" name="auth_action" value="delete_account">
            <input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <button type="submit" class="aa-btn aa-btn-danger" onclick="return confirm('<?php echo esc_js($is_fr ? 'Supprimer définitivement votre compte ?' : 'Delete your account permanently?'); ?>')"><?php echo $is_fr ? 'Supprimer mon compte' : 'Delete my account'; ?></button>
            <p class="aa-feedback" id="deleteFeedback"></p>
          </form>
        </section>
      </div>
    <?php else: ?>
      <div class="aa-auth-layout">
        <section class="aa-card aa-hero">
          <p class="aa-kicker"><?php echo $is_fr ? 'Connexion premium' : 'Premium access'; ?></p>
          <h1><?php echo $is_fr ? 'Entre dans Astreon' : 'Enter Astreon'; ?></h1>
          <p class="aa-muted"><?php echo $is_fr ? 'Connecte-toi ou crée ton compte pour lier tes sauvegardes au profil WordPress et retrouver ta progression.' : 'Sign in or create your account to bind your saves to your WordPress profile and keep your progression.'; ?></p>
        </section>
        <section class="aa-card">
          <div class="aa-tabs">
            <button class="aa-tab is-active" type="button" data-tab="login"><?php echo $is_fr ? 'Connexion' : 'Login'; ?></button>
            <button class="aa-tab" type="button" data-tab="register"><?php echo $is_fr ? 'Inscription' : 'Register'; ?></button>
          </div>
          <form id="astreonLoginForm" class="aa-form aa-panel is-active">
            <input type="hidden" name="action" value="astreon_auth_action">
            <input type="hidden" name="auth_action" value="login">
            <input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <label><?php echo $is_fr ? 'Nom d'utilisateur ou e-mail' : 'Username or email'; ?><input type="text" name="username" required></label>
            <label><?php echo $is_fr ? 'Mot de passe' : 'Password'; ?><input type="password" name="password" required></label>
            <label class="aa-check"><input type="checkbox" name="remember" value="1"> <?php echo $is_fr ? 'Rester connecté' : 'Remember me'; ?></label>
            <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Se connecter' : 'Sign in'; ?></button>
            <p class="aa-feedback" id="loginFeedback"></p>
          </form>
          <form id="astreonRegisterForm" class="aa-form aa-panel">
            <input type="hidden" name="action" value="astreon_auth_action">
            <input type="hidden" name="auth_action" value="register">
            <input type="hidden" name="nonce" value="<?php echo esc_attr(wp_create_nonce('astreon_auth_nonce')); ?>">
            <label><?php echo $is_fr ? 'Nom affiché' : 'Display name'; ?><input type="text" name="display_name" required></label>
            <label><?php echo $is_fr ? 'Nom d'utilisateur' : 'Username'; ?><input type="text" name="username" required></label>
            <label><?php echo $is_fr ? 'E-mail' : 'Email'; ?><input type="email" name="email" required></label>
            <label><?php echo $is_fr ? 'Mot de passe' : 'Password'; ?><input type="password" name="password" minlength="8" required></label>
            <button type="submit" class="aa-btn aa-btn-primary"><?php echo $is_fr ? 'Créer mon compte' : 'Create account'; ?></button>
            <p class="aa-feedback" id="registerFeedback"></p>
          </form>
        </section>
      </div>
    <?php endif; ?>
  </section>
</main>
<style>
.astreon-account-page{min-height:100vh;padding:40px 16px;background:radial-gradient(circle at top,rgba(45,176,255,.12),transparent 30%),linear-gradient(180deg,#050812,#090e18 55%,#04070d)}
.aa-shell{max-width:1200px;margin:0 auto}
.aa-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.aa-card-wide{grid-column:1 / -1}.aa-auth-layout{display:grid;grid-template-columns:1.05fr .95fr;gap:20px}
.aa-card{position:relative;padding:28px;border-radius:28px;border:1px solid rgba(240,196,107,.18);background:linear-gradient(180deg,rgba(13,18,29,.94),rgba(6,10,17,.96));box-shadow:0 22px 70px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.03) inset;backdrop-filter:blur(12px)}
.aa-hero{overflow:hidden}.aa-hero:before{content:"";position:absolute;inset:auto -20% -30% auto;width:240px;height:240px;background:radial-gradient(circle,rgba(35,201,255,.18),transparent 65%)}
.aa-kicker{margin:0 0 10px;color:#f0c46b;text-transform:uppercase;letter-spacing:.16em;font-size:.76rem}.aa-card h1,.aa-card h2{margin:0 0 10px;color:#fff4d8;font-family:Cinzel,Georgia,serif}.aa-muted{color:#c7c0b0;max-width:62ch}
.aa-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}.aa-btn{display:inline-flex;align-items:center;justify-content:center;padding:12px 18px;border-radius:14px;border:1px solid rgba(240,196,107,.34);color:#fff4d8;text-decoration:none;background:linear-gradient(180deg,rgba(255,241,174,.1),rgba(255,241,174,.02) 24%),linear-gradient(180deg,rgba(22,31,45,.98),rgba(6,10,17,.98))}.aa-btn-primary{background:linear-gradient(180deg,rgba(255,224,135,.24),rgba(255,224,135,.08) 24%),linear-gradient(180deg,rgba(30,41,59,.98),rgba(7,11,18,.98));box-shadow:0 0 24px rgba(240,196,107,.16)}.aa-btn-danger{border-color:rgba(255,93,63,.5);color:#ffd7d7;background:linear-gradient(180deg,rgba(255,93,63,.18),rgba(255,93,63,.05))}
.aa-form{display:grid;gap:14px}.aa-form label{display:grid;gap:8px;color:#d9d0bd;font-size:.92rem}.aa-form input{padding:14px 15px;border-radius:14px;border:1px solid rgba(240,196,107,.18);background:rgba(8,14,24,.8);color:#fff4d8}.aa-feedback{min-height:1.4em;color:#9eedff;margin:0}.aa-tabs{display:flex;gap:8px;margin-bottom:18px}.aa-tab{flex:1;padding:12px 14px;border-radius:14px;border:1px solid rgba(240,196,107,.18);background:rgba(8,14,24,.7);color:#d9d0bd}.aa-tab.is-active,.aa-btn:hover{border-color:rgba(240,196,107,.44)}.aa-panel{display:none}.aa-panel.is-active{display:grid}.aa-save-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.aa-save-grid div{padding:16px;border-radius:18px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.05)}.aa-save-grid span{display:block;color:#9f9587;font-size:.84rem;margin-bottom:8px}.aa-save-grid strong{font-size:1.05rem;color:#fff4d8}.aa-card-danger{border-color:rgba(255,93,63,.22)}.aa-check{display:flex;align-items:center;gap:10px}
@media (max-width:900px){.aa-grid,.aa-auth-layout,.aa-save-grid{grid-template-columns:1fr}.aa-card-wide{grid-column:auto}}
.aa-player-stats,.aa-save-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:18px}.aa-player-stats div,.aa-save-grid div{padding:16px;border-radius:18px;background:rgba(255,255,255,.03);border:1px solid rgba(240,196,107,.12)}.aa-player-stats span,.aa-save-grid span{display:block;color:#c7c0b0;font-size:.84rem;margin-bottom:8px}.aa-player-stats strong,.aa-save-grid strong{color:#fff4d8;font-size:1rem}@media(max-width:900px){.aa-grid,.aa-auth-layout,.aa-player-stats,.aa-save-grid{grid-template-columns:1fr}}</style>
<script>
(function(){
  const ajaxUrl = <?php echo wp_json_encode(admin_url('admin-ajax.php')); ?>;
  const tabs = document.querySelectorAll('.aa-tab');
  tabs.forEach(btn=>btn.addEventListener('click',()=>{
    tabs.forEach(b=>b.classList.toggle('is-active', b===btn));
    document.querySelectorAll('.aa-panel').forEach(p=>p.classList.toggle('is-active', p.id === 'astreon'+btn.dataset.tab.charAt(0).toUpperCase()+btn.dataset.tab.slice(1)+'Form'));
  }));
  async function submitForm(form, feedbackId){
    const fd = new FormData(form);
    const feedback = document.getElementById(feedbackId);
    feedback.textContent = '';
    const res = await fetch(ajaxUrl,{method:'POST',body:fd,credentials:'same-origin'});
    const json = await res.json();
    if(!res.ok || !json.success){ feedback.textContent = (json.data && json.data.message) || 'Error'; return; }
    feedback.textContent = (json.data && json.data.message) || 'OK';
    if(json.data && json.data.redirect){ window.location.href = json.data.redirect; }
  }
  [['astreonLoginForm','loginFeedback'],['astreonRegisterForm','registerFeedback'],['astreonProfileForm','profileFeedback'],['astreonPasswordForm','passwordFeedback'],['astreonDeleteForm','deleteFeedback']].forEach(pair=>{ const form=document.getElementById(pair[0]); if(form){ form.addEventListener('submit',e=>{ e.preventDefault(); submitForm(form,pair[1]); }); }});
  const summaryFormData = new FormData();
  summaryFormData.append('action','astreon_auth_action');
  summaryFormData.append('auth_action','save_summary');
  summaryFormData.append('nonce', <?php echo wp_json_encode(wp_create_nonce('astreon_auth_nonce')); ?>);
  if(document.getElementById('saveCount')){
    fetch(ajaxUrl,{method:'POST',body:summaryFormData,credentials:'same-origin'}).then(r=>r.json()).then(json=>{
      if(!json.success) return;
      document.getElementById('saveCount').textContent = json.data.count ?? 0;
      document.getElementById('saveUpdated').textContent = json.data.updated_at || '—';
      document.getElementById('saveKeys').textContent = (json.data.keys || []).slice(0,6).join(', ') || '—';
    }).catch(()=>{});
  }
})();
</script>
<?php get_footer(); ?>

<script>
(function(){
  const ajaxUrl = <?php echo json_encode(admin_url('admin-ajax.php')); ?>;
  const snapshotNonce = <?php echo json_encode(wp_create_nonce('astreon_save_bridge')); ?>;
  const labels = {
    empty: <?php echo json_encode($is_fr ? 'Aucune donnée' : 'No data'); ?>
  };
  async function post(formData){
    const res = await fetch(ajaxUrl,{method:'POST',credentials:'same-origin',body:formData});
    return res.json();
  }
  async function loadSnapshot(){
    const body = new URLSearchParams();
    body.set('action','astreon_account_snapshot');
    body.set('_ajax_nonce', snapshotNonce);
    const res = await fetch(ajaxUrl,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'},body:body.toString()});
    const json = await res.json();
    if(!json || !json.success) return;
    const s = json.data.summary || {};
    const p = json.data.profile || {};
    const set = (id,val)=>{ const el=document.getElementById(id); if(el) el.textContent = val || '—'; };
    set('saveCount', s.count ?? '—');
    set('saveUpdated', s.updated_at || '—');
    set('saveKeys', Array.isArray(s.keys) && s.keys.length ? s.keys.slice(0,6).join(', ') : labels.empty);
    set('playerName', p.display_name || '—');
    set('playerClass', p.class || '—');
    set('playerLevel', p.level || '—');
    set('playerGold', p.gold || '—');
    set('playerChapter', p.chapter || '—');
    set('playerScreen', p.last_screen || '—');
  }
  document.querySelectorAll('.aa-tabs .aa-tab').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.aa-tabs .aa-tab').forEach(b=>b.classList.toggle('is-active', b===btn));
      document.querySelectorAll('.aa-panel').forEach((p,i)=>p.classList.toggle('is-active', p===document.querySelector('#astreon'+btn.dataset.tab.charAt(0).toUpperCase()+btn.dataset.tab.slice(1)+'Form')));
    });
  });
  ['astreonLoginForm','astreonRegisterForm','astreonProfileForm','astreonPasswordForm','astreonDeleteForm'].forEach(id=>{
    const form=document.getElementById(id); if(!form) return;
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const feedback=form.querySelector('.aa-feedback');
      if(feedback) feedback.textContent='...';
      const data=new FormData(form);
      const json=await post(data);
      if(json.success){
        if(feedback) feedback.textContent=json.data.message || 'OK';
        if(json.data.redirect){ window.location.href=json.data.redirect; return; }
        loadSnapshot();
      } else {
        if(feedback) feedback.textContent=(json.data && json.data.message) ? json.data.message : 'Erreur';
      }
    });
  });
  loadSnapshot();
})();
</script>
