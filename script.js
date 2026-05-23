/* -------------------------------------------------------------
   Qahvahona - Custom Interactions (JavaScript)
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Removal
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                // Trigger initial animations after preloader fades out
                triggerScrollReveal();
            }, 800);
        });
    } else {
        // Fallback if load already happened
        triggerScrollReveal();
    }

    // 2. Cursor Glow Trailing Effect
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && window.innerWidth > 1024) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });

        // Hover scale effects on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .menu-card, .gallery-item, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorGlow.style.width = '450px';
                cursorGlow.style.height = '450px';
                cursorGlow.style.background = 'radial-gradient(circle, rgba(212, 163, 115, 0.08) 0%, rgba(212, 163, 115, 0) 70%)';
            });
            el.addEventListener('mouseleave', () => {
                cursorGlow.style.width = '300px';
                cursorGlow.style.height = '300px';
                cursorGlow.style.background = 'radial-gradient(circle, rgba(212, 163, 115, 0.05) 0%, rgba(212, 163, 115, 0) 70%)';
            });
        });
    }

    // 3. Navbar Scroll Behavior
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Mobile Menu Drawer Navigation
    const navToggle = document.getElementById('nav-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        navToggle.classList.toggle('open');
        mobileOverlay.classList.toggle('open');
        document.body.style.overflow = mobileOverlay.classList.contains('open') ? 'hidden' : 'auto';
    };

    if (navToggle) {
        navToggle.addEventListener('click', toggleMenu);
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileOverlay.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // 5. Section Active State & Smooth Navigation Link Tracking
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const activeSectionTracker = () => {
        let currentSectionId = 'hero';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSectionId) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', activeSectionTracker);

    // 6. Scroll Reveal Animations (Intersection Observer)
    function triggerScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
        
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    }

    // 7. Stat Counter Numbers Animation
    const statsSection = document.querySelector('.hero-stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    const animateStats = () => {
        if (!statsSection) return;
        const sectionTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 50 && !animatedStats) {
            animatedStats = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'), 10);
                const duration = 2000; // 2 seconds animation
                const stepTime = Math.abs(Math.floor(duration / target));
                let current = 0;

                // Adjust speed for larger numbers (e.g. 5000)
                const increment = target > 1000 ? Math.ceil(target / 100) : 1;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = current;
                    }
                }, target > 1000 ? 20 : stepTime);
            });
        }
    };

    window.addEventListener('scroll', animateStats);
    // Trigger check immediately in case it's in view
    setTimeout(animateStats, 1000);

    // 8. Menu Drinks Filtering Mechanism with Fades
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                // Smooth CSS-driven fade transition
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(15px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'none';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 400);
            });
        });
    });

    // 9. Interactive Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Visual feedback on button
            const originalContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.innerHTML = `
                <span>Yuborilmoqda...</span>
                <div class="loader-spinner"></div>
            `;

            // Simulate API request
            setTimeout(() => {
                submitBtn.style.backgroundColor = '#2a9d8f'; // Success Green
                submitBtn.innerHTML = `
                    <span>Muvaffaqiyatli yuborildi! ✔</span>
                `;

                // Reset form
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.backgroundColor = ''; // Reset to style.css
                    submitBtn.innerHTML = originalContent;
                }, 3000);
            }, 1500);
        });
    }
});
