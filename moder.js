// ===== SERVICE TOGGLE =====
function toggleService(index) {
    const items = document.querySelectorAll('.service-item');
    if (!items[index]) return;
    const content = items[index].querySelector('.service-content');
    const icon = items[index].querySelector('.service-icon');
    if (!content || !icon) return;
    
    // Fermer tous les autres
    items.forEach((item, i) => {
        if (i !== index) {
            item.querySelector('.service-content').classList.remove('active');
            item.querySelector('.service-icon').textContent = '+';
            const header = item.querySelector('.service-header');
            if (header) header.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Toggle l'élément cliqué
    content.classList.toggle('active');
    icon.textContent = content.classList.contains('active') ? '−' : '+';
    const header = items[index].querySelector('.service-header');
    if (header) header.setAttribute('aria-expanded', String(content.classList.contains('active')));
}

// ===== STATS COUNTER ANIMATION =====
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        this.counters.forEach(counter => observer.observe(counter));
    }
    
    animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            element.textContent = current + '+';
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
}

document.addEventListener('DOMContentLoaded', () => new CounterAnimation());

// ===== BOUTON RETOUR EN HAUT =====
document.addEventListener('DOMContentLoaded', () => {
    const fabTop = document.getElementById('fabTop');
    if (!fabTop) return;
    const toggle = () => fabTop.classList.toggle('show', window.pageYOffset > 600);
    window.addEventListener('scroll', toggle);
    toggle();
});


// ===== TÉMOIGNAGES : SLIDER (swipe + flèches + défilement auto, sans compteur) =====
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('testimonialSlider');
    if (!slider) return;
    const track = slider.querySelector('.testimonial-track');
    const total = track.children.length;
    const auto = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let index = 0, timer, startX = null;

    const go = (k) => { index = (k + total) % total; track.style.transform = `translateX(-${index * 100}%)`; };
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (auto) timer = setInterval(() => go(index + 1), 6000); };

    document.getElementById('tPrev').addEventListener('click', () => { go(index - 1); play(); });
    document.getElementById('tNext').addEventListener('click', () => { go(index + 1); play(); });
    slider.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; stop(); }, { passive: true });
    slider.addEventListener('touchend', (e) => {
        if (startX !== null) {
            const dx = e.changedTouches[0].clientX - startX;
            if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
            startX = null;
        }
        play();
    });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', play);
    play();
});