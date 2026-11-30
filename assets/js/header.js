(() => {
    const header = document.querySelector('[data-site-header]');
    if (!header) {
        return;
    }

    const root = document.documentElement;

    function updateHeight() {
        root.style.setProperty('--header-height', `${header.offsetHeight}px`);
    }

    function updateScrolled() {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    updateHeight();
    updateScrolled();

    document.querySelectorAll('[data-back-to-top]').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
    });

    const toggle = header.querySelector('[data-nav-toggle]');
    const mobileQuery = window.matchMedia('(max-width: 900px)');

    function setMenu(open) {
        if (!toggle) {
            return;
        }
        header.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    }

    if (toggle) {
        toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));

        header.querySelectorAll('nav ul a').forEach((link) => {
            link.addEventListener('click', () => setMenu(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && header.classList.contains('is-open')) {
                setMenu(false);
                toggle.focus();
            }
        });

        document.addEventListener('click', (event) => {
            if (header.classList.contains('is-open') && !header.contains(event.target)) {
                setMenu(false);
            }
        });

        mobileQuery.addEventListener('change', (event) => {
            if (!event.matches) {
                setMenu(false);
            }
        });
    }

    window.addEventListener('resize', updateHeight);
    window.addEventListener('scroll', updateScrolled, { passive: true });
    if ('ResizeObserver' in window) {
        new ResizeObserver(updateHeight).observe(header);
    }
})();
