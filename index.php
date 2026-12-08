<?php get_header(); ?>
<main class="astreon-page" id="main">
  <div class="page-container">
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
      <article><?php the_title('<h2>', '</h2>'); the_excerpt(); ?></article>
    <?php endwhile; endif; ?>
  </div>
</main>
<?php get_footer(); ?>
