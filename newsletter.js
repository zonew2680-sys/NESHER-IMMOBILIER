// ===== Newsletter : formulaire du pied de page (toutes les pages) =====
(function () {
    // ---------- CONFIGURATION ----------
    // 1) Idéal : collez ici l'adresse d'envoi de votre service (Formspree, Brevo, Mailchimp, Getform, Make/Zapier…).
    //    Le formulaire y envoie { email, source, page, date } en POST (JSON).
    //    Exemple Formspree : 'https://formspree.io/f/xxxxxxxx'
    var ENDPOINT = '';
    // 2) Tant que ENDPOINT est vide, l'inscription est envoyée par e-mail à cette adresse (ouverture de la messagerie).
    var EMAIL = 'hi@nesher.com';
    // ------------------------------------

    var RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

    ready(function () {
        var forms = document.querySelectorAll('.newsletter-form');
        if (!forms.length) return;

        var style = document.createElement('style');
        style.textContent =
            '.newsletter-form .nl-hp{position:absolute!important;left:-9999px;width:1px;height:1px;overflow:hidden}' +
            '.newsletter-form .nl-status{margin-top:12px;font-size:14px;line-height:1.5;min-height:1.5em}' +
            '.newsletter-form .nl-status.ok{color:#175746}' +
            '.newsletter-form .nl-status.err{color:#b3261e}' +
            '.newsletter-form .nl-note{margin-top:10px;font-size:12px;color:#999;line-height:1.5}' +
            '.newsletter-form .nl-note a{color:inherit;text-decoration:underline}' +
            '.newsletter-form button[disabled]{opacity:.6;cursor:wait}';
        document.head.appendChild(style);

        forms.forEach(function (form, n) {
            var input = form.querySelector('input[type="email"]');
            var btn = form.querySelector('button[type="submit"]');
            var status = form.querySelector('.nl-status');
            var label = btn.textContent;
            var busy = false;
            if (input && !input.id) {
                input.id = 'nlEmail' + n;
                var lab = form.querySelector('label');
                if (lab) lab.setAttribute('for', input.id);
            }

            function say(msg, ok) {
                status.textContent = msg;
                status.className = 'nl-status ' + (ok ? 'ok' : 'err');
            }
            function done(msg) {
                say(msg, true);
                form.reset();
                btn.disabled = false; btn.textContent = label; busy = false;
            }
            function fail(msg) {
                say(msg, false);
                btn.disabled = false; btn.textContent = label; busy = false;
                input.focus();
            }

            form.addEventListener('submit', function (e) {
                e.preventDefault();
                if (busy) return;
                var email = input.value.trim().toLowerCase();

                // Anti-robots : le champ caché doit rester vide
                var hp = form.querySelector('.nl-hp input');
                if (hp && hp.value) return;

                if (!RE.test(email)) { fail('Veuillez saisir une adresse e-mail valide.'); return; }

                busy = true; btn.disabled = true; btn.textContent = 'Envoi…'; status.textContent = ''; status.className = 'nl-status';

                var data = { email: email, source: 'newsletter-footer', page: location.pathname.split('/').pop() || 'index.html', date: new Date().toISOString() };

                if (ENDPOINT) {
                    fetch(ENDPOINT, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                        body: JSON.stringify(data)
                    }).then(function (r) {
                        if (!r.ok) throw new Error(r.status);
                        done('Merci ! Votre inscription est bien enregistrée.');
                    }).catch(function () {
                        fail('Une erreur est survenue. Réessayez ou écrivez-nous à ' + EMAIL + '.');
                    });
                } else {
                    // Solution de repli sans serveur : e-mail pré-rempli
                    var body = 'Bonjour,\n\nJe souhaite recevoir la newsletter de Nesher Immobilier.\n\nMon adresse e-mail : ' + email + '\n';
                    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Inscription à la newsletter') + '&body=' + encodeURIComponent(body);
                    done('Votre messagerie s’ouvre : envoyez le message pour confirmer votre inscription.');
                }
            });
        });
    });
})();