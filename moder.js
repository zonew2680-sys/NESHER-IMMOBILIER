// ===== CONFIGURATION GLOBALE =====
const luxConfig = {
    easings: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        silk: 'cubic-bezier(0.645, 0.045, 0.355, 1)'
    }
};

// ===== CURSOR PERSONNALISÉ LUXE =====
class LuxuryCursor {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursorDot = document.createElement('div');
        this.cursor.className = 'luxury-cursor';
        this.cursorDot.className = 'luxury-cursor-dot';
        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorDot);
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.dotX = 0;
        this.dotY = 0;
        
        this.init();
    }
    
    init() {
        // Styles pour le curseur
        const style = document.createElement('style');
        style.textContent = `
            .luxury-cursor {
                position: fixed;
                width: 40px;
                height: 40px;
                border: 2px solid rgba(23, 87, 70, 0.5);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transition: width 0.2s ease, height 0.2s ease, border-color 0.2s ease;
                mix-blend-mode: difference;
            }
            .luxury-cursor-dot {
                position: fixed;
                width: 6px;
                height: 6px;
                background: #175746;
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                mix-blend-mode: difference;
            }
            .luxury-cursor.hover {
                width: 60px;
                height: 60px;
                border-color: rgba(23, 87, 70, 0.8);
            }
            /* Le pointeur natif reste visible pour préserver l’accessibilité. */
        `;
        document.head.appendChild(style);
        
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Effet hover sur éléments interactifs
        const interactiveEls = document.querySelectorAll('a, button, .service-header, .project-image, .gallery-item');
        interactiveEls.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });
        
        this.animate();
    }
    
    animate() {
        // Animation fluide avec inertie
        this.cursorX += (this.mouseX - this.cursorX) * 0.15;
        this.cursorY += (this.mouseY - this.cursorY) * 0.15;
        this.dotX += (this.mouseX - this.dotX) * 0.25;
        this.dotY += (this.mouseY - this.dotY) * 0.25;
        
        this.cursor.style.transform = `translate(${this.cursorX - 20}px, ${this.cursorY - 20}px)`;
        this.cursorDot.style.transform = `translate(${this.dotX - 3}px, ${this.dotY - 3}px)`;
        
        requestAnimationFrame(() => this.animate());
    }
}

// ===== PARALLAX SMOOTH =====
class SmoothParallax {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => this.update());
        this.update();
    }
    
    update() {
        const scrollY = window.pageYOffset;
        this.elements.forEach(el => {
            const speed = el.dataset.parallax || 0.5;
            const yPos = -(scrollY * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// ===== SCROLL REVEAL LUXE =====
class LuxuryReveal {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px'
        };
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);
        
        // Ajouter la classe reveal-element à tous les éléments à animer
        const elements = document.querySelectorAll('section > .container > *, .project, .service-item, .stat-number, .gallery-item');
        elements.forEach((el, i) => {
            el.classList.add('reveal-element');
            el.style.transitionDelay = `${i * 0.03}s`;
            observer.observe(el);
        });
        
        // Styles CSS pour l'animation
        const style = document.createElement('style');
        style.textContent = `
            .reveal-element {
            opacity: 0;
            transform: translateY(15px);
            transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1),
                        transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .reveal-element.revealed {
            opacity: 1;
            transform: translateY(0);
        }
        `;
        document.head.appendChild(style);
    }
}

// ===== SMOOTH SCROLL =====
class LuxuryScroll {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// ===== MAGNETIC BUTTONS =====
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('button, .service-header');
        this.init();
    }
    
    init() {
        this.buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => this.magnetize(e, btn));
            btn.addEventListener('mouseleave', () => this.reset(btn));
        });
    }
    
    magnetize(e, btn) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    }
    
    reset(btn) {
        btn.style.transform = 'translate(0, 0)';
    }
}

// ===== IMAGE HOVER EFFECTS =====
class LuxuryImageHover {
    constructor() {
        this.images = document.querySelectorAll('.project-image, .gallery-item img, .service-image');
        this.init();
    }
    
    init() {
        this.images.forEach(img => {
            img.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 0.5)';
            
            img.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.08) rotate(1deg)';
            });
            
            img.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1) rotate(0deg)';
            });
        });
    }
}

// ===== NAVIGATION SCROLL EFFECT =====
class NavigationEffect {
    constructor() {
        this.nav = document.querySelector('nav');
        this.lastScroll = 0;
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                this.nav.classList.add('scrolled');
                
                // Hide on scroll down, show on scroll up
                if (currentScroll > this.lastScroll && currentScroll > 300 && !document.getElementById('navMenu').classList.contains('active')) {
                    this.nav.style.transform = 'translateY(-100%)';
                } else {
                    this.nav.style.transform = 'translateY(0)';
                }
            } else {
                this.nav.classList.remove('scrolled');
                this.nav.style.transform = 'translateY(0)';
            }
            
            this.lastScroll = currentScroll;
        });
        
        this.nav.style.transition = 'transform 0.3s ease, background 0.3s ease';
    }
}

// ===== TEXT ANIMATION STAGGER =====
class TextStagger {
    constructor() {
        this.init();
    }
    
    init() {
        const headings = document.querySelectorAll('h2, h3');
        headings.forEach(heading => {
            const text = heading.textContent.trim();
            heading.innerHTML = '';
            let i = 0;
            text.split(' ').forEach((word, wi, words) => {
                const wrap = document.createElement('span');
                wrap.style.display = 'inline-block';
                wrap.style.whiteSpace = 'nowrap';
                [...word].forEach(char => {
                    const span = document.createElement('span');
                    span.textContent = char;
                    span.style.display = 'inline-block';
                    span.style.opacity = '0';
                    span.style.transform = 'translateY(20px)';
                    span.style.transition = `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${i++ * 0.03}s`;
                    wrap.appendChild(span);
                });
                heading.appendChild(wrap);
                if (wi < words.length - 1) heading.appendChild(document.createTextNode(' '));
            });
        });
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const spans = entry.target.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.opacity = '1';
                        span.style.transform = 'translateY(0)';
                    });
                }
            });
        }, { threshold: 0.5 });
        
        headings.forEach(h => observer.observe(h));
    }
}

// ===== LOADER LUXE =====
class LuxuryLoader {
    constructor() {
        this.createLoader();
    }

    createLoader() {
        const LOGO_SRC = 'img/logo-loader.png'; // <-- logo dédié au loader (à déposer dans img/)
        const FALLBACK_SRC = 'img/logo.png';   // utilisé en blanc tant que logo-loader.png n'existe pas

        const loader = document.createElement('div');
        loader.className = 'luxury-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <img class="loader-logo-img" src="${LOGO_SRC}" alt="Nesher Immobilier">
                <div class="loader-bar">
                    <div class="loader-progress"></div>
                </div>
            </div>
        `;
        document.body.appendChild(loader);

        const style = document.createElement('style');
        style.textContent = `
            .luxury-loader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: #0a2a21;
                z-index: 99999;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: opacity 0.8s ease, visibility 0.8s ease;
            }
            .luxury-loader.hide {
                opacity: 0;
                visibility: hidden;
            }
            .loader-content {
                text-align: center;
            }
            .loader-logo-img {
                display: block;
                height: clamp(80px, 14vw, 140px);
                width: auto;
                max-width: 80vw;
                margin: 0 auto 40px;
                object-fit: contain;
            }
            .loader-logo-white { filter: brightness(0) invert(1); }
            .loader-logo-text {
                font-size: 4rem;
                font-weight: 900;
                color: white;
                letter-spacing: 10px;
                margin-bottom: 40px;
            }
            .loader-bar {
                width: min(460px, 80vw);
                height: 2px;
                margin: 0 auto;
                background: rgba(255,255,255,0.2);
                overflow: hidden;
            }
            .loader-progress {
                height: 100%;
                background: white;
                animation: loadProgress 2s ease-out forwards;
            }
            @keyframes loadProgress {
                0% { width: 0%; }
                100% { width: 100%; }
            }
        `;
        document.head.appendChild(style);

        // Si l'image du logo est introuvable, on affiche le texte à la place
        const logoImg = loader.querySelector('.loader-logo-img');
        let triedFallback = false;
        logoImg.addEventListener('error', () => {
            if (!triedFallback) {
                triedFallback = true;
                logoImg.classList.add('loader-logo-white');
                logoImg.src = FALLBACK_SRC;
                return;
            }
            const txt = document.createElement('div');
            txt.className = 'loader-logo-text';
            txt.textContent = 'Nesher';
            logoImg.replaceWith(txt);
        });

        const hideLoader = () => {
            setTimeout(() => {
                loader.classList.add('hide');
                setTimeout(() => {
                    loader.remove();
                    style.remove();
                }, 800);
            }, 550);
        };

        if (document.readyState === 'complete') {
            hideLoader();
        } else {
            window.addEventListener('load', hideLoader);
        }
    }
}

// ===== MENU MOBILE =====
function toggleMenu() {
    const nav = document.getElementById('navMenu');
    const toggle = document.querySelector('.menu-toggle');
    nav.classList.toggle('active');
    toggle.classList.toggle('active');
}

function closeMenu() {
    const nav = document.getElementById('navMenu');
    const toggle = document.querySelector('.menu-toggle');
    nav.classList.remove('active');
    toggle.classList.remove('active');
}

// Fermer le menu si on clique en dehors
document.addEventListener('click', function(event) {
    const menu = document.getElementById('navMenu');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (!nav.contains(event.target) && menu.classList.contains('active')) {
        closeMenu();
    }
});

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
        this.init();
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

// ===== GALLERY 3D TILT =====
class Gallery3DTilt {
    constructor() {
        this.items = document.querySelectorAll('.gallery-item');
        this.init();
    }
    
    init() {
        this.items.forEach(item => {
            item.addEventListener('mousemove', (e) => this.tilt(e, item));
            item.addEventListener('mouseleave', () => this.reset(item));
        });
    }
    
    tilt(e, item) {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        
        item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    }
    
    reset(item) {
        item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    }
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Vérifier si on est sur desktop pour le curseur personnalisé
    if (window.innerWidth > 768 && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        new LuxuryCursor();
    }
    
    new LuxuryLoader();
    new SmoothParallax();
    new LuxuryReveal();
    new LuxuryScroll();
    const canHover = window.matchMedia('(hover: hover)').matches;
    if (canHover) { new MagneticButtons(); new LuxuryImageHover(); }
    new NavigationEffect();
    new TextStagger();
    new CounterAnimation();
    if (canHover) new Gallery3DTilt();
    
    console.log('🌲 Nesher  Luxury Animations Loaded');
});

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