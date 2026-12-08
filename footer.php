<?php defined('ABSPATH') || exit;
if (astreon_is_game_page()) {
    wp_footer();
    echo '</body></html>';
    return;
}
$lang = astreon_lang();
?>
<footer class="site-footer" role="contentinfo">
  <div class="footer-inner">
    <div class="footer-brand">
      <span class="logo-text">ASTREON</span>
      <p><?php echo ($lang === 'fr') ? 'Tactical Puzzle RPG - Reconstruis les sceaux brises.' : 'Tactical Puzzle RPG - Rebuild the broken seals.'; ?></p>
    </div>

    <nav class="footer-nav" aria-label="Footer">
      <?php wp_nav_menu(array(
        'theme_location' => 'footer',
        'menu_class' => 'footer-nav-list',
        'container' => false,
        'fallback_cb' => false
      )); ?>

      <div class="footer-legal-links">
        <?php if ($lang === 'fr') : ?>
          <a href="https://astreon.freedev.app/mentions-legales/">Mentions légales</a>
          <a href="https://astreon.freedev.app/cgu/">CGU</a>
          <a href="http://astreon.freedev.app/politique-de-confidentialite/">Politique de confidentialité</a>
          <a href="https://astreon.freedev.app/politique-de-cookies/">Politique de cookies</a>
        <?php else : ?>
          <a href="https://astreon.freedev.app/mentions-legales/">Legal notice</a>
          <a href="https://astreon.freedev.app/cgu/">Terms of use</a>
          <a href="http://astreon.freedev.app/politique-de-confidentialite/">Privacy policy</a>
          <a href="https://astreon.freedev.app/politique-de-cookies/">Cookie policy</a>
        <?php endif; ?>
      </div>
    </nav>

    <div class="footer-copy">
      <p>&copy; <?php echo date('Y'); ?> Jessy Jonkisz (Daryziel)</p>
      <a class="footer-bug-link" href="<?php echo esc_url(home_url('/signaler-un-bug/')); ?>"><?php echo ($lang === 'fr') ? 'Signaler un bug' : 'Report a bug'; ?></a>
    </div>
  </div>
</footer>

<script>
(function () {
    var t = document.getElementById('navToggle');
    var n = document.getElementById('siteNav');
    if (!t || !n) return;
    t.addEventListener('click', function () {
        var open = t.getAttribute('aria-expanded') === 'true';
        t.setAttribute('aria-expanded', open ? 'false' : 'true');
        n.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            t.setAttribute('aria-expanded', 'false');
            n.classList.remove('is-open');
        }
    });
}());
</script>

<?php wp_footer(); ?>
</body>
</html>