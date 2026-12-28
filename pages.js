// ===== Pages internes : filtres + visionneuse photo =====
(function () {
    function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

    ready(function () {
        var items = [].slice.call(document.querySelectorAll('[data-cat]'));

        // ---- Filtres ----
        var count = document.querySelector('.filter-count');
        function updateCount() {
            if (!count) return;
            var n = items.filter(function (it) { return !it.hidden; }).length;
            count.textContent = n + ' ' + (n > 1 ? count.dataset.many : count.dataset.one);
        }
        document.querySelectorAll('.filters').forEach(function (bar) {
            var btns = [].slice.call(bar.querySelectorAll('[data-filter]'));
            btns.forEach(function (b) {
                b.addEventListener('click', function () {
                    var f = b.dataset.filter;
                    btns.forEach(function (x) {
                        var on = x === b;
                        x.classList.toggle('active', on);
                        x.setAttribute('aria-pressed', on ? 'true' : 'false');
                    });
                    items.forEach(function (it) { it.hidden = !(f === 'all' || it.dataset.cat === f); });
                    updateCount();
                });
            });
        });
        updateCount();

        // ---- Visionneuse (galerie) ----
        var links = [].slice.call(document.querySelectorAll('.g-item'));
        if (!links.length) return;

        var lb = document.createElement('div');
        lb.className = 'lightbox';
        lb.hidden = true;
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.setAttribute('aria-label', 'Visionneuse de photos');
        lb.innerHTML =
            '<button type="button" class="lb-btn lb-close" aria-label="Fermer">&times;</button>' +
            '<button type="button" class="lb-btn lb-prev" aria-label="Photo précédente">&#8592;</button>' +
            '<figure><img alt=""><figcaption></figcaption></figure>' +
            '<button type="button" class="lb-btn lb-next" aria-label="Photo suivante">&#8594;</button>';
        document.body.appendChild(lb);

        var img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
        var closeBtn = lb.querySelector('.lb-close'), prevBtn = lb.querySelector('.lb-prev'), nextBtn = lb.querySelector('.lb-next');
        var current = null, opener = null;

        function visible() { return links.filter(function (l) { return !l.hidden; }); }
        function show(link) {
            current = link;
            var thumb = link.querySelector('img');
            img.src = link.getAttribute('href');
            img.alt = thumb ? thumb.alt : '';
            cap.textContent = img.alt;
            var many = visible().length > 1;
            prevBtn.style.display = nextBtn.style.display = many ? '' : 'none';
        }
        function open(link) {
            opener = link;
            show(link);
            lb.hidden = false;
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        }
        function close() {
            lb.hidden = true;
            document.body.style.overflow = '';
            if (opener) opener.focus();
        }
        function step(d) {
            var list = visible();
            if (!list.length) return;
            var i = list.indexOf(current);
            show(list[(i + d + list.length) % list.length]);
        }

        links.forEach(function (l) {
            l.addEventListener('click', function (e) { e.preventDefault(); open(l); });
        });
        closeBtn.addEventListener('click', close);
        prevBtn.addEventListener('click', function () { step(-1); });
        nextBtn.addEventListener('click', function () { step(1); });
        lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

        document.addEventListener('keydown', function (e) {
            if (lb.hidden) return;
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft') step(-1);
            else if (e.key === 'ArrowRight') step(1);
            else if (e.key === 'Tab') {
                var f = [closeBtn, prevBtn, nextBtn].filter(function (b) { return b.style.display !== 'none'; });
                var i = f.indexOf(document.activeElement);
                e.preventDefault();
                f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
            }
        });

        var sx = null;
        lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
        lb.addEventListener('touchend', function (e) {
            if (sx === null) return;
            var dx = e.changedTouches[0].clientX - sx;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            sx = null;
        });
    });
})();