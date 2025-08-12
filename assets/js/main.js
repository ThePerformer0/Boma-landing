// Main JavaScript for Bôma Restaurant Landing Page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initThemeToggle();
    initMobileMenu();
    initSmoothScrolling();
    initMenuFilter();
    initContactForm();
    initMenuItems();
    initScrollAnimations();
    initNavbarScroll();
});

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    htmlElement.classList.toggle('dark', currentTheme === 'dark');
    
    themeToggle.addEventListener('click', () => {
        const isDark = htmlElement.classList.contains('dark');
        htmlElement.classList.toggle('dark');
        
        // Save theme preference
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
        
        // Add transition effect
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = mobileMenuBtn.querySelector('i');
    
    let isMenuOpen = false;
    
    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('animate-fade-in');
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('animate-fade-in');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });
    
    // Close mobile menu when clicking on a link
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Menu Filter Functionality
function initMenuFilter() {
    const filterButtons = document.querySelectorAll('.menu-category-btn');
    const menuGrid = document.getElementById('menu-grid');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.remove('bg-cameroon-green', 'text-white');
                btn.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            });
            
            button.classList.add('active');
            button.classList.add('bg-cameroon-green', 'text-white');
            button.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            
            // Filter menu items
            const category = button.getAttribute('data-category');
            filterMenuItems(category);
        });
    });
}

// Filter menu items by category
function filterMenuItems(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            item.classList.add('animate-fade-in');
        } else {
            item.style.display = 'none';
            item.classList.remove('animate-fade-in');
        }
    });
}

// Initialize Menu Items
function initMenuItems() {
    const menuGrid = document.getElementById('menu-grid');
    
    // Sample menu data (in a real app, this would come from an API or database)
    const menuItems = [
        {
            id: 1,
            name: 'Ndolé',
            category: 'main',
            price: '2500 FCFA',
            description: 'Plat traditionnel aux arachides et aux épinards',
            image: 'assets/images/menu/ndole.jpg',
            featured: true
        },
        {
            id: 2,
            name: 'Poulet DG',
            category: 'main',
            price: '3000 FCFA',
            description: 'Poulet aux légumes et plantains frits',
            image: 'assets/images/menu/poulet-dg.jpg',
            featured: true
        },
        {
            id: 3,
            name: 'Eru',
            category: 'main',
            price: '2800 FCFA',
            description: 'Soupe traditionnelle aux feuilles d\'eru',
            image: 'assets/images/menu/eru.jpg',
            featured: false
        },
        {
            id: 4,
            name: 'Beignets Haricots',
            category: 'appetizer',
            price: '500 FCFA',
            description: 'Beignets croustillants aux haricots',
            image: 'assets/images/menu/beignets.jpg',
            featured: false
        },
        {
            id: 5,
            name: 'Brochettes de Bœuf',
            category: 'main',
            price: '1800 FCFA',
            description: 'Brochettes grillées aux épices locales',
            image: 'assets/images/menu/brochettes.jpg',
            featured: false
        },
        {
            id: 6,
            name: 'Plantains Frits',
            category: 'appetizer',
            price: '800 FCFA',
            description: 'Plantains dorés et croustillants',
            image: 'assets/images/menu/plantains.jpg',
            featured: false
        },
        {
            id: 7,
            name: 'Gâteau à la Banane',
            category: 'dessert',
            price: '1000 FCFA',
            description: 'Gâteau moelleux aux bananes locales',
            image: 'assets/images/menu/gateau-banane.jpg',
            featured: false
        },
        {
            id: 8,
            name: 'Bissap Frais',
            category: 'dessert',
            price: '600 FCFA',
            description: 'Boisson rafraîchissante à l\'hibiscus',
            image: 'assets/images/menu/bissap.jpg',
            featured: false
        },
        {
            id: 9,
            name: 'Koki',
            category: 'main',
            price: '1500 FCFA',
            description: 'Gâteau de haricots cuit à la vapeur',
            image: 'assets/images/menu/koki.jpg',
            featured: false
        }
    ];
    
    // Generate menu HTML
    menuGrid.innerHTML = menuItems.map(item => `
      <div class="menu-item bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105" data-category="${item.category}">
        <div class="relative h-64 bg-gradient-to-br from-earth-orange to-warm-brown">
          <img src="${item.image}" alt="${item.name}" class="absolute inset-0 w-full h-full object-cover object-center" />
          <div class="absolute inset-0 bg-black/20 flex items-center justify-center">
            <i class="fas fa-utensils text-white text-4xl opacity-50"></i>
          </div>
          ${item.featured ? '<div class="absolute top-4 left-4 bg-cameroon-red text-white px-3 py-1 rounded-full text-sm font-semibold">Spécialité</div>' : ''}
        </div>
        <div class="p-6">
          <div class="flex justify-between items-start mb-3">
            <h3 class="text-xl font-serif font-bold text-gray-900 dark:text-white">${item.name}</h3>
            <span class="text-lg font-bold text-cameroon-green dark:text-cameroon-yellow">${item.price}</span>
          </div>
          <p class="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">${item.description}</p>
          <button class="w-full bg-cameroon-green hover:bg-green-700 dark:bg-cameroon-yellow dark:hover:bg-yellow-400 dark:text-gray-900 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105">
            <i class="fas fa-plus mr-2"></i>
            <span data-key="menu.add_to_order">Ajouter à la commande</span>
          </button>
        </div>
      </div>
    `).join('');
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Simulate form submission
        showNotification('Message envoyé avec succès! Nous vous répondrons bientôt.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to your server
        console.log('Form data:', data);
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="fas ${
                type === 'success' ? 'fa-check-circle' : 
                type === 'error' ? 'fa-exclamation-circle' : 
                'fa-info-circle'
            }"></i>
            <p class="font-medium">${message}</p>
            <button class="ml-auto text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.menu-item, section > div > div, section > div');
    animateElements.forEach(el => observer.observe(el));
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('nav');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('shadow-lg');
            navbar.classList.remove('border-b');
        } else {
            navbar.classList.remove('shadow-lg');
            navbar.classList.add('border-b');
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 500) {
            navbar.classList.add('-translate-y-full');
        } else {
            navbar.classList.remove('-translate-y-full');
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Update active navigation link based on scroll position
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-cameroon-green', 'dark:text-cameroon-yellow', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-cameroon-green', 'dark:text-cameroon-yellow', 'font-semibold');
        }
    });
}

// Utility functions for animations
function fadeIn(element, duration = 300) {
    element.style.opacity = '0';
    element.style.display = 'block';
    
    let start = performance.now();
    
    function animate(currentTime) {
        let elapsed = currentTime - start;
        let progress = Math.min(elapsed / duration, 1);
        
        element.style.opacity = progress;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

function fadeOut(element, duration = 300) {
    let start = performance.now();
    let startOpacity = parseFloat(window.getComputedStyle(element).opacity);
    
    function animate(currentTime) {
        let elapsed = currentTime - start;
        let progress = Math.min(elapsed / duration, 1);
        
        element.style.opacity = startOpacity - (startOpacity * progress);
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            element.style.display = 'none';
        }
    }
    
    requestAnimationFrame(animate);
}