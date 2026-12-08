<?php
defined('ABSPATH') || exit;
get_header();
?>
<main class="ap-page-game" id="apMain">
<?php
if ( ! is_user_logged_in() ) {
    $lang = astreon_lang();
    $url  = esc_url( home_url('/connexion/') );
    echo '<div class="ap-login-required"><p>'
        . ( $lang === 'fr'
            ? 'Vous devez être <a href="' . $url . '">connecté</a> pour jouer.'
            : 'You must be <a href="' . $url . '">logged in</a> to play.' )
        . '</p></div>';
} else {
    echo do_shortcode( '[astreon_jouer]' );
}
?>
</main>
<?php get_footer(); ?>
