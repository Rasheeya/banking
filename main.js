document.addEventListener('DOMContentLoaded', () => {

    // --- 0. Touch Device Detection ---
    const isTouchDevice = () => window.matchMedia('(pointer: coarse)').matches;

    // --- Elements ---
    const header = document.getElementById('header');
    const reveals = document.querySelectorAll('.reveal');
    const staggerContainers = document.querySelectorAll('.stagger-items');
    const magneticBtns = document.querySelectorAll('.btn-magnetic');
    
    // --- Mobile Menu Engine ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            // Toggle hamburger icon
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
            
            // Prevent body scroll when menu is active
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // --- 1. Sticky Navigation Engine ---
    const updateHeader = () => {
        if (window.scrollY > 20) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // --- 2. Auto Active Nav Link ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.closest('.nav-item')?.classList.add('active');
        }
    });

    // --- 3. Advanced Intersection Observer Engine ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -4% 0px' });

    reveals.forEach(el => revealObserver.observe(el));
    staggerContainers.forEach(el => revealObserver.observe(el));

    // --- 4. Animated Number Counter ---
    const counters = document.querySelectorAll('.stat-number, .counter');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const raw = el.textContent.trim();
            const numMatch = raw.match(/[\d,]+/);
            if (!numMatch) return;
            const target = parseInt(numMatch[0].replace(/,/g, ''), 10);
            const suffix = raw.replace(/[\d,]+/, '');
            let start = 0;
            const duration = 1800;
            const step = timestamp => {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
                el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            countObserver.unobserve(el);
        });
    }, { threshold: 0.5 });
    counters.forEach(el => countObserver.observe(el));

    // --- 5. Magnetic Button Interaction (desktop only) ---
    if (!isTouchDevice()) {
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                // Use clientX/clientY — viewport-relative, unaffected by scroll
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.25}px, ${y * 0.4}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0px, 0px)';
                btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
            });
            btn.addEventListener('mouseenter', () => {
                btn.style.transition = 'transform 0.1s linear';
            });
        });
    }

    // --- 6. Smooth Parallax Scroll Text ---
    const parallaxText = document.querySelector('.parallax-text');
    if (parallaxText) {
        window.addEventListener('scroll', () => {
            const scroll = window.scrollY;
            parallaxText.style.transform = `translateX(${100 - (scroll * 0.12)}%)`;
        }, { passive: true });
    }

    // --- 7. Tab System Logic with Dynamic Content ---
    const tabContentData = {
        'Reliability': {
            title: 'Reliability',
            text: 'Ante condimentum neque at luctus nibh facilisis. Sollicitudin erat elementum. Odio pellentesque diam volutpat commodo sed egestas.',
            list: ['Nisi malesuada etiam dignissim', 'Euismod in pellentesque massa'],
            img: 'asset/performance.webp'
        },
        'Customer Care': {
            title: 'Dedicated Support',
            text: 'Our client success teams are available around the clock to provide personalized guidance and technical assistance.',
            list: ['24/7 Priority Support', 'Dedicated Account Managers'],
            img: 'asset/team.webp'
        },
        'Business Continuity': {
            title: 'Risk Resilience',
            text: 'We implement military-grade redundancy systems and disaster recovery protocols to ensure your financial assets are always accessible.',
            list: ['99.9% Uptime Guarantee', 'Multi-region Data Backups'],
            img: 'asset/success.webp'
        },
        'Experience': {
            title: 'Decades of Mastery',
            text: 'Founded by industry pioneers, Stackly combines deep traditional banking knowledge with cutting-edge financial technology.',
            list: ['15+ Years Industry Experience', 'Award-Winning Interface'],
            img: 'asset/culture.webp'
        },
        'Finance': {
            title: 'Wealth Acceleration',
            text: 'Strategic capital management designed to optimize your liquidity and maximize long-term portfolio growth.',
            list: ['Smart Yield Optimization', 'Institutional Pricing'],
            img: 'asset/consulting.webp'
        },
        'Strategy': {
            title: 'Precision Consulting',
            text: 'Data-driven frameworks that align your corporate objectives with global market opportunities and fiscal efficiency.',
            list: ['Market Entry Analysis', 'Tax Efficiency Planning'],
            img: 'asset/hero.webp'
        }
    };

    const tabs = document.querySelectorAll('.tab');
    const tabTitle = document.getElementById('tabTitle');
    const tabText = document.getElementById('tabText');
    const tabList = document.getElementById('tabList');
    const tabImg = document.getElementById('tabImg');
    const tabContentWrapper = document.getElementById('tabContent');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.textContent.trim();
            const data = tabContentData[category];

            if (!data) return;

            // Update UI
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Animate content switch
            tabContentWrapper.style.opacity = '0';
            tabContentWrapper.style.transform = 'translateY(10px)';
            tabContentWrapper.style.transition = 'all 0.3s ease';

            setTimeout(() => {
                tabTitle.textContent = data.title;
                tabText.textContent = data.text;
                tabImg.src = data.img;
                tabImg.alt = data.title;

                // Update list
                tabList.innerHTML = data.list.map(item => `
                    <li>
                        <i class="fa-solid fa-check"></i> ${item}
                    </li>
                `).join('');

                tabContentWrapper.style.opacity = '1';
                tabContentWrapper.style.transform = 'translateY(0)';
            }, 300);
        });
    });

    // --- 8. Lazy Loading Map Handler ---
    const mapSection = document.querySelector('.map-section');
    const mapPlaceholder = document.querySelector('.map-placeholder');
    if (mapSection && mapPlaceholder) {
        const mapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    mapPlaceholder.innerHTML = `
                        <iframe
                            src="https://www.google.com/maps?q=MMR+Complex,+Chinna+Thirupathi,+near+Chinna+Muniyappan+Kovil,+Salem,+Tamil+Nadu+636008&output=embed"
                            loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade">
                        </iframe>
                    `;
                    mapObserver.unobserve(mapSection);
                }
            });
        }, { threshold: 0.1 });
        mapObserver.observe(mapSection);
    }

    // --- 9. Newsletter Form Handler ---
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            const btn   = form.querySelector('.btn-join');

            if (!input || !input.value.trim()) return;

            // Brief visual feedback on button
            const originalText = btn.textContent;
            btn.textContent = '✓ Subscribed!';
            btn.style.background = '#2ecc71';
            input.disabled = true;
            btn.disabled   = true;

            setTimeout(() => {
                window.location.href = '404.html';
            }, 800);
        });
    });

});
