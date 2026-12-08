<?php
defined('ABSPATH') || exit;
// Router : si le slug de la page est "jouer", charger le template jeu
if ( is_page() ) {
    $template = get_template_directory() . '/templates/game.php';
    // Cherche aussi par meta _wp_page_template ou slug
    $slug = get_post_field('post_name', get_queried_object_id());
    $custom = get_page_template_slug();
    if ( $custom === 'templates/game.php' || $slug === 'jouer' || $slug === 'play' ) {
        include $template;
        exit;
    }
}
// Fallback générique
get_header();
?>
<main class="ap-page-content" id="apMain">
<div class="ap-container" style="padding-block:var(--s16)">
<?php while ( have_posts() ) : the_post(); ?>
  <h1 class="ap-page-title" style="font-family:var(--fd);font-size:var(--t-2xl);color:var(--ast-txt);margin-bottom:var(--s6);"><?php the_title(); ?></h1>
  <div class="ap-page-body" style="font-size:var(--t-base);color:var(--ast-mut);line-height:1.8;"><?php the_content(); ?></div>
<?php endwhile; ?>
</div>
</main>
<?php get_footer(); ?>
