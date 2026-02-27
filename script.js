/* ============================================
   Automated Luxury Abundance
   Subtle interactions & scroll animations
   ============================================ */

(function () {
    'use strict';

    // --- Scroll Reveal ---
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px',
        }
    );

    reveals.forEach((el) => revealObserver.observe(el));

    // --- Navigation scroll state ---
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    function onScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // --- Mobile menu toggle ---
    const toggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (toggle && navLinks) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            navLinks.classList.toggle('open');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Parallax on image section ---
    const parallaxImages = document.querySelectorAll('.parallax-image');

    if (parallaxImages.length > 0) {
        window.addEventListener(
            'scroll',
            () => {
                parallaxImages.forEach((img) => {
                    const rect = img.parentElement.getBoundingClientRect();
                    const windowH = window.innerHeight;

                    if (rect.top < windowH && rect.bottom > 0) {
                        const progress = (windowH - rect.top) / (windowH + rect.height);
                        const translate = (progress - 0.5) * 40;
                        img.style.transform = `translateY(${translate}px)`;
                    }
                });
            },
            { passive: true }
        );
    }

    // --- Hero entrance animation ---
    window.addEventListener('load', () => {
        const heroReveals = document.querySelectorAll('.hero .reveal');
        heroReveals.forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, 400 + i * 200);
        });
    });
})();
