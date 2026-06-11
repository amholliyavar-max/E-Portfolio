/* ==========================================
   App JS - Interactivity & Custom Animations
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Initialize all components
    initThemeSwitcher();
    initMobileNav();
    initTypewriter();
    initNeuralBackground();
    initSkillAnimations();
    initProjectFilters();
    initContactForm();
});

/* --- Theme Switcher Logic --- */
function initThemeSwitcher() {
    const customizer = document.querySelector('.theme-customizer');
    const toggleBtn = document.querySelector('.customizer-toggle');
    const themeButtons = document.querySelectorAll('.theme-btn');

    // Toggle panel
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        customizer.classList.toggle('open');
    });

    // Close panel on clicking outside
    document.addEventListener('click', (e) => {
        if (!customizer.contains(e.target)) {
            customizer.classList.remove('open');
        }
    });

    // Load saved theme or default to nebula
    const savedTheme = localStorage.getItem('selected-theme') || 'nebula';
    applyTheme(savedTheme);

    // Add click events to buttons
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');
            applyTheme(theme);
            localStorage.setItem('selected-theme', theme);
        });
    });

    function applyTheme(themeName) {
        // Remove existing theme classes
        document.body.classList.remove('theme-nebula', 'theme-cyberpunk', 'theme-aurora');
        // Add selected theme class
        document.body.classList.add(`theme-${themeName}`);

        // Update button active state
        themeButtons.forEach(btn => {
            if (btn.getAttribute('data-theme') === themeName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
}

/* --- Mobile Navigation Drawer --- */
function initMobileNav() {
    const menuToggle = document.querySelector('.mobile-nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}

/* --- Typewriter Subheading Effect --- */
function initTypewriter() {
    const textElement = document.getElementById('typed-text');
    if (!textElement) return;

    const phrases = [
        "Machine Learning Models...",
        "Data Analytics & Python...",
        "Intelligent AI Agents...",
        "Computer Vision Tech...",
        "Predictive Algorithms..."
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // faster deletion
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; // normal typing
        }

        // Handle word completions
        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 1800; // Pause at end of text
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pause before typing next phrase
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing
    setTimeout(type, 1000);
}

/* --- Interactive Neural Network Particles --- */
function initNeuralBackground() {
    const canvas = document.getElementById('canvas-bg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let particleCount = 65;
    let maxDistance = 110;

    // Track mouse coordinates globally
    let mouse = {
        x: null,
        y: null,
        radius: 130
    };

    // Keep resize logic efficient
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Adjust particle density based on screen size
        if (window.innerWidth < 768) {
            particleCount = 30;
            maxDistance = 80;
        } else {
            particleCount = 65;
            maxDistance = 110;
        }
        createParticles();
    }

    window.addEventListener('resize', resizeCanvas);

    // Track mouse coordinates on body window
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Particle constructor
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.7;
            this.vy = (Math.random() - 0.5) * 0.7;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            // Move particle
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off walls
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

            // Interactive response to mouse cursor
            if (mouse.x !== null && mouse.y !== null) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let dist = Math.hypot(dx, dy);

                if (dist < mouse.radius) {
                    // Push particles away slightly
                    let force = (mouse.radius - dist) / mouse.radius;
                    let angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 1.5;
                    this.y += Math.sin(angle) * force * 1.5;
                }
            }
        }

        draw() {
            const nodeColor = getComputedStyle(document.body).getPropertyValue('--node-color') || 'rgba(99,102,241,0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = nodeColor;
            ctx.fill();
        }
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw links first
        const lineColor = getComputedStyle(document.body).getPropertyValue('--line-color') || 'rgba(168,85,247,0.1)';
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 0.8;

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.hypot(dx, dy);

                if (dist < maxDistance) {
                    // Fade lines out as they get further apart
                    let alpha = (maxDistance - dist) / maxDistance;
                    ctx.strokeStyle = lineColor.replace(/[^,]+(?=\))/, alpha * 0.25);
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        // Draw and update particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }

    // Initialize
    resizeCanvas();
    animate();
}

/* --- Scroll-triggered Skill Progress Bar Fill --- */
function initSkillAnimations() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    // Save target widths and set width to 0
    skillBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.setAttribute('data-width', targetWidth);
        bar.style.width = '0%';
    });

    const skillsSection = document.querySelector('.skills-section');
    if (!skillsSection) return;

    // Use Intersection Observer for trigger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.skill-bar-fill');
                fills.forEach(fill => {
                    fill.style.width = fill.getAttribute('data-width');
                });
                // Unobserve since animation runs once
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    observer.observe(skillsSection);
}

/* --- Project Category Filters --- */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Hide/Show cards
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    
                    // Simple animation reflow
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
}

/* --- Interactive Contact Form --- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successPopup = document.getElementById('form-success');
    const closeBtn = document.getElementById('success-close-btn');

    if (!form || !successPopup) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Standard validation check
        if (form.checkValidity()) {
            // Trigger visual success overlay state
            successPopup.classList.remove('hidden');
            form.reset();
        }
    });

    closeBtn.addEventListener('click', () => {
        successPopup.classList.add('hidden');
    });

    // Close popup on clicking outer background
    successPopup.addEventListener('click', (e) => {
        if (e.target === successPopup) {
            successPopup.classList.add('hidden');
        }
    });
}
