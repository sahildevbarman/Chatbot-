// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('IPS Academy website loading...');
    initializeScrollProgress();
    initializeAnimations();
    initializeScrollHeaderBehavior();
    initializeChatbot();
    initializeCardEffects();
    initializeSmoothScroll();
    enhanceAccessibility();
    console.log('All systems initialized successfully!');
});

// Initialize smooth scroll-to-hide header behavior
function initializeScrollHeaderBehavior() {
    let lastScrollTop = 0;
    let ticking = false;
    const header = document.getElementById('header');
    const scrollThreshold = 100;
    
    if (!header) {
        console.error('Header element not found');
        return;
    }
    
    function updateHeaderVisibility() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Skip if scroll difference is too small
        if (Math.abs(lastScrollTop - scrollTop) <= 2) {
            ticking = false;
            return;
        }
        
        if (scrollTop <= scrollThreshold) {
            // At top of page - always show header
            header.classList.remove('header-hidden');
        } else if (scrollTop > lastScrollTop && scrollTop > scrollThreshold) {
            // Scrolling down & past threshold - hide header
            header.classList.add('header-hidden');
        } else if (scrollTop < lastScrollTop) {
            // Scrolling up - show header
            header.classList.remove('header-hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        ticking = false;
    }
    
    function requestHeaderUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateHeaderVisibility);
            ticking = true;
        }
    }
    
    // Use passive event listener for better performance
    window.addEventListener('scroll', requestHeaderUpdate, { passive: true });
    
    console.log('Smooth scroll header behavior initialized');
}

// Initialize intersection observer for animations
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up');
    console.log(`Found ${animatedElements.length} animated elements`);
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                console.log('Element animated:', entry.target.className);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach((element, index) => {
        observer.observe(element);
        // Add progressive delay for staggered animation
        element.style.transitionDelay = `${index * 0.05}s`;
    });
    
    // Animate elements already in viewport on page load
    setTimeout(() => {
        animatedElements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
                element.classList.add('visible');
            }
        });
    }, 200);
}

// Initialize professional chatbot system
function initializeChatbot() {
    const chatLauncher = document.getElementById('chatLauncher');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    
    if (!chatLauncher || !chatWindow || !chatClose) {
        console.error('Chat elements not found');
        return;
    }
    
    // Open chat window
    chatLauncher.addEventListener('click', function() {
        chatWindow.classList.add('active');
        chatLauncher.style.display = 'none';
        
        // Hide header on mobile when chat opens
        if (window.innerWidth <= 768) {
            const header = document.getElementById('header');
            header?.classList.add('header-hidden');
        }
        
        // Add interaction effect
        createRippleEffect();
        console.log('Chatbot opened');
    });
    
    // Close chat window
    chatClose.addEventListener('click', function() {
        chatWindow.classList.remove('active');
        chatLauncher.style.display = 'flex';
        
        // Show header when chat closes
        const header = document.getElementById('header');
        if (window.pageYOffset <= 100) {
            header?.classList.remove('header-hidden');
        }
        
        console.log('Chatbot closed');
    });
    
    // Close chat with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && chatWindow.classList.contains('active')) {
            chatClose.click();
        }
    });
    
    console.log('Professional chatbot system initialized');
}

// Create ripple effect for interactions
function createRippleEffect() {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        width: 70px;
        height: 70px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, transparent 70%);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
        z-index: 998;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (document.body.contains(ripple)) {
            document.body.removeChild(ripple);
        }
    }, 600);
}

// Smooth scroll for navigation links
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add click animation
            link.style.transform = 'scale(0.95)';
            setTimeout(() => {
                link.style.transform = '';
            }, 150);
            
            // Smooth scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            console.log(`Navigation clicked: ${link.textContent.trim()}`);
        });
    });
}

// Initialize enhanced card hover effects
function initializeCardEffects() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
        // Add staggered entrance delay
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Enhanced hover effects with 3D transform
        card.addEventListener('mouseenter', (e) => {
            card.style.transform = 'translateY(-15px) scale(1.03)';
            card.style.boxShadow = '0 25px 50px rgba(30, 58, 138, 0.2)';
            
            // Animate icon with rotation
            const icon = card.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
            
            // Color transition for title
            const title = card.querySelector('.card-title');
            if (title) {
                title.style.color = '#f59e0b';
            }
        });
        
        card.addEventListener('mouseleave', (e) => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
            
            // Reset icon
            const icon = card.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = '';
            }
            
            // Reset title color
            const title = card.querySelector('.card-title');
            if (title) {
                title.style.color = '#1e3a8a';
            }
        });
        
        // Add click interaction with bounce effect
        card.addEventListener('click', (e) => {
            card.style.transform = 'translateY(-10px) scale(1.01)';
            
            // Create pulse effect
            const pulse = document.createElement('div');
            pulse.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, transparent 70%);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: cardPulse 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            card.style.position = 'relative';
            card.appendChild(pulse);
            
            setTimeout(() => {
                if (card.contains(pulse)) {
                    card.removeChild(pulse);
                }
                card.style.transform = 'translateY(-15px) scale(1.03)';
            }, 300);
            
            console.log(`Card clicked: ${card.querySelector('.card-title')?.textContent}`);
        });
        
        // Add keyboard navigation support
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('focus', () => {
            card.style.outline = '3px solid #f59e0b';
            card.style.outlineOffset = '4px';
            card.style.transform = 'translateY(-5px) scale(1.01)';
        });
        
        card.addEventListener('blur', () => {
            card.style.outline = '';
            card.style.outlineOffset = '';
            card.style.transform = '';
        });
        
        // Enter key activation
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });
}

// Add scroll progress indicator
function initializeScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    let ticking = false;
    
    function updateScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = Math.min((winScroll / height) * 100, 100);
        progressBar.style.width = scrolled + '%';
        ticking = false;
    }
    
    function requestProgressUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateScrollProgress);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestProgressUpdate, { passive: true });
    
    // Initial update
    updateScrollProgress();
    console.log('Scroll progress indicator initialized');
}

// Add accessibility enhancements
function enhanceAccessibility() {
    // Add skip navigation link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 8px;
        background: #1e3a8a;
        color: white;
        padding: 8px 12px;
        text-decoration: none;
        border-radius: 4px;
        font-weight: 600;
        transition: top 0.3s ease;
        z-index: 10000;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '8px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main id to main element
    const main = document.querySelector('.main');
    if (main) {
        main.id = 'main';
        main.setAttribute('role', 'main');
    }
    
    // Enhance focus indicators
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            if (!element.style.outline) {
                element.style.outline = '2px solid #f59e0b';
                element.style.outlineOffset = '2px';
            }
        });
    });
    
    // Add proper ARIA labels
    const header = document.querySelector('.header');
    if (header) {
        header.setAttribute('role', 'banner');
    }
    
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.setAttribute('role', 'navigation');
        nav.setAttribute('aria-label', 'Main navigation');
    }
    
    const footer = document.querySelector('.footer');
    if (footer) {
        footer.setAttribute('role', 'contentinfo');
    }
    
    console.log('Accessibility enhancements applied');
}

// Handle window resize for responsive behavior
function handleResize() {
    const chatLauncher = document.getElementById('chatLauncher');
    const chatWindow = document.getElementById('chatWindow');
    
    // Adjust chat positioning on resize
    if (window.innerWidth <= 480) {
        if (chatLauncher) {
            chatLauncher.style.width = '55px';
            chatLauncher.style.height = '55px';
            chatLauncher.style.bottom = '16px';
            chatLauncher.style.right = '16px';
        }
        if (chatWindow) {
            chatWindow.style.bottom = '16px';
            chatWindow.style.right = '16px';
            chatWindow.style.left = '16px';
            chatWindow.style.width = 'auto';
            chatWindow.style.height = '450px';
        }
    } else if (window.innerWidth <= 768) {
        if (chatLauncher) {
            chatLauncher.style.width = '60px';
            chatLauncher.style.height = '60px';
            chatLauncher.style.bottom = '20px';
            chatLauncher.style.right = '20px';
        }
        if (chatWindow) {
            chatWindow.style.bottom = '20px';
            chatWindow.style.right = '20px';
            chatWindow.style.left = 'auto';
            chatWindow.style.width = '350px';
            chatWindow.style.height = '480px';
        }
    } else {
        if (chatLauncher) {
            chatLauncher.style.width = '70px';
            chatLauncher.style.height = '70px';
            chatLauncher.style.bottom = '24px';
            chatLauncher.style.right = '24px';
        }
        if (chatWindow) {
            chatWindow.style.bottom = '24px';
            chatWindow.style.right = '24px';
            chatWindow.style.left = 'auto';
            chatWindow.style.width = '380px';
            chatWindow.style.height = '520px';
        }
    }
    
    // Refresh animations for visible elements
    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            element.classList.add('visible');
        }
    });
    
    console.log('Responsive adjustments applied');
}

// Keyboard navigation enhancements
document.addEventListener('keydown', (e) => {
    // Close chat with Escape key
    if (e.key === 'Escape') {
        const chatWindow = document.getElementById('chatWindow');
        const chatClose = document.getElementById('chatClose');
        if (chatWindow?.classList.contains('active') && chatClose) {
            chatClose.click();
        }
    }
    
    // Arrow key navigation for cards
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const cards = Array.from(document.querySelectorAll('.card'));
        const focused = document.activeElement;
        const currentIndex = cards.indexOf(focused);
        
        if (currentIndex !== -1) {
            e.preventDefault();
            let nextIndex;
            if (e.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % cards.length;
            } else {
                nextIndex = (currentIndex - 1 + cards.length) % cards.length;
            }
            cards[nextIndex].focus();
        }
    }
    
    // Home/End navigation
    if (e.key === 'Home' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    if (e.key === 'End' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// Performance optimization: Debounce function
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

// Add event listeners
window.addEventListener('resize', debounce(handleResize, 250), { passive: true });

// Add CSS animations dynamically
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes cardPulse {
        0% {
            width: 0;
            height: 0;
            opacity: 0.6;
        }
        50% {
            width: 100px;
            height: 100px;
            opacity: 0.3;
        }
        100% {
            width: 200px;
            height: 200px;
            opacity: 0;
        }
    }
    
    /* Smooth header transition */
    .header {
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .header.header-hidden {
        transform: translateY(-100%);
    }
`;
document.head.appendChild(dynamicStyles);

// Initialize everything when page is fully loaded
window.addEventListener('load', () => {
    console.log('IPS Academy website fully loaded and ready!');
    
    // Final animation trigger for any remaining elements
    setTimeout(() => {
        const animatedElements = document.querySelectorAll('.fade-in-up:not(.visible)');
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.9) {
                element.classList.add('visible');
            }
        });
    }, 300);
    
    // Initialize resize handler
    handleResize();
});

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeScrollHeaderBehavior,
        initializeAnimations,
        initializeChatbot,
        initializeCardEffects,
        initializeScrollProgress,
        enhanceAccessibility
    };
}

console.log('IPS Academy App.js loaded successfully!');