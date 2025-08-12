// Language Management System for Bôma Restaurant

// Translation data
const translations = {
    fr: {
        // Navigation
        'nav.home': 'Accueil',
        'nav.about': 'À propos',
        'nav.menu': 'Menu',
        'nav.gallery': 'Galerie',
        'nav.contact': 'Contact',
        
        // Hero Section
        'hero.welcome': 'Bienvenue chez',
        'hero.subtitle': 'L\'authenticité de la cuisine camerounaise dans chaque bouchée',
        'hero.menu_btn': 'Découvrir le Menu',
        'hero.reservation_btn': 'Réserver',
        
        // About Section
        'about.title': 'Notre Histoire',
        'about.description1': 'Depuis plus de 15 ans, Bôma vous invite à découvrir les saveurs authentiques du Cameroun. Notre passion pour la cuisine traditionnelle nous guide dans la préparation de chaque plat.',
        'about.description2': 'Nous utilisons des ingrédients frais et des recettes transmises de génération en génération pour vous offrir une expérience culinaire inoubliable.',
        'about.feature1': 'Authentique',
        'about.feature2': 'Frais',
        'about.feature3': 'Passion',
        
        // Menu Section
        'menu.title': 'Nos Spécialités',
        'menu.subtitle': 'Découvrez nos plats traditionnels préparés avec amour et savoir-faire',
        'menu.all': 'Tous les plats',
        'menu.main': 'Plats principaux',
        'menu.appetizers': 'Entrées',
        'menu.desserts': 'Desserts',
        'menu.add_to_order': 'Ajouter à la commande',
        
        // Gallery Section
        'gallery.title': 'Galerie',
        'gallery.subtitle': 'Plongez dans l\'ambiance chaleureuse de notre restaurant',
        
        // Contact Section
        'contact.title': 'Contactez-nous',
        'contact.address_title': 'Adresse',
        'contact.address': '123 Avenue de l\'Indépendance<br>Yaoundé, Cameroun',
        'contact.phone_title': 'Téléphone',
        'contact.email_title': 'Email',
        'contact.hours_title': 'Horaires',
        'contact.hours_mon_fri': 'Lun - Ven: 11h00 - 22h00',
        'contact.hours_weekend': 'Sam - Dim: 10h00 - 23h00',
        'contact.follow_us': 'Suivez-nous',
        'contact.form_title': 'Envoyez-nous un message',
        'contact.form_name': 'Nom',
        'contact.form_email': 'Email',
        'contact.form_subject': 'Sujet',
        'contact.form_message': 'Message',
        'contact.form_send': 'Envoyer le message',
        
        // Footer
        'footer.description': 'L\'authenticité de la cuisine camerounaise dans un cadre chaleureux et convivial.',
        'footer.quick_links': 'Liens rapides',
        'footer.contact_info': 'Informations de contact',
        'footer.rights': 'Tous droits réservés.',
        
        // Notifications
        'notification.form_success': 'Message envoyé avec succès! Nous vous répondrons bientôt.',
        'notification.form_error': 'Erreur lors de l\'envoi du message. Veuillez réessayer.',
    },
    
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.menu': 'Menu',
        'nav.gallery': 'Gallery',
        'nav.contact': 'Contact',
        
        // Hero Section
        'hero.welcome': 'Welcome to',
        'hero.subtitle': 'Authentic Cameroonian cuisine in every bite',
        'hero.menu_btn': 'Discover Menu',
        'hero.reservation_btn': 'Reserve',
        
        // About Section
        'about.title': 'Our Story',
        'about.description1': 'For over 15 years, Bôma has been inviting you to discover the authentic flavors of Cameroon. Our passion for traditional cuisine guides us in preparing every dish.',
        'about.description2': 'We use fresh ingredients and recipes passed down through generations to offer you an unforgettable culinary experience.',
        'about.feature1': 'Authentic',
        'about.feature2': 'Fresh',
        'about.feature3': 'Passion',
        
        // Menu Section
        'menu.title': 'Our Specialties',
        'menu.subtitle': 'Discover our traditional dishes prepared with love and expertise',
        'menu.all': 'All dishes',
        'menu.main': 'Main courses',
        'menu.appetizers': 'Appetizers',
        'menu.desserts': 'Desserts',
        'menu.add_to_order': 'Add to order',
        
        // Gallery Section
        'gallery.title': 'Gallery',
        'gallery.subtitle': 'Immerse yourself in the warm atmosphere of our restaurant',
        
        // Contact Section
        'contact.title': 'Contact Us',
        'contact.address_title': 'Address',
        'contact.address': '123 Independence Avenue<br>Yaoundé, Cameroon',
        'contact.phone_title': 'Phone',
        'contact.email_title': 'Email',
        'contact.hours_title': 'Hours',
        'contact.hours_mon_fri': 'Mon - Fri: 11:00 AM - 10:00 PM',
        'contact.hours_weekend': 'Sat - Sun: 10:00 AM - 11:00 PM',
        'contact.follow_us': 'Follow us',
        'contact.form_title': 'Send us a message',
        'contact.form_name': 'Name',
        'contact.form_email': 'Email',
        'contact.form_subject': 'Subject',
        'contact.form_message': 'Message',
        'contact.form_send': 'Send message',
        
        // Footer
        'footer.description': 'Authentic Cameroonian cuisine in a warm and friendly setting.',
        'footer.quick_links': 'Quick links',
        'footer.contact_info': 'Contact information',
        'footer.rights': 'All rights reserved.',
        
        // Notifications
        'notification.form_success': 'Message sent successfully! We will respond to you soon.',
        'notification.form_error': 'Error sending message. Please try again.',
    }
};

// Current language state
let currentLanguage = 'fr';

// Initialize language system
document.addEventListener('DOMContentLoaded', function() {
    initLanguageSystem();
});

function initLanguageSystem() {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language') || 'fr';
    setLanguage(savedLanguage);
    
    // Add event listeners to language buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const lang = e.currentTarget.id.split('-')[1]; // Extract 'fr' or 'en' from id
            setLanguage(lang);
        });
    });
}

function setLanguage(language) {
    if (!translations[language]) {
        console.warn(`Language ${language} not found, defaulting to French`);
        language = 'fr';
    }
    
    currentLanguage = language;
    
    // Update document language attribute
    document.documentElement.lang = language;
    
    // Update all translatable elements
    updateTranslations();
    
    // Update language buttons visual state
    updateLanguageButtons();
    
    // Update page title and meta description
    updatePageMeta();
    
    // Save language preference
    localStorage.setItem('language', language);
    
    // Trigger custom event for other components
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { language } }));
}

function updateTranslations() {
    const elements = document.querySelectorAll('[data-key]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-key');
        const translation = getTranslation(key);
        
        if (translation) {
            // Handle different types of elements
            if (element.tagName === 'INPUT' && element.type !== 'button' && element.type !== 'submit') {
                element.placeholder = translation;
            } else if (element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                // For most elements, update innerHTML to support HTML content
                element.innerHTML = translation;
            }
        }
    });
    
    // Update menu items descriptions if they exist
    updateMenuTranslations();
}

function updateMenuTranslations() {
    // Menu items translations
    const menuTranslations = {
        fr: {
            'Ndolé': 'Plat traditionnel aux arachides et aux épinards',
            'Poulet DG': 'Poulet aux légumes et plantains frits',
            'Eru': 'Soupe traditionnelle aux feuilles d\'eru',
            'Beignets Haricots': 'Beignets croustillants aux haricots',
            'Brochettes de Bœuf': 'Brochettes grillées aux épices locales',
            'Plantains Frits': 'Plantains dorés et croustillants',
            'Gâteau à la Banane': 'Gâteau moelleux aux bananes locales',
            'Bissap Frais': 'Boisson rafraîchissante à l\'hibiscus',
            'Koki': 'Gâteau de haricots cuit à la vapeur'
        },
        en: {
            'Ndolé': 'Traditional dish with peanuts and spinach',
            'Poulet DG': 'Chicken with vegetables and fried plantains',
            'Eru': 'Traditional soup with eru leaves',
            'Beignets Haricots': 'Crispy bean fritters',
            'Brochettes de Bœuf': 'Grilled skewers with local spices',
            'Plantains Frits': 'Golden crispy plantains',
            'Gâteau à la Banane': 'Soft cake with local bananas',
            'Bissap Frais': 'Refreshing hibiscus drink',
            'Koki': 'Steamed bean cake'
        }
    };
    
    // Update menu item descriptions
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const titleElement = item.querySelector('h3');
        const descriptionElement = item.querySelector('p');
        
        if (titleElement && descriptionElement) {
            const dishName = titleElement.textContent.trim();
            const translation = menuTranslations[currentLanguage][dishName];
            
            if (translation) {
                descriptionElement.textContent = translation;
            }
        }
    });
}

function updateLanguageButtons() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        const buttonLang = button.id.split('-')[1];
        
        if (buttonLang === currentLanguage) {
            // Active button
            button.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            button.classList.add('bg-cameroon-green', 'text-white');
        } else {
            // Inactive button
            button.classList.remove('bg-cameroon-green', 'text-white');
            button.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
        }
    });
}

function updatePageMeta() {
    const titles = {
        fr: 'Bôma - Restaurant Camerounais Authentique',
        en: 'Bôma - Authentic Cameroonian Restaurant'
    };
    
    const descriptions = {
        fr: 'Découvrez l\'authenticité de la cuisine camerounaise chez Bôma. Saveurs traditionnelles et ambiance chaleureuse vous attendent.',
        en: 'Discover the authenticity of Cameroonian cuisine at Bôma. Traditional flavors and warm atmosphere await you.'
    };
    
    document.title = titles[currentLanguage];
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', descriptions[currentLanguage]);
    }
}

function getTranslation(key) {
    return translations[currentLanguage][key] || translations.fr[key] || key;
}

function getCurrentLanguage() {
    return currentLanguage;
}

// Format numbers according to language locale
function formatNumber(number) {
    const locales = {
        fr: 'fr-CM', // French (Cameroon)
        en: 'en-CM'  // English (Cameroon)
    };
    
    return new Intl.NumberFormat(locales[currentLanguage] || 'fr-CM').format(number);
}

// Format dates according to language locale
function formatDate(date) {
    const locales = {
        fr: 'fr-CM',
        en: 'en-CM'
    };
    
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    
    return new Intl.DateTimeFormat(locales[currentLanguage] || 'fr-CM', options).format(date);
}

// Utility function