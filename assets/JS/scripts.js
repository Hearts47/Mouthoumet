// ============================================
// SCRIPTS GLOBAUX - SITE MOUTHOUMET
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ===== MENU MOBILE =====
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // ===== GESTION COOKIES =====
    const cookieBanner = document.getElementById('cookie-banner');
    const cookieAccept = document.getElementById('cookie-accept');
    const cookieRefuse = document.getElementById('cookie-refuse');

    if (cookieBanner) {
        if (!localStorage.getItem('cookieConsent')) {
            setTimeout(() => {
                cookieBanner.classList.remove('translate-y-full');
            }, 1000);
        }

        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieBanner.classList.add('translate-y-full');
        });

        cookieRefuse.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'refused');
            cookieBanner.classList.add('translate-y-full');
        });
    }

    // ===== ANNÉE DYNAMIQUE =====
    const anneeElement = document.getElementById('annee');
    if (anneeElement) {
        anneeElement.textContent = new Date().getFullYear();
    }

    // ===== BOUTON RETOUR EN HAUT =====
    const btnTop = document.getElementById('btnTop');

    if (btnTop) {
        function toggleBoutonRetourHaut() {
            if (window.scrollY > 400) {
                btnTop.classList.add('visible');
            } else {
                btnTop.classList.remove('visible');
            }
        }

        window.addEventListener('scroll', toggleBoutonRetourHaut);

        btnTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});