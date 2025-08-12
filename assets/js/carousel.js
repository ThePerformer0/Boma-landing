// Carousel Management System for Bôma Restaurant Gallery

class BomaCarousel {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 0;
        this.isPlaying = true;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds
        
        // Gallery images data
        this.galleryImages = [
            {
                id: 1,
                src: 'assets/images/gallery/restaurant-interior-1.jpg',
                alt: 'Intérieur chaleureux du restaurant Bôma',
                title: 'Ambiance Traditionnelle',
                description: 'Un cadre authentique qui vous transporte au cœur du Cameroun'
            },
            {
                id: 2,
                src: 'assets/images/gallery/ndole-dish.jpg',
                alt: 'Plat de Ndolé traditionnel',
                title: 'Ndolé Authentique',
                description: 'Notre spécialité préparée selon la tradition ancestrale'
            },
            {
                id: 3,
                src: 'assets/images/gallery/chef-cooking.jpg',
                alt: 'Chef préparant les plats',
                title: 'Savoir-faire Artisanal',
                description: 'Nos chefs perpétuent les techniques culinaires traditionnelles'
            },
            {
                id: 4,
                src: 'assets/images/gallery/restaurant-exterior.jpg',
                alt: 'Façade du restaurant Bôma',
                title: 'Bienvenue chez Bôma',
                description: 'Une façade accueillante qui reflète notre hospitalité'
            },
            {
                id: 5,
                src: 'assets/images/gallery/table-setting.jpg',
                alt: 'Table dressée avec plats camerounais',
                title: 'Art de la Table',
                description: 'Une présentation soignée pour une expérience mémorable'
            },
            {
                id: 6,
                src: 'assets/images/gallery/local-ingredients.jpg',
                alt: 'Ingrédients locaux frais',
                title: 'Ingrédients Locaux',
                description: 'Des produits frais sélectionnés avec soin'
            },
            {
                id: 7,
                src: 'assets/images/gallery/happy-customers.jpg',
                alt: 'Clients satisfaits au restaurant',
                title: 'Moments de Partage',
                description: 'La joie de nos clients fait notre fierté'
            },
            {
                id: 8,
                src: 'assets/images/gallery/traditional-decor.jpg',
                alt: 'Décoration traditionnelle camerounaise',
                title: 'Décor Traditionnel',
                description: 'Un environnement riche en culture camerounaise'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.createCarouselHTML();
        this.setupEventListeners();
        this.startAutoPlay();
        this.totalSlides = this.galleryImages.length;
        
        // Initialize first slide
        this.updateCarousel();
        this.updateIndicators();
    }
    
    createCarouselHTML() {
        const carouselTrack = document.getElementById('carousel-track');
        const carouselIndicators = document.getElementById('carousel-indicators');
        
        if (!carouselTrack || !carouselIndicators) {
            console.error('Carousel elements not found');
            return;
        }
        
        // Create slides
        carouselTrack.innerHTML = this.galleryImages.map((image, index) => `
            <div class="carousel-slide w-full flex-shrink-0 relative">
            <div class="aspect-video bg-gradient-to-br from-cameroon-green via-earth-orange to-warm-brown relative overflow-hidden">
                <!-- Actual image -->
                <img 
                src="${image.src}" 
                alt="${image.alt}" 
                class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700"
                style="z-index:1;"
                draggable="false"
                />
                
                <!-- Overlay with image info -->
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6" style="z-index:2;">
                <div class="max-w-4xl mx-auto">
                    <h3 class="text-white text-2xl font-serif font-bold mb-2 carousel-title" data-key="gallery.slide_${index + 1}_title">${image.title}</h3>
                    <p class="text-white/90 text-lg carousel-description" data-key="gallery.slide_${index + 1}_desc">${image.description}</p>
                </div>
                </div>
            </div>
            </div>
        `).join('');
        
        // Create indicators
        carouselIndicators.innerHTML = this.galleryImages.map((_, index) => `
            <button class="carousel-indicator w-3 h-3 rounded-full transition-all duration-300 ${index === 0 ? 'bg-white' : 'bg-white/40'}" data-slide="${index}"></button>
        `).join('');
        
        this.totalSlides = this.galleryImages.length;
    }
    
    setupEventListeners() {
        // Previous button
        const prevButton = document.getElementById('carousel-prev');
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                this.prevSlide();
            });
        }
        
        // Next button
        const nextButton = document.getElementById('carousel-next');
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                this.nextSlide();
            });
        }
        
        // Indicators
        const indicators = document.querySelectorAll('.carousel-indicator');
        indicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                const slideIndex = parseInt(e.target.getAttribute('data-slide'));
                this.goToSlide(slideIndex);
            });
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            } else if (e.key === ' ') {
                e.preventDefault();
                this.toggleAutoPlay();
            }
        });
        
        // Touch/swipe support
        this.setupTouchEvents();
        
        // Pause on hover
        const carouselContainer = document.getElementById('carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', () => {
                this.pauseAutoPlay();
            });
            
            carouselContainer.addEventListener('mouseleave', () => {
                this.resumeAutoPlay();
            });
        }
        
        // Pause when tab is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAutoPlay();
            } else {
                this.resumeAutoPlay();
            }
        });
    }
    
    setupTouchEvents() {
        const carouselTrack = document.getElementById('carousel-track');
        if (!carouselTrack) return;
        
        let startX = 0;
        let endX = 0;
        const minSwipeDistance = 50;
        
        carouselTrack.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            this.pauseAutoPlay();
        }, { passive: true });
        
        carouselTrack.addEventListener('touchmove', (e) => {
            e.preventDefault();
        }, { passive: false });
        
        carouselTrack.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const swipeDistance = startX - endX;
            
            if (Math.abs(swipeDistance) > minSwipeDistance) {
                if (swipeDistance > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
            
            this.resumeAutoPlay();
        }, { passive: true });
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateCarousel();
        this.updateIndicators();
    }
    
    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateCarousel();
        this.updateIndicators();
    }
    
    goToSlide(slideIndex) {
        if (slideIndex >= 0 && slideIndex < this.totalSlides) {
            this.currentSlide = slideIndex;
            this.updateCarousel();
            this.updateIndicators();
        }
    }
    
    updateCarousel() {
        const carouselTrack = document.getElementById('carousel-track');
        if (!carouselTrack) return;
        
        const translateX = -this.currentSlide * 100;
        carouselTrack.style.transform = `translateX(${translateX}%)`;
        
        // Add animation class to current slide
        const slides = carouselTrack.querySelectorAll('.carousel-slide');
        slides.forEach((slide, index) => {
            if (index === this.currentSlide) {
                slide.classList.add('animate-fade-in');
            } else {
                slide.classList.remove('animate-fade-in');
            }
        });
    }
    
    updateIndicators() {
        const indicators = document.querySelectorAll('.carousel-indicator');
        indicators.forEach((indicator, index) => {
            if (index === this.currentSlide) {
                indicator.classList.remove('bg-white/40');
                indicator.classList.add('bg-white', 'scale-125');
            } else {
                indicator.classList.remove('bg-white', 'scale-125');
                indicator.classList.add('bg-white/40');
            }
        });
    }
    
    startAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
        
        this.autoPlayInterval = setInterval(() => {
            if (this.isPlaying) {
                this.nextSlide();
            }
        }, this.autoPlayDelay);
    }
    
    pauseAutoPlay() {
        this.isPlaying = false;
    }
    
    resumeAutoPlay() {
        this.isPlaying = true;
    }
    
    toggleAutoPlay() {
        this.isPlaying = !this.isPlaying;
        
        // Visual feedback for play/pause state
        const playPauseButton = document.getElementById('carousel-play-pause');
        if (playPauseButton) {
            const icon = playPauseButton.querySelector('i');
            if (this.isPlaying) {
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
            } else {
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            }
        }
    }
    
    // Method to add play/pause button (optional)
    addPlayPauseButton() {
        const carouselContainer = document.getElementById('carousel-container');
        if (!carouselContainer) return;
        
        const playPauseButton = document.createElement('button');
        playPauseButton.id = 'carousel-play-pause';
        playPauseButton.className = 'absolute bottom-4 right-4 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200';
        playPauseButton.innerHTML = '<i class="fas fa-pause"></i>';
        
        playPauseButton.addEventListener('click', () => {
            this.toggleAutoPlay();
        });
        
        carouselContainer.appendChild(playPauseButton);
    }
    
    // Method to get current slide info
    getCurrentSlideInfo() {
        return this.galleryImages[this.currentSlide];
    }
    
    // Method to update carousel when language changes
    updateLanguage() {
        const slides = document.querySelectorAll('.carousel-slide');
        slides.forEach((slide, index) => {
            const title = slide.querySelector('.carousel-title');
            const description = slide.querySelector('.carousel-description');
            
            if (title && description) {
                // Update with translated content if available
                const image = this.galleryImages[index];
                title.textContent = image.title;
                description.textContent = image.description;
            }
        });
    }
    
    // Destroy carousel (cleanup)
    destroy() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
        
        // Remove event listeners
        document.removeEventListener('keydown', this.handleKeydown);
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }
}

// Initialize carousel when DOM is loaded
let bomaCarousel = null;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel with a small delay to ensure all elements are rendered
    setTimeout(() => {
        bomaCarousel = new BomaCarousel();
        
        // Add play/pause button (optional)
        // bomaCarousel.addPlayPauseButton();
    }, 100);
});

// Listen for language changes and update carousel
document.addEventListener('languageChanged', function(e) {
    if (bomaCarousel) {
        bomaCarousel.updateLanguage();
    }
});

// Utility function to create image gallery modal (optional enhancement)
function createImageModal() {
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.className = 'fixed inset-0 bg-black/90 z-50 hidden items-center justify-center p-4';
    modal.innerHTML = `
        <div class="relative max-w-4xl max-h-full">
            <button id="modal-close" class="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 z-10">
                <i class="fas fa-times"></i>
            </button>
            <img id="modal-image" class="max-w-full max-h-full object-contain rounded-lg" alt="">
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 id="modal-title" class="text-2xl font-serif font-bold mb-2"></h3>
                <p id="modal-description" class="text-lg opacity-90"></p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal events
    const closeButton = modal.querySelector('#modal-close');
    closeButton.addEventListener('click', () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    });
    
    // Keyboard close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    });
    
    return modal;
}

// Function to open image in modal
function openImageModal(imageData) {
    let modal = document.getElementById('image-modal');
    
    if (!modal) {
        modal = createImageModal();
    }
    
    const modalImage = modal.querySelector('#modal-image');
    const modalTitle = modal.querySelector('#modal-title');
    const modalDescription = modal.querySelector('#modal-description');
    
    modalImage.src = imageData.src;
    modalImage.alt = imageData.alt;
    modalTitle.textContent = imageData.title;
    modalDescription.textContent = imageData.description;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Export carousel instance for external access
window.BomaCarousel = bomaCarousel;