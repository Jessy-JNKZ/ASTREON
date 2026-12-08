<?php
defined('ABSPATH') || exit;

function astreon_lang() {
    if (!empty($_COOKIE['astreon_site_lang'])) {
        return $_COOKIE['astreon_site_lang'] === 'en' ? 'en' : 'fr';
    }
    if (function_exists('pll_current_language')) {
        return pll_current_language() === 'en' ? 'en' : 'fr';
    }
    if (defined('ICL_LANGUAGE_CODE')) {
        return ICL_LANGUAGE_CODE === 'en' ? 'en' : 'fr';
    }
    return str_starts_with(get_locale(), 'en') ? 'en' : 'fr';
}

function astreon_switch_lang_url($lang) {
    $lang = ($lang === 'en') ? 'en' : 'fr';
    $uri = $_SERVER['REQUEST_URI'] ?? '/';
    $parts = wp_parse_url($uri);
    $path = isset($parts['path']) ? $parts['path'] : '/';
    $query = array();
    if (!empty($parts['query'])) parse_str($parts['query'], $query);
    $query['astreon_lang'] = $lang;
    return esc_url(add_query_arg($query, home_url($path)));
}

function astreon_game_uri() {
    return get_template_directory_uri() . '/game';
}

function astreon_is_game_page() {
    if (is_page_template('templates/game.php')) return true;
    if (!is_page()) return false;
    $obj = get_queried_object();
    $slug = ($obj && !empty($obj->post_name)) ? $obj->post_name : '';
    if (in_array($slug, array('jouer', 'play'), true)) return true;
    $path = trim(parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    return in_array($path, array('jouer', 'play'), true) || str_ends_with($path, '/jouer') || str_ends_with($path, '/play');
}
