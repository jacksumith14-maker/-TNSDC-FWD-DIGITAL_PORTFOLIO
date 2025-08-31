// ===== PARTICLES ANIMATION =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        
        // Random colors for particles
        const colors = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// ===== MOBILE MENU FUNCTIONALITY =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans.forEach(span => {
            span.style.transform = 'none';
            span.style.opacity = '1';
        });
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = 'none';
            span.style.opacity = '1';
        });
    });
});

// ===== SMOOTH SCROLLING FOR NAVIGATION =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CONTACT FORM SUBMISSION =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    const submitBtn = this.querySelector('.submit-btn');
    
    if (name && email && subject && message) {
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate sending delay
        setTimeout(() => {
            alert('🎉 Thank you for reaching out, ' + name + '! Your message has been sent successfully. I\'ll get back to you within 24 hours.');
            
            // Reset form and button
            this.reset();
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitBtn.disabled = false;
            
            // Success animation
            submitBtn.style.background = 'linear-gradient(45deg, #10b981, #059669)';
            setTimeout(() => {
                submitBtn.style.background = 'linear-gradient(45deg, #8b5cf6, #ec4899)';
            }, 2000);
        }, 1500);
        
    } else {
        alert('⚠️ Please fill in all fields to send your message.');
        
        // Highlight empty fields
        [name, email, subject, message].forEach((field, index) => {
            const inputs = [
                document.getElementById('name'),
                document.getElementById('email'),
                document.getElementById('subject'),
                document.getElementById('message')
            ];
            
            if (!field) {
                const input = inputs[index];
                input.style.borderColor = '#ef4444';
                input.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.3)';
                setTimeout(() => {
                    input.style.borderColor = 'rgba(139, 92, 246, 0.3)';
                    input.style.boxShadow = 'none';
                }, 3000);
            }
        });
    }
});

// ===== ENHANCED NAVBAR ON SCROLL =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollPercent = window.scrollY / window.innerHeight;
    
    if (window.scrollY > 100) {
        navbar.style.background = `rgba(10, 14, 26, ${0.95 + scrollPercent * 0.05})`;
        navbar.style.boxShadow = '0 5px 20px rgba(139, 92, 246, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 26, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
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
document.querySelectorAll('.section').forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = `all 0.8s ease ${index * 0.2}s`;
    observer.observe(section);
});

// ===== SKILLS CARDS ANIMATION =====
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px) scale(0.9)';
    card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    skillObserver.observe(card);
});

// ===== PROJECT CARDS ANIMATION =====
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) rotateX(0)';
            }, index * 250);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(60px) rotateX(20deg)';
    card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    projectObserver.observe(card);
});

// ===== ENHANCED FORM INTERACTIONS =====
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    // Add floating label effect
    input.addEventListener('focus', function() {
        this.parentElement.querySelector('label').style.transform = 'translateY(-10px) scale(0.9)';
        this.parentElement.querySelector('label').style.color = '#8b5cf6';
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.querySelector('label').style.transform = 'translateY(0) scale(1)';
        }
    });
    
    // Real-time validation
    input.addEventListener('input', function() {
        if (this.type === 'email' && this.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(this.value)) {
                this.style.borderColor = '#10b981';
                this.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.3)';
            } else {
                this.style.borderColor = '#ef4444';
                this.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.3)';
            }
        }
        
        if (this.value.length > 0) {
            this.style.borderColor = '#10b981';
        }
    });
});

// ===== CURSOR TRAIL EFFECT =====
let mouseX = 0, mouseY = 0;
let trailElements = [];

function createTrail() {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, #8b5cf6, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.8;
        transition: all 0.3s ease;
    `;
    document.body.appendChild(trail);
    trailElements.push(trail);
    
    if (trailElements.length > 20) {
        document.body.removeChild(trailElements.shift());
    }
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Throttle trail creation
    if (Math.random() > 0.7) {
        createTrail();
    }
    
    trailElements.forEach((trail, index) => {
        const factor = (index + 1) / trailElements.length;
        trail.style.left = (mouseX - (index * 2)) + 'px';
        trail.style.top = (mouseY - (index * 2)) + 'px';
        trail.style.opacity = factor * 0.8;
        trail.style.transform = `scale(${factor})`;
    });
});

// ===== TYPING ANIMATION =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===== RIPPLE EFFECT FUNCTION =====
function addRippleEffect(element) {
    element.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// ===== DYNAMIC SKILL CARD INTERACTIONS =====
function initializeSkillCards() {
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(139, 92, 246, 0.15)';
            this.querySelector('i').style.transform = 'scale(1.2) rotate(10deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(26, 31, 46, 0.6)';
            this.querySelector('i').style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// ===== ENHANCED SCROLL EFFECTS =====
let ticking = false;

function updateScrollEffects() {
    const scrollTop = window.pageYOffset;
    
    // Parallax effect for hero
    const hero = document.querySelector('.hero');
    if (hero && scrollTop < window.innerHeight) {
        hero.style.transform = `translateY(${scrollTop * 0.5}px)`;
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

// ===== DYNAMIC THEME EFFECTS =====
function addDynamicEffects() {
    // Add hover effects to navigation items
    document.querySelectorAll('.nav-item a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add shimmer effect to hero button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.classList.add('shimmer');
            setTimeout(() => {
                ctaButton.classList.remove('shimmer');
            }, 2000);
        }, 5000);
    }
}

// ===== INTERSECTION OBSERVER FOR FADE IN EFFECTS =====
function initializeFadeInAnimations() {
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Apply fade-in to various elements
    document.querySelectorAll('.contact-item, .about-text p').forEach(element => {
        element.classList.add('fade-in');
        fadeInObserver.observe(element);
    });
}

// ===== PERFORMANCE OPTIMIZATION =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== LOADING SCREEN MANAGEMENT =====
function showLoadingState(element) {
    element.classList.add('loading');
}

function hideLoadingState(element) {
    element.classList.remove('loading');
}

// ===== FORM VALIDATION HELPERS =====
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(field, message) {
    field.style.borderColor = '#ef4444';
    field.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.3)';
    
    // Create error message if it doesn't exist
    let errorMsg = field.parentElement.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('span');
        errorMsg.className = 'error-message';
        errorMsg.style.cssText = `
            color: #ef4444;
            font-size: 0.9rem;
            margin-top: 0.5rem;
            display: block;
        `;
        field.parentElement.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
    
    // Clear error after 3 seconds
    setTimeout(() => {
        field.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        field.style.boxShadow = 'none';
        if (errorMsg) {
            errorMsg.remove();
        }
    }, 3000);
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
document.addEventListener('keydown', function(e) {
    // Enable keyboard navigation for hamburger menu
    if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement === hamburger) {
            e.preventDefault();
            hamburger.click();
        }
    }
    
    // ESC key to close mobile menu
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = 'none';
            span.style.opacity = '1';
        });
    }
});

// ===== SOCIAL LINKS ANIMATION =====
function initializeSocialLinks() {
    document.querySelectorAll('.social-links a').forEach((link, index) => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = `translateY(-5px) scale(1.2) rotate(${index * 45}deg)`;
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
}

// ===== RANDOM BACKGROUND ELEMENTS =====
function createFloatingElements() {
    const hero = document.querySelector('.hero');
    const elementCount = 5;
    
    for (let i = 0; i < elementCount; i++) {
        const element = document.createElement('div');
        element.style.cssText = `
            position: absolute;
            width: ${Math.random() * 100 + 50}px;
            height: ${Math.random() * 100 + 50}px;
            background: rgba(139, 92, 246, 0.05);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: floatRandom ${Math.random() * 10 + 10}s ease-in-out infinite;
            pointer-events: none;
        `;
        hero.appendChild(element);
    }
}

// ===== INITIALIZE EVERYTHING =====
window.addEventListener('load', () => {
    createParticles();
    createFloatingElements();
    initializeSkillCards();
    initializeFadeInAnimations();
    initializeSocialLinks();
    addDynamicEffects();
    
    // Add entrance animations
    const heroTitle = document.querySelector('.hero h1');
    const heroSubtitle = document.querySelector('.hero p');
    const ctaButton = document.querySelector('.cta-button');
    
    // Set initial states
    heroSubtitle.style.opacity = '0';
    heroSubtitle.style.transform = 'translateY(30px)';
    heroSubtitle.style.transition = 'all 0.8s ease';
    
    ctaButton.style.opacity = '0';
    ctaButton.style.transform = 'translateY(30px)';
    ctaButton.style.transition = 'all 0.8s ease';
    
    setTimeout(() => {
        typeWriter(heroTitle, "Hi, I'm SUMITH", 120);
    }, 500);
    
    setTimeout(() => {
        heroSubtitle.style.opacity = '1';
        heroSubtitle.style.transform = 'translateY(0)';
    }, 2500);
    
    setTimeout(() => {
        ctaButton.style.opacity = '1';
        ctaButton.style.transform = 'translateY(0)';
    }, 3000);
});

// Apply ripple effect to buttons and interactive elements
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.cta-button, .submit-btn, .skill-card').forEach(addRippleEffect);
    
    // Add dynamic CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes floatRandom {
            0%, 100% {
                transform: translate(0, 0) rotate(0deg);
            }
            33% {
                transform: translate(30px, -30px) rotate(120deg);
            }
            66% {
                transform: translate(-20px, 20px) rotate(240deg);
            }
        }
        
        .skill-card i {
            transition: all 0.3s ease;
        }
        
        .form-group label {
            transition: all 0.3s ease;
        }
        
        .hero p, .cta-button {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .shimmer {
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
            background-size: 200% 100%;
            animation: shimmer 2s infinite;
        }
        
        @keyframes shimmer {
            0% {
                background-position: -200% center;
            }
            100% {
                background-position: 200% center;
            }
        }
    `;
    document.head.appendChild(style);
    
    console.log('🚀 SUMITH Portfolio - Loaded with style! ✨');
});