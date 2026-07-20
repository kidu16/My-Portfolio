/**
 * main.js — Portfolio Interactivity
 * Dawit Tesfaye | IT Graduate & Full-Stack Developer
 *
 * Sections:
 *  1. Lucide Icons Init
 *  2. Theme (Dark / Light) Toggle
 *  3. Sticky Navbar + Active Link Highlight
 *  4. Mobile Hamburger Menu
 *  5. Scroll-triggered Animations (custom AOS)
 *  6. Skill Progress Bars Animation
 *  7. Back-to-Top Button
 *  8. Footer Year
 *  9. Contact Form — Client-side Validation + AJAX Submit
 * 10. Typed / Rotating Hero Subtitle
 */

'use strict';

/* ============================================================
   1. LUCIDE ICONS — initialise after DOM ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  initTheme();
  initNavbar();
  initHamburger();
  initScrollAnimations();
  initSkillBars();
  initBackToTop();
  initFooterYear();
  initContactForm();
  initTypedHero();
});

/* ============================================================
   2. THEME TOGGLE
   ============================================================ */
function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const html = document.documentElement;
  const KEY  = 'portfolio-theme';

  // Restore saved preference, else respect OS setting
  const saved = localStorage.getItem(KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  html.setAttribute('data-theme', initial);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem(KEY, next);

    // Subtle button pulse
    btn.classList.add('pulse');
    btn.addEventListener('animationend', () => btn.classList.remove('pulse'), { once: true });
  });

  // Also react to OS-level changes when no saved preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(KEY)) {
      html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

/* ============================================================
   3. STICKY NAVBAR + ACTIVE LINK HIGHLIGHT
   ============================================================ */
function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  // Add .scrolled class for frosted-glass background
  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveLink();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  function highlightActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top    = section.offsetTop - 100;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // Smooth-close mobile nav on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('nav-links').classList.remove('open');
      document.getElementById('hamburger').classList.remove('open');
      document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
    });
  });
}

/* ============================================================
   4. HAMBURGER MENU
   ============================================================ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.focus();
    }
  });
}

/* ============================================================
   5. SCROLL-TRIGGERED ANIMATIONS  (lightweight AOS)
   ============================================================ */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Respect delay attribute
          const delay = entry.target.dataset.aosDelay
            ? parseInt(entry.target.dataset.aosDelay, 10)
            : 0;
          setTimeout(() => {
            entry.target.classList.add('aos-animate');
          }, delay);
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ============================================================
   6. SKILL PROGRESS BARS
   ============================================================ */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill  = entry.target;
          const width = fill.dataset.width || '0';
          // Short delay so the bar slides in after section fade
          setTimeout(() => {
            fill.style.width = `${width}%`;
          }, 300);
          obs.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach(fill => observer.observe(fill));
}

/* ============================================================
   7. BACK-TO-TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   8. FOOTER YEAR
   ============================================================ */
function initFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ============================================================
   9. CONTACT FORM — Validation + AJAX Submission
   ============================================================ */
function initContactForm() {
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const msgBox    = document.getElementById('formMessage');
  if (!form) return;

  // --- Real-time field validation ---
  const validators = {
    name: val => {
      const v = val.trim();
      if (!v)              return 'Full name is required.';
      if (v.length < 2)   return 'Name must be at least 2 characters.';
      if (v.length > 100) return 'Name must be 100 characters or fewer.';
      if (!/^[a-zA-Z\u00C0-\u024F\s'\-]+$/.test(v)) return 'Name contains invalid characters.';
      return '';
    },
    email: val => {
      const v = val.trim();
      if (!v) return 'Email address is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address (e.g. you@example.com).';
      if (v.length > 254) return 'Email address is too long.';
      return '';
    },
    message: val => {
      const v = val.trim();
      if (!v)              return 'Message is required.';
      if (v.length < 10)  return 'Message must be at least 10 characters.';
      if (v.length > 3000) return 'Message must be 3000 characters or fewer.';
      return '';
    },
  };

  ['name', 'email', 'message'].forEach(id => {
    const input = form.querySelector(`#${id}`);
    if (!input) return;

    // Show error on blur
    input.addEventListener('blur', () => validateField(input, id));

    // Clear error while typing once field was touched
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid') || input.classList.contains('valid')) {
        validateField(input, id);
      }
      // Live char counter for message
      if (id === 'message') updateCharCount(input);
    });
  });

  // Character counter for message
  const msgTextarea = form.querySelector('#message');
  if (msgTextarea) {
    const counter = document.createElement('span');
    counter.className = 'char-count';
    counter.setAttribute('aria-live', 'polite');
    msgTextarea.closest('.form-group').appendChild(counter);
    updateCharCount(msgTextarea);
  }

  function updateCharCount(textarea) {
    const counter = textarea.closest('.form-group').querySelector('.char-count');
    if (!counter) return;
    const len  = textarea.value.trim().length;
    const max  = 3000;
    counter.textContent = `${len} / ${max}`;
    counter.style.color = len > max ? '#ef4444' : 'var(--clr-text-muted)';
  }

  function validateField(input, id) {
    const errorEl = input.closest('.form-group')?.querySelector('.field-error');
    const msg     = validators[id] ? validators[id](input.value) : '';

    if (msg) {
      input.classList.add('invalid');
      input.classList.remove('valid');
      if (errorEl) errorEl.textContent = msg;
    } else {
      input.classList.remove('invalid');
      // Only mark valid if user has typed something
      if (input.value.trim()) input.classList.add('valid');
      if (errorEl) errorEl.textContent = '';
    }
    return !msg;
  }

  function validateAll() {
    let valid = true;
    ['name', 'email', 'message'].forEach(id => {
      const input = form.querySelector(`#${id}`);
      if (input && !validateField(input, id)) valid = false;
    });
    return valid;
  }

  // --- Form submission ---
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    // UI: loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    msgBox.className   = 'form-message';
    msgBox.style.display = 'none';

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method:  'POST',
        body:    formData,
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });

      const contentType = response.headers.get('content-type') || '';
      let   data;

      if (contentType.includes('application/json')) {
        data = await response.json();
      } else {
        // Fallback: treat plain text as success/error
        const text = await response.text();
        data = { success: response.ok, message: text };
      }

      if (data.success) {
        showMessage('success', data.message || '✅ Thank you! Your message has been sent successfully.');
        form.reset();
        // Clear any lingering error/valid states
        form.querySelectorAll('.invalid, .valid').forEach(el => {
          el.classList.remove('invalid', 'valid');
        });
        form.querySelectorAll('.field-error').forEach(el => el.textContent = '');
        form.querySelectorAll('.char-count').forEach(el => el.textContent = '0 / 3000');
      } else {
        showMessage('error', data.message || '❌ Something went wrong. Please try again.');
      }
    } catch (err) {
      showMessage('error', '❌ Network error. Please check your connection and try again.');
      console.error('Form submission error:', err);
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });

  function showMessage(type, text) {
    msgBox.textContent = text;
    msgBox.className   = `form-message ${type}`;
    msgBox.style.display = 'block';
    // Scroll message into view on mobile
    msgBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    // Auto-hide success after 6 seconds
    if (type === 'success') {
      setTimeout(() => {
        msgBox.style.display = 'none';
        msgBox.className = 'form-message';
      }, 6000);
    }
  }
}

/* ============================================================
   10. TYPED / ROTATING HERO SUBTITLE EFFECT
   ============================================================ */
function initTypedHero() {
  const titleEl = document.querySelector('.hero-title');
  if (!titleEl) return;

  const phrases = [
    'IT Graduate & Full-Stack Developer',
    'PHP & MySQL Enthusiast',
    'UI/UX Minded Engineer',
    'Problem Solver & Builder',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  let isPaused    = false;

  // Wrap text node in a typed span + blinking cursor
  titleEl.innerHTML = '<span class="typed-text"></span><span class="typed-cursor" aria-hidden="true">|</span>';

  // Inject cursor blink style dynamically (keeps CSS file clean)
  const style = document.createElement('style');
  style.textContent = `
    .typed-cursor {
      display: inline-block;
      color: var(--clr-primary);
      font-weight: 300;
      animation: blink 0.75s step-end infinite;
      margin-left: 1px;
    }
    @keyframes blink { 0%,100%{ opacity:1; } 50%{ opacity:0; } }
  `;
  document.head.appendChild(style);

  const typedEl = titleEl.querySelector('.typed-text');

  function type() {
    if (isPaused) return;

    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedEl.textContent = current.slice(0, charIndex);

    let speed = isDeleting ? 50 : 80;

    if (!isDeleting && charIndex === current.length) {
      // Pause at end of phrase
      isPaused = true;
      setTimeout(() => {
        isPaused    = false;
        isDeleting  = true;
        type();
      }, 1800);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting    = false;
      phraseIndex   = (phraseIndex + 1) % phrases.length;
      speed         = 400; // brief pause before typing next phrase
    }

    setTimeout(type, speed);
  }

  // Start after a short initial delay
  setTimeout(type, 800);
}
