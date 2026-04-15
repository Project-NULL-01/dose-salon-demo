/* =========================================
   Private Salon DOSE — PREMIUM JavaScript
   ========================================= */

// =========================================
// 1. Loading Screen
// =========================================
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loadingScreen').classList.add('hidden');
  }, 2200);
});

// =========================================
// 2. Header Scroll Effect
// =========================================
const header = document.getElementById('siteHeader');
const floatingCta = document.getElementById('floatingCta');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  // Header background
  if (currentScroll > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Floating CTA visibility
  if (currentScroll > 400) {
    floatingCta.style.opacity = '1';
    floatingCta.style.pointerEvents = 'all';
    floatingCta.style.transform = 'translateX(-50%) translateY(0)';
  } else {
    floatingCta.style.opacity = '0';
    floatingCta.style.pointerEvents = 'none';
    floatingCta.style.transform = 'translateX(-50%) translateY(20px)';
  }

  lastScroll = currentScroll;
});

// Initialize floating CTA as hidden
floatingCta.style.opacity = '0';
floatingCta.style.pointerEvents = 'none';
floatingCta.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

// =========================================
// 3. Scroll Fade-In Observer
// =========================================
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.1
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
  fadeObserver.observe(el);
});

// =========================================
// 4. Memory Game (Pair Match)
// =========================================
const cardImages = [
  'assets/images/card1.png',
  'assets/images/card2.png',
  'assets/images/card3.png',
  'assets/images/card4.png',
  'assets/images/card5.png',
  'assets/images/card6.png'
];

const cardLabels = [
  'Natural',
  'Glamorous',
  'Cat Eye',
  'Wispy',
  'Hybrid',
  'LED Sparkle'
];

let gameCards = [];
let flippedCards = [];
let matchedPairs = 0;
let totalMoves = 0;
let gameTimer = null;
let gameSeconds = 0;
let isLocked = false;

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function createCardPairs() {
  const pairs = [];
  cardImages.forEach((img, index) => {
    pairs.push({ id: index, image: img, label: cardLabels[index] });
    pairs.push({ id: index, image: img, label: cardLabels[index] });
  });
  return shuffleArray(pairs);
}

function initGame() {
  // Reset state
  matchedPairs = 0;
  totalMoves = 0;
  gameSeconds = 0;
  flippedCards = [];
  isLocked = false;

  // Clear timer
  if (gameTimer) clearInterval(gameTimer);

  // Update display
  document.getElementById('gameMatches').textContent = '0';
  document.getElementById('gameMoves').textContent = '0';
  document.getElementById('gameTime').textContent = '0:00';

  // Create board
  const board = document.getElementById('gameBoard');
  board.innerHTML = '';
  gameCards = createCardPairs();

  gameCards.forEach((card, index) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'game-card';
    cardEl.dataset.index = index;
    cardEl.dataset.id = card.id;

    cardEl.innerHTML = `
      <div class="card-back">
        <div class="card-back-design"></div>
      </div>
      <div class="card-front">
        <img src="${card.image}" alt="${card.label}" loading="lazy">
      </div>
    `;

    cardEl.addEventListener('click', () => flipCard(cardEl));
    board.appendChild(cardEl);
  });

  // Start timer on first click
  gameTimer = null;
}

function flipCard(cardEl) {
  if (isLocked) return;
  if (cardEl.classList.contains('flipped')) return;
  if (cardEl.classList.contains('matched')) return;
  if (flippedCards.length >= 2) return;

  // Start timer on first move
  if (!gameTimer && totalMoves === 0) {
    gameTimer = setInterval(() => {
      gameSeconds++;
      const minutes = Math.floor(gameSeconds / 60);
      const seconds = gameSeconds % 60;
      document.getElementById('gameTime').textContent =
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
  }

  cardEl.classList.add('flipped');
  flippedCards.push(cardEl);

  if (flippedCards.length === 2) {
    totalMoves++;
    document.getElementById('gameMoves').textContent = totalMoves;
    checkMatch();
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const id1 = card1.dataset.id;
  const id2 = card2.dataset.id;

  if (id1 === id2) {
    // Match!
    isLocked = true;
    setTimeout(() => {
      card1.classList.add('matched');
      card2.classList.add('matched');
      matchedPairs++;
      document.getElementById('gameMatches').textContent = matchedPairs;
      flippedCards = [];
      isLocked = false;

      // Check win
      if (matchedPairs === cardImages.length) {
        clearInterval(gameTimer);
        setTimeout(() => {
          showCoupon();
        }, 600);
      }
    }, 500);
  } else {
    // No match
    isLocked = true;
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      flippedCards = [];
      isLocked = false;
    }, 1000);
  }
}

function showCoupon() {
  document.getElementById('couponOverlay').classList.add('active');
  createConfetti();
}

function closeCoupon() {
  document.getElementById('couponOverlay').classList.remove('active');
  document.getElementById('confettiContainer').innerHTML = '';
}

function createConfetti() {
  const container = document.getElementById('confettiContainer');
  container.innerHTML = '';
  const colors = ['#c9a96e', '#9b7fb8', '#c4a8e0', '#e0c98f', '#d4a0a0', '#f0ebe6'];

  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = `${Math.random() * 2}s`;
    confetti.style.animationDuration = `${2 + Math.random() * 2}s`;
    confetti.style.width = `${4 + Math.random() * 8}px`;
    confetti.style.height = `${4 + Math.random() * 8}px`;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    container.appendChild(confetti);
  }
}

// Initialize game on load
initGame();

// =========================================
// 5. Chat Support
// =========================================
let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  const popup = document.getElementById('chatPopup');
  const fab = document.getElementById('chatFab');

  if (chatOpen) {
    popup.classList.add('open');
    fab.querySelector('.chat-fab-badge').style.display = 'none';
  } else {
    popup.classList.remove('open');
  }
}

const botResponses = [
  '承知しました。ご予約のお日にちはお決まりですか？ 🗓️',
  'DOSEではフラットラッシュ、ボリュームラッシュ、LEDエクステなど豊富なメニューをご用意しております ✨',
  '初めてのお客様には、丁寧なカウンセリングで最適なデザインをご提案いたします 💫',
  'お気軽にご質問ください！Shokoが心を込めてお答えいたします 🌸',
  '現在ご新規様限定のキャンペーンも実施中です。詳しくはメニューセクションをご覧ください 🎁'
];

let botResponseIndex = 0;

function sendChat() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  const body = document.getElementById('chatBody');

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-message user';
  userMsg.textContent = message;
  body.appendChild(userMsg);

  input.value = '';
  body.scrollTop = body.scrollHeight;

  // Bot reply after delay
  setTimeout(() => {
    const botMsg = document.createElement('div');
    botMsg.className = 'chat-message bot';
    botMsg.textContent = botResponses[botResponseIndex % botResponses.length];
    body.appendChild(botMsg);
    body.scrollTop = body.scrollHeight;
    botResponseIndex++;
  }, 1000);
}

function handleChatKey(event) {
  if (event.key === 'Enter') {
    sendChat();
  }
}

// =========================================
// 6. Login Bonus Calendar
// =========================================
function generateCalendar() {
  const calendar = document.getElementById('loginCalendar');
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const currentDay = today.getDate();

  // First day of month (day of week)
  const firstDay = new Date(year, month, 1).getDay();
  // Days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Remove existing days (keep labels)
  const labels = calendar.querySelectorAll('.calendar-day-label');
  const existingDays = calendar.querySelectorAll('.calendar-day');
  existingDays.forEach(d => d.remove());

  // Add empty cells for offset
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-day';
    calendar.appendChild(emptyDay);
  }

  // Simulated checked days (past 5 days)
  const checkedDays = [];
  for (let i = 1; i <= 5; i++) {
    const checkDay = currentDay - i;
    if (checkDay > 0) checkedDays.push(checkDay);
  }

  // Bonus days (every 7th day)
  const bonusDays = [7, 14, 21, 28];

  // Add days
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';

    if (day === currentDay) {
      dayEl.classList.add('today');
      dayEl.innerHTML = `<span>${day}</span>`;
    } else if (checkedDays.includes(day)) {
      dayEl.classList.add('checked');
      dayEl.innerHTML = `<span>${day}</span>`;
    } else if (bonusDays.includes(day) && day > currentDay) {
      dayEl.classList.add('bonus');
      dayEl.innerHTML = `<span class="bonus-icon">🎁</span><span style="font-size:0.55rem">${day}</span>`;
    } else {
      dayEl.innerHTML = `<span>${day}</span>`;
    }

    calendar.appendChild(dayEl);
  }
}

generateCalendar();

// =========================================
// 7. Smooth Scroll for Anchor Links
// =========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// =========================================
// 8. Parallax-like Subtle Effects
// =========================================
const heroImage = document.querySelector('.hero-image-wrapper img');
if (heroImage) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
      heroImage.style.transform = `scale(${1 + scrolled * 0.0003}) translateY(${scrolled * 0.1}px)`;
    }
  });
}

// =========================================
// 9. Header Nav Active State
// =========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.header-nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--clr-mauve-light)';
    }
  });
});

// =========================================
// 10. Stamp Card Animation
// =========================================
const stamps = document.querySelectorAll('.stamp.collected');
stamps.forEach((stamp, index) => {
  stamp.style.animationDelay = `${index * 0.1}s`;
});

// Progress bar animation on scroll
const progressBar = document.querySelector('.stamp-progress-fill');
if (progressBar) {
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressBar.style.width = '60%';
      }
    });
  }, { threshold: 0.5 });

  progressObserver.observe(progressBar.parentElement);
}

// =========================================
// 11. Mobile Navigation
// =========================================
function toggleMobileNav() {
  const overlay = document.getElementById('mobileNavOverlay');
  const hamburger = document.getElementById('hamburger');
  const isOpen = overlay.classList.contains('open');

  if (isOpen) {
    closeMobileNav();
  } else {
    overlay.classList.add('open');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileNav() {
  const overlay = document.getElementById('mobileNavOverlay');
  const hamburger = document.getElementById('hamburger');
  overlay.classList.remove('open');
  hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

// Close mobile nav on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileNav();
    if (chatOpen) toggleChat();
  }
});

// =========================================
// 12. Touch-friendly card hover for gallery
// =========================================
if ('ontouchstart' in window) {
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('touchstart', () => {
      item.classList.add('touch-active');
    });
    item.addEventListener('touchend', () => {
      setTimeout(() => item.classList.remove('touch-active'), 300);
    });
  });
}

console.log('%c✨ Private Salon DOSE — PREMIUM Demo Site', 'color: #c9a96e; font-size: 16px; font-weight: bold;');
console.log('%cPowered by Project NULL — Next-Gen DX System', 'color: #9b7fb8; font-size: 11px;');
