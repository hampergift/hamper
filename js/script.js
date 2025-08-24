// Additional JavaScript functionality and utilities
(function() {
    'use strict';
    
    // Utility functions
    const utils = {
        // Debounce function for performance optimization
        debounce: function(func, delay) {
            let timeoutId;
            return function(...args) {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => func.apply(this, args), delay);
            };
        },
        
        // Throttle function for scroll events
        throttle: function(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },
        
        // Animate number counting
        animateNumber: function(element, start, end, duration) {
            const startTime = performance.now();
            const difference = end - start;
            
            function updateNumber(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const current = start + (difference * progress);
                
                element.textContent = Math.floor(current);
                
                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                }
            }
            
            requestAnimationFrame(updateNumber);
        },
        
        // Check if element is in viewport
        isInViewport: function(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
    };
    
    // Intersection Observer for animations
    const observeElements = function() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe elements with animation classes
        document.querySelectorAll('.feature-card, .product-card, .section-header').forEach(el => {
            observer.observe(el);
        });
    };
    
    // Loading animation
    const showLoadingSpinner = function(element) {
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        spinner.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        spinner.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            font-size: 2rem;
            color: #d2691e;
        `;
        element.appendChild(spinner);
        return spinner;
    };
    
    // Remove loading spinner
    const hideLoadingSpinner = function(spinner) {
        if (spinner && spinner.parentNode) {
            spinner.parentNode.removeChild(spinner);
        }
    };
    
    // Form validation utilities
    const formValidation = {
        email: function(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        },
        
        phone: function(phone) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            return phoneRegex.test(phone.replace(/\s/g, ''));
        },
        
        required: function(value) {
            return value.trim().length > 0;
        }
    };
    
    // Enhanced newsletter form with validation
    const enhanceNewsletterForm = function() {
        const form = document.getElementById('newsletter-form');
        if (!form) return;
        
        const emailInput = form.querySelector('input[type="email"]');
        const submitButton = form.querySelector('button[type="submit"]');
        
        if (emailInput && submitButton) {
            emailInput.addEventListener('input', utils.debounce(function() {
                const isValid = formValidation.email(this.value);
                this.style.borderColor = isValid ? '#10b981' : '#ef4444';
                submitButton.disabled = !isValid;
                submitButton.style.opacity = isValid ? '1' : '0.6';
            }, 300));
        }
    };
    
    // Scroll to top functionality
    const addScrollToTop = function() {
        const scrollButton = document.createElement('button');
        scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollButton.className = 'scroll-to-top';
        scrollButton.setAttribute('aria-label', 'Scroll to top');
        
        scrollButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #d2691e;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
        `;
        
        document.body.appendChild(scrollButton);
        
        // Show/hide scroll button based on scroll position
        const toggleScrollButton = utils.throttle(function() {
            if (window.scrollY > 300) {
                scrollButton.style.opacity = '1';
                scrollButton.style.visibility = 'visible';
            } else {
                scrollButton.style.opacity = '0';
                scrollButton.style.visibility = 'hidden';
            }
        }, 100);
        
        window.addEventListener('scroll', toggleScrollButton);
        
        // Scroll to top when clicked
        scrollButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    };
    
    // Lazy loading for images
    const lazyLoadImages = function() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    };
    
    // Initialize all enhancements
    document.addEventListener('DOMContentLoaded', function() {
        observeElements();
        enhanceNewsletterForm();
        addScrollToTop();
        lazyLoadImages();
    });
    
    // Expose utilities globally
    window.basketsUtils = utils;
    window.showLoadingSpinner = showLoadingSpinner;
    window.hideLoadingSpinner = hideLoadingSpinner;
    window.formValidation = formValidation;
    
})();