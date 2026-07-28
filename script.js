// ============================
// CLICK LETRAS - Main Script
// ============================

// --- DATA ---
const ALPHABET_DATA = [
  { letter: 'A', word: 'Abelha', emoji: '🐝', phonetic: 'á', color: '#FF7675' },
  { letter: 'B', word: 'Bola', emoji: '⚽', phonetic: 'bê', color: '#74B9FF' },
  { letter: 'C', word: 'Casa', emoji: '🏠', phonetic: 'cê', color: '#55EFC4' },
  { letter: 'D', word: 'Dado', emoji: '🎲', phonetic: 'dê', color: '#FFEAA7' },
  { letter: 'E', word: 'Elefante', emoji: '🐘', phonetic: 'é', color: '#A29BFE' },
  { letter: 'F', word: 'Flor', emoji: '🌸', phonetic: 'efe', color: '#FD79A8' },
  { letter: 'G', word: 'Gato', emoji: '🐱', phonetic: 'gê', color: '#FAB1A0' },
  { letter: 'H', word: 'Helicóptero', emoji: '🚁', phonetic: 'agá', color: '#00CEC9' },
  { letter: 'I', word: 'Iglu', emoji: '🏔️', phonetic: 'í', color: '#6C5CE7' },
  { letter: 'J', word: 'Jacaré', emoji: '🐊', phonetic: 'jota', color: '#55EFC4' },
  { letter: 'K', word: 'Kiwi', emoji: '🥝', phonetic: 'cá', color: '#FDCB6E' },
  { letter: 'L', word: 'Leão', emoji: '🦁', phonetic: 'ele', color: '#FF7675' },
  { letter: 'M', word: 'Macaco', emoji: '🐵', phonetic: 'eme', color: '#74B9FF' },
  { letter: 'N', word: 'Navio', emoji: '🚢', phonetic: 'ene', color: '#A29BFE' },
  { letter: 'O', word: 'Ovo', emoji: '🥚', phonetic: 'ó', color: '#FFEAA7' },
  { letter: 'P', word: 'Pato', emoji: '🦆', phonetic: 'pê', color: '#55EFC4' },
  { letter: 'Q', word: 'Queijo', emoji: '🧀', phonetic: 'quê', color: '#FD79A8' },
  { letter: 'R', word: 'Rato', emoji: '🐭', phonetic: 'erre', color: '#FAB1A0' },
  { letter: 'S', word: 'Sol', emoji: '☀️', phonetic: 'esse', color: '#FDCB6E' },
  { letter: 'T', word: 'Tartaruga', emoji: '🐢', phonetic: 'tê', color: '#00CEC9' },
  { letter: 'U', word: 'Uva', emoji: '🍇', phonetic: 'ú', color: '#6C5CE7' },
  { letter: 'V', word: 'Vaca', emoji: '🐄', phonetic: 'vê', color: '#FF7675' },
  { letter: 'W', word: 'Waffle', emoji: '🧇', phonetic: 'dábliu', color: '#74B9FF' },
  { letter: 'X', word: 'Xícara', emoji: '☕', phonetic: 'xis', color: '#A29BFE' },
  { letter: 'Y', word: 'Yoga', emoji: '🧘', phonetic: 'ípsilon', color: '#FD79A8' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓', phonetic: 'zê', color: '#55EFC4' },
];

const WORDS_DATA = [
  { word: 'AMOR', emoji: '❤️', color: '#FF7675' },
  { word: 'BOLO', emoji: '🎂', color: '#FAB1A0' },
  { word: 'CASA', emoji: '🏠', color: '#74B9FF' },
  { word: 'DEDO', emoji: '👆', color: '#FFEAA7' },
  { word: 'FOGO', emoji: '🔥', color: '#FF7675' },
  { word: 'GELO', emoji: '🧊', color: '#74B9FF' },
  { word: 'LÁPIS', emoji: '✏️', color: '#FDCB6E' },
  { word: 'LUA', emoji: '🌙', color: '#A29BFE' },
  { word: 'MALA', emoji: '🧳', color: '#FD79A8' },
  { word: 'NUVEM', emoji: '☁️', color: '#74B9FF' },
  { word: 'PIPA', emoji: '🪁', color: '#55EFC4' },
  { word: 'RATO', emoji: '🐭', color: '#FAB1A0' },
  { word: 'SAPO', emoji: '🐸', color: '#55EFC4' },
  { word: 'TREM', emoji: '🚂', color: '#FF7675' },
  { word: 'URSO', emoji: '🐻', color: '#A29BFE' },
  { word: 'VELA', emoji: '🕯️', color: '#FFEAA7' },
];

// --- STATE ---
let score = 0;
let currentSection = 'alfabeto';
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;
const QUIZ_TOTAL = 10;

// Voice Settings State
let selectedVoiceURI = localStorage.getItem('click_letras_voice_uri') || '';
let voiceSpeed = parseFloat(localStorage.getItem('click_letras_voice_speed')) || 0.95;
let voicePitch = parseFloat(localStorage.getItem('click_letras_voice_pitch')) || 1.1;

// --- DOM REFS ---
const scoreValue = document.getElementById('score-value');
const navTabs = document.querySelectorAll('.nav-tab');
const sections = document.querySelectorAll('.section');
const alphabetGrid = document.getElementById('alphabet-grid');
const wordsGrid = document.getElementById('words-grid');
const modalOverlay = document.getElementById('modal-overlay');
const modalLetter = document.getElementById('modal-letter');
const modalEmoji = document.getElementById('modal-emoji');
const modalWord = document.getElementById('modal-word');
const modalPhonetic = document.getElementById('modal-phonetic');
const modalBtnSpeak = document.getElementById('modal-btn-speak');

// Voice Settings DOM
const btnSettings = document.getElementById('btn-settings');
const voiceSettingsOverlay = document.getElementById('voice-settings-overlay');
const voiceSettingsClose = document.getElementById('voice-settings-close');
const voiceSelect = document.getElementById('voice-select');
const voiceSpeedInput = document.getElementById('voice-speed');
const voicePitchInput = document.getElementById('voice-pitch');
const voiceSpeedVal = document.getElementById('voice-speed-val');
const voicePitchVal = document.getElementById('voice-pitch-val');
const btnTestVoice = document.getElementById('btn-test-voice');

// Quiz DOM
const quizProgress = document.getElementById('quiz-progress');
const quizEmojiDisplay = document.getElementById('quiz-emoji-display');
const quizWordDisplay = document.getElementById('quiz-word-display');
const quizHint = document.getElementById('quiz-hint');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');
const quizCard = document.getElementById('quiz-card');
const quizResult = document.getElementById('quiz-result');
const resultEmoji = document.getElementById('result-emoji');
const resultTitle = document.getElementById('result-title');
const resultScore = document.getElementById('result-score');
const btnRestart = document.getElementById('btn-restart');

// --- INIT ---
function init() {
  renderAlphabet();
  renderWords();
  renderLudicBackground();
  setupNavigation();
  setupModal();
  setupTheme();
  setupQuiz();
  setupVoiceSettings();
  setupMeuNome();
  setupSilabas();
  setupCompleteAPalavra();
  setupMatematica();
  updateScore(0);

  setupStartupFlow();
}

// --- AUDIO SYNTHESIZER FOR PLAYFUL SOUNDS ---
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playPlayfulChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
      gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.35);
    });
  } catch (e) { }
}

function playPopSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) { }
}

function playCelebrationFanfare() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const melody = [
      { f: 523.25, d: 0.15 }, { f: 659.25, d: 0.15 }, { f: 783.99, d: 0.15 },
      { f: 1046.50, d: 0.4 }
    ];
    let now = ctx.currentTime;
    melody.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + n.d);
      now += n.d * 0.8;
    });
  } catch (e) { }
}

function createBalloons() {
  const container = document.getElementById('welcome-balloons');
  if (!container) return;
  container.innerHTML = '';
  const balloonEmojis = ['🎈', '🎈', '🎈', '🎉', '⭐', '✨', '🎈'];
  const colors = ['#FF7675', '#74B9FF', '#55EFC4', '#FFEAA7', '#A29BFE', '#FD79A8'];

  for (let i = 0; i < 22; i++) {
    const b = document.createElement('div');
    b.className = 'celebration-balloon';
    b.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    b.style.left = (Math.random() * 90 + 5) + 'vw';
    b.style.color = colors[Math.floor(Math.random() * colors.length)];
    b.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
    b.style.animationDelay = (Math.random() * 1.5) + 's';
    container.appendChild(b);
    setTimeout(() => b.remove(), 5000);
  }
}

function spawnSplashABCLetters() {
  const layer = document.getElementById('splash-abc-layer');
  if (!layer) return;
  layer.innerHTML = '';
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const colors = ['#FF7675', '#74B9FF', '#55EFC4', '#FFEAA7', '#A29BFE', '#FD79A8', '#FAB1A0'];

  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.className = 'floating-abc';
    el.textContent = letters[Math.floor(Math.random() * letters.length)];
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.left = Math.random() * 90 + 'vw';
    el.style.top = Math.random() * 90 + 'vh';
    el.style.fontSize = (Math.random() * 22 + 24) + 'px';
    el.style.animationDuration = (Math.random() * 4 + 3) + 's';
    el.style.animationDelay = (Math.random() * 2) + 's';
    layer.appendChild(el);
  }
}

// --- STARTUP FLOW ---
function setupStartupFlow() {
  const appContainer = document.querySelector('.app-container');
  const startupFlow = document.getElementById('startup-flow');
  const splashScreen = document.getElementById('splash-screen');

  const loginScreen = document.getElementById('login-screen');
  const welcomeScreen = document.getElementById('welcome-screen');
  const loginInput = document.getElementById('login-name-input');
  const btnLogin = document.getElementById('btn-login');
  const welcomeMessage = document.getElementById('welcome-message');

  // Hide main app initially
  appContainer.style.display = 'none';

  // Play initial chime on user interaction or delayed
  document.addEventListener('click', () => getAudioContext(), { once: true });
  setTimeout(() => playPlayfulChime(), 400);

  // Check if session exists (to pre-fill input if desired)
  const savedName = sessionStorage.getItem('clickletras_child_name');
  if (savedName) {
    loginInput.value = savedName;
    btnLogin.disabled = false;
  }

  // 1. Animated Splash Screen Sequence
  splashScreen.style.display = 'flex';
  loginScreen.style.display = 'none';

  // Play a few magical sounds while flying through the road
  setTimeout(() => playPlayfulChime(), 1000);
  setTimeout(() => playPopSound(), 2200);
  setTimeout(() => playPopSound(), 3000);

  // At 3.8s, show the logo zooming in
  setTimeout(() => {
    const logoContainer = document.getElementById('splash-logo-container');
    if (logoContainer) logoContainer.classList.add('show');

    // Play Fanfare & Speak Welcome
    playCelebrationFanfare();
    if (typeof speakText === 'function') {
      speakText("Bem-vindo ao ClickLetras! Vamos aprender brincando!");
    }
  }, 3800);

  // At 8.5s, fade out the splash screen and show login screen
  setTimeout(() => {
    splashScreen.style.opacity = '0';
    setTimeout(() => {
      splashScreen.style.display = 'none';
      loginScreen.style.display = 'flex';
      setTimeout(() => {
        loginInput.focus();
      }, 100);
    }, 1000);
  }, 8500);

  // Mascot interaction
  const loginMascot = document.getElementById('login-mascot');
  if (loginMascot) {
    loginMascot.addEventListener('click', () => {
      playPopSound();
      loginMascot.style.transform = 'scale(1.4) rotate(20deg)';
      setTimeout(() => loginMascot.style.transform = '', 300);
    });
  }

  // Login Input Logic
  loginInput.addEventListener('input', () => {
    playPopSound();
    if (loginInput.value.trim().length > 0) {
      btnLogin.disabled = false;
    } else {
      btnLogin.disabled = true;
    }
  });

  // Login Submit
  btnLogin.addEventListener('click', () => {
    const name = loginInput.value.trim();
    if (name) {
      sessionStorage.setItem('clickletras_child_name', name);
      // Pre-fill the "Meu Nome" section if available
      const meuNomeInput = document.getElementById('nome-input');
      if (meuNomeInput) {
        meuNomeInput.value = name;
        meuNomeInput.dispatchEvent(new Event('input'));
      }
      playPopSound();
      loginScreen.style.opacity = '0';
      setTimeout(() => {
        loginScreen.style.display = 'none';
        showWelcome(name);
      }, 500);
    }
  });

  loginInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !btnLogin.disabled) {
      btnLogin.click();
    }
  });

  function showWelcome(name) {
    welcomeMessage.textContent = `Olá, ${name}! Seja muito bem-vindo(a) ao ClickLetras! Vamos aprender brincando?`;
    welcomeScreen.style.display = 'flex';

    // Celebration effects: Confetti + Balloons + Fanfare!
    createConfetti();
    createBalloons();
    playCelebrationFanfare();

    // Voice greeting
    setTimeout(() => {
      if (typeof speakText === 'function') {
        speakText(`Olá ${name}! Seja muito bem-vindo ao Click Letras! Vamos aprender brincando?`);
      }
    }, 400);

    // Transition to main app
    setTimeout(() => {
      welcomeScreen.style.opacity = '0';
      setTimeout(() => {
        startupFlow.style.display = 'none';
        appContainer.style.display = '';
        showMainMenu();
      }, 800);
    }, 4200);
  }
}

// --- LUDIC BACKGROUND ELEMENTS ---
function renderLudicBackground() {
  const container = document.getElementById('ludic-background');
  if (!container) return;

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const emojis = ['☁️', '⭐', '🎈', '🦋', '✏️', '📚', '☀️', '🎵'];

  const totalElements = 35;

  for (let i = 0; i < totalElements; i++) {
    const el = document.createElement('span');
    el.classList.add('ludic-element');

    const rand = Math.random();
    if (rand < 0.5) {
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    } else if (rand < 0.75) {
      el.textContent = letters[Math.floor(Math.random() * letters.length)];
    } else {
      el.textContent = numbers[Math.floor(Math.random() * numbers.length)];
    }

    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = Math.random() * 100 + 'vh';
    el.style.fontSize = (Math.random() * 40 + 20) + 'px';

    // Vary speed and stagger starts
    el.style.animationDuration = (Math.random() * 25 + 15) + 's';
    el.style.animationDelay = -(Math.random() * 30) + 's';

    container.appendChild(el);
  }
}

// --- NAVIGATION ---
function setupNavigation() {
  // Nav tab clicks (for Portuguese sub-games)
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.section;
      switchSection(target);
    });
  });

  // Category hub clicks
  const catPt = document.getElementById('category-portugues');
  if (catPt) catPt.addEventListener('click', showCategoriaPT);

  const catMat = document.getElementById('category-matematica');
  if (catMat) catMat.addEventListener('click', showCategoriaMAT);

  // Logo click → back to main menu
  document.getElementById('logo').addEventListener('click', (e) => {
    e.preventDefault();
    showMainMenu();
  });
}

function switchSection(sectionId) {
  currentSection = sectionId;
  navTabs.forEach(t => t.classList.toggle('active', t.dataset.section === sectionId));
  sections.forEach(s => {
    s.classList.remove('active');
    if (s.id === 'section-' + sectionId) {
      s.classList.add('active');
    }
  });

  if (sectionId === 'quiz') {
    resetQuiz();
  }

  if (sectionId === 'complete') {
    initCompleteAPalavra();
  }

  if (sectionId === 'matematica') {
    showMatHub();
  }
}

// --- CATEGORY NAVIGATION ---

function showMainMenu() {
  // Show hero + category hub
  const hero = document.getElementById('hero-section');
  hero.style.display = '';

  // Hide nav-tabs
  document.getElementById('nav-tabs').style.display = 'none';

  // Hide all game sections
  sections.forEach(s => s.classList.remove('active'));

  // Reset current section
  currentSection = null;
}

function showCategoriaPT() {
  // Hide hero
  document.getElementById('hero-section').style.display = 'none';

  // Show nav-tabs (Portuguese games only)
  const navTabsEl = document.getElementById('nav-tabs');
  navTabsEl.style.display = 'flex';
  navTabsEl.style.animation = 'none';
  void navTabsEl.offsetWidth;
  navTabsEl.style.animation = 'fadeInUp 0.3s ease';

  // Activate Alfabeto by default
  switchSection('alfabeto');
}

function showCategoriaMAT() {
  // Hide hero
  document.getElementById('hero-section').style.display = 'none';

  // Hide nav-tabs (Matemática has its own internal nav)
  document.getElementById('nav-tabs').style.display = 'none';

  // Show the Matemática section
  sections.forEach(s => s.classList.remove('active'));
  const matSection = document.getElementById('section-matematica');
  matSection.classList.add('active');
  currentSection = 'matematica';
  showMatHub();
}

// --- SCORE ---
function updateScore(points) {
  score += points;
  scoreValue.textContent = score;
  if (points > 0) {
    scoreValue.parentElement.style.animation = 'none';
    scoreValue.parentElement.offsetHeight; // reflow
    scoreValue.parentElement.style.animation = 'correctPulse 0.4s ease';
  }
}

// --- ALPHABET ---
function renderAlphabet() {
  alphabetGrid.innerHTML = '';
  ALPHABET_DATA.forEach((data, i) => {
    const card = document.createElement('div');
    card.classList.add('letter-card');
    card.style.setProperty('--card-color', data.color);
    card.style.animationDelay = (i * 30) + 'ms';
    card.innerHTML = `
      <span class="letter-char">${data.letter}</span>
      <span class="letter-word">${data.word}</span>
      <span class="letter-emoji">${data.emoji}</span>
    `;
    card.addEventListener('click', (e) => {
      card.classList.remove('clicked');
      void card.offsetWidth;
      card.classList.add('clicked');
      createSparkles(e);
      speakText(data.letter);
      updateScore(1);
      openModal(data);
    });
    alphabetGrid.appendChild(card);
  });
}

// --- WORDS ---
function renderWords() {
  wordsGrid.innerHTML = '';
  WORDS_DATA.forEach((data) => {
    const card = document.createElement('div');
    card.classList.add('word-card');
    card.style.setProperty('--card-color', data.color);

    const lettersHTML = data.word.split('').map(l =>
      `<span class="word-letter-span">${l}</span>`
    ).join('');

    card.innerHTML = `
      <div class="word-emoji">${data.emoji}</div>
      <div class="word-text">${data.word}</div>
      <div class="word-letters">${lettersHTML}</div>
    `;
    card.addEventListener('click', (e) => {
      createSparkles(e);
      speakWord(data.word, card);
      updateScore(2);
    });
    wordsGrid.appendChild(card);
  });
}

function speakWord(word, card) {
  const spans = card.querySelectorAll('.word-letter-span');

  // Speak the full word
  speakText(word);

  // Animate letters sequentially
  spans.forEach((span, i) => {
    setTimeout(() => {
      span.style.background = 'var(--primary)';
      span.style.color = 'white';
      span.style.transform = 'scale(1.2)';
      span.style.transition = 'all 0.2s ease';
    }, i * 200);

    setTimeout(() => {
      span.style.background = 'rgba(255,255,255,0.08)';
      span.style.color = 'var(--text-secondary)';
      span.style.transform = 'scale(1)';
    }, i * 200 + 600);
  });
}

// --- MODAL ---
function setupModal() {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modalBtnSpeak.addEventListener('click', () => {
    const letter = modalLetter.textContent;
    const word = modalWord.textContent;
    speakText(letter + ' de ' + word);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(data) {
  modalLetter.textContent = data.letter;
  modalEmoji.textContent = data.emoji;
  modalWord.textContent = data.word;
  modalPhonetic.textContent = `Pronúncia: "${data.phonetic}"`;
  modalOverlay.classList.add('active');

  // Auto-speak
  setTimeout(() => {
    speakText(data.letter + ' de ' + data.word);
  }, 400);
}

function closeModal() {
  modalOverlay.classList.remove('active');
}

// --- QUIZ ---
function setupQuiz() {
  btnRestart.addEventListener('click', resetQuiz);
}

function resetQuiz() {
  quizQuestions = generateQuizQuestions();
  currentQuizIndex = 0;
  quizScore = 0;
  quizCard.style.display = 'block';
  quizResult.classList.remove('active');
  quizResult.style.display = 'none';
  renderQuizProgress();
  showQuizQuestion();
}

function generateQuizQuestions() {
  const shuffled = [...ALPHABET_DATA].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, QUIZ_TOTAL);
}

function renderQuizProgress() {
  quizProgress.innerHTML = '';
  for (let i = 0; i < QUIZ_TOTAL; i++) {
    const dot = document.createElement('div');
    dot.classList.add('quiz-dot');
    if (i === currentQuizIndex) dot.classList.add('current');
    quizProgress.appendChild(dot);
  }
}

function showQuizQuestion() {
  if (currentQuizIndex >= QUIZ_TOTAL) {
    showQuizResult();
    return;
  }

  const question = quizQuestions[currentQuizIndex];
  quizEmojiDisplay.textContent = question.emoji;
  quizWordDisplay.textContent = question.word;
  quizHint.textContent = `Qual letra começa "${question.word}"?`;
  quizFeedback.textContent = '';
  quizFeedback.className = 'quiz-feedback';

  // Generate options
  const correctLetter = question.letter;
  let options = [correctLetter];
  const allLetters = ALPHABET_DATA.map(d => d.letter).filter(l => l !== correctLetter);

  while (options.length < 4) {
    const random = allLetters[Math.floor(Math.random() * allLetters.length)];
    if (!options.includes(random)) options.push(random);
  }

  options.sort(() => Math.random() - 0.5);

  quizOptions.innerHTML = '';
  options.forEach(letter => {
    const btn = document.createElement('button');
    btn.classList.add('quiz-option');
    btn.textContent = letter;
    btn.addEventListener('click', () => handleQuizAnswer(btn, letter, correctLetter));
    quizOptions.appendChild(btn);
  });

  // Speak prompt
  setTimeout(() => speakText(question.word), 300);

  renderQuizProgress();
}

function handleQuizAnswer(btn, selected, correct) {
  const allBtns = quizOptions.querySelectorAll('.quiz-option');
  allBtns.forEach(b => b.disabled = true);

  const dots = quizProgress.querySelectorAll('.quiz-dot');

  if (selected === correct) {
    btn.classList.add('correct');
    quizFeedback.textContent = '🎉 Muito bem! Parabéns!';
    quizFeedback.className = 'quiz-feedback correct';
    quizScore++;
    updateScore(5);
    dots[currentQuizIndex].classList.remove('current');
    dots[currentQuizIndex].classList.add('correct');
    speakText('Parabéns! Correto!');
    createConfetti();
  } else {
    btn.classList.add('wrong');
    quizFeedback.textContent = `❌ Ops! A letra certa é "${correct}"`;
    quizFeedback.className = 'quiz-feedback wrong';
    dots[currentQuizIndex].classList.remove('current');
    dots[currentQuizIndex].classList.add('wrong');
    speakText('Tente novamente! A resposta correta é ' + correct);

    // Highlight correct
    allBtns.forEach(b => {
      if (b.textContent === correct) b.classList.add('correct');
    });
  }

  currentQuizIndex++;

  setTimeout(() => {
    showQuizQuestion();
  }, 2000);
}

function showQuizResult() {
  quizCard.style.display = 'none';
  quizFeedback.textContent = '';
  quizResult.style.display = 'block';
  quizResult.classList.add('active');

  const percentage = Math.round((quizScore / QUIZ_TOTAL) * 100);

  if (percentage >= 80) {
    resultEmoji.textContent = '🏆';
    resultTitle.textContent = 'Incrível! Você é demais!';
    createConfetti();
  } else if (percentage >= 50) {
    resultEmoji.textContent = '⭐';
    resultTitle.textContent = 'Muito bom! Continue assim!';
  } else {
    resultEmoji.textContent = '💪';
    resultTitle.textContent = 'Bom esforço! Tente de novo!';
  }

  resultScore.textContent = `Você acertou ${quizScore} de ${QUIZ_TOTAL} perguntas (${percentage}%)`;
  speakText(resultTitle.textContent);
}

// --- SPEECH SYNTHESIS ---
function getRankedPortugueseVoices() {
  if (!('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  const ptVoices = voices.filter(v => v.lang.startsWith('pt'));

  // Sort function to prioritize natural / human voices
  ptVoices.sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();

    // 1. Check for "natural" or "online" or "neural" (Edge or Cloud high-quality voices)
    const isNaturalA = nameA.includes('natural') || nameA.includes('online') || nameA.includes('neural');
    const isNaturalB = nameB.includes('natural') || nameB.includes('online') || nameB.includes('neural');
    if (isNaturalA && !isNaturalB) return -1;
    if (!isNaturalA && isNaturalB) return 1;

    // 2. Check for Google voice (Chrome/Android high quality)
    const isGoogleA = nameA.includes('google');
    const isGoogleB = nameB.includes('google');
    if (isGoogleA && !isGoogleB) return -1;
    if (!isGoogleA && isGoogleB) return 1;

    // 3. Check for macOS Siri / Daniel / Luciana
    const isPremiumAppleA = nameA.includes('siri') || nameA.includes('luciana') || nameA.includes('daniel');
    const isPremiumAppleB = nameB.includes('siri') || nameB.includes('luciana') || nameB.includes('daniel');
    if (isPremiumAppleA && !isPremiumAppleB) return -1;
    if (!isPremiumAppleA && isPremiumAppleB) return 1;

    // 4. Prioritize Brazilian Portuguese (pt-BR) over European Portuguese (pt-PT)
    const isBRA = a.lang.toLowerCase().includes('br') || a.lang.toLowerCase().includes('pt_br');
    const isBRB = b.lang.toLowerCase().includes('br') || b.lang.toLowerCase().includes('pt_br');
    if (isBRA && !isBRB) return -1;
    if (!isBRA && isBRB) return 1;

    return 0;
  });

  return ptVoices;
}

function loadVoiceOptions() {
  if (!('speechSynthesis' in window) || !voiceSelect) return;
  const ptVoices = getRankedPortugueseVoices();

  voiceSelect.innerHTML = '';
  if (ptVoices.length === 0) {
    const opt = document.createElement('option');
    opt.textContent = 'Nenhuma voz em português encontrada';
    opt.disabled = true;
    voiceSelect.appendChild(opt);
    return;
  }

  ptVoices.forEach(voice => {
    const opt = document.createElement('option');
    opt.value = voice.voiceURI;

    // Customize label based on properties to help the user identify premium/human voices
    let label = voice.name;
    const nameLower = voice.name.toLowerCase();

    if (nameLower.includes('natural') || nameLower.includes('online') || nameLower.includes('neural')) {
      label = `✨ Voz Humana (Natural) - ${voice.name}`;
    } else if (nameLower.includes('google')) {
      label = `✨ Voz Google (Excelente) - ${voice.name}`;
    } else if (nameLower.includes('siri') || nameLower.includes('luciana') || nameLower.includes('daniel')) {
      label = `✨ Voz Siri (Premium) - ${voice.name}`;
    }

    opt.textContent = label;

    if (voice.voiceURI === selectedVoiceURI) {
      opt.selected = true;
    }
    voiceSelect.appendChild(opt);
  });

  // If no voice is stored yet, auto-select the best (ranked first)
  if (!selectedVoiceURI && ptVoices.length > 0) {
    selectedVoiceURI = ptVoices[0].voiceURI;
    localStorage.setItem('click_letras_voice_uri', selectedVoiceURI);
    voiceSelect.value = selectedVoiceURI;
  }
}

function setupVoiceSettings() {
  // Open Settings Modal
  btnSettings.addEventListener('click', () => {
    voiceSettingsOverlay.classList.add('active');
    loadVoiceOptions();
    updatePresetHighlight();
  });

  // Close Settings Modal
  voiceSettingsClose.addEventListener('click', () => {
    voiceSettingsOverlay.classList.remove('active');
  });

  voiceSettingsOverlay.addEventListener('click', (e) => {
    if (e.target === voiceSettingsOverlay) {
      voiceSettingsOverlay.classList.remove('active');
    }
  });

  // Voice Select handler
  voiceSelect.addEventListener('change', () => {
    selectedVoiceURI = voiceSelect.value;
    localStorage.setItem('click_letras_voice_uri', selectedVoiceURI);
    updatePresetHighlight();
  });

  // Range Sliders
  voiceSpeedInput.value = voiceSpeed;
  voiceSpeedVal.textContent = voiceSpeed.toFixed(2) + 'x';
  voiceSpeedInput.addEventListener('input', () => {
    voiceSpeed = parseFloat(voiceSpeedInput.value);
    voiceSpeedVal.textContent = voiceSpeed.toFixed(2) + 'x';
    localStorage.setItem('click_letras_voice_speed', voiceSpeed);
  });

  voicePitchInput.value = voicePitch;
  voicePitchVal.textContent = voicePitch.toFixed(2) + 'x';
  voicePitchInput.addEventListener('input', () => {
    voicePitch = parseFloat(voicePitchInput.value);
    voicePitchVal.textContent = voicePitch.toFixed(2) + 'x';
    localStorage.setItem('click_letras_voice_pitch', voicePitch);
  });

  // Test Voice
  btnTestVoice.addEventListener('click', () => {
    speakText('Olá! Esta é a minha nova voz. Como eu estou soando?');
  });

  // --- Voice Preset Buttons ---
  // Map preset ID → keywords to search in voice name (priority order)
  const PRESET_KEYWORDS = {
    francisca: ['francisca'],
    antonia: ['antonia', 'antônia', 'tonia'],
    daniel: ['daniel'],
    leila: ['leila'],
  };

  document.querySelectorAll('.voice-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const presetKey = btn.dataset.preset;
      const keywords = PRESET_KEYWORDS[presetKey] || [];
      const voices = window.speechSynthesis.getVoices();

      // Try to find a pt-BR voice matching any keyword
      let match = null;
      for (const kw of keywords) {
        match = voices.find(v =>
          v.lang.startsWith('pt') && v.name.toLowerCase().includes(kw)
        );
        if (match) break;
      }

      // Fallback: try any language voice with keyword
      if (!match) {
        for (const kw of keywords) {
          match = voices.find(v => v.name.toLowerCase().includes(kw));
          if (match) break;
        }
      }

      if (match) {
        selectedVoiceURI = match.voiceURI;
        localStorage.setItem('click_letras_voice_uri', selectedVoiceURI);
        voiceSelect.value = selectedVoiceURI;
        updatePresetHighlight();
        speakText(`Olá! Eu sou ${match.name.split(' ')[0]}. Que legal ouvir minha voz!`);
      } else {
        // Voice not available in this browser/OS — inform user
        btn.style.borderColor = 'var(--accent-red)';
        btn.style.color = 'var(--accent-red)';
        setTimeout(() => {
          btn.style.borderColor = '';
          btn.style.color = '';
        }, 1500);
        speakText('Esta voz não está disponível no seu navegador. Tente o Microsoft Edge para vozes mais naturais!');
      }
    });
  });

  // Initial load
  loadVoiceOptions();
}

// Highlights the preset button matching the current selectedVoiceURI
function updatePresetHighlight() {
  const voices = window.speechSynthesis.getVoices();
  const currentVoice = voices.find(v => v.voiceURI === selectedVoiceURI);
  const name = currentVoice ? currentVoice.name.toLowerCase() : '';

  const PRESET_KEYWORDS = {
    francisca: ['francisca'],
    antonia: ['antonia', 'antônia', 'tonia'],
    daniel: ['daniel'],
    leila: ['leila'],
  };

  document.querySelectorAll('.voice-preset-btn').forEach(btn => {
    const key = btn.dataset.preset;
    const keywords = PRESET_KEYWORDS[key] || [];
    const matches = keywords.some(kw => name.includes(kw));
    btn.classList.toggle('active-preset', matches);
  });
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = voiceSpeed;
  utterance.pitch = voicePitch;

  // Try to find the selected voice or best Portuguese voice
  const voices = window.speechSynthesis.getVoices();
  let voiceToUse = voices.find(v => v.voiceURI === selectedVoiceURI);

  if (!voiceToUse) {
    // Fallback: search for the best ranked Portuguese voice
    const ptVoices = getRankedPortugueseVoices();
    if (ptVoices.length > 0) {
      voiceToUse = ptVoices[0];
      selectedVoiceURI = voiceToUse.voiceURI;
      localStorage.setItem('click_letras_voice_uri', selectedVoiceURI);
    }
  }

  if (voiceToUse) {
    utterance.voice = voiceToUse;
  }

  window.speechSynthesis.speak(utterance);
}

// Load voices
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoiceOptions();
  };
}

// --- VISUAL EFFECTS ---
function createSparkles(e) {
  const emojis = ['✨', '⭐', '🌟', '💫', '🎵'];
  for (let i = 0; i < 5; i++) {
    const sparkle = document.createElement('span');
    sparkle.classList.add('sparkle');
    sparkle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    sparkle.style.left = (e.clientX + (Math.random() - 0.5) * 60) + 'px';
    sparkle.style.top = (e.clientY + (Math.random() - 0.5) * 60) + 'px';
    sparkle.style.fontSize = (Math.random() * 16 + 14) + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  }
}

function createConfetti() {
  const colors = ['#FF7675', '#74B9FF', '#55EFC4', '#FFEAA7', '#A29BFE', '#FD79A8', '#FAB1A0', '#FDCB6E'];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.top = '-10px';
    piece.style.width = (Math.random() * 8 + 5) + 'px';
    piece.style.height = (Math.random() * 8 + 5) + 'px';
    piece.style.animationDuration = (Math.random() * 1.5 + 1) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3000);
  }
}

// ============================
// MEU NOME - Vowel Activity
// ============================

// Mapping of accented vowels → base vowel
const VOWEL_MAP = {
  'A': ['A', 'a', 'Á', 'á', 'À', 'à', 'Â', 'â', 'Ã', 'ã', 'Ä', 'ä'],
  'E': ['E', 'e', 'É', 'é', 'È', 'è', 'Ê', 'ê', 'Ë', 'ë'],
  'I': ['I', 'i', 'Í', 'í', 'Ì', 'ì', 'Î', 'î', 'Ï', 'ï'],
  'O': ['O', 'o', 'Ó', 'ó', 'Ò', 'ò', 'Ô', 'ô', 'Õ', 'õ', 'Ö', 'ö'],
  'U': ['U', 'u', 'Ú', 'ú', 'Ù', 'ù', 'Û', 'û', 'Ü', 'ü'],
};

// Build reverse map: char → base vowel
const CHAR_TO_VOWEL = {};
Object.entries(VOWEL_MAP).forEach(([base, chars]) => {
  chars.forEach(c => { CHAR_TO_VOWEL[c] = base; });
});

// Helper function to get base vowel for any character
function getBaseVowel(char) {
  if (!char) return null;
  if (CHAR_TO_VOWEL[char]) return CHAR_TO_VOWEL[char];
  const normalized = char.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  return ['A', 'E', 'I', 'O', 'U'].includes(normalized) ? normalized : null;
}

// Positive messages for correct answers
const CORRECT_MESSAGES = [
  '🎉 Incrível! Você acertou todas as vogais!',
  '🌟 Parabéns! Você é demais!',
  '🏆 Perfeito! Que criança inteligente!',
  '🎊 Muito bem! Continue assim!',
  '💫 Sensacional! Você é um(a) campeão(ã)!',
  '🥳 Arrasou! Acertou tudo!',
];

// Error messages
const ERROR_MESSAGES = [
  'Quase lá! Olha as vogais marcadas no seu nome e tente novamente! 💪',
  'Ops! Não foi dessa vez. Observe as letras coloridas e tente de novo! 🔍',
  'Hm... verifique as vogais destacadas no seu nome e tente outra vez! 😊',
];

// State for Meu Nome activity
let nomeState = {
  name: '',
  vogaisCorrectas: new Set(),
  vogaisSelecionadas: new Set(),
  tentativas: 0,
};

// Sound effects use the existing getAudioContext()

function playSuccessSound() {
  try {
    const ctx = getAudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      const startTime = ctx.currentTime + i * 0.12;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.35, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);
      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  } catch (e) { /* ignore audio errors */ }
}

function playErrorSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(130, ctx.currentTime + 0.35);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.55);
  } catch (e) { /* ignore audio errors */ }
}

function getVogaisDoNome(name) {
  const found = new Set();
  if (!name) return found;
  for (const char of name) {
    const base = getBaseVowel(char);
    if (base) found.add(base);
  }
  return found;
}

function setupMeuNome() {
  // Guard: prevent multiple initializations (init() could be called more than once)
  if (setupMeuNome._initialized) return;
  setupMeuNome._initialized = true;

  const nomeInput = document.getElementById('nome-input');
  const nomePreview = document.getElementById('nome-input-preview');
  const btnConfirmar = document.getElementById('nome-btn-confirmar');
  const btnVerificar = document.getElementById('nome-btn-verificar');
  const btnRecomecar = document.getElementById('nome-btn-recomecar');
  const vogalBtns = document.querySelectorAll('.vogal-btn');
  const stepInput = document.getElementById('nome-step-input');
  const stepVogais = document.getElementById('nome-step-vogais');
  const mascot = document.getElementById('nome-mascot');
  const nomeFeedback = document.getElementById('nome-feedback');

  // Bail out if essential elements are missing
  if (!nomeInput || !btnVerificar || !btnConfirmar) return;

  // --- Mascots cycling ---
  const mascots = ['🦊', '🐨', '🐸', '🦁', '🐙', '🦋', '🐧', '🐳'];
  let mascotIdx = 0;

  // --- Live preview of name letters ---
  nomeInput.addEventListener('input', () => {
    const val = nomeInput.value;

    // Update preview
    nomePreview.innerHTML = '';
    if (val.trim().length > 0) {
      for (const char of val) {
        const span = document.createElement('span');
        span.classList.add('nome-preview-letter');
        const base = getBaseVowel(char);
        if (base) {
          span.classList.add('nome-preview-vowel');
          span.style.setProperty('--vowel-color', getVowelColor(base));
        }
        span.textContent = char.toUpperCase();
        nomePreview.appendChild(span);
      }
    }

    // Enable/disable button
    btnConfirmar.disabled = val.trim().length < 2;

    // Cycle mascot
    mascotIdx = (mascotIdx + 1) % mascots.length;
    mascot.textContent = mascots[mascotIdx];
    mascot.style.animation = 'none';
    void mascot.offsetWidth;
    mascot.style.animation = 'mascotBounce 0.4s ease';
  });

  // Confirm name → go to vowel activity
  btnConfirmar.addEventListener('click', () => {
    const name = nomeInput.value.trim();
    if (name.length < 2) return;
    startNomeActivity(name);
  });

  nomeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnConfirmar.click();
  });

  // Toggle vowel selection
  vogalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ignore clicks while buttons are disabled (during feedback animation)
      if (btn.disabled) return;

      const v = btn.dataset.vogal;
      if (btn.classList.contains('selected')) {
        btn.classList.remove('selected');
        nomeState.vogaisSelecionadas.delete(v);
      } else {
        btn.classList.add('selected');
        nomeState.vogaisSelecionadas.add(v);
      }
      // Enable verify once at least one vowel is selected
      btnVerificar.disabled = nomeState.vogaisSelecionadas.size === 0;
    });
  });

  // Verify answer — use a single named handler to prevent duplicates
  btnVerificar.addEventListener('click', handleVerificarClick);

  // Restart → go back to input
  btnRecomecar.addEventListener('click', resetNomeActivity);
}

// Debounced handler to prevent rapid double-clicks
let _verificarInProgress = false;
function handleVerificarClick() {
  if (_verificarInProgress) return;
  _verificarInProgress = true;
  verificarResposta();
  // Release the lock after animations settle
  setTimeout(() => { _verificarInProgress = false; }, 800);
}

function getVowelColor(vowel) {
  const colors = { A: '#FF7675', E: '#74B9FF', I: '#55EFC4', O: '#FFEAA7', U: '#A29BFE' };
  return colors[vowel] || '#FD79A8';
}

function startNomeActivity(name) {
  nomeState.name = name;
  nomeState.vogaisCorrectas = getVogaisDoNome(name);
  nomeState.vogaisSelecionadas = new Set();
  nomeState.tentativas = 0;

  // Reset vowel buttons
  document.querySelectorAll('.vogal-btn').forEach(btn => {
    btn.classList.remove('selected', 'correct-vogal', 'wrong-vogal', 'missed-vogal');
    btn.disabled = false;
  });

  // Clear feedback
  const nomeFeedback = document.getElementById('nome-feedback');
  nomeFeedback.innerHTML = '';
  nomeFeedback.className = 'nome-feedback';

  // Disable verify initially
  document.getElementById('nome-btn-verificar').disabled = true;

  // Show name display
  document.getElementById('nome-display-name').textContent = name;

  // Render name letters with vowel highlights
  renderNomeLetters(name);

  // Switch screens
  document.getElementById('nome-step-input').style.display = 'none';
  document.getElementById('nome-step-vogais').style.display = 'block';

  // Speak greeting
  setTimeout(() => {
    speakText(`Olá, ${name}! Quais vogais existem no seu nome?`);
  }, 500);
}

function renderNomeLetters(name) {
  const container = document.getElementById('nome-letters-display');
  container.innerHTML = '';

  for (let i = 0; i < name.length; i++) {
    const char = name[i];
    const span = document.createElement('span');
    span.classList.add('nome-letter-card');
    span.dataset.index = i;

    const base = getBaseVowel(char);
    if (base) {
      span.classList.add('is-vowel');
      span.style.setProperty('--letter-color', getVowelColor(base));
      span.dataset.vowelBase = base;
    }

    span.textContent = char.toUpperCase();
    span.style.animationDelay = (i * 60) + 'ms';
    container.appendChild(span);
  }
}

function verificarResposta() {
  const btnVerificar = document.getElementById('nome-btn-verificar');
  btnVerificar.disabled = true; // Disable to prevent multiple clicks during validation

  nomeState.tentativas++;
  const correct = nomeState.vogaisCorrectas;
  const selected = nomeState.vogaisSelecionadas;

  const nomeFeedback = document.getElementById('nome-feedback');
  const vogalBtns = document.querySelectorAll('.vogal-btn');
  const nomeLetters = document.querySelectorAll('.nome-letter-card.is-vowel');

  // Compare sets (order independent, unique vowels)
  const isCorrect =
    correct.size === selected.size &&
    [...correct].every(v => selected.has(v));

  // Disable buttons while showing result
  vogalBtns.forEach(btn => {
    btn.classList.remove('correct-vogal', 'wrong-vogal', 'missed-vogal');
    btn.disabled = true;
  });

  if (isCorrect) {
    // === CORRECT ===
    playSuccessSound();
    createConfetti();
    updateScore(10);

    vogalBtns.forEach(btn => {
      if (correct.has(btn.dataset.vogal)) {
        btn.classList.add('correct-vogal');
      }
    });

    // Celebrate letters
    nomeLetters.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('celebrating');
      }, i * 80);
    });

    const msg = CORRECT_MESSAGES[Math.floor(Math.random() * CORRECT_MESSAGES.length)];
    nomeFeedback.innerHTML = `
      <div class="nome-feedback-icon">🎉</div>
      <div class="nome-feedback-text">${msg}</div>
      <div class="nome-feedback-stars">⭐⭐⭐</div>
    `;
    nomeFeedback.className = 'nome-feedback nome-feedback-correct';
    speakText(`Parabéns, ${nomeState.name}! Você acertou todas as vogais do seu nome!`);

    // After celebrating, re-enable buttons so the child can try another name
    setTimeout(() => {
      vogalBtns.forEach(btn => {
        btn.disabled = false;
      });
    }, 3000);

  } else {
    // === INCORRECT ===
    playErrorSound();

    vogalBtns.forEach(btn => {
      const v = btn.dataset.vogal;
      if (correct.has(v) && selected.has(v)) {
        btn.classList.add('correct-vogal'); // correctly selected
      } else if (!correct.has(v) && selected.has(v)) {
        btn.classList.add('wrong-vogal');   // wrongly selected
      } else if (correct.has(v) && !selected.has(v)) {
        btn.classList.add('missed-vogal');  // should have selected
      }
    });

    // Shake wrong letter cards
    nomeLetters.forEach(el => {
      if (!selected.has(el.dataset.vowelBase)) {
        el.classList.add('shake-letter');
        setTimeout(() => el.classList.remove('shake-letter'), 600);
      }
    });

    const errMsg = ERROR_MESSAGES[Math.min(nomeState.tentativas - 1, ERROR_MESSAGES.length - 1)];
    const correctList = [...correct].sort().join(', ');
    nomeFeedback.innerHTML = `
      <div class="nome-feedback-icon">😅</div>
      <div class="nome-feedback-text">${errMsg}</div>
      <div class="nome-feedback-hint">Vogais do seu nome: <strong>${correctList}</strong></div>
    `;
    nomeFeedback.className = 'nome-feedback nome-feedback-wrong';
    speakText(`Ops, ${nomeState.name}! Não foi dessa vez. Observe as vogais destacadas e tente de novo!`);

    // Allow retry without losing selection
    setTimeout(() => {
      vogalBtns.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct-vogal', 'wrong-vogal', 'missed-vogal');
      });
      // Re-enable verify button since they still have selections
      btnVerificar.disabled = nomeState.vogaisSelecionadas.size === 0;

      // Pulse the correct vowel letters in the preview
      document.querySelectorAll('.nome-letter-card.is-vowel').forEach(el => {
        el.classList.add('pulse-hint');
        setTimeout(() => el.classList.remove('pulse-hint'), 1500);
      });
    }, 2500);
  }
}

function resetNomeActivity() {
  document.getElementById('nome-step-input').style.display = 'block';
  document.getElementById('nome-step-vogais').style.display = 'none';
  document.getElementById('nome-input').value = '';
  document.getElementById('nome-input-preview').innerHTML = '';
  document.getElementById('nome-btn-confirmar').disabled = true;
  document.getElementById('nome-feedback').innerHTML = '';
  document.getElementById('nome-feedback').className = 'nome-feedback';
  document.querySelectorAll('.vogal-btn').forEach(btn => {
    btn.classList.remove('selected', 'correct-vogal', 'wrong-vogal', 'missed-vogal');
    btn.disabled = false;
  });
  nomeState = { name: '', vogaisCorrectas: new Set(), vogaisSelecionadas: new Set(), tentativas: 0 };
  // Focus input
  setTimeout(() => document.getElementById('nome-input').focus(), 200);
}

// --- START ---
// Use DOMContentLoaded as the single entry point (removed duplicate bare init() call at end of file)
document.addEventListener('DOMContentLoaded', init);

// ==========================================
// COMPLETE A PALAVRA — FULL GAME MODULE
// ==========================================

// Each entry: word, emoji, category, gapIndex (0-based), wrongOptions
const CP_WORDS = [
  { word: 'MAÇÃ', emoji: '🍎', category: 'Frutas', gapIndex: 1, wrong: ['O', 'U', 'I'] },
  { word: 'BOLA', emoji: '⚽', category: 'Brinquedos', gapIndex: 1, wrong: ['A', 'U', 'E'] },
  { word: 'CASA', emoji: '🏠', category: 'Lugares', gapIndex: 0, wrong: ['G', 'T', 'F'] },
  { word: 'PATO', emoji: '🦆', category: 'Animais', gapIndex: 2, wrong: ['A', 'E', 'I'] },
  { word: 'GATO', emoji: '🐱', category: 'Animais', gapIndex: 0, wrong: ['P', 'C', 'B'] },
  { word: 'LOBO', emoji: '🐺', category: 'Animais', gapIndex: 1, wrong: ['A', 'U', 'I'] },
  { word: 'FADA', emoji: '🧚', category: 'Fantasia', gapIndex: 2, wrong: ['O', 'I', 'U'] },
  { word: 'LUA', emoji: '🌙', category: 'Natureza', gapIndex: 0, wrong: ['M', 'P', 'C'] },
  { word: 'SOL', emoji: '☀️', category: 'Natureza', gapIndex: 1, wrong: ['A', 'U', 'I'] },
  { word: 'NUVEM', emoji: '☁️', category: 'Natureza', gapIndex: 2, wrong: ['A', 'O', 'I'] },
  { word: 'TREM', emoji: '🚂', category: 'Veículos', gapIndex: 0, wrong: ['B', 'P', 'L'] },
  { word: 'PIPA', emoji: '🪁', category: 'Brinquedos', gapIndex: 1, wrong: ['A', 'O', 'E'] },
  { word: 'RATO', emoji: '🐭', category: 'Animais', gapIndex: 1, wrong: ['O', 'U', 'I'] },
  { word: 'MALA', emoji: '🧳', category: 'Objetos', gapIndex: 1, wrong: ['O', 'E', 'I'] },
  { word: 'LEÃO', emoji: '🦁', category: 'Animais', gapIndex: 0, wrong: ['P', 'G', 'R'] },
  { word: 'URSO', emoji: '🐻', category: 'Animais', gapIndex: 2, wrong: ['A', 'E', 'I'] },
  { word: 'BARCO', emoji: '⛵', category: 'Veículos', gapIndex: 2, wrong: ['O', 'A', 'I'] },
  { word: 'FLOR', emoji: '🌸', category: 'Natureza', gapIndex: 1, wrong: ['A', 'O', 'I'] },
  { word: 'UVAS', emoji: '🍇', category: 'Frutas', gapIndex: 2, wrong: ['O', 'E', 'I'] },
  { word: 'SAPO', emoji: '🐸', category: 'Animais', gapIndex: 1, wrong: ['O', 'U', 'I'] },
  { word: 'DADO', emoji: '🎲', category: 'Brinquedos', gapIndex: 1, wrong: ['U', 'O', 'I'] },
  { word: 'VELA', emoji: '🕯️', category: 'Objetos', gapIndex: 0, wrong: ['L', 'P', 'G'] },
  { word: 'PEIXE', emoji: '🐟', category: 'Animais', gapIndex: 2, wrong: ['A', 'O', 'U'] },
  { word: 'BOLO', emoji: '🎂', category: 'Comida', gapIndex: 1, wrong: ['A', 'E', 'I'] },
];

const CP_TOTAL = 10;
const CP_MAX_ATTEMPTS = 2;

const CP_CORRECT_MSGS = [
  '🎉 Incrível! Você acertou!',
  '🌟 Parabéns! Que demais!',
  '🔥 Acertou na mosca!',
  '🏆 Perfeito! Muito bem!',
  '💫 Sensacional!',
  '🥳 Arrasei! Acertou!',
  '✨ Que criança inteligente!',
];

const CP_WRONG_MSGS = [
  '😅 Ops! Tente de novo!',
  '🤔 Quase! Uma mais tentativa!',
  '💪 Não desista! Tente outra vez!',
];

let cpState = {
  questions: [],
  index: 0,
  score: 0,
  attempts: 0,
  answered: false,
};

function setupCompleteAPalavra() {
  document.getElementById('cp-btn-restart').addEventListener('click', startCompleteGame);
  // Game is initialized when section becomes active (via switchSection)
}

// Called by switchSection when user navigates to 'complete'
function initCompleteAPalavra() {
  startCompleteGame();
}

function startCompleteGame() {
  // Pick CP_TOTAL random unique questions
  const shuffled = [...CP_WORDS].sort(() => Math.random() - 0.5);
  cpState.questions = shuffled.slice(0, CP_TOTAL);
  cpState.index = 0;
  cpState.score = 0;
  cpState.attempts = 0;
  cpState.answered = false;

  document.getElementById('cp-card').style.display = 'block';
  document.getElementById('cp-result').classList.remove('visible');

  showCPQuestion();
}

function showCPQuestion() {
  const q = cpState.questions[cpState.index];
  cpState.attempts = 0;
  cpState.answered = false;

  // Progress
  const pct = (cpState.index / CP_TOTAL) * 100;
  document.getElementById('cp-progress-fill').style.width = pct + '%';
  document.getElementById('cp-counter').textContent = `${cpState.index + 1} / ${CP_TOTAL}`;

  // Image
  const scene = document.getElementById('cp-emoji-scene');
  scene.textContent = q.emoji;
  scene.classList.remove('success', 'wrong');

  // Category tag + word area
  const wordArea = document.getElementById('cp-word-area');
  wordArea.innerHTML = '';

  // Category tag
  const tag = document.createElement('div');
  tag.className = 'cp-category';
  tag.style.cssText = 'display:block; width:100%; margin-bottom:8px;';
  tag.textContent = q.category;
  wordArea.appendChild(tag);

  // Letter tiles row
  const tilesRow = document.createElement('div');
  tilesRow.style.cssText = 'display:flex; justify-content:center; gap:8px; flex-wrap:wrap;';
  wordArea.appendChild(tilesRow);

  for (let i = 0; i < q.word.length; i++) {
    const tile = document.createElement('div');
    tile.className = 'cp-letter';
    tile.style.animationDelay = (i * 60) + 'ms';

    if (i === q.gapIndex) {
      tile.classList.add('blank');
      tile.dataset.letter = q.word[i];
      tile.id = 'cp-blank-tile';
    } else {
      tile.textContent = q.word[i];
    }
    tilesRow.appendChild(tile);
  }

  // Attempt dots
  const attemptsEl = document.createElement('div');
  attemptsEl.className = 'cp-attempts';
  attemptsEl.id = 'cp-attempts';
  for (let i = 0; i < CP_MAX_ATTEMPTS; i++) {
    const dot = document.createElement('div');
    dot.className = 'cp-attempt-dot';
    attemptsEl.appendChild(dot);
  }
  wordArea.appendChild(attemptsEl);

  // Options
  renderCPOptions(q);

  // Clear feedback
  const fb = document.getElementById('cp-feedback');
  fb.textContent = '';
  fb.className = 'cp-feedback';

  // Speak the word context
  setTimeout(() => speakText(`Qual letra falta na palavra ${q.word}?`), 400);
}

function renderCPOptions(q) {
  const correct = q.word[q.gapIndex];
  // Build option set: correct + wrong, shuffled
  const opts = [correct, ...q.wrong.slice(0, 3)].sort(() => Math.random() - 0.5);

  const container = document.getElementById('cp-options');
  container.innerHTML = '';

  opts.forEach(letter => {
    const btn = document.createElement('button');
    btn.className = 'cp-option';
    btn.textContent = letter;
    btn.id = `cp-opt-${letter}`;
    btn.addEventListener('click', () => handleCPAnswer(btn, letter, correct, q));
    container.appendChild(btn);
  });
}

function handleCPAnswer(btn, selected, correct, q) {
  if (cpState.answered) return;

  const allBtns = document.querySelectorAll('.cp-option');
  const scene = document.getElementById('cp-emoji-scene');
  const fb = document.getElementById('cp-feedback');
  const blankTile = document.getElementById('cp-blank-tile');

  if (selected === correct) {
    // ===== CORRECT =====
    cpState.answered = true;
    cpState.score++;

    btn.classList.add('correct');
    allBtns.forEach(b => { b.disabled = true; });

    // Reveal tile
    blankTile.classList.remove('blank');
    blankTile.classList.add('blank', 'revealed');

    scene.classList.add('success');

    const msg = CP_CORRECT_MSGS[Math.floor(Math.random() * CP_CORRECT_MSGS.length)];
    fb.textContent = msg;
    fb.className = 'cp-feedback correct';

    // Particle burst
    cpParticleBurst();
    updateScore(6);
    speakText('Parabéns! ' + q.word + '!');

    // Next button
    setTimeout(() => showCPNextBtn(), 800);

  } else {
    // ===== WRONG =====
    cpState.attempts++;
    btn.classList.add('wrong');
    scene.classList.add('wrong');

    // Mark attempt dot
    const dots = document.querySelectorAll('.cp-attempt-dot');
    if (dots[cpState.attempts - 1]) dots[cpState.attempts - 1].classList.add('used');

    setTimeout(() => {
      btn.classList.remove('wrong');
      scene.classList.remove('wrong');
    }, 600);

    if (cpState.attempts >= CP_MAX_ATTEMPTS) {
      // ===== REVEAL ANSWER =====
      cpState.answered = true;
      allBtns.forEach(b => {
        b.disabled = true;
        if (b.textContent === correct) b.classList.add('correct');
      });

      blankTile.classList.add('wrong-reveal');

      fb.innerHTML = `❌ A letra certa era <strong style="color:var(--accent-yellow);font-size:24px">${correct}</strong> — ${q.word}`;
      fb.className = 'cp-feedback reveal';

      speakText('A resposta certa era ' + correct + '. A palavra é ' + q.word);
      setTimeout(() => showCPNextBtn(), 1400);
    } else {
      // Still has attempts
      const errMsg = CP_WRONG_MSGS[Math.min(cpState.attempts - 1, CP_WRONG_MSGS.length - 1)];
      fb.textContent = errMsg;
      fb.className = 'cp-feedback wrong';
      speakText('Não foi! Tente de novo!');
    }
  }
}

function showCPNextBtn() {
  const fb = document.getElementById('cp-feedback');

  const isLast = cpState.index >= CP_TOTAL - 1;
  const btn = document.createElement('button');
  btn.className = 'cp-btn-next';
  btn.id = 'cp-btn-next';
  btn.textContent = isLast ? '🏆 Ver Resultado' : '➡️ Próxima';
  btn.addEventListener('click', () => {
    if (isLast) {
      showCPResult();
    } else {
      cpState.index++;
      // Animate card out/in
      const card = document.getElementById('cp-card');
      card.style.opacity = '0';
      card.style.transform = 'translateX(40px)';
      card.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        card.style.transition = '';
        card.style.opacity = '';
        card.style.transform = '';
        showCPQuestion();
      }, 300);
    }
  });
  fb.appendChild(document.createElement('br'));
  fb.appendChild(btn);
}

function showCPResult() {
  document.getElementById('cp-card').style.display = 'none';

  const result = document.getElementById('cp-result');
  const pct = Math.round((cpState.score / CP_TOTAL) * 100);

  document.getElementById('cp-progress-fill').style.width = '100%';
  document.getElementById('cp-counter').textContent = `${CP_TOTAL} / ${CP_TOTAL}`;

  let emoji, title, stars;
  if (pct >= 80) {
    emoji = '🏆'; title = 'Incrível! Você é demais!'; stars = '⭐⭐⭐';
    createConfetti();
  } else if (pct >= 50) {
    emoji = '🌟'; title = 'Muito bem! Continue assim!'; stars = '⭐⭐';
  } else {
    emoji = '💪'; title = 'Bom esforço! Tente de novo!'; stars = '⭐';
  }

  document.getElementById('cp-result-emoji').textContent = emoji;
  document.getElementById('cp-result-title').textContent = title;
  document.getElementById('cp-result-score').textContent =
    `Você acertou ${cpState.score} de ${CP_TOTAL} (${pct}%)`;
  document.getElementById('cp-result-stars').textContent = stars;

  result.classList.add('visible');
  speakText(title);
  updateScore(cpState.score >= 8 ? 20 : 10);
}

function cpParticleBurst() {
  const scene = document.getElementById('cp-emoji-scene');
  const rect = scene.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const emojis = ['⭐', '🌟', '✨', '💫', '🎉', '🎊', '💥'];

  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'cp-particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const angle = (i / 14) * 360;
    const dist = 60 + Math.random() * 80;
    const px = Math.cos(angle * Math.PI / 180) * dist + 'px';
    const py = Math.sin(angle * Math.PI / 180) * dist + 'px';
    p.style.cssText = `
      left:${cx + (Math.random() - 0.5) * 40}px;
      top:${cy + (Math.random() - 0.5) * 40}px;
      --px:${px}; --py:${py};
      animation-delay:${Math.random() * 0.2}s;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

// ============================
// SÍLABAS - DRAG & DROP ACTIVITY
// ============================

const SILABAS_DATA = [
  {
    word: 'CASA',
    syllables: ['CA', 'SA'],
    emoji: '🏠',
    color: '#74B9FF',
    scene: 'casa',
    buildScene: buildCasaScene,
  },
  {
    word: 'BOLO',
    syllables: ['BO', 'LO'],
    emoji: '🎂',
    color: '#FAB1A0',
    scene: 'bolo',
    buildScene: buildBoloScene,
  },
  {
    word: 'PATO',
    syllables: ['PA', 'TO'],
    emoji: '🦆',
    color: '#FFEAA7',
    scene: 'pato',
    buildScene: buildPatoScene,
  },
  {
    word: 'LUA',
    syllables: ['LU', 'A'],
    emoji: '🌙',
    color: '#A29BFE',
    scene: 'lua',
    buildScene: buildLuaScene,
  },
  {
    word: 'TREM',
    syllables: ['TREM'],
    emoji: '🚂',
    color: '#FF7675',
    scene: 'trem',
    buildScene: buildTremScene,
  },
  {
    word: 'TATU',
    syllables: ['TA', 'TU'],
    emoji: '🐢',
    color: '#b2bec3',
    scene: 'tatu',
    buildScene: buildTatuScene,
  },
];

// State
let silabasState = {
  wordIndex: 0,
  shuffled: [],
  dropZoneOrder: [],
  completed: false,
  dragItem: null,
  dragSource: null,
  hintUsed: false,
};

// ----- Scene Builders -----

function buildCasaScene(container) {
  container.innerHTML = `
    <div class="scene-casa" id="scene-node">
      <div class="casa-chimney"></div>
      <!-- Smoke particles -->
      <div class="smoke-particle" style="width:14px;height:14px;bottom:196px;left:calc(50% + 30px);--dur:2.2s;--delay:0s;--drift:8px;"></div>
      <div class="smoke-particle" style="width:10px;height:10px;bottom:196px;left:calc(50% + 36px);--dur:2.8s;--delay:0.7s;--drift:-6px;"></div>
      <div class="smoke-particle" style="width:16px;height:16px;bottom:196px;left:calc(50% + 28px);--dur:3.1s;--delay:1.3s;--drift:12px;"></div>
      <div class="casa-roof"></div>
      <div class="casa-body">
        <div class="casa-window"></div>
        <div class="casa-door-wrapper">
          <div class="casa-door">
            <div class="casa-door-knob"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildBoloScene(container) {
  container.innerHTML = `
    <div class="scene-bolo" id="scene-node">
      <div class="bolo-candle" style="left:calc(50% - 34px)">
        <div class="bolo-flame"></div>
      </div>
      <div class="bolo-candle" style="left:50%">
        <div class="bolo-flame"></div>
      </div>
      <div class="bolo-candle" style="left:calc(50% + 34px)">
        <div class="bolo-flame"></div>
      </div>
      <div class="bolo-cream"></div>
      <div class="bolo-body"></div>
      <div class="bolo-plate"></div>
    </div>
  `;
}

function buildPatoScene(container) {
  container.innerHTML = `
    <div class="scene-pato" id="scene-node">
      <div class="pato-wing left"></div>
      <div class="pato-wing right"></div>
      <div class="pato-body"></div>
      <div class="pato-head"></div>
      <div class="pato-beak"></div>
      <div class="pato-eye"></div>
    </div>
  `;
}

function buildLuaScene(container) {
  // Stars data: [top%, left%, size, dur, delay]
  const stars = [
    [15, 10, 5, '1.1s', '0s'],
    [30, 20, 7, '1.4s', '0.3s'],
    [10, 65, 4, '0.9s', '0.6s'],
    [50, 80, 6, '1.2s', '0.1s'],
    [70, 15, 8, '1.6s', '0.8s'],
    [80, 60, 5, '1.0s', '0.4s'],
    [60, 45, 4, '1.3s', '0.2s'],
    [25, 88, 7, '1.1s', '0.9s'],
  ];
  const starsHTML = stars.map(([t, l, sz, dur, delay]) =>
    `<div class="luna-star" style="top:${t}%;left:${l}%;width:${sz}px;height:${sz}px;--dur:${dur};--delay:${delay}"></div>`
  ).join('');

  container.innerHTML = `
    <div class="scene-luna" id="scene-node">
      ${starsHTML}
      <div class="luna-moon"></div>
    </div>
  `;
}

function buildTremScene(container) {
  container.innerHTML = `
    <div class="scene-trem" id="scene-node">
      <div class="trem-chimney"></div>
      <div class="trem-cabin">
        <div class="trem-window"></div>
      </div>
      <div class="trem-body">
        <div class="trem-wheel" style="left:calc(50% - 52px)"></div>
        <div class="trem-wheel" style="left:calc(50% - 4px)"></div>
        <div class="trem-wheel" style="left:calc(50% + 44px)"></div>
      </div>
      <div class="trem-track"></div>
    </div>
  `;
}

function buildTatuScene(container) {
  container.innerHTML = `
    <div class="scene-tatu" id="scene-node">
      <div class="tatu-head"></div>
      <div class="tatu-eye"></div>
      <div class="tatu-body">
        <div class="tatu-shell-band"></div>
        <div class="tatu-shell-band"></div>
        <div class="tatu-shell-band"></div>
      </div>
      <div class="tatu-tail"></div>
    </div>
  `;
}

// ----- Main Setup -----

function setupSilabas() {
  document.querySelectorAll('.silaba-word-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.word);
      document.querySelectorAll('.silaba-word-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadSilabas(idx);
    });
  });

  document.getElementById('silabas-btn-reset').addEventListener('click', () => {
    loadSilabas(silabasState.wordIndex);
  });

  document.getElementById('silabas-btn-hint').addEventListener('click', showHint);

  // Load first word
  loadSilabas(0);
}

function loadSilabas(wordIndex) {
  silabasState.wordIndex = wordIndex;
  silabasState.completed = false;
  silabasState.dragItem = null;
  silabasState.dragSource = null;
  silabasState.hintUsed = false;

  const data = SILABAS_DATA[wordIndex];

  // Shuffle syllables
  silabasState.shuffled = [...data.syllables].sort(() => Math.random() - 0.5);
  // If only 1 syllable, add scrambled version to keep it interesting
  if (data.syllables.length === 1) {
    silabasState.shuffled = [...data.syllables]; // just one, keep it
  }

  silabasState.dropZoneOrder = [];

  // Build illustration
  const illus = document.getElementById('silabas-illustration');
  data.buildScene(illus);

  // Build drop zone (empty slots)
  renderDropZone();

  // Build bank
  renderBank();

  // Clear feedback
  document.getElementById('silabas-feedback').innerHTML = '';
}

function renderDropZone() {
  const data = SILABAS_DATA[silabasState.wordIndex];
  const zone = document.getElementById('silabas-drop-zone');
  zone.innerHTML = '';

  for (let i = 0; i < data.syllables.length; i++) {
    const tile = silabasState.dropZoneOrder[i];
    if (tile) {
      const el = createTileElement(tile, 'zone', i);
      zone.appendChild(el);
    } else {
      const slot = document.createElement('div');
      slot.className = 'silaba-slot';
      slot.dataset.slot = i;
      setupDropTarget(slot, 'zone', i);
      zone.appendChild(slot);
    }
  }

  setupDropTarget(zone, 'zone-area');
}

function renderBank() {
  const bank = document.getElementById('silabas-bank');
  bank.innerHTML = '';
  silabasState.shuffled.forEach((syl, i) => {
    // Only render those NOT in drop zone
    if (!silabasState.dropZoneOrder.includes(syl) || countInDropZone(syl) < countInShuffled(syl)) {
      const el = createTileElement(syl, 'bank', i);
      bank.appendChild(el);
    }
  });
}

function countInDropZone(syl) {
  return silabasState.dropZoneOrder.filter(s => s === syl).length;
}

function countInShuffled(syl) {
  return silabasState.shuffled.filter(s => s === syl).length;
}

function createTileElement(syllable, source, index) {
  const el = document.createElement('div');
  el.className = 'silaba-tile';
  if (source === 'zone') el.classList.add('in-zone');
  el.textContent = syllable;
  el.dataset.syllable = syllable;
  el.dataset.source = source;
  el.dataset.index = index;
  el.draggable = true;

  // ---- Mouse Drag ----
  el.addEventListener('dragstart', (e) => {
    silabasState.dragItem = syllable;
    silabasState.dragSource = { type: source, index };
    el.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', syllable);
  });

  el.addEventListener('dragend', () => {
    el.classList.remove('dragging');
  });

  // ---- Touch Drag ----
  setupTouchDrag(el, syllable, source, index);

  // Click to move (quick placement)
  el.addEventListener('click', () => {
    if (silabasState.completed) return;
    if (source === 'bank') {
      // Move to next empty slot in drop zone
      const data = SILABAS_DATA[silabasState.wordIndex];
      const nextEmpty = silabasState.dropZoneOrder.findIndex(s => s === undefined);
      const firstEmpty = silabasState.dropZoneOrder.length < data.syllables.length
        ? silabasState.dropZoneOrder.length
        : -1;
      const slot = firstEmpty >= 0 ? firstEmpty : nextEmpty;
      if (slot === -1) return;
      placeSyllableInZone(syllable, slot);
    } else {
      // Return to bank
      removeSyllableFromZone(index);
    }
  });

  return el;
}

function setupDropTarget(el, type, slotIndex) {
  el.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    el.classList.add('drag-over', 'hovered');
  });

  el.addEventListener('dragleave', () => {
    el.classList.remove('drag-over', 'hovered');
  });

  el.addEventListener('drop', (e) => {
    e.preventDefault();
    el.classList.remove('drag-over', 'hovered');
    if (!silabasState.dragItem || silabasState.completed) return;

    const syl = silabasState.dragItem;
    const from = silabasState.dragSource;

    if (type === 'zone-area' || type === 'zone') {
      // Find target slot
      let targetSlot = slotIndex;
      if (type === 'zone-area') {
        // Drop onto the zone container: find first empty
        const data = SILABAS_DATA[silabasState.wordIndex];
        targetSlot = silabasState.dropZoneOrder.length < data.syllables.length
          ? silabasState.dropZoneOrder.length
          : silabasState.dropZoneOrder.findIndex(s => s === undefined);
        if (targetSlot === -1) targetSlot = null;
      }

      if (targetSlot === null || targetSlot === undefined) return;

      if (from.type === 'zone') {
        // Swap within zone
        const tmp = silabasState.dropZoneOrder[targetSlot];
        silabasState.dropZoneOrder[targetSlot] = silabasState.dropZoneOrder[from.index];
        silabasState.dropZoneOrder[from.index] = tmp;
      } else {
        // From bank → zone
        placeSyllableInZone(syl, targetSlot);
      }
    }

    silabasState.dragItem = null;
    silabasState.dragSource = null;
    renderAll();
    validateAnswer();
  });
}

function placeSyllableInZone(syllable, slotIndex) {
  const data = SILABAS_DATA[silabasState.wordIndex];
  // Ensure array is big enough
  while (silabasState.dropZoneOrder.length <= slotIndex) {
    silabasState.dropZoneOrder.push(undefined);
  }
  silabasState.dropZoneOrder[slotIndex] = syllable;
  renderAll();
  validateAnswer();
}

function removeSyllableFromZone(slotIndex) {
  silabasState.dropZoneOrder[slotIndex] = undefined;
  // Trim trailing undefineds
  while (silabasState.dropZoneOrder.length > 0 &&
    silabasState.dropZoneOrder[silabasState.dropZoneOrder.length - 1] === undefined) {
    silabasState.dropZoneOrder.pop();
  }
  renderAll();
}

function renderAll() {
  renderDropZone();
  renderBank();
}

// ----- Touch Drag -----

function setupTouchDrag(el, syllable, source, index) {
  let ghostEl = null;
  let startX, startY;

  el.addEventListener('touchstart', (e) => {
    if (silabasState.completed) return;
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;

    silabasState.dragItem = syllable;
    silabasState.dragSource = { type: source, index };
    el.classList.add('dragging');

    // Create ghost
    ghostEl = el.cloneNode(true);
    ghostEl.style.cssText = `
      position:fixed; pointer-events:none; z-index:9999;
      opacity:0.85; transform:scale(1.15) rotate(3deg);
      left:${touch.clientX - 30}px; top:${touch.clientY - 30}px;
      transition: none;
    `;
    document.body.appendChild(ghostEl);
    e.preventDefault();
  }, { passive: false });

  el.addEventListener('touchmove', (e) => {
    if (!ghostEl) return;
    const touch = e.touches[0];
    ghostEl.style.left = (touch.clientX - 30) + 'px';
    ghostEl.style.top = (touch.clientY - 30) + 'px';

    // Highlight drop zone
    const dropZone = document.getElementById('silabas-drop-zone');
    const rect = dropZone.getBoundingClientRect();
    if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
      touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
      dropZone.classList.add('drag-over');
    } else {
      dropZone.classList.remove('drag-over');
    }
    e.preventDefault();
  }, { passive: false });

  el.addEventListener('touchend', (e) => {
    if (ghostEl) { ghostEl.remove(); ghostEl = null; }
    el.classList.remove('dragging');
    document.getElementById('silabas-drop-zone').classList.remove('drag-over');

    if (!silabasState.dragItem || silabasState.completed) return;

    const touch = e.changedTouches[0];
    const dropZone = document.getElementById('silabas-drop-zone');
    const rect = dropZone.getBoundingClientRect();

    if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
      touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
      const data = SILABAS_DATA[silabasState.wordIndex];
      const nextSlot = silabasState.dropZoneOrder.length < data.syllables.length
        ? silabasState.dropZoneOrder.length
        : -1;
      if (nextSlot >= 0) placeSyllableInZone(syllable, nextSlot);
    } else if (source === 'zone') {
      // Dropped outside → return to bank
      removeSyllableFromZone(index);
    }

    silabasState.dragItem = null;
    silabasState.dragSource = null;
  });
}

// ----- Validation -----

function validateAnswer() {
  if (silabasState.completed) return;
  const data = SILABAS_DATA[silabasState.wordIndex];

  // Check if all slots filled
  const filled = silabasState.dropZoneOrder.filter(s => s !== undefined);
  if (filled.length < data.syllables.length) return;

  const formed = silabasState.dropZoneOrder.slice(0, data.syllables.length).join('');
  const correct = data.syllables.join('');

  if (formed === correct) {
    triggerSuccess();
  } else {
    // Wrong order – brief shake on zone
    const zone = document.getElementById('silabas-drop-zone');
    zone.style.animation = 'none';
    void zone.offsetWidth;
    zone.style.animation = 'shake 0.4s ease';
    showFeedback('error', `❌ Quase! Tente outra ordem!`);
    setTimeout(() => zone.style.animation = '', 500);
  }
}

function triggerSuccess() {
  silabasState.completed = true;

  const data = SILABAS_DATA[silabasState.wordIndex];

  // Mark tiles as correct
  document.querySelectorAll('#silabas-drop-zone .silaba-tile').forEach(tile => {
    tile.classList.add('correct');
    tile.style.cursor = 'default';
    tile.draggable = false;
  });

  // Animate illustration
  const scene = document.querySelector('#silabas-illustration [id="scene-node"]');
  if (scene) scene.classList.add('success');

  // Feedback
  const msgs = [
    '🎉 Parabéns! Palavra certa!',
    '🌟 Incrível! Você montou certo!',
    '🏆 Muito bem! Que criança inteligente!',
    '🥳 Perfeito! Continue assim!',
  ];
  const msg = msgs[Math.floor(Math.random() * msgs.length)];
  showFeedback('success', `${msg} <span style="opacity:0.7;">${data.word}</span>`);

  // Star burst
  createStarBurst();
  createConfetti();

  // Score
  updateScore(silabasState.hintUsed ? 3 : 8);

  // Speak
  setTimeout(() => speakText('Muito bem! ' + data.word + '! Você montou a palavra correta!'), 400);

  // Disable controls
  document.getElementById('silabas-btn-hint').disabled = true;
  document.getElementById('silabas-btn-hint').style.opacity = '0.4';
}

function showFeedback(type, html) {
  const fb = document.getElementById('silabas-feedback');
  fb.innerHTML = `<div class="silabas-feedback-content ${type}">${html}</div>`;
}

function showHint() {
  if (silabasState.completed) return;
  const data = SILABAS_DATA[silabasState.wordIndex];
  silabasState.hintUsed = true;
  const hintText = '💡 Dica: ' + data.syllables.map((s, i) => `<strong>${i + 1}ª</strong> sílaba: <strong>${s}</strong>`).join(' | ');
  showFeedback('hint', hintText);
  speakText('Dica: ' + data.syllables.join(', '));
}

function createStarBurst() {
  const container = document.createElement('div');
  container.className = 'silabas-stars';
  document.body.appendChild(container);
  const emojis = ['⭐', '🌟', '✨', '💫', '🎉'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  for (let i = 0; i < 18; i++) {
    const star = document.createElement('div');
    star.className = 'silabas-star';
    star.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const angle = (i / 18) * 360;
    const dist = 120 + Math.random() * 120;
    const tx = Math.cos(angle * Math.PI / 180) * dist + 'px';
    const ty = Math.sin(angle * Math.PI / 180) * dist + 'px';
    star.style.cssText = `
      left: ${cx + (Math.random() - 0.5) * 80}px;
      top: ${cy + (Math.random() - 0.5) * 80}px;
      --tx: ${tx}; --ty: ${ty};
      animation-delay: ${Math.random() * 0.3}s;
    `;
    container.appendChild(star);
  }

  setTimeout(() => container.remove(), 1800);
}


// ==========================================
// MATEMÁTICA BÁSICA — FULL GAME MODULE
// ==========================================

// --- OPERATION CONFIGS ---
const MAT_OPERATIONS = {
  addition: {
    symbol: '+',
    emoji: '➕',
    label: 'Adição',
    color: '#55EFC4',
    levels: [
      { name: 'Fácil', minA: 1, maxA: 5, minB: 1, maxB: 4, maxResult: 9 },
      { name: 'Médio', minA: 2, maxA: 9, minB: 3, maxB: 5, maxResult: 14 },
      { name: 'Difícil', minA: 5, maxA: 9, minB: 5, maxB: 9, maxResult: 18 },
    ],
    calculate: (a, b) => a + b,
  },
  subtraction: {
    symbol: '−',
    emoji: '➖',
    label: 'Subtração',
    color: '#74B9FF',
    levels: [
      { name: 'Fácil', minA: 2, maxA: 9, minB: 1, maxB: 1, maxResult: 99 },
      { name: 'Médio', minA: 10, maxA: 15, minB: 3, maxB: 6, maxResult: 99 },
      { name: 'Difícil', minA: 12, maxA: 18, minB: 5, maxB: 9, maxResult: 99 },
    ],
    calculate: (a, b) => a - b,
    // Ensure a >= b always (generated in question generation)
  },
  multiplication: {
    symbol: '×',
    emoji: '✖️',
    label: 'Multiplicação',
    color: '#FFEAA7',
    levels: [
      { name: 'Fácil', factors: [1, 2], maxB: 5 },
      { name: 'Médio', factors: [2, 3, 4, 5], maxB: 5 },
      { name: 'Difícil', factors: [2, 3, 4, 5], maxB: 10 },
    ],
    calculate: (a, b) => a * b,
  },
  division: {
    symbol: '÷',
    emoji: '➗',
    label: 'Divisão',
    color: '#FD79A8',
    levels: [
      { name: 'Fácil', divisors: [1, 2], maxDividend: 10 },
      { name: 'Médio', divisors: [2, 3, 4, 5], maxDividend: 25 },
      { name: 'Difícil', divisors: [2, 3, 4, 5], maxDividend: 50 },
    ],
    calculate: (a, b) => a / b,
  },
};

// Year → available operations
const MAT_YEARS = {
  1: {
    label: '1º Ano',
    emoji: '🌱',
    operations: ['addition', 'subtraction'],
  },
  2: {
    label: '2º Ano',
    emoji: '🚀',
    operations: ['multiplication', 'division'],
  },
};

const MAT_TOTAL = 10;

// Positive feedback messages
const MAT_CORRECT_MSGS = [
  '🎉 Muito bem! Acertou!',
  '🌟 Parabéns! Incrível!',
  '🔥 Acertou na mosca!',
  '🏆 Perfeito! Que demais!',
  '💫 Sensacional!',
  '🥳 Arrasou!',
  '✨ Excelente! Gênio da matemática!',
];

const MAT_WRONG_MSGS = [
  '😅 Ops! Não foi dessa vez!',
  '🤔 Quase! Tente pensar de novo!',
  '💪 Não desista! Você consegue!',
];

// --- STATE ---
let matState = {
  year: null,
  operation: null,
  level: 0,        // 0, 1, 2
  questions: [],
  currentIndex: 0,
  score: 0,
  answered: false,
  maxLevelUnlocked: {
    addition: 0,
    subtraction: 0,
    multiplication: 0,
    division: 0,
  },
};

// Try to load unlocked levels from localStorage
try {
  const saved = JSON.parse(localStorage.getItem('click_letras_mat_levels'));
  if (saved) matState.maxLevelUnlocked = { ...matState.maxLevelUnlocked, ...saved };
} catch (e) { /* ignore */ }

// --- SETUP ---
function setupMatematica() {
  // Year card clicks
  document.getElementById('mat-year-1').addEventListener('click', () => showMatYear(1));
  document.getElementById('mat-year-2').addEventListener('click', () => showMatYear(2));

  // Back button
  document.getElementById('mat-btn-back-hub').addEventListener('click', showMatHub);

  // Result buttons
  document.getElementById('mat-btn-replay').addEventListener('click', () => {
    startMatGame(matState.operation, matState.level);
  });

  document.getElementById('mat-btn-next-level').addEventListener('click', () => {
    const nextLevel = matState.level + 1;
    if (nextLevel <= 2) {
      startMatGame(matState.operation, nextLevel);
    }
  });
}

// --- NAVIGATION ---
function showMatHub() {
  document.getElementById('mat-hub').style.display = 'grid';
  document.getElementById('mat-year-view').style.display = 'none';
  matState.year = null;
  matState.operation = null;
}

function showMatYear(year) {
  matState.year = year;
  const yearData = MAT_YEARS[year];

  // Hide hub, show year view
  document.getElementById('mat-hub').style.display = 'none';
  const yearView = document.getElementById('mat-year-view');
  yearView.style.display = 'block';
  yearView.style.animation = 'none';
  void yearView.offsetWidth;
  yearView.style.animation = 'fadeInUp 0.4s ease';

  // Title
  document.getElementById('mat-view-title').textContent = `${yearData.emoji} ${yearData.label}`;

  // Build operation selector buttons
  const selectorContainer = document.getElementById('mat-op-selector');
  selectorContainer.innerHTML = '';

  yearData.operations.forEach(opKey => {
    const opConfig = MAT_OPERATIONS[opKey];
    const btn = document.createElement('button');
    btn.className = 'mat-op-btn';
    btn.dataset.op = opKey;
    btn.id = `mat-op-btn-${opKey}`;
    btn.innerHTML = `
      <span class="mat-op-btn-icon">${opConfig.emoji}</span>
      ${opConfig.label}
    `;
    btn.addEventListener('click', () => {
      // Highlight active
      selectorContainer.querySelectorAll('.mat-op-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Start game at current unlocked level (or 0)
      const level = Math.min(matState.maxLevelUnlocked[opKey], 2);
      startMatGame(opKey, level);
    });
    selectorContainer.appendChild(btn);
  });

  // Hide game & result
  document.getElementById('mat-game').style.display = 'none';
  document.getElementById('mat-result').style.display = 'none';
  document.getElementById('mat-result').classList.remove('visible');
}

// --- GAME START ---
function startMatGame(operationKey, level) {
  matState.operation = operationKey;
  matState.level = level;
  matState.currentIndex = 0;
  matState.score = 0;
  matState.answered = false;
  matState.questions = generateMatQuestions(operationKey, level);

  // Show game, hide result
  document.getElementById('mat-game').style.display = 'block';
  const result = document.getElementById('mat-result');
  result.style.display = 'none';
  result.classList.remove('visible');

  // Update level indicator
  updateMatLevelBar(operationKey, level);

  // Show first question
  showMatQuestion();
}

// --- LEVEL BAR ---
function updateMatLevelBar(operationKey, level) {
  const config = MAT_OPERATIONS[operationKey];
  const levelConfig = config.levels[level];
  const labels = ['Nível 1 — Fácil', 'Nível 2 — Médio', 'Nível 3 — Difícil'];

  document.getElementById('mat-level-label').textContent = labels[level] || labels[0];

  const dots = document.getElementById('mat-level-dots');
  dots.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('span');
    dot.className = 'mat-level-dot';
    if (i === level) dot.classList.add('active');
    else if (i < level) dot.classList.add('completed');
    dots.appendChild(dot);
  }
}

// --- QUESTION GENERATION ---
function generateMatQuestions(operationKey, level) {
  const config = MAT_OPERATIONS[operationKey];
  const levelConfig = config.levels[level];
  const questions = [];
  const seen = new Set();

  let attempts = 0;
  while (questions.length < MAT_TOTAL && attempts < 200) {
    attempts++;
    let a, b, answer;

    if (operationKey === 'addition') {
      a = randInt(levelConfig.minA, levelConfig.maxA);
      b = randInt(levelConfig.minB, levelConfig.maxB);
      answer = a + b;
      if (answer > levelConfig.maxResult) continue;
    } else if (operationKey === 'subtraction') {
      a = randInt(levelConfig.minA, levelConfig.maxA);
      b = randInt(levelConfig.minB, Math.min(levelConfig.maxB, a));
      answer = a - b;
      if (answer < 0) continue;
    } else if (operationKey === 'multiplication') {
      a = levelConfig.factors[Math.floor(Math.random() * levelConfig.factors.length)];
      b = randInt(1, levelConfig.maxB);
      answer = a * b;
    } else if (operationKey === 'division') {
      const divisor = levelConfig.divisors[Math.floor(Math.random() * levelConfig.divisors.length)];
      const quotient = randInt(1, Math.floor(levelConfig.maxDividend / Math.max(divisor, 1)));
      a = quotient * divisor;
      b = divisor;
      answer = quotient;
      if (a > levelConfig.maxDividend || a === 0) continue;
    }

    const key = `${a}-${b}`;
    if (seen.has(key)) continue;
    seen.add(key);

    questions.push({ a, b, answer, operation: operationKey });
  }

  // Shuffle
  questions.sort(() => Math.random() - 0.5);
  return questions;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --- SHOW QUESTION ---
function showMatQuestion() {
  if (matState.currentIndex >= MAT_TOTAL) {
    showMatResult();
    return;
  }

  matState.answered = false;
  const q = matState.questions[matState.currentIndex];
  const config = MAT_OPERATIONS[q.operation];

  // Progress
  const pct = (matState.currentIndex / MAT_TOTAL) * 100;
  document.getElementById('mat-progress-fill').style.width = pct + '%';
  document.getElementById('mat-counter').textContent = `${matState.currentIndex + 1} / ${MAT_TOTAL}`;

  // Operation emoji
  document.getElementById('mat-operation-emoji').textContent = config.emoji;

  // Numbers
  document.getElementById('mat-num-a').textContent = q.a;
  document.getElementById('mat-operator').textContent = config.symbol;
  document.getElementById('mat-num-b').textContent = q.b;

  // Reset answer box
  const answerBox = document.getElementById('mat-answer-box');
  answerBox.textContent = '?';
  answerBox.className = 'mat-answer-box';

  // Animate question card
  const card = document.getElementById('mat-question-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = 'fadeInUp 0.35s ease';

  // Generate options
  renderMatOptions(q, config);

  // Clear feedback
  const fb = document.getElementById('mat-feedback');
  fb.textContent = '';
  fb.className = 'mat-feedback';

  // Speak
  const opWords = {
    addition: 'mais',
    subtraction: 'menos',
    multiplication: 'vezes',
    division: 'dividido por',
  };
  setTimeout(() => {
    speakText(`Quanto é ${q.a} ${opWords[q.operation]} ${q.b}?`);
  }, 350);
}

// --- OPTIONS ---
function renderMatOptions(q, config) {
  const correct = q.answer;
  const options = new Set([correct]);

  // Generate distractors near the correct answer
  let attempts = 0;
  while (options.size < 4 && attempts < 50) {
    attempts++;
    let distractor;
    const offset = randInt(1, Math.max(3, Math.ceil(correct * 0.5)));
    if (Math.random() < 0.5) {
      distractor = correct + randInt(1, offset);
    } else {
      distractor = correct - randInt(1, offset);
    }
    // Ensure non-negative and different from correct
    if (distractor >= 0 && distractor !== correct) {
      options.add(distractor);
    }
  }

  // Fallback: fill with sequential numbers if needed
  let fill = 1;
  while (options.size < 4) {
    if (!options.has(correct + fill)) options.add(correct + fill);
    if (!options.has(correct - fill) && correct - fill >= 0) options.add(correct - fill);
    fill++;
  }

  // Shuffle
  const shuffled = [...options].sort(() => Math.random() - 0.5);

  // Render
  const container = document.getElementById('mat-options');
  container.innerHTML = '';

  shuffled.forEach(value => {
    const btn = document.createElement('button');
    btn.className = 'mat-option';
    btn.textContent = value;
    btn.id = `mat-opt-${value}`;
    btn.addEventListener('click', () => handleMatAnswer(btn, value, correct, q));
    container.appendChild(btn);
  });
}

// --- HANDLE ANSWER ---
function handleMatAnswer(btn, selected, correct, q) {
  if (matState.answered) return;
  matState.answered = true;

  const allBtns = document.querySelectorAll('.mat-option');
  allBtns.forEach(b => { b.disabled = true; });

  const answerBox = document.getElementById('mat-answer-box');
  const fb = document.getElementById('mat-feedback');

  if (selected === correct) {
    // ===== CORRECT =====
    matState.score++;
    btn.classList.add('correct');
    answerBox.textContent = correct;
    answerBox.className = 'mat-answer-box revealed';

    playSuccessSound();
    createConfetti();
    updateScore(5);

    const msg = MAT_CORRECT_MSGS[Math.floor(Math.random() * MAT_CORRECT_MSGS.length)];
    fb.textContent = msg;
    fb.className = 'mat-feedback correct';

    speakText('Parabéns! Correto!');

  } else {
    // ===== WRONG =====
    btn.classList.add('wrong');
    answerBox.textContent = correct;
    answerBox.className = 'mat-answer-box wrong-reveal';

    // Highlight correct button
    allBtns.forEach(b => {
      if (parseInt(b.textContent) === correct) b.classList.add('correct');
    });

    playErrorSound();

    const msg = MAT_WRONG_MSGS[Math.floor(Math.random() * MAT_WRONG_MSGS.length)];
    fb.innerHTML = `${msg} A resposta é <strong style="color:var(--accent-yellow);font-size:26px">${correct}</strong>`;
    fb.className = 'mat-feedback wrong';

    speakText(`A resposta certa é ${correct}`);
  }

  matState.currentIndex++;

  setTimeout(() => {
    showMatQuestion();
  }, 2200);
}

// --- RESULT ---
function showMatResult() {
  document.getElementById('mat-game').style.display = 'none';

  const result = document.getElementById('mat-result');
  const pct = Math.round((matState.score / MAT_TOTAL) * 100);

  // Update progress to 100%
  document.getElementById('mat-progress-fill').style.width = '100%';
  document.getElementById('mat-counter').textContent = `${MAT_TOTAL} / ${MAT_TOTAL}`;

  let emoji, title, stars;
  if (pct >= 80) {
    emoji = '🏆'; title = 'Incrível! Você é um gênio da matemática!'; stars = '⭐⭐⭐';
    createConfetti();
  } else if (pct >= 50) {
    emoji = '🌟'; title = 'Muito bem! Continue praticando!'; stars = '⭐⭐';
  } else {
    emoji = '💪'; title = 'Bom esforço! Tente de novo!'; stars = '⭐';
  }

  document.getElementById('mat-result-emoji').textContent = emoji;
  document.getElementById('mat-result-title').textContent = title;
  document.getElementById('mat-result-score').textContent =
    `Você acertou ${matState.score} de ${MAT_TOTAL} (${pct}%)`;
  document.getElementById('mat-result-stars').textContent = stars;

  // Next level button logic
  const nextLevelBtn = document.getElementById('mat-btn-next-level');
  const canAdvance = pct >= 70 && matState.level < 2;

  if (canAdvance) {
    // Unlock next level
    const nextLevel = matState.level + 1;
    if (nextLevel > matState.maxLevelUnlocked[matState.operation]) {
      matState.maxLevelUnlocked[matState.operation] = nextLevel;
      try {
        localStorage.setItem('click_letras_mat_levels', JSON.stringify(matState.maxLevelUnlocked));
      } catch (e) { /* ignore */ }
    }
    nextLevelBtn.style.display = 'inline-flex';
  } else {
    nextLevelBtn.style.display = 'none';
  }

  result.style.display = 'flex';
  result.classList.add('visible');

  speakText(title);

  // Bonus score
  updateScore(pct >= 80 ? 20 : pct >= 50 ? 10 : 5);
}

// --- THEME MANAGEMENT ---
function setupTheme() {
  const btnThemeToggle = document.getElementById('btn-theme-toggle');
  if (!btnThemeToggle) return;

  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)) {
    document.body.classList.add('light-theme');
    btnThemeToggle.textContent = '🌙';
  } else {
    document.body.classList.remove('light-theme');
    btnThemeToggle.textContent = '☀️';
  }

  btnThemeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');

    if (isLight) {
      btnThemeToggle.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    } else {
      btnThemeToggle.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    }
  });
}

// NOTE: init() is called via DOMContentLoaded listener (see above).
// A bare init() call here was causing double-initialization and duplicate event listeners.
