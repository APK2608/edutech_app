/* ==========================================
   BYJU'S CLONE — INTERACTIVITY
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // ========== MOBILE HAMBURGER MENU ==========
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navActions = document.querySelector('.nav-actions');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        navActions.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            navActions.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========== ACTIVE NAV LINK ON SCROLL ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');

    const updateActiveLink = () => {
        const scrollY = window.scrollY + 200;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinkEls.forEach(l => l.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', updateActiveLink);

    // ========== ANIMATED NUMBER COUNTERS ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);
                stat.textContent = current.toLocaleString('en-IN');

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target.toLocaleString('en-IN');
                }
            };
            requestAnimationFrame(updateCounter);
        });
    };

    // ========== TESTIMONIAL CAROUSEL ==========
    const track = document.getElementById('testimonialTrack');
    const cards = track ? track.querySelectorAll('.testimonial-card') : [];
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let autoPlayInterval;

    // Create dots
    if (cards.length > 0 && dotsContainer) {
        cards.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
    }

    const goToSlide = (index) => {
        currentSlide = index;
        if (track) {
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    };

    const nextSlide = () => goToSlide((currentSlide + 1) % cards.length);
    const prevSlide = () => goToSlide((currentSlide - 1 + cards.length) % cards.length);

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });

    const startAutoPlay = () => {
        autoPlayInterval = setInterval(nextSlide, 5000);
    };
    const resetAutoPlay = () => {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    };
    if (cards.length > 0) startAutoPlay();

    // ========== SCROLL REVEAL ANIMATIONS ==========
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger counter animation when stats section is visible
                if (!countersAnimated && entry.target.closest('.stats-bar')) {
                    countersAnimated = true;
                    animateCounters();
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // Also observe stat items directly
    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.3 });
        statsObserver.observe(statsBar);
    }

    // ========== MODALS ==========
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const videoModal = document.getElementById('videoModal');

    const openModal = (modal) => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = (modal) => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Login
    document.getElementById('loginBtn').addEventListener('click', () => openModal(loginModal));
    document.getElementById('closeLoginModal').addEventListener('click', () => closeModal(loginModal));

    // Signup
    document.getElementById('signupBtn').addEventListener('click', () => openModal(signupModal));
    document.getElementById('closeSignupModal').addEventListener('click', () => closeModal(signupModal));

    // Switch between modals
    document.getElementById('switchToSignup').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(loginModal);
        setTimeout(() => openModal(signupModal), 200);
    });

    document.getElementById('switchToLogin').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(signupModal);
        setTimeout(() => openModal(loginModal), 200);
    });

    // Video demo
    document.getElementById('watchDemoBtn').addEventListener('click', () => openModal(videoModal));
    document.getElementById('closeVideoModal').addEventListener('click', () => closeModal(videoModal));

    // Close modals on overlay click
    [loginModal, signupModal, videoModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            [loginModal, signupModal, videoModal].forEach(closeModal);
        }
    });

    // ========== FORM SUBMISSIONS ==========
    const showToast = (message) => {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
            background: linear-gradient(135deg, #7B2D8E, #E91E8C); color: #fff;
            padding: 14px 28px; border-radius: 12px; font-family: 'Poppins', sans-serif;
            font-size: 0.9rem; font-weight: 500; z-index: 3000;
            box-shadow: 0 8px 30px rgba(123,45,142,0.4);
            animation: toastIn 0.4s ease;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        // Add animation keyframes if not exists
        if (!document.getElementById('toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
                @keyframes toastOut { from { opacity: 1; transform: translateX(-50%) translateY(0); } to { opacity: 0; transform: translateX(-50%) translateY(20px); } }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => {
            toast.style.animation = 'toastOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    };

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal(loginModal);
        showToast('✅ Welcome back! Logged in successfully.');
    });

    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal(signupModal);
        showToast('🎉 Account created! Welcome to BYJU\'S.');
    });

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('emailInput');
        showToast('📧 Subscribed successfully! Check your inbox.');
        emailInput.value = '';
    });

    // ========== SMOOTH SCROLL FOR CTA BUTTONS ==========
    document.querySelectorAll('a[href^="#"], button[data-scroll]').forEach(el => {
        el.addEventListener('click', (e) => {
            const href = el.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // ========== PARALLAX ON HERO SHAPES ==========
    const shapes = document.querySelectorAll('.shape');
    let ticking = false;

    window.addEventListener('mousemove', (e) => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const x = (e.clientX / window.innerWidth - 0.5) * 2;
                const y = (e.clientY / window.innerHeight - 0.5) * 2;
                shapes.forEach((shape, i) => {
                    const speed = (i + 1) * 8;
                    shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    });
});
