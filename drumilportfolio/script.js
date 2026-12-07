document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initScrollHeaderAndNav();
    initMobileDrawerAndAccordions();
    initCounters();
    initFaqAccordion();
    initPortfolioFilters();
    initTestimonialsCarousel();
    initContactForm();
});

/* --- Hero Generative Canvas --- */
function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const nodes = [];
    const nodeCount = 56;

    const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 1.4 + 0.8
        });
    }

    const draw = () => {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
            const p = nodes[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.fillStyle = 'rgba(130, 148, 255, 0.55)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j++) {
                const q = nodes[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 145) {
                    const alpha = (1 - dist / 145) * 0.22;
                    ctx.strokeStyle = `rgba(65, 84, 241, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    };
    draw();
}

/* --- Sticky Header & Back-to-Top --- */
function initScrollHeaderAndNav() {
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('#navbar .nav-link');
    const sections = Array.from(document.querySelectorAll('section[id]'));

    const onScroll = () => {
        const y = window.scrollY;
        if (header) {
            header.classList.toggle('header-scrolled', y > 60);
        }
        if (backToTop) {
            backToTop.classList.toggle('active', y > 300);
        }

        const pos = y + 140;
        sections.forEach(sec => {
            if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
                const id = sec.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* --- Mobile Services Drawer & Card Accordions --- */
function initMobileDrawerAndAccordions() {
    const btn = document.getElementById('mobileServicesBtn');
    const panel = document.getElementById('mobileServicesPanel');
    const closeBtn = document.getElementById('servicesPanelClose');
    const backdrop = document.getElementById('servicesPanelBackdrop');

    const closePanel = () => {
        if (!panel) return;
        panel.classList.remove('active');
        panel.setAttribute('aria-hidden', 'true');
    };

    if (btn && panel) {
        btn.addEventListener('click', () => {
            const open = panel.classList.toggle('active');
            panel.setAttribute('aria-hidden', String(!open));
        });
    }
    if (closeBtn) closeBtn.addEventListener('click', closePanel);
    if (backdrop) backdrop.addEventListener('click', closePanel);
    if (panel) {
        panel.querySelectorAll('a').forEach(a => a.addEventListener('click', closePanel));
    }

    document.querySelectorAll('[data-service-card], [data-feature-card]').forEach(card => {
        card.addEventListener('click', e => {
            if (window.innerWidth > 768) return;
            if (e.target.closest('a')) return;
            card.classList.toggle('active');
        });
    });
}

/* --- Animated Counters --- */
function initCounters() {
    const counters = document.querySelectorAll('.purecounter');
    if (!counters.length) return;

    const animateCounter = el => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const duration = 1200;
        const start = performance.now();

        const tick = now => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = target * eased;
            el.textContent = decimals > 0
                ? val.toFixed(decimals)
                : Math.round(val).toLocaleString();
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(c => observer.observe(c));
}

/* --- FAQ Accordion --- */
function initFaqAccordion() {
    const items = document.querySelectorAll('.faq .accordion-item');
    items.forEach(item => {
        const btn = item.querySelector('.accordion-button');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const willOpen = !item.classList.contains('open');
            items.forEach(other => {
                other.classList.remove('open');
                const ob = other.querySelector('.accordion-button');
                if (ob) ob.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/* --- Portfolio Category Filter --- */
function initPortfolioFilters() {
    const filters = document.querySelectorAll('#portfolio-flters li');
    const items = document.querySelectorAll('#portfolioGrid .portfolio-item');

    filters.forEach(pill => {
        pill.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('filter-active'));
            pill.classList.add('filter-active');
            const filter = pill.dataset.filter;
            items.forEach(item => {
                const show = filter === 'all' || item.dataset.category === filter;
                item.classList.toggle('is-hidden', !show);
            });
        });
    });
}

/* --- Live Interactive Demo Switcher --- */
const DEMO_DATA = {
    archshield:    { url: 'aethelhq.com/archshield',                 href: '/archshield' },
    business:      { url: 'aethelhq.com/business',                   href: '/business' },
    olympiad:      { url: 'aethelhq.com/olympiad',                   href: '/olympiad' },
    procurement:   { url: 'aethelhq.com/procurement',                href: '/procurement' },
    'ca-webcodex': { url: 'aethelhq.com/demo-websites/ca-webcodex',  href: '/demo-websites/ca-webcodex' },
    'ca-website':  { url: 'aethelhq.com/demo-websites/ca-website',   href: '/demo-websites/ca-website' },
    'import-export': { url: 'aethelhq.com/demo-websites/import-export', href: '/demo-websites/import-export' }
};

function switchDemo(btn, key) {
    const d = DEMO_DATA[key];
    if (!d) return;

    document.querySelectorAll('.portfolio-tabs .nav-link').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const iframe = document.getElementById('demo-iframe');
    const urlLabel = document.getElementById('demo-url-label');
    const openLink = document.getElementById('demo-open-link');

    if (iframe) {
        iframe.style.opacity = '0';
        setTimeout(() => {
            iframe.src = d.href;
            iframe.onload = () => { iframe.style.opacity = '1'; };
        }, 150);
    }
    if (urlLabel) urlLabel.textContent = d.url;
    if (openLink) openLink.href = d.href;
}

function selectDemoFromCard(key) {
    const tabBtn = document.querySelector(`.portfolio-tabs .nav-link[data-demo="${key}"]`);
    if (tabBtn) switchDemo(tabBtn, key);
}

/* --- Testimonials Carousel --- */
function initTestimonialsCarousel() {
    const slides = Array.from(document.querySelectorAll('#testimonialsTrack .testimonial-slide'));
    const dotsWrap = document.getElementById('testimonialsDots');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    if (!slides.length || !dotsWrap) return;

    let current = 1;

    const render = () => {
        const total = slides.length;
        const isMobile = window.innerWidth <= 992;
        const leftIdx = (current - 1 + total) % total;
        const rightIdx = (current + 1) % total;

        slides.forEach((slide, idx) => {
            slide.classList.remove('active', 'is-hidden');
            slide.style.order = '';
            if (isMobile) {
                if (idx !== current) slide.classList.add('is-hidden');
                else slide.classList.add('active');
            } else {
                if (idx === leftIdx) {
                    slide.style.order = '1';
                } else if (idx === current) {
                    slide.style.order = '2';
                    slide.classList.add('active');
                } else if (idx === rightIdx) {
                    slide.style.order = '3';
                } else {
                    slide.classList.add('is-hidden');
                }
            }
        });

        Array.from(dotsWrap.children).forEach((dot, idx) => {
            dot.classList.toggle('active', idx === current);
        });
    };

    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Testimonial ${idx + 1}`);
        dot.addEventListener('click', () => { current = idx; render(); });
        dotsWrap.appendChild(dot);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        current = (current - 1 + slides.length) % slides.length;
        render();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        current = (current + 1) % slides.length;
        render();
    });

    window.addEventListener('resize', render);
    render();
}

/* --- Contact Form & Copy Email --- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const scope = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value.trim();

        const mailto = `mailto:hello@aethelhq.com?subject=${encodeURIComponent(`[SWAAC Group] ${scope} - ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\nScope: ${scope}\n\n${message}`)}`;
        window.location.href = mailto;
        if (status) {
            status.textContent = 'Opening your email client — or write directly to hello@aethelhq.com';
        }
    });
}

function copyEmail() {
    navigator.clipboard.writeText('hello@aethelhq.com').then(() => {
        const txt = document.getElementById('copy-text');
        if (!txt) return;
        const orig = txt.textContent;
        txt.textContent = 'Copied!';
        setTimeout(() => { txt.textContent = orig; }, 2200);
    });
}
