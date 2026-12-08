<?php defined('ABSPATH') || exit;
$lang    = astreon_lang();
$is_game = astreon_is_game_page();
$is_logged = is_user_logged_in();
$play_url = home_url('/jouer/');
$login_url = home_url('/connexion/');
$account_url = home_url('/compte/');
$lang_switch_url = function_exists('astreon_switch_lang_url') ? astreon_switch_lang_url($lang === 'fr' ? 'en' : 'fr') : '#';
$lang_switch_label = ($lang === 'fr') ? 'Switch to English' : 'Passer en français';
?><!DOCTYPE html>
<html <?php language_attributes(); ?> data-lang="<?php echo esc_attr($lang); ?>">
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#05090f">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<?php wp_head(); ?>
</head>
<body <?php body_class($is_game ? 'is-game-page' : ''); ?>>
<?php wp_body_open(); ?>
<style>body.is-game-page .site-header .btn-play-header{display:none!important;}</style>
<a class="skip-link sr-only" href="#main"><?php echo ($lang === 'fr') ? 'Aller au contenu' : 'Skip to content'; ?></a>
<header class="site-header<?php echo $is_game ? ' is-game-header' : ''; ?>" id="siteHeader" role="banner">
  <div class="header-inner">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="site-logo" aria-label="Astreon">
      <?php if (has_custom_logo()) { the_custom_logo(); } else { ?><span class="logo-text">ASTREON</span><?php } ?>
    </a>
    <div class="header-actions">
      <?php if (!$is_game) : ?>
      <a href="<?php echo esc_url($lang_switch_url); ?>" class="btn-lang-toggle" aria-label="<?php echo esc_attr($lang_switch_label); ?>" title="<?php echo esc_attr($lang_switch_label); ?>">
        <span class="btn-lang-flag" aria-hidden="true"><?php echo $lang === 'fr' ? '🇫🇷' : '🇬🇧'; ?></span>
        <span class="btn-lang-text"><?php echo $lang === 'fr' ? 'FR' : 'EN'; ?></span>
      </a>
      <?php endif; ?>
      <?php if (!$is_game) : ?>
      <a href="<?php echo esc_url($is_logged ? $play_url : $login_url); ?>" class="btn-play-header">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        <?php echo $is_logged ? (($lang === 'fr') ? 'Jouer' : 'Play') : (($lang === 'fr') ? 'Connexion' : 'Login'); ?>
      </a>
      <?php if ($is_logged): ?>
      <a href="<?php echo esc_url($account_url); ?>" class="btn-account-header"><?php echo ($lang === 'fr') ? 'Compte' : 'Account'; ?></a>
      <?php endif; ?>
      <?php endif; ?>
    </div>
  </div>
</header>
