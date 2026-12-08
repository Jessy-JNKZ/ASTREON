<?php defined('ABSPATH') || exit; get_header(); $lang = astreon_lang(); ?>
<main class="astreon-page astreon-404" id="main">
  <div class="page-container">
    <div class="error-content">
      <div class="error-rune" aria-hidden="true">&#6141;</div>
      <h1><?php echo ($lang === 'fr') ? '404 - Sceau Brise' : '404 - Broken Seal'; ?></h1>
      <p><?php echo ($lang === 'fr') ? 'Cette page n\'existe pas.' : 'This page does not exist.'; ?></p>
      <a href="<?php echo esc_url(home_url('/')); ?>" class="ap-btn ap-btn--primary">
        <?php echo ($lang === 'fr') ? '&larr; Accueil' : '&larr; Home'; ?>
      </a>
    </div>
  </div>
</main>
<?php get_footer(); ?>
