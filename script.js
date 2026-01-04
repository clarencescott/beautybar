// ===================================
// BeautyBar - Optimized JavaScript
// Professional & Whimsical Interactions
// ===================================

// Performance optimizations
const debounce = (func, wait = 20) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ============= MOBILE NAVIGATION =============
const initMobileNav = () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navToggle || !navMenu) return;
    
    // Toggle mobile menu
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
};

// ============= NAVBAR SCROLL EFFECT =============
const initNavbarScroll = () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    const handleScroll = debounce(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
};

// ============= SMOOTH SCROLL WITH OFFSET =============
const initSmoothScroll = () => {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
};

// ============= ACTIVE NAVIGATION HIGHLIGHT =============
const initActiveNav = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const highlightNav = debounce(() => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, 10);
    
    window.addEventListener('scroll', highlightNav);
};

// ============= FORM HANDLING =============
const initFormHandling = () => {
    const form = document.getElementById('appointmentForm');
    if (!form) return;
    
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!validateForm(formData)) return;
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        
        // In a real application, you would send this data to a server
        console.log('Appointment booked:', formData);
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateInput(input);
            }
        });
    });
};

// Form validation helper
const validateForm = (data) => {
    let isValid = true;
    
    if (!data.name || data.name.length < 2) {
        showError('name', 'Please enter a valid name');
        isValid = false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!data.phone || !isValidPhone(data.phone)) {
        showError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    if (!data.service) {
        showError('service', 'Please select a service');
        isValid = false;
    }
    
    if (!data.date) {
        showError('date', 'Please select a date');
        isValid = false;
    }
    
    if (!data.time) {
        showError('time', 'Please select a time');
        isValid = false;
    }
    
    return isValid;
};

// Validate individual input
const validateInput = (input) => {
    const value = input.value.trim();
    let isValid = true;
    
    switch (input.id) {
        case 'name':
            isValid = value.length >= 2;
            break;
        case 'email':
            isValid = isValidEmail(value);
            break;
        case 'phone':
            isValid = isValidPhone(value);
            break;
        case 'service':
        case 'date':
        case 'time':
            isValid = value !== '';
            break;
    }
    
    if (!isValid) {
        input.classList.add('error');
    } else {
        input.classList.remove('error');
    }
    
    return isValid;
};

// Email validation
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Phone validation
const isValidPhone = (phone) => {
    return /^[\d\s\-\+\(\)]{10,}$/.test(phone);
};

// Show error message
const showError = (fieldId, message) => {
    const input = document.getElementById(fieldId);
    if (!input) return;
    
    input.classList.add('error');
    
    // Remove existing error message
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ff1493;
        font-size: 0.875rem;
        margin-top: 0.5rem;
        animation: fadeIn 0.3s ease;
    `;
    input.parentElement.appendChild(errorDiv);
    
    // Focus on first error
    input.focus();
};

// Show success message
const showSuccessMessage = () => {
    // Create success modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        max-width: 500px;
        margin: 1rem;
        animation: scaleIn 0.3s ease;
    `;
    
    content.innerHTML = `
        <div style="font-size: 4rem; color: #ff1493; margin-bottom: 1rem;">✓</div>
        <h2 style="font-family: 'Cormorant Garamond', serif; color: #1a1a1a; margin-bottom: 1rem;">Appointment Booked!</h2>
        <p style="color: #666; margin-bottom: 2rem;">Thank you for choosing BeautyBar. We'll contact you shortly to confirm your appointment.</p>
        <button id="closeModal" style="
            padding: 1rem 2.5rem;
            background: linear-gradient(135deg, #ff1493, #ff69b4);
            color: white;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: transform 0.3s ease;
        ">Close</button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Close modal
    const closeBtn = document.getElementById('closeModal');
    closeBtn.addEventListener('click', () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.05)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
    });
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => modal.remove(), 300);
        }
    });
};

// ============= INTERSECTION OBSERVER FOR ANIMATIONS =============
const initScrollAnimations = () => {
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
    
    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .stat-item');
    animateElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
};

// ============= TESTIMONIAL SLIDER INTERACTION =============
const initTestimonialSlider = () => {
    const track = document.querySelector('.testimonial-track');
    if (!track) return;
    
    // Clone cards for infinite scroll
    const cards = Array.from(track.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });
    
    // Pause on hover
    track.addEventListener('mouseenter', () => {
        track.style.animationPlayState = 'paused';
    });
    
    track.addEventListener('mouseleave', () => {
        track.style.animationPlayState = 'running';
    });
};

// ============= GALLERY LIGHTBOX =============
const initGalleryLightbox = () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                cursor: pointer;
                animation: fadeIn 0.3s ease;
            `;
            
            const content = item.querySelector('.placeholder-image').cloneNode(true);
            content.style.cssText = `
                max-width: 90%;
                max-height: 90vh;
                border-radius: 20px;
                animation: scaleIn 0.3s ease;
            `;
            
            lightbox.appendChild(content);
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Close lightbox
            lightbox.addEventListener('click', () => {
                lightbox.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }, 300);
            });
            
            // Close on ESC key
            const handleEscape = (e) => {
                if (e.key === 'Escape') {
                    lightbox.click();
                    document.removeEventListener('keydown', handleEscape);
                }
            };
            document.addEventListener('keydown', handleEscape);
        });
    });
};

// ============= NEWSLETTER FORM =============
const initNewsletterForm = () => {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const email = input.value.trim();
        
        if (!isValidEmail(email)) {
            showNewsletterMessage('Please enter a valid email address', false);
            return;
        }
        
        // Show success message
        showNewsletterMessage('Thank you for subscribing!', true);
        input.value = '';
        
        // In a real application, send to server
        console.log('Newsletter subscription:', email);
    });
};

// Show newsletter message
const showNewsletterMessage = (message, isSuccess) => {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    // Remove existing message
    const existingMessage = form.parentElement.querySelector('.newsletter-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message
    const messageDiv = document.createElement('div');
    messageDiv.className = 'newsletter-message';
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        color: ${isSuccess ? '#4CAF50' : '#ff1493'};
        font-size: 0.875rem;
        margin-top: 0.5rem;
        animation: fadeIn 0.3s ease;
    `;
    
    form.parentElement.appendChild(messageDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
};

// ============= ADD ANIMATION KEYFRAMES =============
const addAnimationStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        @keyframes scaleIn {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        .error {
            border-color: #ff1493 !important;
            animation: shake 0.3s ease;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    document.head.appendChild(style);
};

// ============= PERFORMANCE: LAZY LOAD IMAGES =============
const initLazyLoading = () => {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => imageObserver.observe(img));
    }
};

// ============= ACCESSIBILITY: KEYBOARD NAVIGATION =============
const initKeyboardNavigation = () => {
    // Trap focus in mobile menu when open
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    
    if (!navMenu || !navToggle) return;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navToggle.click();
            navToggle.focus();
        }
    });
};

// ============= PERFORMANCE: Preload Critical Resources =============
const preloadResources = () => {
    // Preload fonts
    const fontPreload = document.createElement('link');
    fontPreload.rel = 'preload';
    fontPreload.as = 'font';
    fontPreload.type = 'font/woff2';
    fontPreload.crossOrigin = 'anonymous';
    
    // Add to head
    document.head.appendChild(fontPreload);
};

// ============= INITIALIZE ALL FUNCTIONS =============
const init = () => {
    // Add animation styles first
    addAnimationStyles();
    
    // Initialize core features
    initMobileNav();
    initNavbarScroll();
    initSmoothScroll();
    initActiveNav();
    initFormHandling();
    initScrollAnimations();
    initTestimonialSlider();
    initGalleryLightbox();
    initNewsletterForm();
    initLazyLoading();
    initKeyboardNavigation();
    
    // Performance optimizations
    preloadResources();
    
    // Log initialization
    console.log('✨ BeautyBar website initialized successfully!');
};

// ============= DOM READY =============
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============= EXPORT FOR TESTING =============
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        debounce,
        isValidEmail,
        isValidPhone,
        validateForm
    };
}
