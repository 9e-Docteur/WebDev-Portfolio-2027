<?php
$activeNav = $activeNav ?? 'accueil';
$navLinks = [
    'accueil' => ['icon' => 'bi-house', 'label' => 'Accueil'],
    'a-propos' => ['icon' => 'bi-person', 'label' => 'À propos'],
    'parcours' => ['icon' => 'bi-signpost-split', 'label' => 'Parcours'],
    'projets' => ['icon' => 'bi-box', 'label' => 'Projets'],
    'competences' => ['icon' => 'bi-bounding-box', 'label' => 'Compétences'],
    'contact' => ['icon' => 'bi-telephone', 'label' => 'Contact'],
];
$onHome = $activeNav === 'accueil';
?>
<header class="site-header" data-site-header>
    <nav aria-label="Navigation principale">
        <a class="title" href="<?= $onHome ? '#accueil' : e(base_url()) ?>">
            <img src="../assets/icons/icon-512.png" alt="Logo">
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav-links" aria-label="Ouvrir le menu" data-nav-toggle>
            <span class="nav-toggle-bar" aria-hidden="true"></span>
            <span class="nav-toggle-bar" aria-hidden="true"></span>
            <span class="nav-toggle-bar" aria-hidden="true"></span>
        </button>
        <ul class="dark-bg" id="site-nav-links">
            <?php foreach ($navLinks as $anchor => $link): ?>
                <li<?= $anchor === $activeNav ? ' class="active"' : '' ?>>
                    <a href="<?= $onHome ? '#' . $anchor : e(base_url()) . '#' . $anchor ?>" aria-label="<?= e($link['label']) ?>"<?= $anchor === $activeNav ? ' aria-current="true"' : '' ?>><i class="bi <?= $link['icon'] ?>" aria-hidden="true"></i><?= e($link['label']) ?></a>
                </li>
            <?php endforeach; ?>
        </ul>
    </nav>
</header>
