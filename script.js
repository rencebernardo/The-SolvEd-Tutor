// ========================================
// DOM ELEMENTS
// ========================================

const hamburgerMenu = document.getElementById('hamburgerMenu');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const sidebarSearch = document.getElementById('sidebarSearch');
const body = document.body;

// ========================================
// SIDEBAR FUNCTIONALITY
// ========================================

function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    hamburgerMenu.classList.toggle('active');
}

function closeSidebarMenu() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    hamburgerMenu.classList.remove('active');
}

hamburgerMenu.addEventListener('click', toggleSidebar);
closeSidebar.addEventListener('click', closeSidebarMenu);
sidebarOverlay.addEventListener('click', closeSidebarMenu);

// Close sidebar when clicking on a link
const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
sidebarLinks.forEach(link => {
    link.addEventListener('click', closeSidebarMenu);
});

// ========================================
// SUBMENU FUNCTIONALITY
// ========================================

const menuCategories = document.querySelectorAll('.menu-category > span');

menuCategories.forEach(category => {
    category.addEventListener('click', function(e) {
        e.preventDefault();
        const submenu = this.nextElementSibling;
        submenu.classList.toggle('active');
        
        // Close other submenus
        menuCategories.forEach(otherCategory => {
            if (otherCategory !== this) {
                otherCategory.nextElementSibling.classList.remove('active');
            }
        });
    });
});

// ========================================
// SIDEBAR SEARCH FUNCTIONALITY
// ========================================

sidebarSearch.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const menuItems = document.querySelectorAll('.menu-item, .menu-category');
    
    menuItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            item.style.display = 'block';
            // Also show parent category
            if (item.parentElement.classList.contains('submenu')) {
                item.parentElement.classList.add('active');
                item.parentElement.previousElementSibling.style.display = 'flex';
            }
        } else {
            item.style.display = 'none';
        }
    });

    // Clear search button functionality
    if (searchTerm === '') {
        menuItems.forEach(item => {
            item.style.display = '';
            const submenu = item.nextElementSibling;
            if (submenu && submenu.classList.contains('submenu')) {
                submenu.classList.remove('active');
            }
        });
    }
});

// ========================================
// DARK MODE FUNCTIONALITY
// ========================================

const THEME_KEY = 'theme-preference';

function getPreferredTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) {
        return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem(THEME_KEY, 'dark');
    } else {
        body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem(THEME_KEY, 'light');
    }
}

// Initialize theme
const preferredTheme = getPreferredTheme();
setTheme(preferredTheme);

// Theme toggle button
themeToggle.addEventListener('click', function() {
    const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});

// ========================================
// BACK TO TOP FUNCTIONALITY
// ========================================

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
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

// ========================================
// DOWNLOAD BUTTON FUNCTIONALITY
// ========================================

const downloadButtons = document.querySelectorAll('.download-btn');

downloadButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create a download animation
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        this.style.backgroundColor = '#28a745';
        
        setTimeout(() => {
            this.innerHTML = originalText;
            this.style.backgroundColor = '';
        }, 2000);

        // In a real application, this would trigger an actual download
        console.log('Download initiated for:', this.closest('.resource-card').querySelector('h3').textContent);
    });
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.subject-card, .stat-card, .tutorial-card, .resource-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// ========================================
// CLICK OUTSIDE TO CLOSE SIDEBAR
// ========================================

document.addEventListener('click', function(e) {
    const isSidebarClick = sidebar.contains(e.target);
    const isHamburgerClick = hamburgerMenu.contains(e.target);
    
    if (!isSidebarClick && !isHamburgerClick && sidebar.classList.contains('active')) {
        closeSidebarMenu();
    }
});

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', function(e) {
    // Close sidebar on Escape
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        closeSidebarMenu();
    }
    
    // Dark mode toggle with Ctrl/Cmd + D
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        themeToggle.click();
    }
});

// ========================================
// MOBILE MENU SWIPE FUNCTIONALITY
// ========================================

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    // Swipe left - close sidebar
    if (diff > swipeThreshold && sidebar.classList.contains('active')) {
        closeSidebarMenu();
    }

    // Swipe right - open sidebar
    if (diff < -swipeThreshold && !sidebar.classList.contains('active')) {
        toggleSidebar();
    }
}

// ========================================
// LOADING ANIMATION
// ========================================

window.addEventListener('load', function() {
    // Fade in main content
    document.querySelectorAll('main > section').forEach((section, index) => {
        section.style.animationDelay = (index * 0.1) + 's';
    });
});

// ========================================
// FORM HANDLING EXAMPLE
// ========================================

function handleFormSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    console.log('Form submitted:', data);
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.textContent = 'Message sent successfully!';
    successMessage.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    document.body.appendChild(successMessage);
    
    setTimeout(() => {
        successMessage.remove();
    }, 3000);
}

// ========================================
// LAZY LOADING IMAGES
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// ACTIVE MENU ITEM
// ========================================

function setActiveMenuItem() {
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const menuLinks = document.querySelectorAll('.menu-item a, .submenu a');
    
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href.includes(currentLocation)) {
            link.parentElement.classList.add('active');
            // Open parent submenu
            const submenu = link.closest('.submenu');
            if (submenu) {
                submenu.classList.add('active');
            }
        }
    });
}

// Call on page load
setActiveMenuItem();

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Smooth page transition
function smoothTransition(href) {
    if (href.startsWith('#') === false) {
        document.body.style.opacity = '0';
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    }
}

// Prevent multiple rapid clicks
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log('%cWelcome to The SolvEd Tutor! 📚', 'font-size: 20px; color: #0066ff; font-weight: bold;');
console.log('%cFor more information, visit our website.', 'font-size: 14px; color: #666;');

// ========================================
// PERFORMANCE MONITORING
// ========================================

if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        const timings = performance.timing;
        const pageLoadTime = timings.loadEventEnd - timings.navigationStart;
        console.log('Page load time: ' + pageLoadTime + 'ms');
    });
}
