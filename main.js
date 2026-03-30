/* ============================================================
   ETIK-ID — JavaScript Principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Navbar scroll effect ─────────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  /* ── Mobile hamburger menu ────────────────────────────────── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.nav-mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const bars = hamburger.querySelectorAll('span');
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      }
    });
  }

  /* ── Nav dropdown ─────────────────────────────────────────── */
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    dd.addEventListener('mouseenter', () => dd.classList.add('open'));
    dd.addEventListener('mouseleave', () => dd.classList.remove('open'));
  });

  /* ── FAQ Accordion ────────────────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling.classList.remove('open');
      });
      // Open clicked if was closed
      if (!isOpen) {
        btn.classList.add('open');
        answer.classList.add('open');
      }
    });
  });

  /* ── Scroll animations ─────────────────────────────────────── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  /* ── Animated counters ─────────────────────────────────────── */
  function animateCounter(el, target, duration, suffix) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.round(start) + (suffix || '');
    }, 16);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = parseInt(entry.target.dataset.target, 10);
        const suffix = entry.target.dataset.suffix || '';
        animateCounter(entry.target, target, 1500, suffix);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

  /* ── Pricing Simulator ─────────────────────────────────────── */
  const slider = document.getElementById('lots-slider');
  const lotsDisplay = document.getElementById('lots-count');
  const simFourni = document.getElementById('sim-fourni');
  const simPose = document.getElementById('sim-pose');
  const simAbon = document.getElementById('sim-abonnement');

  if (slider) {
    function updateSimulator() {
      const lots = parseInt(slider.value, 10);
      if (lotsDisplay) lotsDisplay.textContent = lots;
      const fourniMin = lots * 69;
      const poseMin = lots * 89;
      const abon = (lots * 3.9).toFixed(0);
      if (simFourni) simFourni.textContent = fourniMin.toLocaleString('fr-FR') + ' €';
      if (simPose)   simPose.textContent   = poseMin.toLocaleString('fr-FR') + ' €';
      if (simAbon)   simAbon.textContent   = parseInt(abon).toLocaleString('fr-FR') + ' €/mois';
    }
    slider.addEventListener('input', updateSimulator);
    updateSimulator();
  }

  /* ── Form submission handler ───────────────────────────────── */
  document.querySelectorAll('.etikid-form').forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const success = form.querySelector('.form-success');
      if (btn) {
        btn.textContent = 'Envoi en cours…';
        btn.disabled = true;
      }
      setTimeout(() => {
        if (success) {
          form.style.display = 'none';
          success.style.display = 'block';
        } else {
          if (btn) { btn.textContent = '✓ Demande envoyée !'; btn.style.background = '#4CAF88'; }
        }
      }, 1200);
    });
  });

  /* ── Smooth scroll for anchor links ───────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  /* ── Active nav link ───────────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop().replace('.html','') || 'index';
  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href.includes(currentPage) && currentPage !== 'index') {
      link.classList.add('active');
    }
  });

});
