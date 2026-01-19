// ==============================
// GESTION DU FORMULAIRE DE CONTACT
// ==============================

document.addEventListener('DOMContentLoaded', function() {
  // Récupération des éléments du formulaire
  const contactForm = document.getElementById('contactForm');
  const confirmationMessage = document.getElementById('confirmationMessage');
  const newMessageBtn = document.getElementById('newMessageBtn');

  if (contactForm) {
    // Validation en temps réel
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        validateField(this);
      });

      input.addEventListener('input', function() {
        clearFieldError(this);
      });
    });

    // Soumission du formulaire
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      if (validateForm()) {
        // Simuler l'envoi (à remplacer par votre backend)
        simulateFormSubmission();
      }
    });

    // Réinitialisation du formulaire
    contactForm.addEventListener('reset', function() {
      clearAllErrors();
    });

    // Nouveau message
    if (newMessageBtn) {
      newMessageBtn.addEventListener('click', function() {
        contactForm.style.display = 'block';
        confirmationMessage.style.display = 'none';
        contactForm.reset();
        clearAllErrors();
      });
    }
  }

  // Fonction de validation d'un champ
  function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    if (field.required && !value) {
      isValid = false;
      errorMessage = 'Ce champ est obligatoire.';
    } else if (field.type === 'email' && value) {
      const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
      if (!emailPattern.test(value)) {
        isValid = false;
        errorMessage = 'Veuillez entrer une adresse email valide.';
      }
    } else if (field.id === 'message' && value.length < 20) {
      isValid = false;
      errorMessage = 'Le message doit contenir au moins 20 caractères.';
    }

    if (!isValid) {
      showFieldError(field, errorMessage);
    } else {
      clearFieldError(field);
      showFieldSuccess(field);
    }

    return isValid;
  }

  // Fonction de validation du formulaire complet
  function validateForm() {
    const fields = contactForm.querySelectorAll('input, textarea, select');
    let isValid = true;

    fields.forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  }

  // Afficher une erreur pour un champ
  function showFieldError(field, message) {
    clearFieldError(field);

    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#d32f2f';
    errorElement.style.fontSize = '0.85rem';
    errorElement.style.marginTop = '0.3rem';

    field.parentNode.appendChild(errorElement);
    field.style.borderColor = '#d32f2f';
    field.style.backgroundColor = '#ffebee';
  }

  // Effacer l'erreur d'un champ
  function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
      existingError.remove();
    }
    field.style.borderColor = '';
    field.style.backgroundColor = '';
  }

  // Afficher un succès pour un champ
  function showFieldSuccess(field) {
    field.style.borderColor = '#4caf50';
  }

  // Effacer toutes les erreurs
  function clearAllErrors() {
    const errors = document.querySelectorAll('.field-error');
    errors.forEach(error => error.remove());

    const fields = contactForm.querySelectorAll('input, textarea, select');
    fields.forEach(field => {
      field.style.borderColor = '';
      field.style.backgroundColor = '';
    });
  }

  // Simulation de l'envoi du formulaire
  function simulateFormSubmission() {
    // Afficher un indicateur de chargement
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;

    // Simuler un délai d'envoi
    setTimeout(() => {
      // Cacher le formulaire et afficher le message de confirmation
      contactForm.style.display = 'none';
      confirmationMessage.style.display = 'block';

      // Rétablir le bouton
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Envoyer les données à Formspree (décommentez pour utiliser)
      // const formData = new FormData(contactForm);
      // fetch(contactForm.action, {
      //   method: 'POST',
      //   body: formData,
      //   headers: {
      //     'Accept': 'application/json'
      //   }
      // })
      // .then(response => {
      //   if (response.ok) {
      //     contactForm.style.display = 'none';
      //     confirmationMessage.style.display = 'block';
      //   } else {
      //     alert('Une erreur est survenue. Veuillez réessayer.');
      //   }
      // })
      // .catch(error => {
      //   alert('Erreur réseau. Veuillez réessayer.');
      // });
    }, 1500);
  }
});

// ==============================
// MOTEUR DU QUIZZ - Logique interactive
// ==============================

import quizzData from './js/quizz-data.js';

class QuizzEngine {
  constructor() {
    this.data = quizzData;
    this.currentQuestion = 0;
    this.userAnswers = {};
    this.startTime = null;
    this.timerInterval = null;
    this.timeLeft = quizzData.timeLimit;
    this.isSubmitted = false;

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateStats();
    this.generateQuestions();
    this.startTimer();
  }

  bindEvents() {
    // Bouton de démarrage
    document.getElementById('start-quizz-btn')?.addEventListener('click', () => this.startQuizz());

    // Navigation des questions
    document.getElementById('prev-question')?.addEventListener('click', () => this.prevQuestion());
    document.getElementById('next-question')?.addEventListener('click', () => this.nextQuestion());

    // Actions du quizz
    document.getElementById('reset-quizz-btn')?.addEventListener('click', () => this.resetQuizz());
    document.getElementById('submit-quizz-btn')?.addEventListener('click', () => this.submitQuizz());

    // Actions des résultats
    document.getElementById('retry-quizz-btn')?.addEventListener('click', () => this.retryQuizz());
    document.getElementById('view-answers-btn')?.addEventListener('click', () => this.viewAllAnswers());
    document.getElementById('share-results-btn')?.addEventListener('click', () => this.shareResults());
    document.getElementById('download-certificate')?.addEventListener('click', () => this.downloadCertificate());
    document.getElementById('back-to-results')?.addEventListener('click', () => this.backToResults());

    // Conseils
    document.getElementById('view-tips')?.addEventListener('click', () => this.toggleTips());

    // Gestion du clavier
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  }

  startQuizz() {
    document.querySelector('.quizz-intro-section').style.display = 'none';
    document.getElementById('quizz-container').style.display = 'block';
    this.startTime = Date.now();
    this.showQuestion(0);
    this.updateProgress();
  }

  generateQuestions() {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';

    this.data.questions.forEach((question, index) => {
      const questionCard = document.createElement('div');
      questionCard.className = `question-card ${index === 0 ? 'active' : ''}`;
      questionCard.id = `question-${index}`;

      const letters = ['A', 'B', 'C', 'D'];
      const options = question.options.map((option, optIndex) => `
        <div class="option" data-question="${index}" data-option="${option.id}">
          <div class="option-letter">${letters[optIndex]}</div>
          <div class="option-text">${option.text}</div>
          <input type="radio" name="q${index}" value="${option.id}" style="display: none;">
        </div>
      `).join('');

      questionCard.innerHTML = `
        <div class="question-header">
          <span class="question-number">Question ${index + 1}</span>
          <h3 class="question-text">${question.question}</h3>
          <div class="question-meta">
            <span class="category-tag" style="background-color: ${this.data.categories[question.category]}">
              ${question.category}
            </span>
            <span class="difficulty-tag">${question.difficulty}</span>
          </div>
        </div>
        <div class="options-container">
          ${options}
        </div>
      `;

      container.appendChild(questionCard);
    });

    this.bindOptionClicks();
    this.generateQuestionDots();
  }

  bindOptionClicks() {
    document.querySelectorAll('.option').forEach(option => {
      option.addEventListener('click', (e) => {
        if (this.isSubmitted) return;

        const questionIndex = parseInt(option.dataset.question);
        const optionId = option.dataset.option;

        // Désélectionner les autres options de la même question
        document.querySelectorAll(`.option[data-question="${questionIndex}"]`).forEach(opt => {
          opt.classList.remove('selected');
        });

        // Sélectionner l'option cliquée
        option.classList.add('selected');

        // Enregistrer la réponse
        this.userAnswers[questionIndex] = optionId;

        // Marquer la question comme répondue
        const dot = document.querySelector(`.question-dot[data-index="${questionIndex}"]`);
        if (dot) dot.classList.add('answered');

        this.updateStats();
      });
    });
  }

  generateQuestionDots() {
    const container = document.getElementById('question-dots');
    container.innerHTML = '';

    this.data.questions.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.className = `question-dot ${index === 0 ? 'active' : ''}`;
      dot.dataset.index = index;
      dot.addEventListener('click', () => this.showQuestion(index));
      container.appendChild(dot);
    });
  }

  showQuestion(index) {
    if (index < 0 || index >= this.data.questions.length) return;

    // Cacher toutes les questions
    document.querySelectorAll('.question-card').forEach(card => {
      card.classList.remove('active');
    });

    // Afficher la question sélectionnée
    document.getElementById(`question-${index}`).classList.add('active');

    // Mettre à jour les points de navigation
    document.querySelectorAll('.question-dot').forEach(dot => {
      dot.classList.remove('active');
    });
    document.querySelector(`.question-dot[data-index="${index}"]`).classList.add('active');

    // Mettre à jour le texte de la question actuelle
    document.getElementById('current-question').textContent = `Question ${index + 1} sur ${this.data.questions.length}`;

    // Mettre à jour les boutons de navigation
    document.getElementById('prev-question').disabled = index === 0;
    document.getElementById('next-question').disabled = index === this.data.questions.length - 1;

    // Restaurer la sélection si l'utilisateur a déjà répondu
    if (this.userAnswers[index]) {
      const selectedOption = document.querySelector(`.option[data-question="${index}"][data-option="${this.userAnswers[index]}"]`);
      if (selectedOption) {
        selectedOption.classList.add('selected');
      }
    }

    this.currentQuestion = index;
    this.updateProgress();
  }

  prevQuestion() {
    if (this.currentQuestion > 0) {
      this.showQuestion(this.currentQuestion - 1);
    }
  }

  nextQuestion() {
    if (this.currentQuestion < this.data.questions.length - 1) {
      this.showQuestion(this.currentQuestion + 1);
    }
  }

  updateProgress() {
    const progress = ((this.currentQuestion + 1) / this.data.questions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
  }

  updateStats() {
    const answered = Object.keys(this.userAnswers).length;
    const remaining = this.data.questions.length - answered;

    // Calculer le score estimé
    let estimatedScore = 0;
    Object.keys(this.userAnswers).forEach(index => {
      const question = this.data.questions[index];
      if (question.correctAnswer === this.userAnswers[index]) {
        estimatedScore++;
      }
    });

    document.getElementById('answered-count').textContent = answered;
    document.getElementById('remaining-count').textContent = remaining;
    document.getElementById('score-preview').textContent = estimatedScore;
  }

  startTimer() {
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        this.updateTimerDisplay();
      } else {
        this.submitQuizz();
      }
    }, 1000);
  }

  updateTimerDisplay() {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;
    document.getElementById('timer').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  submitQuizz() {
    if (this.isSubmitted) return;

    clearInterval(this.timerInterval);
    this.isSubmitted = true;

    // Calculer le score
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let skippedAnswers = 0;

    const correctionsContainer = document.getElementById('corrections-container');
    correctionsContainer.innerHTML = '';

    this.data.questions.forEach((question, index) => {
      const userAnswer = this.userAnswers[index];
      const isCorrect = userAnswer === question.correctAnswer;

      if (userAnswer) {
        if (isCorrect) {
          score++;
          correctAnswers++;
        } else {
          incorrectAnswers++;
        }
      } else {
        skippedAnswers++;
      }

      // Ajouter la correction
      const correction = this.createCorrectionElement(question, index, userAnswer, isCorrect);
      correctionsContainer.appendChild(correction);
    });

    // Afficher les résultats
    this.showResults(score, correctAnswers, incorrectAnswers, skippedAnswers);
  }

  createCorrectionElement(question, index, userAnswer, isCorrect) {
    const element = document.createElement('div');
    element.className = 'correction-item';

    const userAnswerText = userAnswer
      ? question.options.find(opt => opt.id === userAnswer)?.text || 'Non répondue'
      : 'Non répondue';

    const correctAnswerText = question.options.find(opt => opt.id === question.correctAnswer)?.text;

    let status = 'skipped';
    let statusText = 'Non répondue';

    if (userAnswer) {
      status = isCorrect ? 'correct' : 'incorrect';
      statusText = isCorrect ? 'Correcte' : 'Incorrecte';
    }

    element.innerHTML = `
      <div class="correction-header ${status}">
        <div class="correction-title">
          <strong>Question ${index + 1}:</strong> ${question.question.substring(0, 50)}...
        </div>
        <div class="correction-status ${status}">${statusText}</div>
      </div>
      <div class="correction-details">
        ${userAnswer ? `<p><strong>Votre réponse:</strong> ${userAnswerText}</p>` : ''}
        ${!isCorrect && userAnswer ? `<p><strong>Réponse correcte:</strong> ${correctAnswerText}</p>` : ''}
        ${!userAnswer ? `<p><strong>Réponse correcte:</strong> ${correctAnswerText}</p>` : ''}
        <div class="correction-explanation">
          <strong>Explication:</strong> ${question.explanation}
        </div>
      </div>
    `;

    return element;
  }

  showResults(score, correct, incorrect, skipped) {
    const percentage = Math.round((score / this.data.questions.length) * 100);
    const timeTaken = Math.floor((Date.now() - this.startTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;

    // Mettre à jour les scores
    document.getElementById('final-score').textContent = score;
    document.getElementById('score-percentage').textContent = `${percentage}%`;
    document.getElementById('percentage-fill').style.width = `${percentage}%`;

    // Mettre à jour les statistiques
    document.getElementById('correct-count').textContent = correct;
    document.getElementById('incorrect-count').textContent = incorrect;
    document.getElementById('skipped-count').textContent = skipped;
    document.getElementById('time-taken').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // Mettre à jour le message
    const message = this.data.scoreMessages.find(m => score >= m.min && score <= m.max);
    const scoreMessage = document.getElementById('score-message');
    scoreMessage.innerHTML = `
      <h3 style="color: ${message.color}">${message.title}</h3>
      <p>${message.message}</p>
      <div style="font-size: 2rem; margin-top: 1rem;">${message.emoji}</div>
    `;

    // Mettre à jour la barre de progression circulaire
    const circle = document.querySelector('.score-circle-progress');
    const circumference = 565.48; // 2 * π * r (r = 90)
    const offset = circumference - (percentage / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Afficher la section des résultats
    document.getElementById('quizz-container').style.display = 'none';
    document.getElementById('results-section').style.display = 'block';
  }

  retryQuizz() {
    // Réinitialiser l'état du quizz
    this.currentQuestion = 0;
    this.userAnswers = {};
    this.timeLeft = this.data.timeLimit;
    this.isSubmitted = false;

    // Réinitialiser l'interface
    document.getElementById('results-section').style.display = 'none';
    document.getElementById('quizz-container').style.display = 'block';

    // Réinitialiser les questions
    document.querySelectorAll('.option').forEach(option => {
      option.classList.remove('selected', 'correct', 'incorrect');
    });

    // Réinitialiser les points de navigation
    document.querySelectorAll('.question-dot').forEach(dot => {
      dot.classList.remove('answered');
    });

    // Réinitialiser le timer
    this.startTimer();

    // Afficher la première question
    this.showQuestion(0);
    this.updateStats();
  }

  viewAllAnswers() {
    // Afficher la section du certificat (qui montre toutes les réponses)
    document.getElementById('results-section').style.display = 'none';
    document.getElementById('certificate-section').style.display = 'block';

    // Mettre à jour la date
    const now = new Date();
    const dateString = now.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    document.getElementById('current-date').textContent = dateString;

    // Mettre à jour le score dans le certificat
    const score = Object.keys(this.userAnswers).reduce((total, index) => {
      const question = this.data.questions[index];
      return total + (this.userAnswers[index] === question.correctAnswer ? 1 : 0);
    }, 0);
    document.getElementById('certificate-score').textContent = score;
  }

  shareResults() {
    const score = Object.keys(this.userAnswers).reduce((total, index) => {
      const question = this.data.questions[index];
      return total + (this.userAnswers[index] === question.correctAnswer ? 1 : 0);
    }, 0);

    const percentage = Math.round((score / this.data.questions.length) * 100);
    const message = `J'ai obtenu ${score}/${this.data.questions.length} (${percentage}%) au quizz Big Data & IA de @IMENMabrouk ! 🚀\n\nTestez vos connaissances : ${window.location.href}`;

    if (navigator.share) {
      navigator.share({
        title: 'Mes résultats du Quizz Big Data & IA',
        text: message,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(message).then(() => {
        alert('Résultats copiés dans le presse-papier !');
      });
    }
  }

  downloadCertificate() {
    const certificate = document.querySelector('.certificate');
    html2canvas(certificate).then(canvas => {
      const link = document.createElement('a');
      link.download = `certificat-bigdata-ia-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  backToResults() {
    document.getElementById('certificate-section').style.display = 'none';
    document.getElementById('results-section').style.display = 'block';
  }

  toggleTips() {
    const tipsSection = document.getElementById('tips-section');
    const isVisible = tipsSection.style.display === 'block';
    tipsSection.style.display = isVisible ? 'none' : 'block';

    const button = document.getElementById('view-tips');
    button.innerHTML = isVisible
      ? '<i class="fas fa-lightbulb"></i> Voir les conseils'
      : '<i class="fas fa-times"></i> Masquer les conseils';
  }

  resetQuizz() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser le quizz ? Toutes vos réponses seront perdues.')) {
      this.userAnswers = {};
      document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected', 'correct', 'incorrect');
      });
      document.querySelectorAll('.question-dot').forEach(dot => {
        dot.classList.remove('answered');
      });
      this.showQuestion(0);
      this.updateStats();
    }
  }

  handleKeyboard(e) {
    if (e.key === 'ArrowLeft' && this.currentQuestion > 0) {
      this.prevQuestion();
    } else if (e.key === 'ArrowRight' && this.currentQuestion < this.data.questions.length - 1) {
      this.nextQuestion();
    } else if (e.key >= '1' && e.key <= '4' && !this.isSubmitted) {
      // Sélectionner une option avec les touches 1-4
      const optionIndex = parseInt(e.key) - 1;
      const currentQuestion = this.data.questions[this.currentQuestion];
      if (optionIndex < currentQuestion.options.length) {
        const option = currentQuestion.options[optionIndex];
        const optionElement = document.querySelector(`.option[data-question="${this.currentQuestion}"][data-option="${option.id}"]`);
        if (optionElement) optionElement.click();
      }
    }
  }
}

// Initialiser le quizz quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
  new QuizzEngine();
});
