document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initScrollHeaderAndNav();
    initDropdownMenus();
    initMobileDrawerAndAccordions();
    initCounters();
    initFaqAccordion();
    initPortfolioFilters();
    initPortfolioCards();
    initTestimonialsCarousel();
    initContactForm();
    initServiceModal();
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
    const liveDemo = document.getElementById('live-demo');
    if (liveDemo) liveDemo.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* --- Touch/Click Navbar Dropdown & Portfolio Card Accessibility --- */
function initDropdownMenus() {
    const dropdown = document.querySelector('.navbar .dropdown');
    if (!dropdown) return;
    const toggle = dropdown.querySelector('.dropdown-toggle-link');
    if (toggle) {
        toggle.addEventListener('click', e => {
            if (window.matchMedia('(hover: none)').matches && !dropdown.classList.contains('dropdown-open')) {
                e.preventDefault();
                dropdown.classList.add('dropdown-open');
            } else {
                dropdown.classList.remove('dropdown-open');
            }
        });
    }
    document.addEventListener('click', e => {
        if (!dropdown.contains(e.target)) dropdown.classList.remove('dropdown-open');
    });
}

function initPortfolioCards() {
    document.querySelectorAll('#portfolioGrid .portfolio-wrap').forEach(card => {
        card.addEventListener('click', e => {
            if (e.target.closest('a, button')) return;
            const primaryLink = card.querySelector('.portfolio-links a');
            if (primaryLink) primaryLink.click();
        });
    });
}

/* --- Service Detail Modal --- */
const SERVICE_DETAILS = {
    automation: {
        kicker: 'Operational Leverage',
        title: 'Process Automation',
        icon: 'fas fa-network-wired',
        scope: 'Process Automation',
        timeline: '2–4 Weeks',
        impact: '20+ hrs/wk Saved',
        desc: 'We eliminate manual spreadsheet handoffs and disconnected SaaS silos by engineering fault-tolerant webhook pipelines, background workers, and bidirectional CRM/ERP synchronization.',
        deliverables: [
            'Diagnostic workflow audit & ROI bottleneck map',
            'Fault-tolerant Python / FastAPI & Celery/Redis workers',
            'Bidirectional CRM, ERP, & payment webhook pipelines',
            'Automated alerting, retries & dead-letter telemetry'
        ],
        tags: ['Python', 'FastAPI', 'Redis', 'Celery', 'PostgreSQL', 'Webhooks']
    },
    saas: {
        kicker: 'Full-Stack Engineering',
        title: 'SaaS & Web Platforms',
        icon: 'fas fa-layer-group',
        scope: 'SaaS & Web Platform',
        timeline: '4–8 Weeks (2-wk sprints)',
        impact: '100% IP Ownership',
        desc: 'End-to-end multi-tenant web applications engineered from zero. We combine responsive Next.js / React frontends with resilient Python or Node.js backends and clean database schemas.',
        deliverables: [
            'Production system blueprint & typed API contracts',
            'Multi-tenant authentication, RBAC & Stripe/billing flows',
            'Modular React / Next.js UI with sub-second page loads',
            'CI/CD pipeline, staging environment & full repo handover'
        ],
        tags: ['Next.js 16', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker']
    },
    ai: {
        kicker: 'Autonomous AI Systems',
        title: 'AI-Powered Software',
        icon: 'fas fa-microchip',
        scope: 'AI & LLM Integration',
        timeline: '3–6 Weeks',
        impact: '60% Cycle Reduction',
        desc: 'Private LLM workflows, retrieval-augmented generation (RAG) search, contract risk scoring, and human-in-the-loop approval engines deployed securely inside your infrastructure.',
        deliverables: [
            'Private VPC / zero-retention LLM & vector search setup',
            'Structured document extraction & risk scoring pipelines',
            'Human-in-the-loop review inbox & audit logging',
            'Guardrailed prompt evaluations & cost monitoring'
        ],
        tags: ['Python', 'LLM Engines', 'RAG', 'FastAPI', 'Vector DB', 'Guardrails']
    },
    security: {
        kicker: 'Cloud & DevSecOps',
        title: 'Cloud & IaC Security',
        icon: 'fas fa-shield-alt',
        scope: 'Cloud & Terraform Security',
        timeline: '1–3 Weeks',
        impact: '65% Fewer Deploy Errors',
        desc: 'Zero-trust infrastructure design, static Terraform vulnerability scanning, automated compliance enforcement, and cloud FinOps cost-drift optimization across AWS, Azure, and GCP.',
        deliverables: [
            'Static Terraform & Kubernetes CIS/NIST vulnerability scan',
            'Least-privilege IAM & encrypted network topology',
            'Automated pre-merge CI/CD security & cost gates',
            'Remediation playbook & cloud spend optimization'
        ],
        tags: ['Terraform', 'AWS', 'Docker', 'GitHub Actions', 'CIS / NIST', 'FinOps']
    },
    data: {
        kicker: 'Executive Analytics',
        title: 'Data Intelligence & BI',
        icon: 'fas fa-chart-line',
        scope: 'Data Intelligence & BI',
        timeline: '2–5 Weeks',
        impact: 'Sub-Second Profiling',
        desc: 'Executive analytics platforms with automated CSV/Excel ingestion, statistical cleaning pipelines, outlier detection, and interactive drill-down dashboards built for decision makers.',
        deliverables: [
            'Automated ingestion & pandas data-cleaning pipelines',
            'Sub-second dataset profiling & anomaly detection',
            'Interactive executive KPI & financial dashboards',
            'Scheduled report exports & role-scoped data access'
        ],
        tags: ['React', 'Tailwind CSS', 'Python', 'Pandas', 'FastAPI', 'PostgreSQL']
    },
    design: {
        kicker: 'Product Experience',
        title: 'Product Design (UI/UX)',
        icon: 'fas fa-pen-ruler',
        scope: 'SaaS & Web Platform',
        timeline: '1–3 Weeks',
        impact: 'Higher Conversion',
        desc: 'User-centered interface architecture and reusable component systems engineered specifically for complex B2B SaaS products, executive dashboards, and high-converting web platforms.',
        deliverables: [
            'User journey mapping & low-friction workflow wireframes',
            'Accessible component system & responsive breakpoints',
            'Interactive high-fidelity browser prototypes',
            'Production-ready HTML/CSS/React implementation specs'
        ],
        tags: ['Design Systems', 'Responsive UX', 'Prototyping', 'Accessibility', 'CSS3']
    }
};

function openServiceModal(key) {
    const data = SERVICE_DETAILS[key];
    const modal = document.getElementById('serviceModal');
    if (!data || !modal) return;

    document.getElementById('serviceModalIcon').innerHTML = `<i class="${data.icon}"></i>`;
    document.getElementById('serviceModalKicker').textContent = data.kicker;
    document.getElementById('serviceModalTitle').textContent = data.title;
    document.getElementById('serviceModalDesc').textContent = data.desc;
    document.getElementById('serviceModalTimeline').textContent = data.timeline;
    document.getElementById('serviceModalImpact').textContent = data.impact;
    document.getElementById('serviceModalDeliverables').innerHTML = data.deliverables
        .map(item => `<li><i class="fas fa-check-circle"></i><span>${item}</span></li>`)
        .join('');
    document.getElementById('serviceModalTags').innerHTML = data.tags
        .map(tag => `<span>${tag}</span>`)
        .join('');

    const cta = document.getElementById('serviceModalCta');
    cta.onclick = () => {
        closeServiceModal();
        const select = document.getElementById('contactSubject');
        if (select) select.value = data.scope;
        const contact = document.getElementById('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const msg = document.getElementById('contactMessage');
        if (msg && !msg.value.trim()) {
            msg.placeholder = `Tell us about your ${data.title} goals, timeline, and current stack...`;
        }
    };

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function initServiceModal() {
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeServiceModal();
    });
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

        const subjectText = `[SWAAC Group] ${scope} - ${name}`;
        const bodyText = `From: ${name} (${email})\nScope: ${scope}\n\n${message}`;
        const mailto = `mailto:hello@aethelhq.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('hello@aethelhq.com')}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

        window.location.href = mailto;
        if (status) {
            status.innerHTML = `
                <div>Inquiry prepared for <strong>hello@aethelhq.com</strong>. If your mail app didn't open:</div>
                <div class="form-status-actions">
                    <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" class="form-status-btn"><i class="fab fa-google"></i> Open in Gmail</a>
                    <a href="${mailto}" class="form-status-btn"><i class="far fa-envelope"></i> Open Mail App</a>
                    <button type="button" class="form-status-btn" id="copyInquiryBtn"><i class="far fa-copy"></i> Copy Message</button>
                </div>
            `;
            const copyBtn = document.getElementById('copyInquiryBtn');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => {
                    navigator.clipboard.writeText(`To: hello@aethelhq.com\nSubject: ${subjectText}\n\n${bodyText}`).then(() => {
                        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    });
                });
            }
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
