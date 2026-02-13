// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('mobile-active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation on scroll
document.querySelectorAll('.skill-card, .stat-card, .timeline-item, .social-btn').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form submission handler
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Create mailto link with form data
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

        window.location.href = `mailto:almwjy42@gmail.com?subject=${subject}&body=${body}`;

        // Optional: Show success message
        alert('Thank you! Your message is being prepared in your email client.');

        // Reset form
        contactForm.reset();
    });
}

// Skill bars animation
const skillBars = document.querySelectorAll('.skill-bar');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.getPropertyValue('--skill-width');
            bar.style.animation = 'fillBar 1.5s ease-out forwards';
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// Active navigation link highlight
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add smooth reveal animation to hero elements
window.addEventListener('load', () => {
    document.querySelectorAll('.hero-greeting, .hero-title, .hero-subtitle, .hero-description, .hero-cta, .hero-visual').forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Particle effect on mouse move (subtle)
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Update gradient orb positions slightly based on mouse
    const orbs = document.querySelectorAll('.gradient-orb');
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.01;
        const x = (mouseX - window.innerWidth / 2) * speed;
        const y = (mouseY - window.innerHeight / 2) * speed;
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

console.log('🚀 Portfolio loaded successfully!');

// ============================================
// Projects Carousel
// ============================================
const carousel = {
    track: document.querySelector('.projects-track'),
    grid: document.querySelector('.projects-grid'),
    cards: null,
    prevBtn: document.querySelector('.carousel-btn-prev'),
    nextBtn: document.querySelector('.carousel-btn-next'),
    dots: document.querySelectorAll('.carousel-dot'),
    currentIndex: 0,
    cardWidth: 0,
    isDragging: false,
    startPos: 0,
    currentTranslate: 0,
    prevTranslate: 0,
    isAnimating: false,
    cloneCount: 0,

    init() {
        if (!this.track || !this.grid) return;
        
        // Get original cards before cloning
        this.cards = Array.from(this.grid.children);
        if (this.cards.length === 0) return;

        this.setupInfinite();
        this.calculateCardWidth();
        this.attachEventListeners();
        
        // Initial position - use snapToSlide immediately
        this.snapToSlide(this.currentIndex);
        
        // Show after init to prevent flash of unstyled content
        this.grid.style.opacity = '1';

        window.addEventListener('resize', () => {
            this.calculateCardWidth();
            this.snapToSlide(this.currentIndex);
        });
    },

    setupInfinite() {
        this.cloneCount = this.cards.length;
        
        // Clear dots logic if cards length changed
        // (Assuming exactly 4 dots for 4 projects as in current HTML)
        
        // Clone for seamless loop
        const firstClones = this.cards.map(card => card.cloneNode(true));
        const lastClones = this.cards.map(card => card.cloneNode(true));
        
        firstClones.forEach(clone => this.grid.appendChild(clone));
        [...lastClones].reverse().forEach(clone => this.grid.insertBefore(clone, this.grid.firstChild));

        this.currentIndex = this.cloneCount; 
    },

    calculateCardWidth() {
        const card = this.grid.children[0];
        if (!card) return;
        
        const style = window.getComputedStyle(this.grid);
        const gap = parseFloat(style.gap) || 0;
        this.cardWidth = card.getBoundingClientRect().width + gap;
    },

    attachEventListeners() {
        this.prevBtn?.addEventListener('click', () => this.prev());
        this.nextBtn?.addEventListener('click', () => this.next());

        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index + this.cloneCount));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });

        this.track.addEventListener('mousedown', this.dragStart.bind(this));
        this.track.addEventListener('touchstart', this.dragStart.bind(this));
        
        window.addEventListener('mousemove', this.drag.bind(this));
        window.addEventListener('touchmove', this.drag.bind(this));
        
        window.addEventListener('mouseup', this.dragEnd.bind(this));
        window.addEventListener('touchend', this.dragEnd.bind(this));

        this.grid.addEventListener('transitionend', () => this.handleSnap());
    },

    dragStart(e) {
        if (this.isAnimating) return;
        this.isDragging = true;
        this.startPos = this.getPositionX(e);
        this.track.style.cursor = 'grabbing';
        this.grid.style.transition = 'none';
    },

    drag(e) {
        if (!this.isDragging) return;
        const currentPosition = this.getPositionX(e);
        const diff = currentPosition - this.startPos;
        this.currentTranslate = this.prevTranslate + diff;
        this.grid.style.transform = `translateX(${this.currentTranslate}px)`;
    },

    dragEnd() {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.track.style.cursor = 'grab';
        
        const movedBy = this.currentTranslate - this.prevTranslate;
        
        if (Math.abs(movedBy) > 50) {
            if (movedBy < 0) this.next();
            else this.prev();
        } else {
            this.updateCarousel();
        }
    },

    getPositionX(e) {
        return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    },

    next() {
        if (this.isAnimating) return;
        this.isAnimating = true;
        this.currentIndex++;
        this.updateCarousel();
    },

    prev() {
        if (this.isAnimating) return;
        this.isAnimating = true;
        this.currentIndex--;
        this.updateCarousel();
    },

    goToSlide(index) {
        if (this.isAnimating) return;
        this.isAnimating = true;
        this.currentIndex = index;
        this.updateCarousel();
    },

    updateCarousel() {
        this.grid.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        const translateX = -this.currentIndex * this.cardWidth;
        this.grid.style.transform = `translateX(${translateX}px)`;
        this.prevTranslate = translateX;
        this.currentTranslate = translateX;
        this.updateDots();
    },

    snapToSlide(index) {
        this.grid.style.transition = 'none';
        const translateX = -index * this.cardWidth;
        this.grid.style.transform = `translateX(${translateX}px)`;
        this.prevTranslate = translateX;
        this.currentTranslate = translateX;
        this.updateDots();
    },

    handleSnap() {
        this.isAnimating = false;
        if (this.currentIndex < this.cloneCount) {
            this.currentIndex = this.currentIndex + this.cards.length;
            this.snapToSlide(this.currentIndex);
        }
        else if (this.currentIndex >= this.cloneCount + this.cards.length) {
            this.currentIndex = this.currentIndex - this.cards.length;
            this.snapToSlide(this.currentIndex);
        }
    },

    updateDots() {
        if (!this.dots.length) return;
        const activeIndex = (this.currentIndex - this.cloneCount + this.cards.length) % this.cards.length;
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeIndex);
        });
    }
};

// Initialize after everything is loaded to get proper dimensions
window.addEventListener('load', () => carousel.init());
