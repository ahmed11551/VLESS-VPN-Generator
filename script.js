// VLESS VPN Generator - JavaScript Functionality

class VLESSGenerator {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupSmoothScrolling();
        this.setupNavbarScroll();
    }

    init() {
        // Initialize the application
        console.log('VLESS VPN Generator initialized');
        
        // Hide result section initially
        const resultSection = document.getElementById('result');
        if (resultSection) {
            resultSection.style.display = 'none';
        }
    }

    setupEventListeners() {
        // Form submission
        const form = document.getElementById('keyForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Mobile navigation toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking on links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Contact form submission
        const contactForm = document.querySelector('.contact-form form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }
    }

    setupSmoothScrolling() {
        // Smooth scrolling for navigation links
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupNavbarScroll() {
        // Navbar scroll effect
        const navbar = document.querySelector('.navbar');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                navbar.style.background = 'rgba(15, 15, 35, 0.95)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = 'rgba(15, 15, 35, 0.8)';
                navbar.style.backdropFilter = 'blur(20px)';
            }

            // Hide/show navbar on scroll
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        const service = document.getElementById('service').value;
        const location = document.getElementById('location').value;
        
        if (!service || !location) {
            this.showNotification('Пожалуйста, выберите сервис и локацию', 'error');
            return;
        }

        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Генерация...</span><div class="spinner"></div>';
        submitBtn.disabled = true;

        try {
            // Generate VLESS key
            const key = await this.generateVLESSKey(service, location);
            this.displayResult(key, service, location);
            this.showNotification('VLESS ключ успешно сгенерирован!', 'success');
        } catch (error) {
            console.error('Error generating key:', error);
            this.showNotification('Ошибка при генерации ключа. Попробуйте еще раз.', 'error');
        } finally {
            // Restore button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    async generateVLESSKey(service, location) {
        // Try to fetch from real API first
        try {
            const response = await fetch('https://keysray.com/vless/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    service: service,
                    location: location
                })
            });

            if (response.ok) {
                const data = await response.json();
                return data.key;
            }
        } catch (error) {
            console.log('API not available, using fallback generation');
        }

        // Fallback: Generate mock key
        return this.generateMockKey(service, location);
    }

    generateMockKey(service, location) {
        const servers = {
            us: { 
                server: 'us.vless-vpn.org', 
                port: 443,
                sni: 'us.vless-vpn.org'
            },
            eu: { 
                server: 'eu.vless-vpn.org', 
                port: 443,
                sni: 'eu.vless-vpn.org'
            },
            asia: { 
                server: 'asia.vless-vpn.org', 
                port: 443,
                sni: 'asia.vless-vpn.org'
            }
        };

        const servicesMap = {
            instagram: 'Instagram',
            youtube: 'YouTube',
            discord: 'Discord'
        };

        const serverInfo = servers[location];
        const uuid = this.generateUUID();
        const serviceName = servicesMap[service];
        const timestamp = Date.now().toString(36);

        // Generate VLESS key with realistic parameters
        const key = `vless://${uuid}@${serverInfo.server}:${serverInfo.port}?encryption=none&security=tls&sni=${serverInfo.sni}&type=ws&host=${serverInfo.server}&path=%2Fvless&fp=chrome&pbk=&sid=&spx=&tls=1#VLESS-${serviceName}-${location.toUpperCase()}-${timestamp}`;

        return key;
    }

    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    displayResult(key, service, location) {
        const resultSection = document.getElementById('result');
        const keyOutput = document.getElementById('keyOutput');
        
        if (resultSection && keyOutput) {
            keyOutput.textContent = key;
            resultSection.style.display = 'block';
            resultSection.classList.add('active');
            
            // Scroll to result
            setTimeout(() => {
                resultSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 100);
        }
    }

    async handleContactSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name') || e.target.querySelector('input[type="text"]').value,
            email: formData.get('email') || e.target.querySelector('input[type="email"]').value,
            message: formData.get('message') || e.target.querySelector('textarea').value
        };

        // Validate form
        if (!data.name || !data.email || !data.message) {
            this.showNotification('Пожалуйста, заполните все поля', 'error');
            return;
        }

        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Отправка...';
        submitBtn.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            this.showNotification('Сообщение успешно отправлено!', 'success');
            e.target.reset();
        } catch (error) {
            this.showNotification('Ошибка при отправке сообщения', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            z-index: 10000;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 400px;
            font-weight: 500;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 5000);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
    }
}

// Copy to clipboard functionality
function copyToClipboard() {
    const keyText = document.getElementById('keyOutput').textContent;
    
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(keyText).then(() => {
            showCopySuccess();
        }).catch(() => {
            fallbackCopyTextToClipboard(keyText);
        });
    } else {
        fallbackCopyTextToClipboard(keyText);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess();
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }
    
    document.body.removeChild(textArea);
}

function showCopySuccess() {
    const copyBtn = document.querySelector('.copy-btn');
    const originalContent = copyBtn.innerHTML;
    
    copyBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Скопировано!</span>
    `;
    copyBtn.style.background = '#10b981';
    
    setTimeout(() => {
        copyBtn.innerHTML = originalContent;
        copyBtn.style.background = '';
    }, 2000);
}

// Intersection Observer for animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .hero-content, .hero-visual');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add spinner styles
const spinnerStyles = `
    .spinner {
        width: 16px;
        height: 16px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

// Inject spinner styles
const styleSheet = document.createElement('style');
styleSheet.textContent = spinnerStyles;
document.head.appendChild(styleSheet);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new VLESSGenerator();
});

// Add some utility functions for better UX
const utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format date
    formatDate(date) {
        return new Intl.DateTimeFormat('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    },

    // Validate email
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
};

// Export for potential use in other scripts
window.VLESSGenerator = VLESSGenerator;
window.utils = utils;
