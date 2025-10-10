// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Handle smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for any fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Theme toggle functionality
    const themeToggleButton = document.getElementById('theme-toggle');
    const themeToggleIcon = themeToggleButton ? themeToggleButton.querySelector('.theme-toggle__icon') : null;
    const themeToggleText = themeToggleButton ? themeToggleButton.querySelector('.theme-toggle__text') : null;
    const prefersDarkScheme = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        document.body.classList.toggle('dark-mode', isDark);

        if (themeToggleButton) {
            themeToggleButton.setAttribute('aria-pressed', String(isDark));
            themeToggleButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        }

        if (themeToggleIcon) {
            themeToggleIcon.textContent = isDark ? '🌞' : '🌙';
        }

        if (themeToggleText) {
            themeToggleText.textContent = isDark ? 'Light' : 'Dark';
        }
    }

    function getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch (error) {
            return null;
        }
    }

    let currentTheme = getStoredTheme() || (prefersDarkScheme && prefersDarkScheme.matches ? 'dark' : 'light');
    applyTheme(currentTheme);

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', function() {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(currentTheme);

            try {
                localStorage.setItem('theme', currentTheme);
            } catch (error) {
                // If localStorage is unavailable, silently ignore
            }
        });
    }

    if (prefersDarkScheme) {
        const handleSchemeChange = function(event) {
            const savedTheme = getStoredTheme();

            if (!savedTheme) {
                currentTheme = event.matches ? 'dark' : 'light';
                applyTheme(currentTheme);
            }
        };

        if (typeof prefersDarkScheme.addEventListener === 'function') {
            prefersDarkScheme.addEventListener('change', handleSchemeChange);
        } else if (typeof prefersDarkScheme.addListener === 'function') {
            prefersDarkScheme.addListener(handleSchemeChange);
        }
    }

    // Enhanced skill item interactions
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        // Add keyboard support
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        
        // Handle keyboard navigation
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Skills are now always visible, no need for special interaction
            }
        });
    });

    // Add intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add loading state management
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // Handle external link security
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        if (!link.hasAttribute('target')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });

    // Add focus management for better accessibility
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );

    // Handle focus trapping for modals (if any are added later)
    function trapFocus(element) {
        const focusableContent = element.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];

        element.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }

    // Add performance optimization for scroll events
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero');
        
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
        
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }

    // Only add scroll effects on desktop
    if (window.innerWidth > 767) {
        window.addEventListener('scroll', requestTick);
    }

    // Handle resize events
    window.addEventListener('resize', function() {
        // Remove scroll effects on mobile
        if (window.innerWidth <= 767) {
            window.removeEventListener('scroll', requestTick);
        } else {
            window.addEventListener('scroll', requestTick);
        }
    });

    // Add error handling for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn('Image failed to load:', this.src);
        });
    });

    // Add analytics tracking (placeholder for future implementation)
    function trackEvent(eventName, properties = {}) {
        // Placeholder for analytics tracking
        console.log('Event tracked:', eventName, properties);
    }

    // Track navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('navigation_click', {
                target: this.getAttribute('href'),
                text: this.textContent
            });
        });
    });

    // Track skill item interactions
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            trackEvent('skill_interaction', {
                skill: this.getAttribute('data-skill'),
                level: this.getAttribute('data-level')
            });
        });
    });

    // Add print styles support
    window.addEventListener('beforeprint', function() {
        document.body.classList.add('printing');
    });

    window.addEventListener('afterprint', function() {
        document.body.classList.remove('printing');
    });
});

// Add CSS for print styles
const printStyles = `
@media print {
    .hero-nav,
    .contact-row,
    .project-card:hover .project-overlay {
        display: none !important;
    }
    
    .hero {
        min-height: auto;
        page-break-inside: avoid;
    }
    
    .section-title {
        color: #000 !important;
    }
    
    .skill-item::after,
    .skill-item::before {
        display: none !important;
    }
}
`;

// Inject print styles
const styleSheet = document.createElement('style');
styleSheet.textContent = printStyles;
document.head.appendChild(styleSheet);
