// ==============================
// JAVASCRIPT POUR LA PAGE D'ACCUEIL
// ==============================

document.addEventListener('DOMContentLoaded', function() {
  // Initialiser toutes les fonctionnalités
  initTypingAnimation();
  initRevealAnimations();
  initCounterAnimation();
  initGallery();
  initMobileMenu();
  initScrollIndicator();
  initVisitorCounter();
  initDownloadSimulation();
  initFilterButtons();
  initCarousel();
  initLightbox();
  initSocialCards();
  initRealTimeStats();
});

// 1. Animation de typing
function initTypingAnimation() {
  // Animation pour le sous-titre
  new Typed('#typing-subtitle', {
    strings: [
      'Élève Ingénieure en Informatique (IIT)',
      'Passionnée de Data Science',
      'Développeuse Full-Stack',
      'Spécialiste Big Data & IA'
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
    showCursor: false
  });

  // Animation pour le texte principal
  new Typed('#typing-text', {
    strings: [
      'Data Scientist',
      'Développeuse Full-Stack',
      'Étudiante en Ingénierie Informatique',
      'Passionnée d\'Innovation Technologique'
    ],
    typeSpeed: 60,
    backSpeed: 40,
    backDelay: 1500,
    loop: true,
    cursorChar: '|'
  });
}

// 2. Animations au scroll
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealOnScroll = () => {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        element.classList.add('active');
      }
    });
  };

  // Initial check
  revealOnScroll();

  // Listen to scroll
  window.addEventListener('scroll', revealOnScroll);
}

// 3. Animation des compteurs
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number');

  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps

    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    updateCounter();
  };

  // Observer pour déclencher l'animation quand visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        animateCounter(counter);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// 4. Galerie interactive
function initGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const viewButtons = document.querySelectorAll('.view-btn');
  const galleryContainer = document.getElementById('gallery-container');
  const masonryGallery = document.querySelector('.gallery-masonry');
  const carouselGallery = document.querySelector('.gallery-carousel');

  // Changement de vue
  viewButtons.forEach(button => {
    button.addEventListener('click', function() {
      viewButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      const viewType = this.id;

      if (viewType === 'grid-view') {
        masonryGallery.classList.add('active');
        carouselGallery.classList.remove('active');
        carouselGallery.style.display = 'none';
      } else if (viewType === 'masonry-view') {
        masonryGallery.classList.add('active');
        carouselGallery.classList.remove('active');
        carouselGallery.style.display = 'none';
      } else if (viewType === 'carousel-view') {
        masonryGallery.classList.remove('active');
        carouselGallery.classList.add('active');
        carouselGallery.style.display = 'block';
        updateCarousel();
      }
    });
  });

  // Animation des cartes de galerie
  galleryItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
    item.classList.add('animate-in');
  });
}

// 5. Menu mobile
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.querySelector('.menu');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      this.classList.toggle('active');

      // Animation de l'icône
      const icon = this.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // Fermer le menu en cliquant sur un lien
    document.querySelectorAll('.menu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
      });
    });
  }
}

// 6. Indicateur de scroll
function initScrollIndicator() {
  const scrollIndicator = document.querySelector('.scroll-indicator');

  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    });

    // Cacher l'indicateur après scroll
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
      }
    });
  }
}

// 7. Compteur de visiteurs
function initVisitorCounter() {
  const visitorCount = document.getElementById('visitor-count');

  if (visitorCount) {
    // Simuler un compteur de visiteurs (dans un cas réel, utiliser une API)
    let count = parseInt(localStorage.getItem('visitorCount')) || 1;

    // Augmenter le compteur à chaque visite
    const lastVisit = localStorage.getItem('lastVisit');
    const today = new Date().toDateString();

    if (lastVisit !== today) {
      count++;
      localStorage.setItem('visitorCount', count);
      localStorage.setItem('lastVisit', today);
    }

    // Animation du compteur
    let current = 0;
    const target = count;
    const duration = 2000;

    const updateCount = () => {
      const increment = target / (duration / 16);
      current += increment;

      if (current < target) {
        visitorCount.textContent = Math.floor(current);
        requestAnimationFrame(updateCount);
      } else {
        visitorCount.textContent = target;
      }
    };

    updateCount();
  }
}

// 8. Simulation de téléchargement CV
function initDownloadSimulation() {
  const downloadBtn = document.getElementById('download-cv');

  if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
      e.preventDefault();

      // Simulation de téléchargement
      const progressBar = this.querySelector('.download-progress');
      const btnText = this.querySelector('span');

      btnText.textContent = 'Téléchargement...';
      progressBar.style.width = '100%';

      // Simulation du temps de téléchargement
      setTimeout(() => {
        btnText.textContent = 'CV téléchargé !';
        this.style.background = '#4ECDC4';

        // Créer un lien de téléchargement réel (à remplacer par votre CV)
        const link = document.createElement('a');
        link.href = '#';
        link.download = 'CV_IMEN_MABROUK.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Réinitialiser après 2 secondes
        setTimeout(() => {
          btnText.textContent = 'Télécharger mon CV';
          progressBar.style.width = '0%';
          this.style.background = '';
        }, 2000);
      }, 1500);
    });
  }
}

// 9. Filtres galerie
function initFilterButtons() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Mettre à jour les boutons actifs
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      const filter = this.getAttribute('data-filter');

      // Filtrer les éléments
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 100);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// 10. Carousel
function initCarousel() {
  const carouselSlides = document.querySelectorAll('.carousel-slide');
  const carouselDots = document.querySelectorAll('.carousel-dots .dot');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');

  let currentSlide = 0;

  const showSlide = (index) => {
    carouselSlides.forEach(slide => slide.classList.remove('active'));
    carouselDots.forEach(dot => dot.classList.remove('active'));

    currentSlide = index;
    carouselSlides[index].classList.add('active');
    carouselDots[index].classList.add('active');
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % carouselSlides.length;
    showSlide(currentSlide);
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + carouselSlides.length) % carouselSlides.length;
    showSlide(currentSlide);
  };

  // Événements
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);

  carouselDots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
  });

  // Auto-play
  let carouselInterval = setInterval(nextSlide, 5000);

  // Arrêter l'auto-play au survol
  const carouselContainer = document.querySelector('.carousel-container');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => {
      clearInterval(carouselInterval);
    });

    carouselContainer.addEventListener('mouseleave', () => {
      carouselInterval = setInterval(nextSlide, 5000);
    });
  }

  window.updateCarousel = showSlide;
}

// 11. Lightbox
function initLightbox() {
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImage = document.querySelector('.lightbox-image');
  const lightboxTitle = document.querySelector('.lightbox-title');
  const lightboxDescription = document.querySelector('.lightbox-description');
  const lightboxTags = document.querySelector('.lightbox-tags');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  const galleryItems = document.querySelectorAll('.gallery-item');
  let currentImageIndex = 0;

  // Ouvrir lightbox
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  function openLightbox(index) {
    const item = galleryItems[index];
    const img = item.querySelector('img');
    const title = item.querySelector('h3')?.textContent || 'Image';
    const description = item.querySelector('p')?.textContent || '';
    const tags = item.querySelectorAll('.tag');

    if (img) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightboxTitle.textContent = title;
      lightboxDescription.textContent = description;

      // Tags
      lightboxTags.innerHTML = '';
      tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag.textContent;
        lightboxTags.appendChild(span);
      });

      currentImageIndex = index;
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  // Navigation lightbox
  function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
    openLightbox(currentImageIndex);
  }

  function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentImageIndex);
  }

  // Événements
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', showNextImage);
  if (prevBtn) prevBtn.addEventListener('click', showPrevImage);

  // Fermer avec ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  // Fermer en cliquant en dehors
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// 12. Cartes réseaux sociaux interactives
function initSocialCards() {
  const socialCards = document.querySelectorAll('.social-card');

  socialCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const platform = this.getAttribute('data-social');
      this.style.transform = 'translateY(-10px) scale(1.05)';

      // Ajouter une ombre spécifique à la plateforme
      if (platform === 'linkedin') {
        this.style.boxShadow = '0 15px 30px rgba(0, 119, 181, 0.2)';
      } else if (platform === 'github') {
        this.style.boxShadow = '0 15px 30px rgba(51, 51, 51, 0.2)';
      } else if (platform === 'twitter') {
        this.style.boxShadow = '0 15px 30px rgba(29, 161, 242, 0.2)';
      } else if (platform === 'facebook') {
        this.style.boxShadow = '0 15px 30px rgba(24, 119, 242, 0.2)';
      }
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = 'var(--shadow-light)';
    });
  });
}

// 13. Statistiques en temps réel
function initRealTimeStats() {
  const statItems = document.querySelectorAll('.stat-item');

  // Animation au survol
  statItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      const icon = this.querySelector('i');
      icon.style.transform = 'rotate(360deg) scale(1.2)';
      icon.style.transition = 'transform 0.5s ease';
    });

    item.addEventListener('mouseleave', function() {
      const icon = this.querySelector('i');
      icon.style.transform = 'rotate(0deg) scale(1)';
    });
  });

  // Mettre à jour les stats périodiquement (simulation)
  setInterval(() => {
    const visitorCount = document.getElementById('visitor-count');
    if (visitorCount) {
      const current = parseInt(visitorCount.textContent);
      if (Math.random() > 0.8) { // 20% de chance d'incrémenter
        visitorCount.textContent = current + 1;
      }
    }
  }, 30000); // Toutes les 30 secondes
}

// 14. Effet parallaxe simple
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const heroSection = document.querySelector('.hero-section');

  if (heroSection) {
    const rate = scrolled * -0.3;
    heroSection.style.backgroundPositionY = `${rate}px`;
  }
});

// 15. Navigation active highlight
function updateActiveNav() {
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.menu a');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Initialiser la navigation active
updateActiveNav();

// 16. Préchargement des images
function preloadImages() {
  const images = [
    'img/c3a889c1-1e2c-4e5a-bc76-bfcd729768c1.jpg',
    'img/487418884_4002120103381050_4883456869630114747_n.jpg',
    'img/IMEN en conférence.png',
    'img/IMEN travaillant sur un projet.png',
    'img/iit.jpg',
    'img/club.jpg'
  ];

  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Démarrer le préchargement
preloadImages();
