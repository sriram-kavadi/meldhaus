/**
 * MELD HAUS — main.js
 * Handles: navbar scroll, mobile menu, scroll reveal,
 *          smooth scroll, parallax, hover glow
 */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════════
     1. NAVBAR — scroll state + background
     ═══════════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load


  /* ═══════════════════════════════════════════════
     2. HAMBURGER MENU (mobile)
     ═══════════════════════════════════════════════ */
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.add('hidden');
        hamburger.classList.remove('open');
      } else {
        mobileMenu.classList.remove('hidden');
        hamburger.classList.add('open');
      }
    });

    // Close on link click
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburger.classList.remove('open');
      });
    });
  }


  /* ═══════════════════════════════════════════════
     3. SMOOTH SCROLL for anchor links
     ═══════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight + 20 : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ═══════════════════════════════════════════════
     4. SCROLL REVEAL — Intersection Observer
     ═══════════════════════════════════════════════ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal to free memory
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  // Observe all .reveal elements
  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });


  /* ═══════════════════════════════════════════════
     5. STAGGERED REVEAL for grid children
     ═══════════════════════════════════════════════ */
  function applyStagger(containerSelector, childSelector, delayStep = 100) {
    document.querySelectorAll(containerSelector).forEach(container => {
      container.querySelectorAll(childSelector).forEach((child, i) => {
        child.style.transitionDelay = `${i * delayStep}ms`;
      });
    });
  }

  applyStagger('.grid', '.menu-card', 80);
  applyStagger('.grid', '.ig-item', 60);
  applyStagger('.grid', '.ambience-item', 100);


  /* ═══════════════════════════════════════════════
     6. SUBTLE PARALLAX on hero video
     ═══════════════════════════════════════════════ */
  const heroSection = document.getElementById('hero');
  const heroVideo   = heroSection ? heroSection.querySelector('video') : null;

  if (heroVideo) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        // Subtle: move video slightly slower than scroll
        heroVideo.style.transform = `scale(1.05) translateY(${scrolled * 0.2}px)`;
      }
    }, { passive: true });
  }


  /* ═══════════════════════════════════════════════
     7. ACTIVE NAV LINK on scroll
     ═══════════════════════════════════════════════ */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let current = '';
    const scrollY = window.scrollY + (navbar ? navbar.offsetHeight + 40 : 100);

    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-red-500');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-red-500');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();


  /* ═══════════════════════════════════════════════
     8. BUTTON RIPPLE EFFECT
     ═══════════════════════════════════════════════ */
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top  - size / 2;

      Object.assign(ripple.style, {
        position:   'absolute',
        width:      `${size}px`,
        height:     `${size}px`,
        left:       `${x}px`,
        top:        `${y}px`,
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '50%',
        transform:  'scale(0)',
        animation:  'ripple 0.6s linear',
        pointerEvents: 'none',
      });

      // Ensure button is relatively positioned
      if (getComputedStyle(this).position === 'static') {
        this.style.position = 'relative';
      }
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Add ripple keyframe dynamically
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
  document.head.appendChild(rippleStyle);


  /* ═══════════════════════════════════════════════
     9. MENU CARD RED GLOW on hover
        (Extra glow enhancement via JS)
     ═══════════════════════════════════════════════ */
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      this.style.setProperty('--mouse-x', `${x}%`);
      this.style.setProperty('--mouse-y', `${y}%`);
    });
  });


  /* ═══════════════════════════════════════════════
     10. STAT COUNTER ANIMATION (Social Proof)
     ═══════════════════════════════════════════════ */
  function animateCounter(el, target, suffix = '') {
    let start = 0;
    const duration = 1800;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Trigger counters when social proof strip enters view
  const proofStrip = document.querySelector('.reveal');
  if (proofStrip) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Example usage if you add data attributes later
          counterObserver.disconnect();
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(proofStrip);
  }

  console.log('%c🔥 MELD HAUS — JavaScript loaded', 'color:#E50914;font-weight:bold;font-size:14px;');

})();
