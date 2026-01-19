// ==============================
// ANIMATIONS POUR LA PAGE IIT
// ==============================

document.addEventListener('DOMContentLoaded', function() {
  // Animation des cartes au scroll
  const animateOnScroll = () => {
    const cards = document.querySelectorAll('.strength-card, .project-card, .challenge-card');

    cards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (cardTop < windowHeight - 100) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  };

  // Initialiser les animations
  const initAnimations = () => {
    // Configurer les cartes pour l'animation
    const cards = document.querySelectorAll('.strength-card, .project-card, .challenge-card');
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // Démarrer l'animation
    setTimeout(animateOnScroll, 100);

    // Ajouter l'événement de scroll
    window.addEventListener('scroll', animateOnScroll);
  };

  // Animation de la timeline
  const animateTimeline = () => {
    const timelineItems = document.querySelectorAll('.timeline-item');

    timelineItems.forEach((item, index) => {
      setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }, index * 300);
    });
  };

  // Configurer la timeline
  const initTimeline = () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

      if (item.classList.contains('odd')) {
        item.style.transform = 'translateX(-50px)';
      } else {
        item.style.transform = 'translateX(50px)';
      }
    });

    setTimeout(animateTimeline, 500);
  };

  // Animation des statistiques
  const animateStats = () => {
    const stats = document.querySelectorAll('.hero-stats .stat');

    stats.forEach((stat, index) => {
      setTimeout(() => {
        stat.style.opacity = '1';
        stat.style.transform = 'translateY(0)';
      }, index * 200);
    });
  };

  // Configurer les statistiques
  const initStats = () => {
    const stats = document.querySelectorAll('.hero-stats .stat');
    stats.forEach(stat => {
      stat.style.opacity = '0';
      stat.style.transform = 'translateY(20px)';
      stat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    setTimeout(animateStats, 1000);
  };

  // Galerie interactive
  const initGallery = () => {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
      item.addEventListener('click', function() {
        // Créer un modal pour afficher l'image en grand
        const modal = document.createElement('div');
        modal.className = 'gallery-modal';
        modal.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    cursor: pointer;
                `;

        const img = document.createElement('img');
        img.src = this.querySelector('img').src;
        img.alt = this.querySelector('.gallery-caption').textContent;
        img.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    object-fit: contain;
                    border-radius: 10px;
                `;

        const caption = document.createElement('div');
        caption.textContent = this.querySelector('.gallery-caption').textContent;
        caption.style.cssText = `
                    position: absolute;
                    bottom: 20px;
                    left: 0;
                    right: 0;
                    text-align: center;
                    color: white;
                    font-size: 1.2rem;
                    padding: 1rem;
                `;

        modal.appendChild(img);
        modal.appendChild(caption);
        document.body.appendChild(modal);

        // Fermer le modal au clic
        modal.addEventListener('click', () => {
          document.body.removeChild(modal);
        });

        // Fermer avec la touche Échap
        document.addEventListener('keydown', function closeModal(e) {
          if (e.key === 'Escape') {
            document.body.removeChild(modal);
            document.removeEventListener('keydown', closeModal);
          }
        });
      });
    });
  };

  // Navigation smooth scroll
  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  };

  // Contrôle de la vidéo (si ajoutée plus tard)
  const initVideoControl = () => {
    const video = document.querySelector('video');
    if (video) {
      video.controls = true;
      video.addEventListener('play', () => {
        video.setAttribute('controls', 'true');
      });
    }
  };

  // Initialiser tout
  const init = () => {
    initAnimations();
    initTimeline();
    initStats();
    initGallery();
    initSmoothScroll();
    initVideoControl();

    // Vérifier si l'utilisateur vient de la page d'accueil avec un hash
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    }
  };

  // Démarrer quand tout est chargé
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Effet parallaxe pour la section hero
  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.iit-hero');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    if (hero) {
      hero.style.transform = `translate3d(0, ${rate}px, 0)`;
    }
  });

  // Compteur animé (exemple pour les statistiques)
  const animateCounter = (element, target, duration) => {
    let start = 0;
    const increment = target / (duration / 16); // 60fps

    const updateCounter = () => {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  };

  // Observer pour les animations d'apparition
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  // Observer tous les éléments à animer
  document.querySelectorAll('.strength-card, .project-card, .challenge-card').forEach(el => {
    observer.observe(el);
  });
});
// ==============================
// CONTROLES VIDÉO POUR LA PAGE IIT
// ==============================

function initVideoControls() {
  const video = document.querySelector('.iit-video');
  const playBtn = document.getElementById('play-video');
  const pauseBtn = document.getElementById('pause-video');
  const muteBtn = document.getElementById('mute-video');
  const currentTimeEl = document.getElementById('current-time');
  const totalTimeEl = document.getElementById('total-time');

  if (!video) return;

  // Formater le temps en minutes:secondes
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // Mettre à jour le temps total quand la vidéo est chargée
  video.addEventListener('loadedmetadata', function() {
    totalTimeEl.textContent = formatTime(video.duration);
  });

  // Mettre à jour le temps courant
  video.addEventListener('timeupdate', function() {
    currentTimeEl.textContent = formatTime(video.currentTime);
  });

  // Contrôles de lecture
  if (playBtn) {
    playBtn.addEventListener('click', function() {
      video.play();
      this.innerHTML = '<i class="fas fa-play"></i> Lecture';
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function() {
      video.pause();
      this.innerHTML = '<i class="fas fa-pause"></i> Pause';
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', function() {
      if (video.muted) {
        video.muted = false;
        this.innerHTML = '<i class="fas fa-volume-up"></i> Son';
      } else {
        video.muted = true;
        this.innerHTML = '<i class="fas fa-volume-mute"></i> Muet';
      }
    });
  }

  // Auto-play quand la vidéo est visible
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        video.pause();
      }
    });
  }, { threshold: 0.5 });

  videoObserver.observe(video);

  // Indicateur de chargement
  video.addEventListener('waiting', function() {
    console.log('Vidéo en cours de chargement...');
  });

  video.addEventListener('playing', function() {
    console.log('Vidéo en lecture');
  });

  // Gestion des erreurs
  video.addEventListener('error', function(e) {
    console.error('Erreur vidéo:', e);
    const errorMsg = document.createElement('div');
    errorMsg.className = 'video-error';
    errorMsg.innerHTML = `
      <p>⚠️ La vidéo n'a pas pu être chargée.</p>
      <p><a href="https://iit.tn/wp-content/uploads/2024/s4.mp4" target="_blank">Cliquez ici pour la visionner directement</a></p>
    `;
    video.parentNode.insertBefore(errorMsg, video.nextSibling);
  });
}

// Ajoutez cette fonction à la fonction init() existante
// Dans la fonction init() de iit.js, ajoutez:
function init() {
  // ... votre code existant ...
  initVideoControls(); // ← Ajoutez cette ligne
  // ... suite de votre code ...
}
