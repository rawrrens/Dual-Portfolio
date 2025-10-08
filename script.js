// DOM Elements
const portfolioContents = document.querySelectorAll('.portfolio-content');
const navLogo = document.getElementById('nav-logo');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const dropdownBtn = document.getElementById('user-dropdown-btn');
const dropdownMenu = document.getElementById('user-dropdown-menu');
const dropdownItems = document.querySelectorAll('.dropdown-item');
const currentUserSpan = document.querySelector('.current-user');
const dropdownIcon = document.querySelector('.dropdown-icon');

// User data
const userData = {
    lawrence: {
        logo: 'renxx.ce',
        displayName: 'renxx.ce',
        title: 'Digital Artist'
    },
    carl: {
        logo: 'carl.jowen',
        displayName: 'carl.jowen',
        title: 'IT Student'
    }
};

// Theme management
let currentTheme = localStorage.getItem('theme') || 'dark';
let currentUser = 'lawrence'; // Always start with Lawrence (renxx.ce)

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Set Lawrence as default on page load
    localStorage.setItem('currentUser', 'lawrence');
    
    initializePageLoader();
    initializeTheme();
    initializePortfolio();
    setupEventListeners();
    setupScrollEffects();
    setupAnimations();
    initializeInteractions();
    initScrollProgress();
    initScrollReveal();
});

// ========== PAGE LOADER ==========
function initializePageLoader() {
    const pageLoader = document.getElementById('page-loader');
    const loaderPercentage = document.getElementById('loader-percentage');
    const particlesContainer = document.getElementById('loader-particles');
    
    // Prevent scrolling while loading
    document.body.classList.add('loading');
    
    // Create particles
    createParticles(particlesContainer);
    
    let progress = 0;
    let isPaused = false;
    const duration = 6000; // 6 seconds
    const interval = 20; // Update every 20ms
    const increment = (100 / duration) * interval;
    
    const progressInterval = setInterval(() => {
        if (isPaused) return;
        
        progress += increment;
        
        // Pause at 50%
        if (progress >= 50 && progress < 50 + increment && !isPaused) {
            isPaused = true;
            progress = 50;
            if (loaderPercentage) {
                loaderPercentage.textContent = '50%';
            }
            
            // Resume after 800ms pause
            setTimeout(() => {
                isPaused = false;
            }, 800);
            return;
        }
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Update percentage one last time
            if (loaderPercentage) {
                loaderPercentage.textContent = '100%';
            }
            
            // Fade out loader after a brief delay
            setTimeout(() => {
                pageLoader.classList.add('fade-out');
                
                // Remove loading class and loader element after animation
                setTimeout(() => {
                    document.body.classList.remove('loading');
                    if (pageLoader && pageLoader.parentNode) {
                        pageLoader.remove();
                    }
                }, 600);
            }, 300);
        } else {
            // Update percentage display
            if (loaderPercentage) {
                loaderPercentage.textContent = Math.floor(progress) + '%';
            }
        }
    }, interval);
    
    // Fallback: Force hide loader after 8 seconds
    setTimeout(() => {
        if (pageLoader && !pageLoader.classList.contains('fade-out')) {
            pageLoader.classList.add('fade-out');
            document.body.classList.remove('loading');
            setTimeout(() => {
                if (pageLoader && pageLoader.parentNode) {
                    pageLoader.remove();
                }
            }, 600);
        }
    }, 8000);
}

// ========== PARTICLE EFFECTS ==========
function createParticles(container) {
    if (!container) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random starting position
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        
        // Random drift amount
        const drift = (Math.random() - 0.5) * 200;
        
        // Random animation duration
        const duration = 3 + Math.random() * 4;
        
        // Random delay
        const delay = Math.random() * 2;
        
        // Random size variation
        const size = 2 + Math.random() * 3;
        
        particle.style.left = `${startX}%`;
        particle.style.top = `${startY}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.setProperty('--drift', `${drift}px`);
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
    }
}

// Initialize theme
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

// Update theme icon
function updateThemeIcon() {
    if (themeIcon) {
        if (currentTheme === 'dark') {
            themeIcon.className = 'fas fa-moon';
        } else {
            themeIcon.className = 'fas fa-sun';
        }
    }
}

// Initialize portfolio
function initializePortfolio() {
    switchUser(currentUser);
    updateDropdownSelection(currentUser);
    setActiveNavLink('home');
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            currentTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            updateThemeIcon();
        });
    }
    
    // User dropdown toggle
    if (dropdownBtn) {
        dropdownBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const isOpen = dropdownMenu.classList.contains('show');
            
            if (isOpen) {
                closeDropdown();
            } else {
                openDropdown();
            }
        });
    }
    
    // User dropdown items
    dropdownItems.forEach(item => {
        item.addEventListener('click', function() {
            const user = this.dataset.user;
            if (user !== currentUser) {
                switchUser(user);
                updateDropdownSelection(user);
                closeDropdown();
            } else {
                closeDropdown();
            }
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (dropdownBtn && dropdownMenu && !dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
            closeDropdown();
        }
    });
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href').substring(1);
            
            // Close mobile menu
            if (hamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
            
            // Scroll to section
            scrollToSection(target);
            
            // Update active nav link
            setActiveNavLink(target);
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (hamburger && navMenu && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // CTA Button interactions
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Get the target section from href
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = href.substring(1);
                scrollToSection(target);
            }
        });
    });
}

// Dropdown functions
function openDropdown() {
    if (dropdownMenu) {
        dropdownMenu.classList.add('show');
        dropdownBtn.classList.add('active');
    }
}

function closeDropdown() {
    if (dropdownMenu) {
        dropdownMenu.classList.remove('show');
        dropdownBtn.classList.remove('active');
    }
}

function updateDropdownSelection(user) {
    // Update dropdown items
    dropdownItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.user === user) {
            item.classList.add('active');
        }
    });
    
    // Update current user display
    if (currentUserSpan) {
        currentUserSpan.textContent = userData[user].displayName;
    }
}

// Switch user portfolio
function switchUser(user) {
    currentUser = user;
    localStorage.setItem('currentUser', user);
    
    // Add switching class for smooth transition
    document.body.classList.add('portfolio-switching');
    
    setTimeout(() => {
        // Hide all portfolios
        portfolioContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Show selected portfolio
        const targetPortfolio = document.getElementById(`${user}-portfolio`);
        if (targetPortfolio) {
            targetPortfolio.classList.add('active');
        }
        
        // Update navigation logo
        if (navLogo && userData[user]) {
            navLogo.textContent = userData[user].logo;
        }
        
        // Reset scroll position
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveNavLink('home');
        
        // Remove switching class
        setTimeout(() => {
            document.body.classList.remove('portfolio-switching');
        }, 400);
    }, 300);
}

// Scroll to section
function scrollToSection(sectionId) {
    const activePortfolio = document.querySelector('.portfolio-content.active');
    const targetSection = activePortfolio ? activePortfolio.querySelector(`#${sectionId}`) : document.getElementById(sectionId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Set active navigation link
function setActiveNavLink(activeId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
        }
    });
}

// Setup scroll effects
function setupScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const navbar = document.querySelector('.navbar');
        
        // Add scrolled class for enhanced visibility
        if (scrolled > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavOnScroll();
        
        ticking = false;
    }
    
    function requestScrollUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestScrollUpdate);
}

// Update active nav link based on scroll position
function updateActiveNavOnScroll() {
    const activePortfolio = document.querySelector('.portfolio-content.active');
    if (!activePortfolio) return;
    
    const sections = activePortfolio.querySelectorAll('section');
    const scrollPos = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            setActiveNavLink(sectionId);
        }
    });
}

// Setup animations
function setupAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .contact-item, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize interactions
function initializeInteractions() {
    // Enhanced hover effects for cards
    const cards = document.querySelectorAll('.skill-card, .project-card, .contact-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Logo animation interaction
    const logoShapes = document.querySelectorAll('.logo-shape');
    logoShapes.forEach(logoShape => {
        logoShape.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        
        logoShape.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
    });
    
    // Contact item click handlers
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        const link = item.querySelector('a');
        if (link) {
            item.addEventListener('click', function() {
                link.click();
            });
        }
    });
    
    // Set initial active nav link
    setActiveNavLink('home');
}

// Enhanced keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
    
    // Arrow key navigation for sections
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        const sections = ['home', 'about', 'skills', 'projects', 'contact'];
        const currentActive = document.querySelector('.nav-link.active');
        if (currentActive) {
            const currentHref = currentActive.getAttribute('href').substring(1);
            const currentIndex = sections.indexOf(currentHref);
            const nextIndex = (currentIndex + 1) % sections.length;
            scrollToSection(sections[nextIndex]);
        }
    }
    
    if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        const sections = ['home', 'about', 'skills', 'projects', 'contact'];
        const currentActive = document.querySelector('.nav-link.active');
        if (currentActive) {
            const currentHref = currentActive.getAttribute('href').substring(1);
            const currentIndex = sections.indexOf(currentHref);
            const prevIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1;
            scrollToSection(sections[prevIndex]);
        }
    }
});

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll-heavy functions
const debouncedScrollHandler = debounce(updateActiveNavOnScroll, 10);
window.addEventListener('scroll', debouncedScrollHandler);

// Enhanced keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key closes dropdown
    if (e.key === 'Escape') {
        closeDropdown();
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Theme transition optimization
document.documentElement.style.setProperty('transition', 'all 0.3s ease');

// ========== SCROLL PROGRESS INDICATOR ==========
function initScrollProgress() {
    // Create scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.prepend(progressBar);
    
    // Update progress on scroll
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ========== SCROLL REVEAL ANIMATIONS ==========
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.skill-card, .contact-item, .about-text p, .hero-text, .hero-visual');
    
    const revealOnScroll = () => {
        revealElements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                // Add staggered delay for cards
                setTimeout(() => {
                    element.classList.add('reveal');
                    setTimeout(() => {
                        element.classList.add('active');
                    }, 50);
                }, index * 100);
            }
        });
    };
    
    // Initial check
    revealOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', debounce(revealOnScroll, 50));
}


// ========== SMOOTH ANCHOR SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========== ENHANCED SCROLL TO TOP ==========
let scrollTopBtn;

function createScrollTopButton() {
    scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollTopBtn);
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', debounce(() => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }, 100));
}

// Initialize scroll to top button
setTimeout(createScrollTopButton, 1000);

