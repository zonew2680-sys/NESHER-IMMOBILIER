/* NESHER — interactions robustes et accessibles */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    // Téléphone et WhatsApp : tout vient de site-config.js.
    // Tant que le numéro n'est pas renseigné, les boutons sont masqués.
    const number = String((window.NESHER_CONFIG || {}).whatsappNumber || '');
    const valid = /^\d{8,15}$/.test(number);
    document.querySelectorAll('a[href^="tel:"], a[href*="wa.me/"], #qWa').forEach(function (a) {
      if (!valid) { a.style.display = 'none'; return; }
      if (a.href.indexOf('tel:') === 0) a.href = 'tel:+' + number;
      else if (a.id !== 'qWa') a.href = 'https://wa.me/' + number;
    });

    const nav = document.querySelector('nav');
    const menu = document.getElementById('navMenu');
    const menuButton = document.querySelector('.menu-toggle');

    // Navigation : état scrollé, fermeture clavier et attributs accessibles.
    function syncNav() {
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 36 || document.body.classList.contains('inner-page'));
    }
    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });

    window.toggleMenu = function () {
      if (!menu || !menuButton) return;
      const isOpen = menu.classList.toggle('active');
      menuButton.classList.toggle('active', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    window.closeMenu = function () {
      if (!menu || !menuButton) return;
      menu.classList.remove('active');
      menuButton.classList.remove('active');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Ouvrir le menu');
    };

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') window.closeMenu();
    });
    document.addEventListener('click', function (event) {
      if (menu && menu.classList.contains('active') && nav && !nav.contains(event.target)) {
        window.closeMenu();
      }
    });
    if (menu) menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', window.closeMenu);
    });

    // Accordéons des services : navigation clavier et état ARIA.
    document.querySelectorAll('.service-header').forEach(function (header, index) {
      header.setAttribute('role', 'button');
      header.setAttribute('tabindex', '0');
      header.setAttribute('aria-expanded', 'false');
      header.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          window.toggleService(index);
        }
      });
    });

    // Contact : prépare un message, sans prétendre qu'un serveur l'a reçu.
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const lines = [
          'Bonjour Nesher Immobilier,',
          '',
          'Je souhaite être recontacté(e) au sujet de mon projet.',
          '',
          'Nom : ' + (data.get('nom') || ''),
          'Téléphone : ' + (data.get('telephone') || ''),
          'E-mail : ' + (data.get('email') || 'Non renseigné'),
          'Projet : ' + (data.get('projet') || '')
        ];
        const subject = 'Nouvelle demande de projet — Nesher Immobilier';
        const body = lines.join('\n');
        const status = form.querySelector('.contact-status');
        if (status) status.textContent = 'Votre application de messagerie va s’ouvrir avec votre demande préremplie. Vérifiez le message puis envoyez-le.';
        const email = (window.NESHER_CONFIG && window.NESHER_CONFIG.contactEmail) || 'hi@nesher.com';
        window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      });
    }

    // Images : éviter les icônes cassées si une ressource distante ne répond plus.
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        img.classList.add('image-unavailable');
        img.setAttribute('data-image-error', 'true');
        if (img.closest('.logo-link')) {
          const wordmark = document.createElement('span');
          wordmark.className = 'logo-wordmark';
          wordmark.textContent = 'NESHER';
          img.replaceWith(wordmark);
        }
      }, { once: true });
    });
  });
})();
