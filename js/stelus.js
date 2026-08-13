(function () {
    'use strict';

    // --- Modal de orçamento ---
    const overlay = document.getElementById('orcamento-overlay');
    const fecharBtn = document.getElementById('fechar-banner');

    if (overlay && fecharBtn) {
        if (sessionStorage.getItem('jaMostrouModal') !== 'true') {
            setTimeout(() => {
                overlay.classList.add('visible');
                sessionStorage.setItem('jaMostrouModal', 'true');
            }, 1500);
        }

        fecharBtn.addEventListener('click', () => overlay.classList.remove('visible'));

        overlay.addEventListener('click', (evento) => {
            if (evento.target === overlay) overlay.classList.remove('visible');
        });
    }

    // --- Nav scrolled state ---
    const nav = document.getElementById('nav');
    const waSticky = document.getElementById('waSticky');

    function onScroll() {
        const y = window.scrollY;
        if (nav) {
            if (y > 40) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        }
        if (waSticky) {
            if (y > 500) waSticky.classList.add('show');
            else waSticky.classList.remove('show');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // --- Mobile menu ---
    const toggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const mobileMenu = document.getElementById('mobileMenu');

    function setMenuOpen(isOpen) {
        if (!toggle || !mobileMenu) return;
        mobileMenu.classList.toggle('open', isOpen);
        toggle.classList.toggle('open', isOpen);
        document.body.classList.toggle('menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        document.body.style.overflow = isOpen ? 'hidden' : '';
        if (isOpen && menuClose) {
            menuClose.focus();
        } else if (!isOpen) {
            toggle.focus();
        }
    }

    if (toggle && mobileMenu) {
        toggle.addEventListener('click', () => {
            setMenuOpen(!mobileMenu.classList.contains('open'));
        });

        if (menuClose) {
            menuClose.addEventListener('click', () => setMenuOpen(false));
        }

        mobileMenu.querySelectorAll('a').forEach((a) => {
            a.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
                setMenuOpen(false);
            }
        });
    }

    // --- Hero carousel ---
    const carousel = document.getElementById('heroCarousel');

    if (carousel) {
        const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
        const progressBars = Array.from(carousel.querySelectorAll('.hero-carousel-progress span'));
        const SLIDE_DURATION = 4000;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (slides.length > 1 && !reducedMotion) {
            let current = 0;
            let timer = null;
            let paused = false;

            if (progressBars[0]) progressBars[0].classList.add('is-active');

            function go(next) {
                const prev = current;
                current = (next + slides.length) % slides.length;
                slides[prev].classList.remove('is-active');
                slides[current].classList.add('is-active');

                progressBars.forEach((bar, i) => {
                    bar.classList.remove('is-active', 'is-filled');
                    if (i < current) bar.classList.add('is-filled');
                    if (i === current) {
                        void bar.offsetWidth;
                        bar.classList.add('is-active');
                    }
                });

                const nextImg = slides[(current + 1) % slides.length].querySelector('img');
                if (nextImg) {
                    const preload = new Image();
                    preload.src = nextImg.src;
                }
            }

            function schedule() {
                clearTimeout(timer);
                timer = setTimeout(() => {
                    if (!paused) go(current + 1);
                    schedule();
                }, SLIDE_DURATION);
            }

            schedule();
            carousel.addEventListener('mouseenter', () => { paused = true; });
            carousel.addEventListener('mouseleave', () => { paused = false; });
        }
    }

    // --- Reveal on scroll ---
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });

        document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    } else {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    }

    setTimeout(() => {
        document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight + 200) el.classList.add('in');
        });
    }, 1500);

    // --- Smooth scroll ---
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (id.length > 1 && document.querySelector(id)) {
                e.preventDefault();
                document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
