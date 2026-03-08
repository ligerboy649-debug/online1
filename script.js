// ============================================================
//  QuizMaster — script.js
// ============================================================

// ---- DOM References ----
const pageLanding  = document.getElementById('page-landing');
const pageAuth     = document.getElementById('page-auth');
const btnGetStarted = document.getElementById('btn-get-started');
const tabSlider    = document.getElementById('tab-slider');
const formLogin    = document.getElementById('form-login');
const formRegister = document.getElementById('form-register');
const tabLogin     = document.getElementById('tab-login');
const tabRegister  = document.getElementById('tab-register');

// ---- Current auth tab state ----
let currentTab = 'login';

// ============================================================
//  PARTICLES — floating dots on landing page
// ============================================================
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#ff4d6d', '#00f5ff', '#c77dff', '#ffbe0b', '#ffffff'];
  const count  = 55;

  for (let i = 0; i < count; i++) {
    const p  = document.createElement('div');
    p.classList.add('particle');

    const size  = Math.random() * 4 + 1.5;
    const left  = Math.random() * 100;
    const delay = Math.random() * 15;
    const dur   = Math.random() * 12 + 8;
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      width:  ${size}px;
      height: ${size}px;
      left:   ${left}%;
      background: ${color};
      box-shadow: 0 0 ${size * 3}px ${color};
      animation-duration: ${dur}s;
      animation-delay: -${delay}s;
    `;

    container.appendChild(p);
  }
}

// ============================================================
//  PAGE TRANSITIONS
// ============================================================
function showPage(from, to) {
  // Exit current page
  from.classList.add('exit');
  from.classList.remove('active');

  setTimeout(() => {
    from.classList.remove('exit');
  }, 700);

  // Enter new page slightly after
  setTimeout(() => {
    to.classList.add('active');
  }, 200);
}

function goToAuth() {
  // Ripple / burst effect on button click
  createRipple(btnGetStarted);

  setTimeout(() => {
    showPage(pageLanding, pageAuth);
    // Make sure login tab is default
    if (currentTab !== 'login') {
      switchTab('login', false);
    }
  }, 300);
}

function goBack() {
  showPage(pageAuth, pageLanding);
}

// ============================================================
//  RIPPLE EFFECT
// ============================================================
function createRipple(btn) {
  const existing = btn.querySelector('.ripple');
  if (existing) existing.remove();

  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  ripple.style.cssText = `
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(circle, rgba(255,255,255,0.35) 0%, transparent 70%);
    animation: rippleAnim 0.6s ease forwards;
    pointer-events: none;
  `;

  // Inject keyframes once
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        from { opacity: 1; transform: scale(0.8); }
        to   { opacity: 0; transform: scale(1.6); }
      }
    `;
    document.head.appendChild(style);
  }

  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
}

// ============================================================
//  AUTH TAB SWITCH
// ============================================================
function switchTab(tab, animate = true) {
  if (currentTab === tab && animate) return;
  currentTab = tab;

  const authPage = document.getElementById('page-auth');

  if (tab === 'login') {
    // Update slider
    tabSlider.classList.remove('register-pos');
    // Update tab buttons
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    // Switch forms
    switchForm('login');
    // Update page color — cool blue
    authPage.style.background = 'linear-gradient(135deg, #0d1b2a 0%, #1a2f4e 50%, #0d2137 100%)';
    authPage.classList.remove('register-mode');
    // Update orbs
    updateOrbColors('login');

  } else {
    // Update slider
    tabSlider.classList.add('register-pos');
    // Update tab buttons
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    // Switch forms
    switchForm('register');
    // Update page color — deep violet/purple
    authPage.style.background = 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 50%, #1a0d3a 100%)';
    authPage.classList.add('register-mode');
    // Update orbs
    updateOrbColors('register');
  }
}

function switchForm(tab) {
  formLogin.classList.remove('active');
  formRegister.classList.remove('active');

  // Slight delay for smooth cross-fade
  setTimeout(() => {
    if (tab === 'login') {
      formLogin.classList.add('active');
    } else {
      formRegister.classList.add('active');
    }
  }, 50);
}

// ============================================================
//  DYNAMIC ORB COLOUR UPDATE
// ============================================================
function updateOrbColors(mode) {
  const orbs = document.querySelectorAll('.auth-orbs .orb');
  if (mode === 'login') {
    orbs[0] && (orbs[0].style.background = 'radial-gradient(circle, #003566, transparent)');
    orbs[1] && (orbs[1].style.background = 'radial-gradient(circle, #00b4d8, transparent)');
    orbs[2] && (orbs[2].style.background = 'radial-gradient(circle, #0096c7, transparent)');
  } else {
    orbs[0] && (orbs[0].style.background = 'radial-gradient(circle, #6a0572, transparent)');
    orbs[1] && (orbs[1].style.background = 'radial-gradient(circle, #9d4edd, transparent)');
    orbs[2] && (orbs[2].style.background = 'radial-gradient(circle, #c77dff, transparent)');
  }
}

// ============================================================
//  INPUT FLOAT LABEL EFFECT (micro-interaction)
// ============================================================
function initInputEffects() {
  document.querySelectorAll('.input-field').forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.style.transform = 'scale(1.02)';
      input.parentElement.style.transition = 'transform 0.25s ease';
    });
    input.addEventListener('blur', () => {
      input.parentElement.style.transform = 'scale(1)';
    });
  });
}

// ============================================================
//  SUBMIT BUTTON CLICK FEEDBACK
// ============================================================
function initSubmitButtons() {
  document.querySelectorAll('.btn-submit').forEach(btn => {
    btn.addEventListener('click', function () {
      createRipple(this);
      // Brief "processing" state
      const originalText = this.querySelector('span').textContent;
      this.querySelector('span').textContent = '...';
      this.style.opacity = '0.75';

      setTimeout(() => {
        this.querySelector('span').textContent = originalText;
        this.style.opacity = '1';
      }, 1200);
    });
  });
}

// ============================================================
//  PARALLAX SUBTLE TILT on auth card
// ============================================================
function initCardTilt() {
  const card = document.querySelector('.auth-container');
  if (!card) return;

  document.addEventListener('mousemove', (e) => {
    if (!pageAuth.classList.contains('active')) return;

    const { innerWidth: W, innerHeight: H } = window;
    const x = (e.clientX / W - 0.5) * 10; // max ±5deg
    const y = (e.clientY / H - 0.5) * -10;

    card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.12s linear';
  });

  document.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    card.style.transition = 'transform 0.5s ease';
  });
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initInputEffects();
  initSubmitButtons();
  initCardTilt();

  // Get Started button
  btnGetStarted.addEventListener('click', goToAuth);

  // Set initial orb colours for login mode
  updateOrbColors('login');

  // Make landing page visible with a small stagger
  setTimeout(() => {
    pageLanding.classList.add('active');
  }, 50);
});