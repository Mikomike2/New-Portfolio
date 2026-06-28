/* ===================================
   Modern Portfolio JavaScript
   Professional Interactive Features
   =================================== */

'use strict';

// Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// ===================================
// HEADER SCROLL EFFECT
// ===================================
const header = $('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class for background
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===================================
// MOBILE NAVIGATION
// ===================================
const hamburger = $('#hamburger');
const navMenu = $('.nav-menu');
const navLinks = $$('.nav-link');

// Toggle mobile menu
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close menu when clicking nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu?.contains(e.target) && !hamburger?.contains(e.target)) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
        document.body.style.overflow = '';
    }
});


// ===================================
// ACTIVE NAVIGATION HIGHLIGHT
// ===================================
const sections = $$('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = $(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===================================
// SMOOTH SCROLL
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = $(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// STATS COUNTER ANIMATION
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Intersection Observer for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = $('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}


// ===================================
// SCROLL TO TOP BUTTON
// ===================================
const scrollTopBtn = $('#scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn?.classList.add('show');
    } else {
        scrollTopBtn?.classList.remove('show');
    }
});

scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// TYPING ANIMATION
// ===================================
const typingText = $('.typing-text');
if (typingText) {
    const roles = [
        'Software Developer',
        'Frontend Engineer',
        'UI/UX Enthusiast',
        'Problem Solver'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing animation after page load
    setTimeout(type, 1000);
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'bottom',
        distance: '60px',
        duration: 1000,
        delay: 200,
        easing: 'ease-in-out',
        reset: false
    });
    
    // Hero animations
    sr.reveal('.hero-content', { origin: 'left', delay: 100 });
    sr.reveal('.hero-image', { origin: 'right', delay: 100 });
    
    // Stats
    sr.reveal('.stat-card', { interval: 100 });
    
    // About section
    sr.reveal('.about-image', { origin: 'left' });
    sr.reveal('.about-content', { origin: 'right' });
    
    // Skills
    sr.reveal('.skill-category', { interval: 200 });
    
    // Projects
    sr.reveal('.project-card', { interval: 100 });
    
    // Testimonials
    sr.reveal('.testimonial-card', { interval: 150 });
    
    // Contact
    sr.reveal('.contact-info', { origin: 'left' });
    sr.reveal('.contact-form-wrapper', { origin: 'right' });
    
    // Section headers
    sr.reveal('.section-header', { distance: '30px' });
}


// ===================================
// FORM HANDLING
// ===================================
const contactForm = $('.contact-form');

contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span>Sending...</span><i class="bx bx-loader-alt bx-spin"></i>';
    submitBtn.disabled = true;
    
    try {
        // Form will be submitted to Formspree
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            // Success
            submitBtn.innerHTML = '<span>Message Sent!</span><i class="bx bx-check"></i>';
            contactForm.reset();
            
            // Show success message
            showNotification('Thank you! Your message has been sent successfully.', 'success');
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 3000);
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        // Error
        submitBtn.innerHTML = '<span>Failed to Send</span><i class="bx bx-x"></i>';
        showNotification('Oops! Something went wrong. Please try again.', 'error');
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 3000);
    }
});

// Notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// ===================================
// PROJECT FILTER (Optional Enhancement)
// ===================================
const filterBtns = $$('.filter-btn');
const projectCards = $$('.project-card');

filterBtns.forEach(btn => {
    btn?.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease-in-out';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===================================
// LAZY LOADING IMAGES
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const lazyImages = $$('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================================
// THEME TOGGLE (Dark Mode)
// ===================================
const themeToggle = $('#themeToggle');
const themeIcon = $('#theme-icon');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update icon
    if (theme === 'dark') {
        themeIcon.classList.remove('bx-moon');
        themeIcon.classList.add('bx-sun');
    } else {
        themeIcon.classList.remove('bx-sun');
        themeIcon.classList.add('bx-moon');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// Initialize theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else if (prefersDarkScheme.matches) {
    setTheme('dark');
} else {
    setTheme('light');
}

themeToggle?.addEventListener('click', toggleTheme);

// ===================================
// PERFORMANCE: Debounce Function
// ===================================
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll events for better performance
window.addEventListener('scroll', debounce(highlightNavigation, 10));

// ===================================
// PAGE LOAD COMPLETION
// ===================================
window.addEventListener('load', () => {
    // Remove any loading screens
    const loader = $('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }
    
    // Initialize animations
    document.body.classList.add('loaded');
    
    console.log('Portfolio loaded successfully! 🚀');
});

// ===================================
// ACCESSIBILITY: Keyboard Navigation
// ===================================
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Focus trap for mobile menu
const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

navMenu?.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        const focusable = navMenu.querySelectorAll(focusableElements);
        const firstFocusable = focusable[0];
        const lastFocusable = focusable[focusable.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    }
});

console.log('✨ Professional Portfolio - Developed by Micky Abera');


// ===================================
// ADVANCED INTERSECTION OBSERVER
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    section.classList.add('reveal');
    revealObserver.observe(section);
});

// ===================================
// CURSOR TRAIL EFFECT (Modern Touch)
// ===================================
let cursorDot, cursorCircle;

function createCursor() {
    // Create cursor dot
    cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    cursorDot.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 8px;
        height: 8px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        transition: transform 0.1s ease;
    `;
    
    // Create cursor circle
    cursorCircle = document.createElement('div');
    cursorCircle.className = 'cursor-circle';
    cursorCircle.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 40px;
        height: 40px;
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.15s ease;
        opacity: 0.5;
    `;
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorCircle);
}

// Only create custom cursor on desktop
if (window.innerWidth > 768) {
    createCursor();
    
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let circleX = 0, circleY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        // Smooth follow effect
        dotX += (mouseX - dotX) * 0.8;
        dotY += (mouseY - dotY) * 0.8;
        circleX += (mouseX - circleX) * 0.15;
        circleY += (mouseY - circleY) * 0.15;
        
        if (cursorDot && cursorCircle) {
            cursorDot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
            cursorCircle.style.transform = `translate(${circleX - 20}px, ${circleY - 20}px)`;
        }
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Expand cursor on hover
    const interactiveElements = $$('a, button, .project-card, .skill-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorCircle) {
                cursorCircle.style.transform += ' scale(1.5)';
                cursorCircle.style.borderColor = 'var(--secondary-color)';
            }
        });
        
        el.addEventListener('mouseleave', () => {
            if (cursorCircle) {
                cursorCircle.style.transform = cursorCircle.style.transform.replace(' scale(1.5)', '');
                cursorCircle.style.borderColor = 'var(--primary-color)';
            }
        });
    });
}

// ===================================
// PARTICLE BACKGROUND (Optional)
// ===================================
function createParticles() {
    const hero = $('.hero');
    if (!hero) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    `;
    
    // Create 20 particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: var(--primary-light);
            border-radius: 50%;
            opacity: ${Math.random() * 0.5 + 0.2};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    hero.insertBefore(particlesContainer, hero.firstChild);
    
    // Add float animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float {
            0%, 100% { transform: translate(0, 0); }
            25% { transform: translate(50px, -50px); }
            50% { transform: translate(-30px, 30px); }
            75% { transform: translate(30px, 50px); }
        }
    `;
    document.head.appendChild(floatStyle);
}

createParticles();

// ===================================
// PERFORMANCE MONITORING
// ===================================
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    });
}

// ===================================
// EASTER EGG - Konami Code
// ===================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);
    
    if (konamiCode.join('').includes(konamiSequence.join(''))) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Fun animation when konami code is entered
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    const easterEggStyle = document.createElement('style');
    easterEggStyle.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(easterEggStyle);
    
    showNotification('🎉 Easter Egg Activated! You found the secret!', 'success');
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 10000);
}

console.log('✨ Professional Portfolio - Developed by Micky Abera');
console.log('💡 Tip: Try the Konami Code for a surprise! ↑↑↓↓←→←→BA');


// ===================================
// SCROLL PROGRESS BAR
// ===================================
const scrollProgress = $('#scrollProgress');

function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    if (scrollProgress) {
        scrollProgress.style.width = scrolled + '%';
    }
}

window.addEventListener('scroll', debounce(updateScrollProgress, 10));

// ===================================
// IMAGE OPTIMIZATION - Progressive Loading
// ===================================
function loadImage(img) {
    const src = img.getAttribute('data-src') || img.src;
    if (!src) return;
    
    const tempImg = new Image();
    tempImg.onload = () => {
        img.src = src;
        img.classList.add('loaded');
    };
    tempImg.src = src;
}

// Lazy load images on scroll
const images = $$('img');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            loadImage(entry.target);
            imageObserver.unobserve(entry.target);
        }
    });
}, { rootMargin: '50px' });

images.forEach(img => imageObserver.observe(img));

// ===================================
// NETWORK STATUS INDICATOR
// ===================================
function handleNetworkChange() {
    if (!navigator.onLine) {
        showNotification('⚠️ You are offline. Some features may not work.', 'error');
    } else {
        showNotification('✅ Back online!', 'success');
    }
}

window.addEventListener('online', handleNetworkChange);
window.addEventListener('offline', handleNetworkChange);

// ===================================
// AUTO-SAVE FORM DATA (Contact Form)
// ===================================
const formInputs = contactForm?.querySelectorAll('input, textarea');

formInputs?.forEach(input => {
    // Load saved data
    const savedValue = localStorage.getItem(`form_${input.name}`);
    if (savedValue && input.type !== 'submit') {
        input.value = savedValue;
    }
    
    // Save on input
    input.addEventListener('input', () => {
        localStorage.setItem(`form_${input.name}`, input.value);
    });
});

// Clear saved data on successful submission
contactForm?.addEventListener('submit', () => {
    formInputs?.forEach(input => {
        localStorage.removeItem(`form_${input.name}`);
    });
});

// ===================================
// COPY TO CLIPBOARD FUNCTION
// ===================================
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('✅ Copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('❌ Failed to copy', 'error');
    });
}

// Add copy functionality to email links
const emailLinks = $$('a[href^="mailto:"]');
emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (e.shiftKey) {
            e.preventDefault();
            const email = link.href.replace('mailto:', '');
            copyToClipboard(email);
        }
    });
});

// ===================================
// ANALYTICS TRACKING (Privacy-friendly)
// ===================================
function trackEvent(category, action, label) {
    // Log to console (replace with your analytics service)
    console.log(`Event: ${category} - ${action} - ${label}`);
    
    // Example: Google Analytics
    // if (window.gtag) {
    //     gtag('event', action, {
    //         'event_category': category,
    //         'event_label': label
    //     });
    // }
}

// Track important interactions
$$('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('Button', 'Click', btn.textContent.trim());
    });
});

$$('.project-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        trackEvent('Project', 'View', `Project ${index + 1}`);
    });
});

// ===================================
// ENHANCED ERROR HANDLING
// ===================================
window.addEventListener('error', (e) => {
    console.error('Global error:', e.message);
    // You can send errors to a logging service here
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});

// ===================================
// PAGE VISIBILITY API
// ===================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('User left the page');
        // Pause animations, videos, etc.
    } else {
        console.log('User returned to the page');
        // Resume animations, videos, etc.
    }
});

// ===================================
// FINAL INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎨 Portfolio initialized with modern features:');
    console.log('✅ Dark Mode Toggle');
    console.log('✅ Progressive Web App (PWA)');
    console.log('✅ Custom Cursor Effects');
    console.log('✅ Particle Background');
    console.log('✅ Smooth Scroll Animations');
    console.log('✅ Form Auto-save');
    console.log('✅ Scroll Progress Bar');
    console.log('✅ Performance Monitoring');
    console.log('✅ Network Status Detection');
    console.log('✅ Accessibility Features');
    console.log('');
    console.log('💡 Your social media links are now live!');
    console.log('🔗 GitHub: https://github.com/Mikomike2');
    console.log('🔗 Facebook: https://facebook.com/miki.abera.1238');
    console.log('🔗 Instagram: https://instagram.com/Instagram');
});
