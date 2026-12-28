// ===== Page « Discuter d'un projet » : sélection du projet + questionnaire =====
(function () {
    var form = document.getElementById('qForm');
    if (!form) return;

    var recap = document.getElementById('qRecap');
    var recapText = document.getElementById('qRecapText');
    var recapTitle = document.getElementById('qRecapTitle');
    var lead = document.querySelector('.page-hero-lead');
    var defaultLead = lead ? lead.textContent : '';
    var WA_NUMBER = (window.NESHER_CONFIG && window.NESHER_CONFIG.whatsappNumber) || '225XXXXXXXXXX';
    var EMAIL = (window.NESHER_CONFIG && window.NESHER_CONFIG.contactEmail) || 'hi@nesher.com';

    // Sélection automatique du projet depuis l'adresse (?projet=villa-cotiere)
    var param = new URLSearchParams(window.location.search).get('projet');
    if (param) {
        var pre = [].slice.call(form.querySelectorAll('input[name="projet"]')).filter(function (r) { return r.value === param; })[0];
        if (pre) pre.checked = true;
    }

    function selected() { return form.querySelector('input[name="projet"]:checked'); }
    function updateLead() {
        if (!lead) return;
        var r = selected();
        lead.textContent = (r && r.value !== 'autre')
            ? 'Projet choisi : ' + r.dataset.name + '. Répondez à quelques questions pour préparer notre échange.'
            : defaultLead;
    }
    form.addEventListener('change', updateLead);
    updateLead();

    function many(name) {
        return [].map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (x) { return x.value; }).join(', ');
    }
    function one(name) {
        var el = form.elements[name];
        if (!el) return '';
        if (el.value !== undefined && !el.length) return el.value.trim();
        var c = form.querySelector('input[name="' + name + '"]:checked');
        return c ? c.value : '';
    }

    function buildMessage() {
        var r = selected();
        var lines = ['Bonjour Nesher,', ''];
        lines.push(r && r.value !== 'autre'
            ? 'Je souhaite discuter du projet « ' + r.dataset.name + ' » (' + r.dataset.meta + ').'
            : 'Je souhaite discuter d’un nouveau projet.');
        lines.push('');
        [
            ['Type de projet', one('type')],
            ['Ce qui compte pour moi', many('interets')],
            ['Services souhaités', many('services')],
            ['Surface approximative', one('surface') ? one('surface') + ' m²' : ''],
            ['Budget estimé', one('budget')],
            ['Délai souhaité', one('delai')],
            ['Terrain / bien', one('terrain')],
            ['Précisions', one('message')]
        ].forEach(function (p) { if (p[1]) lines.push(p[0] + ' : ' + p[1]); });
        lines.push('');
        lines.push('Nom : ' + one('nom'));
        lines.push('Téléphone : ' + one('tel'));
        if (one('email')) lines.push('E-mail : ' + one('email'));
        if (one('contact')) lines.push('Je préfère être contacté(e) par : ' + one('contact'));
        return lines.join('\n');
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = buildMessage();
        var r = selected();
        var subject = r && r.value !== 'autre' ? 'Projet « ' + r.dataset.name + ' »' : 'Nouveau projet';
        recapText.textContent = msg;
        document.getElementById('qWa').href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
        document.getElementById('qMail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject + ' – demande d’échange') + '&body=' + encodeURIComponent(msg);
        form.hidden = true;
        recap.hidden = false;
        recapTitle.focus();
        recap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('qEdit').addEventListener('click', function () {
        recap.hidden = true;
        form.hidden = false;
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    var copyBtn = document.getElementById('qCopy');
    copyBtn.addEventListener('click', function () {
        var text = recapText.textContent;
        var done = function () {
            copyBtn.textContent = 'Copié';
            setTimeout(function () { copyBtn.textContent = 'Copier le récapitulatif'; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, function () {});
        } else {
            var t = document.createElement('textarea');
            t.value = text; document.body.appendChild(t); t.select();
            try { document.execCommand('copy'); done(); } catch (err) {}
            t.remove();
        }
    });
})();