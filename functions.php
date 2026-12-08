<?php
defined('ABSPATH') || exit;
require_once get_template_directory() . '/inc/helpers.php';
require_once get_template_directory() . '/inc/shortcodes.php';

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    load_theme_textdomain('astreon', get_template_directory() . '/languages');
    register_nav_menus(array(
        'primary' => __('Menu principal', 'astreon'),
        'footer'  => __('Pied de page', 'astreon'),
    ));
});

add_action('wp_enqueue_scripts', function () {
    $v    = wp_get_theme()->get('Version');
    $tdir = get_template_directory_uri();
    wp_enqueue_style('astreon-fonts',
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Inter:wght@300;400;500;600;700&display=swap',
        array(), null);
    wp_enqueue_style('astreon-css', $tdir . '/assets/css/astreon.css', array('astreon-fonts'), $v);
    if (astreon_is_game_page()) {
        wp_register_script('astreon-base', '', array(), $v, false);
        wp_enqueue_script('astreon-base');
        $inline = 'window.ASTREON_BASE={img:' . json_encode($tdir . '/game/img/')
                . ',music:' . json_encode($tdir . '/game/music/')
                . ',ajax:' . json_encode(admin_url('admin-ajax.php'))
                . ',nonce:' . json_encode(wp_create_nonce('astreon_save_bridge')) . '};';
        wp_add_inline_script('astreon-base', $inline);
        wp_enqueue_style('astreon-game-css', $tdir . '/game/styles.css', array(), $v);
        wp_enqueue_script('astreon-bridge-js', $tdir . '/game/bridge.js', array('astreon-base'), $v, true);
        wp_enqueue_script('astreon-game-js', $tdir . '/game/app.js', array('astreon-base','astreon-bridge-js'), $v, true);
    }
});
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
add_filter('the_generator', '__return_empty_string');

add_filter('show_admin_bar', '__return_false');

add_action('wp_footer', function(){
?>
<script>
(function(){
  // Scroll reveal
  var els=document.querySelectorAll('.ap-reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');}});
    },{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el);});
  } else {
    els.forEach(function(el){el.classList.add('is-visible');});
  }
  // Nav active sur scroll
  var secs=document.querySelectorAll('section[id]');
  var links=document.querySelectorAll('.ap-nav a[href]');
  window.addEventListener('scroll',function(){
    var y=window.scrollY+120;
    secs.forEach(function(s){
      if(y>=s.offsetTop&&y<s.offsetTop+s.offsetHeight){
        links.forEach(function(l){l.classList.remove('is-active');});
        var a=document.querySelector('.ap-nav a[href="#'+s.id+'"]');
        if(a)a.classList.add('is-active');
      }
    });
  },{passive:true});
})();
</script>
<?php
});



function astreon_bridge_require_auth() {
    if (!is_user_logged_in()) {
        wp_send_json_error(array('message' => 'Authentication required'), 401);
    }
    return get_current_user_id();
}

function astreon_bridge_store_key() {
    return 'astreon_browser_store_v1';
}

function astreon_bridge_load_store_for_user($user_id) {
    $store = get_user_meta($user_id, astreon_bridge_store_key(), true);
    return is_array($store) ? $store : array();
}

function astreon_bridge_save_store_for_user($user_id, $store) {
    if (!is_array($store)) $store = array();
    update_user_meta($user_id, astreon_bridge_store_key(), $store);
}

add_action('wp_ajax_astreon_bridge_load_store', function() {
    $user_id = astreon_bridge_require_auth();
    wp_send_json_success(array('store' => astreon_bridge_load_store_for_user($user_id)));
});

add_action('wp_ajax_astreon_bridge_set_item', function() {
    $user_id = astreon_bridge_require_auth();
    $key = isset($_POST['key']) ? sanitize_text_field(wp_unslash($_POST['key'])) : '';
    $value = isset($_POST['value']) ? wp_unslash($_POST['value']) : '';
    if ($key === '') wp_send_json_error(array('message' => 'Missing key'), 400);
    $store = astreon_bridge_load_store_for_user($user_id);
    $store[$key] = $value;
    astreon_bridge_save_store_for_user($user_id, $store);
    wp_send_json_success(array('key' => $key));
});

add_action('wp_ajax_astreon_bridge_remove_item', function() {
    $user_id = astreon_bridge_require_auth();
    $key = isset($_POST['key']) ? sanitize_text_field(wp_unslash($_POST['key'])) : '';
    if ($key === '') wp_send_json_error(array('message' => 'Missing key'), 400);
    $store = astreon_bridge_load_store_for_user($user_id);
    unset($store[$key]);
    astreon_bridge_save_store_for_user($user_id, $store);
    wp_send_json_success(array('key' => $key));
});


function astreon_account_url() {
    $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
    return home_url('/compte/');
}

function astreon_play_or_account_url() {
    $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
    return is_user_logged_in() ? home_url('/jouer/') : astreon_account_url();
}

function astreon_auth_button_label($context = 'play') {
    $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
    if (is_user_logged_in()) {
        if ($context === 'header') return ($lang === 'fr') ? 'Jouer' : 'Play';
        return ($lang === 'fr') ? "Commencer l'aventure" : 'Begin the Adventure';
    }
    return ($lang === 'fr') ? 'Connexion / Inscription' : 'Login / Register';
}

function astreon_extract_player_profile_from_store($user_id) {
    $store = astreon_bridge_load_store_for_user($user_id);
    $profile = array(
        'display_name' => '',
        'class' => '',
        'level' => '',
        'gold' => '',
        'chapter' => '',
        'last_screen' => '',
        'last_seen' => '',
        'save_slots' => 0,
    );
    if (!is_array($store) || !$store) return $profile;

    $profile['last_seen'] = current_time('mysql');
    $profile['save_slots'] = count(array_filter(array_keys($store), function($key){ return strpos((string)$key, 'save') !== false; }));

    foreach ($store as $key => $value) {
        $decoded = json_decode(is_string($value) ? $value : '', true);
        if (!is_array($decoded)) continue;
        if (!$profile['display_name'] && !empty($decoded['playerName'])) $profile['display_name'] = sanitize_text_field($decoded['playerName']);
        if (!$profile['class'] && !empty($decoded['class'])) $profile['class'] = sanitize_text_field($decoded['class']);
        if (!$profile['level'] && isset($decoded['level'])) $profile['level'] = (string) intval($decoded['level']);
        if (!$profile['gold'] && isset($decoded['gold'])) $profile['gold'] = (string) intval($decoded['gold']);
        if (!$profile['chapter'] && !empty($decoded['chapter'])) $profile['chapter'] = sanitize_text_field($decoded['chapter']);
        if (!$profile['last_screen'] && !empty($decoded['screen'])) $profile['last_screen'] = sanitize_text_field($decoded['screen']);
    }
    return $profile;
}


function astreon_get_account_dashboard_data($user_id) {
    $store = astreon_bridge_load_store_for_user($user_id);
    $slots = array();
    $language = '';
    $achievements = 0;
    $last_update = get_user_meta($user_id, 'astreon_browser_store_updated_at', true);
    $hero_labels = array(
        'runeblade' => 'Runeblade',
        'amber_guard' => 'Amber Guardian',
        'azure_arcanist' => 'Azure Arcanist',
        'moss_oracle' => 'Moss Oracle',
        'storm_savant' => 'Storm Savant',
        'silver_broker' => 'Silver Broker',
    );
    $hero_images = array(
        'runeblade' => 'game/img/heroes/runeblade.webp',
        'amber_guard' => 'game/img/heroes/amber_guard.webp',
        'azure_arcanist' => 'game/img/heroes/azure_arcanist.webp',
        'moss_oracle' => 'game/img/heroes/moss_oracle.webp',
        'storm_savant' => 'game/img/heroes/storm_savant.webp',
        'silver_broker' => 'game/img/heroes/silver_broker.webp',
    );

    foreach ($store as $key => $value) {
        if ($key === 'astreon_language_v1') {
            $language = is_string($value) ? sanitize_text_field($value) : '';
            continue;
        }
        if ($key === 'astreon_achievements_v1') {
            $decoded = json_decode(is_string($value) ? $value : '', true);
            if (is_array($decoded)) $achievements = count($decoded);
            continue;
        }
        if (preg_match('/astreon_campaign_slot_([1-4])$/', (string)$key, $m)) {
            $decoded = json_decode(is_string($value) ? $value : '', true);
            $i = intval($m[1]);
            $inventory = is_array($decoded['inventory'] ?? null) ? $decoded['inventory'] : array();
            $inventory_count = 0;
            foreach ($inventory as $bucket) {
                if (is_array($bucket)) $inventory_count += count($bucket);
            }
            $completed = is_array($decoded['completedLevels'] ?? null) ? array_map('intval', $decoded['completedLevels']) : array();
            $unlocked_skills = 0;
            if (!empty($decoded['unlockedHeroSkills']) && is_array($decoded['unlockedHeroSkills'])) {
                foreach ($decoded['unlockedHeroSkills'] as $hero_skills) {
                    if (is_array($hero_skills)) $unlocked_skills += count($hero_skills);
                }
            }
            $active_skills = 0;
            if (!empty($decoded['activeHeroSkills']) && is_array($decoded['activeHeroSkills'])) {
                foreach ($decoded['activeHeroSkills'] as $hero_skills) {
                    if (is_array($hero_skills)) $active_skills += count($hero_skills);
                }
            }
            $hero_id = !empty($decoded['heroId']) ? sanitize_key($decoded['heroId']) : '';
            $slots[$i] = array(
                'slot' => $i,
                'filled' => is_array($decoded) && !empty($decoded),
                'hero_id' => $hero_id,
                'hero_name' => $hero_id && isset($hero_labels[$hero_id]) ? $hero_labels[$hero_id] : ($hero_id ?: ''),
                'hero_image' => $hero_id && isset($hero_images[$hero_id]) ? $hero_images[$hero_id] : '',
                'player_level' => isset($decoded['playerLevel']) ? intval($decoded['playerLevel']) : 0,
                'player_xp' => isset($decoded['playerXp']) ? intval($decoded['playerXp']) : 0,
                'skill_points' => isset($decoded['skillPoints']) ? intval($decoded['skillPoints']) : 0,
                'gold' => isset($decoded['gold']) ? intval($decoded['gold']) : 0,
                'unlocked_level' => isset($decoded['unlockedLevel']) ? intval($decoded['unlockedLevel']) : 1,
                'completed_levels_count' => count($completed),
                'completed_levels' => $completed,
                'true_end_progress' => isset($decoded['trueEndProgress']) ? intval($decoded['trueEndProgress']) : 0,
                'inventory_count' => $inventory_count,
                'unlocked_skills' => $unlocked_skills,
                'active_skills' => $active_skills,
                'created_at' => !empty($decoded['createdAt']) ? intval($decoded['createdAt']) : 0,
                'tutorial_battle_completed' => !empty($decoded['tutorialBattleCompleted']),
                'map_tutorial_completed' => !empty($decoded['mapTutorialCompleted']),
                'true_end_unlocked' => !empty($decoded['trueEndUnlocked']),
                'true_ending_seen' => !empty($decoded['trueEndingSeen']),
            );
        }
    }

    for ($i = 1; $i <= 4; $i++) {
        if (!isset($slots[$i])) {
            $slots[$i] = array(
                'slot' => $i,
                'filled' => false,
                'hero_id' => '',
                'hero_name' => '',
                'hero_image' => '',
                'player_level' => 0,
                'player_xp' => 0,
                'skill_points' => 0,
                'gold' => 0,
                'unlocked_level' => 1,
                'completed_levels_count' => 0,
                'completed_levels' => array(),
                'true_end_progress' => 0,
                'inventory_count' => 0,
                'unlocked_skills' => 0,
                'active_skills' => 0,
                'created_at' => 0,
                'tutorial_battle_completed' => false,
                'map_tutorial_completed' => false,
                'true_end_unlocked' => false,
                'true_ending_seen' => false,
            );
        }
    }
    ksort($slots);

    $filled = array_values(array_filter($slots, function($slot){ return !empty($slot['filled']); }));
    $top = !empty($filled) ? $filled[0] : null;
    if (!empty($filled)) {
        usort($filled, function($a, $b){ return intval($b['player_level']) <=> intval($a['player_level']); });
        $top = $filled[0];
    }

    return array(
        'slots' => array_values($slots),
        'language' => $language ? $language : (function_exists('astreon_lang') ? astreon_lang() : get_locale()),
        'achievements_count' => $achievements,
        'last_update' => $last_update,
        'profile' => array(
            'hero_name' => $top['hero_name'] ?? '',
            'hero_id' => $top['hero_id'] ?? '',
            'hero_image' => $top['hero_image'] ?? '',
            'level' => $top['player_level'] ?? 0,
            'gold' => $top['gold'] ?? 0,
            'unlocked_level' => $top['unlocked_level'] ?? 1,
            'completed_levels_count' => $top['completed_levels_count'] ?? 0,
            'inventory_count' => $top['inventory_count'] ?? 0,
            'unlocked_skills' => $top['unlocked_skills'] ?? 0,
            'skill_points' => $top['skill_points'] ?? 0,
            'true_end_progress' => $top['true_end_progress'] ?? 0,
        ),
    );
}

function astreon_get_user_save_summary($user_id) {
    $store = astreon_bridge_load_store_for_user($user_id);
    if (!is_array($store) || !$store) {
        return array('count' => 0, 'updated_at' => '', 'keys' => array());
    }
    $keys = array_keys($store);
    $updated = get_user_meta($user_id, 'astreon_browser_store_updated_at', true);
    if (!$updated) $updated = current_time('mysql');
    return array(
        'count' => count($store),
        'updated_at' => $updated,
        'keys' => $keys,
    );
}

function astreon_handle_auth_action() {
    check_ajax_referer('astreon_auth_nonce', 'nonce');
    $action = isset($_POST['auth_action']) ? sanitize_key(wp_unslash($_POST['auth_action'])) : '';
    if ($action === 'register') {
        $username = isset($_POST['username']) ? sanitize_user(wp_unslash($_POST['username'])) : '';
        $email = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
        $password = isset($_POST['password']) ? (string) $_POST['password'] : '';
        $display_name = isset($_POST['display_name']) ? sanitize_text_field(wp_unslash($_POST['display_name'])) : $username;
        if (!$username || !$email || !$password) {
            wp_send_json_error(array('message' => __('Missing required fields.', 'astreon')), 400);
        }
        if (username_exists($username) || email_exists($email)) {
            wp_send_json_error(array('message' => __('Username or email already exists.', 'astreon')), 400);
        }
        $user_id = wp_create_user($username, $password, $email);
        if (is_wp_error($user_id)) {
            wp_send_json_error(array('message' => $user_id->get_error_message()), 400);
        }
        wp_update_user(array('ID' => $user_id, 'display_name' => $display_name, 'nickname' => $display_name));
        $user = wp_signon(array('user_login' => $username, 'user_password' => $password, 'remember' => true), is_ssl());
        if (!is_wp_error($user)) { wp_set_current_user($user->ID); }
        wp_send_json_success(array('redirect' => astreon_account_url()));
    }
    if ($action === 'login') {
        $username = isset($_POST['username']) ? sanitize_text_field(wp_unslash($_POST['username'])) : '';
        $password = isset($_POST['password']) ? (string) $_POST['password'] : '';
        $remember = !empty($_POST['remember']);
        $user = wp_signon(array('user_login' => $username, 'user_password' => $password, 'remember' => $remember), is_ssl());
        if (is_wp_error($user)) {
            $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
            $message = ($lang === 'fr') ? 'Identifiant ou mot de passe incorrect.' : 'Incorrect username or password.';
            wp_send_json_error(array('message' => esc_html($message)), 400);
        }
        wp_set_current_user($user->ID);
        wp_send_json_success(array('redirect' => astreon_account_url()));
    }
    if ($action === 'bug_report') {
        $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
        $name = isset($_POST['name']) ? sanitize_text_field(wp_unslash($_POST['name'])) : '';
        $email = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
        $subject = isset($_POST['subject']) ? sanitize_text_field(wp_unslash($_POST['subject'])) : '';
        $message = isset($_POST['message']) ? wp_strip_all_tags(wp_unslash($_POST['message'])) : '';
        $page_url = isset($_POST['page_url']) ? esc_url_raw(wp_unslash($_POST['page_url'])) : '';
        $user_agent = isset($_POST['user_agent']) ? sanitize_text_field(wp_unslash($_POST['user_agent'])) : '';
        if (!$name || !$email || !$subject || !$message || !is_email($email)) {
            $error = ($lang === 'fr') ? 'Veuillez remplir correctement tous les champs obligatoires.' : 'Please fill in all required fields correctly.';
            wp_send_json_error(array('message' => esc_html($error)), 400);
        }
        $admin_email = get_option('admin_email');
        $mail_subject = sprintf('[Astreon] %s', $subject);
        $body = "Nom: {$name}
";
        $body .= "Email: {$email}
";
        if ($page_url) $body .= "Page: {$page_url}
";
        if ($user_agent) $body .= "Navigateur: {$user_agent}
";
        $body .= "
---

{$message}
";
        $headers = array('Reply-To: ' . $name . ' <' . $email . '>');
        $sent = wp_mail($admin_email, $mail_subject, $body, $headers);
        if (!$sent) {
            $error = ($lang === 'fr') ? "Impossible d'envoyer le rapport pour le moment." : 'Unable to send the report right now.';
            wp_send_json_error(array('message' => esc_html($error)), 500);
        }
        $success = ($lang === 'fr') ? 'Merci, votre signalement a bien été envoyé.' : 'Thank you, your report has been sent.';
        wp_send_json_success(array('message' => esc_html($success)));
    }

    if ($action === 'lost_password') {
        $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
        $email = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
        if (!$email || !is_email($email)) {
            $message = ($lang === 'fr') ? 'Veuillez saisir une adresse e-mail valide.' : 'Please enter a valid email address.';
            wp_send_json_error(array('message' => esc_html($message)), 400);
        }
        $success = ($lang === 'fr')
            ? "Un e-mail de réinitialisation vient d'être envoyé."
            : 'A password reset email has just been sent.';

        $user = get_user_by('email', $email);
        if (!$user) {
            wp_send_json_success(array('message' => esc_html($success)));
        }

        add_filter('retrieve_password_title', function($title) use ($lang) {
            $site_name = wp_specialchars_decode(get_option('blogname'), ENT_QUOTES);
            return ($lang === 'fr')
                ? sprintf('[%s] Réinitialisation de votre mot de passe', $site_name)
                : sprintf('[%s] Reset your password', $site_name);
        }, 10, 1);

        add_filter('retrieve_password_message', function($message, $key, $user_login, $user_data) use ($lang) {
            $reset_url = add_query_arg(
                array(
                    'key'   => $key,
                    'login' => rawurlencode($user_login),
                ),
                home_url('/reinitialiser-mot-de-passe/')
            );
            $site_name = wp_specialchars_decode(get_option('blogname'), ENT_QUOTES);
            if ($lang === 'fr') {
                return "Bonjour,

"
                    . "Une demande de réinitialisation de mot de passe a été effectuée pour votre compte sur {$site_name}.

"
                    . "Pour choisir un nouveau mot de passe, cliquez sur ce lien :
{$reset_url}

"
                    . "Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet e-mail.";
            }
            return "Hello,

"
                . "A password reset request was made for your account on {$site_name}.

"
                . "Use this link to choose a new password:
{$reset_url}

"
                . "If you did not request this, you can safely ignore this email.";
        }, 10, 4);

        $_POST['user_login'] = $user->user_email;
        $result = retrieve_password();

        if (is_wp_error($result)) {
            $error_message = $result->get_error_message();
            if (!$error_message) {
                $error_message = ($lang === 'fr')
                    ? "Impossible d'envoyer l'e-mail de réinitialisation pour le moment."
                    : 'Unable to send the password reset email right now.';
            }
            wp_send_json_error(array('message' => esc_html($error_message)), 500);
        }

        wp_send_json_success(array('message' => esc_html($success)));
    }

    if ($action === 'front_reset_password') {
        $lang = function_exists('astreon_lang') ? astreon_lang() : 'fr';
        $login = isset($_POST['login']) ? sanitize_text_field(wp_unslash($_POST['login'])) : '';
        $key = isset($_POST['key']) ? sanitize_text_field(wp_unslash($_POST['key'])) : '';
        $password = isset($_POST['password']) ? (string) $_POST['password'] : '';
        if (!$login || !$key) {
            $message = ($lang === 'fr') ? 'Le lien de réinitialisation est invalide ou incomplet.' : 'The reset link is invalid or incomplete.';
            wp_send_json_error(array('message' => esc_html($message)), 400);
        }
        if (strlen($password) < 8) {
            $message = ($lang === 'fr') ? 'Le mot de passe doit contenir au moins 8 caractères.' : 'The password must contain at least 8 characters.';
            wp_send_json_error(array('message' => esc_html($message)), 400);
        }
        $user = check_password_reset_key($key, $login);
        if (is_wp_error($user)) {
            $message = ($lang === 'fr') ? "Ce lien de réinitialisation a expiré ou n'est plus valide." : 'This reset link has expired or is no longer valid.';
            wp_send_json_error(array('message' => esc_html($message)), 400);
        }
        reset_password($user, $password);
        $message = ($lang === 'fr') ? 'Votre mot de passe a été réinitialisé. Vous pouvez maintenant vous connecter.' : 'Your password has been reset. You can now sign in.';
        wp_send_json_success(array('message' => esc_html($message), 'redirect' => home_url('/connexion/')));
    }

    if (!is_user_logged_in()) {
        wp_send_json_error(array('message' => __('Authentication required.', 'astreon')), 403);
    }
    $user_id = get_current_user_id();
    if ($action === 'profile') {
        $email = isset($_POST['email']) ? sanitize_email(wp_unslash($_POST['email'])) : '';
        $display_name = isset($_POST['display_name']) ? sanitize_text_field(wp_unslash($_POST['display_name'])) : '';
        $payload = array('ID' => $user_id);
        if ($email) $payload['user_email'] = $email;
        if ($display_name) { $payload['display_name'] = $display_name; $payload['nickname'] = $display_name; }
        $updated = wp_update_user($payload);
        if (is_wp_error($updated)) {
            wp_send_json_error(array('message' => $updated->get_error_message()), 400);
        }
        wp_send_json_success(array('message' => __('Profile updated.', 'astreon')));
    }
    if ($action === 'password') {
        $password = isset($_POST['password']) ? (string) $_POST['password'] : '';
        if (strlen($password) < 8) {
            wp_send_json_error(array('message' => __('Password too short.', 'astreon')), 400);
        }
        wp_set_password($password, $user_id);
        wp_set_current_user($user_id);
        wp_set_auth_cookie($user_id, true);
        wp_send_json_success(array('message' => __('Password updated.', 'astreon')));
    }
    if ($action === 'delete_account') {
        require_once ABSPATH . 'wp-admin/includes/user.php';
        wp_delete_user($user_id);
        wp_clear_auth_cookie();
        wp_send_json_success(array('redirect' => home_url('/')));
    }
    if ($action === 'save_summary') {
        wp_send_json_success(astreon_get_user_save_summary($user_id));
    }
    wp_send_json_error(array('message' => __('Unknown action.', 'astreon')), 400);
}
add_action('wp_ajax_astreon_auth_action', 'astreon_handle_auth_action');
add_action('wp_ajax_nopriv_astreon_auth_action', 'astreon_handle_auth_action');


add_action('init', function(){
    if (empty($_GET['astreon_lang'])) return;
    $lang = sanitize_key(wp_unslash($_GET['astreon_lang'])) === 'en' ? 'en' : 'fr';
    setcookie('astreon_site_lang', $lang, time() + YEAR_IN_SECONDS, COOKIEPATH ?: '/', COOKIE_DOMAIN, is_ssl(), false);
    $_COOKIE['astreon_site_lang'] = $lang;
    if (is_user_logged_in()) {
        $uid = get_current_user_id();
        if ($uid) {
            update_user_meta($uid, 'astreon_site_lang', $lang);
            $store = get_user_meta($uid, 'astreon_cloud_store', true);
            $store = is_array($store) ? $store : array();
            $store['astreon_language_v1'] = $lang;
            update_user_meta($uid, 'astreon_cloud_store', $store);
        }
    }
    if (!headers_sent()) {
        wp_safe_redirect(remove_query_arg('astreon_lang'));
        exit;
    }
}, 1);

add_action('wp_login', function($user_login, $user){
    if (!$user || empty($user->ID)) return;
    $saved = get_user_meta($user->ID, 'astreon_site_lang', true);
    if (!$saved) {
        $store = get_user_meta($user->ID, 'astreon_cloud_store', true);
        if (is_array($store) && !empty($store['astreon_language_v1'])) $saved = $store['astreon_language_v1'];
    }
    if ($saved) {
        setcookie('astreon_site_lang', $saved === 'en' ? 'en' : 'fr', time() + YEAR_IN_SECONDS, COOKIEPATH ?: '/', COOKIE_DOMAIN, is_ssl(), false);
        $_COOKIE['astreon_site_lang'] = $saved === 'en' ? 'en' : 'fr';
    }
}, 10, 2);


add_action('wp_ajax_astreon_sync_site_language', function(){
    check_ajax_referer('astreon_save_bridge', 'nonce');
    if (!is_user_logged_in()) wp_send_json_error(array('message' => 'Authentication required.'), 403);
    $lang = sanitize_key(wp_unslash($_POST['lang'] ?? 'fr')) === 'en' ? 'en' : 'fr';
    $uid = get_current_user_id();
    update_user_meta($uid, 'astreon_site_lang', $lang);
    $store = get_user_meta($uid, 'astreon_cloud_store', true);
    $store = is_array($store) ? $store : array();
    $store['astreon_language_v1'] = $lang;
    update_user_meta($uid, 'astreon_cloud_store', $store);
    setcookie('astreon_site_lang', $lang, time() + YEAR_IN_SECONDS, COOKIEPATH ?: '/', COOKIE_DOMAIN, is_ssl(), false);
    $_COOKIE['astreon_site_lang'] = $lang;
    wp_send_json_success(array('lang' => $lang));
});


function astreon_brand_logo_url() {
    return get_template_directory_uri() . '/game/img/logoen.webp';
}

add_filter('login_headerurl', function(){
    return home_url('/');
});

add_filter('login_headertext', function(){
    return 'Astreon';
});

add_action('login_enqueue_scripts', function(){
    $logo = esc_url(astreon_brand_logo_url());
    echo '<style>
    body.login{background:#0f1117;}
    body.login div#login h1 a{background-image:url(' . $logo . ');background-size:contain;background-position:center;background-repeat:no-repeat;width:220px;height:120px;}
    body.login #backtoblog a,body.login #nav a{color:#c8d2ff !important;}
    body.login .button-primary{background:#4f98a3;border-color:#4f98a3;box-shadow:none;text-shadow:none;}
    body.login .button-primary:hover{background:#227f8b;border-color:#227f8b;}
    </style>';
});

add_filter('site_icon_meta_tags', function($meta){
    $logo = esc_url(astreon_brand_logo_url());
    return array(
        '<link rel="icon" href="' . $logo . '" sizes="32x32" />',
        '<link rel="icon" href="' . $logo . '" sizes="192x192" />',
        '<link rel="apple-touch-icon" href="' . $logo . '" />',
        '<meta name="msapplication-TileImage" content="' . $logo . '" />',
    );
});

add_action('admin_head', function(){
    $logo = esc_url(astreon_brand_logo_url());
    echo '<style>
    #wpadminbar #wp-admin-bar-wp-logo > .ab-item .ab-icon:before{content:"";background-image:url(' . $logo . ');background-size:contain;background-repeat:no-repeat;background-position:center;top:2px;width:20px;height:20px;}
    #wpadminbar #wp-admin-bar-wp-logo.hover > .ab-item .ab-icon:before,#wpadminbar #wp-admin-bar-wp-logo:hover > .ab-item .ab-icon:before{background-image:url(' . $logo . ');}
    #wpadminbar #wp-admin-bar-wp-logo .ab-icon{transform:none;}
    </style>';
});

add_action('wp_head', function(){
    $logo = esc_url(astreon_brand_logo_url());
    echo '<link rel="icon" href="' . $logo . '" sizes="32x32">';
    echo '<link rel="apple-touch-icon" href="' . $logo . '">';
}, 1);


function astreon_track_home_visit() {
    if (!is_front_page() || is_admin() || wp_doing_ajax()) return;
    $key = 'astreon_home_visit_count';
    $count = (int) get_option($key, 0);
    update_option($key, $count + 1, false);
}
add_action('template_redirect', 'astreon_track_home_visit');

function astreon_get_home_visit_count() {
    return (int) get_option('astreon_home_visit_count', 0);
}
