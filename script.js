// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = mobileMenuBtn.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
const mobileLinks = document.querySelectorAll('.mobile-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Episode play button animation
const playButtons = document.querySelectorAll('.episode-play');
playButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        
        const rect = this.getBoundingClientRect();
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Simulate playing
        console.log('Playing episode...');
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            width: 0;
            height: 0;
            opacity: 1;
        }
        to {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.8s ease';
    observer.observe(section);
});

// Hero CTA buttons
const heroCTA = document.querySelector('.btn-primary');
const heroSecondary = document.querySelector('.btn-secondary');

heroCTA.addEventListener('click', () => {
    // Scroll to episodes section
    document.getElementById('episodes').scrollIntoView({
        behavior: 'smooth'
    });
});

heroSecondary.addEventListener('click', () => {
    // Scroll to episodes section
    document.getElementById('episodes').scrollIntoView({
        behavior: 'smooth'
    });
});

// Platform cards hover effect
const platformCards = document.querySelectorAll('.platform-card');
platformCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotate(2deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0)';
    });
});

// Guest cards interactive stack
const guestCards = document.querySelectorAll('.guest-card');
let currentIndex = 0;

guestCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        // Rotate through the stack
        currentIndex = (currentIndex + 1) % guestCards.length;
        guestCards.forEach((c, i) => {
            const offset = (i - currentIndex + guestCards.length) % guestCards.length;
            c.style.transform = `rotate(${(offset - 1) * 5}deg) translateY(${offset * 30}px)`;
            c.style.zIndex = guestCards.length - offset;
        });
    });
});

// Sponsor plan selection
const sponsorPlans = document.querySelectorAll('.sponsor-plan');
sponsorPlans.forEach(plan => {
    plan.addEventListener('click', function() {
        // Remove featured from all
        sponsorPlans.forEach(p => p.classList.remove('featured'));
        // Add featured to clicked
        this.classList.add('featured');
    });
});

// Form submission simulation
const formButtons = document.querySelectorAll('.btn-primary');
formButtons.forEach(button => {
    if (button.textContent.includes('3W¼') || button.textContent.includes('Ç™ËB')) {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Õ©üào–™-gYJOD[oáüëgJXDW~Y');
        });
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Loading animation for episode cards
window.addEventListener('load', () => {
    const episodeCards = document.querySelectorAll('.episode-card');
    episodeCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'fadeInUp 0.6s ease forwards';
        }, index * 100);
    });
});

console.log('ÉöÝÃÉ­ã¹È - µ¤È­¼Œ†');