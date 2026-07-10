document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     GRAB ALL DOM REFERENCES FIRST
     (prevents any "used before defined" crashes)
  ============================================ */
  const loader = document.getElementById('loader');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-link');
  const glow = document.getElementById('cursorGlow');
  const typedEl = document.getElementById('typedText');
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');
  const counters = document.querySelectorAll('.counter');
  const skillBars = document.querySelectorAll('.skill-bar');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const backToTop = document.getElementById('backToTop');
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  /* ---------- Year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Loader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 350);
  });
  // Fallback in case 'load' already fired or takes too long
  setTimeout(() => loader.classList.add('hide'), 2500);

  /* ---------- Theme toggle ---------- */
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
  }
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeIcon.classList.toggle('fa-moon', !isDark);
    themeIcon.classList.toggle('fa-sun', isDark);
  });

  /* ---------- Mobile menu ---------- */
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Active link highlight ---------- */
  function highlightActiveLink() {
    let current = 'home';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  /* ---------- Back to top ---------- */
  function toggleBackToTop() {
    backToTop.classList.toggle('show', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Navbar / scroll master handler ---------- */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    toggleBackToTop();
    highlightActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Cursor glow ---------- */
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  /* ---------- Typing effect ---------- */
  const phrases = ['from language to logic.', 'AI, apps, and everything between.', 'ideas into production systems.'];
  let pIndex = 0, cIndex = 0, deleting = false;

  function typeLoop() {
    const current = phrases[pIndex];
    if (!deleting) {
      typedEl.textContent = current.slice(0, cIndex + 1);
      cIndex++;
      if (cIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, cIndex - 1);
      cIndex--;
      if (cIndex === 0) {
        deleting = false;
        pIndex = (pIndex + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  }

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  /* ---------- Animated counters ---------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  /* ---------- Skill bars ---------- */
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const level = el.dataset.level;
        el.querySelector('.bar i').style.setProperty('--w', level + '%');
        el.classList.add('animated');
        skillObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  /* ---------- Project filters ---------- */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Contact form (Netlify Forms via AJAX) ---------- */
  function encodeForm(data) {
    return Object.keys(data)
      .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
      .join('&');
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const payload = {};
    formData.forEach((value, key) => { payload[key] = value; });

    formNote.textContent = 'Sending...';

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodeForm(payload)
    })
      .then(() => {
        formNote.textContent = "Thanks! Your message has been sent — I'll get back to you soon.";
        form.reset();
      })
      .catch(() => {
        formNote.textContent = "Couldn't send right now — please email huzafanaeem354@gmail.com directly.";
      });
  });

  /* ============================================
     RUN EVERYTHING (after all functions/observers exist)
  ============================================ */
  onScroll();
  typeLoop();
  revealEls.forEach(el => revealObserver.observe(el));
  counters.forEach(c => counterObserver.observe(c));
  skillBars.forEach(b => skillObserver.observe(b));

  /* ---------- Safety net ----------
     If anything ever prevents the observers above from firing
     (slow devices, unusual browsers, etc.), force all content
     visible after 2.5s so the page never stays blank. */
  setTimeout(() => {
    document.querySelectorAll('.reveal-up:not(.in-view), .reveal-scale:not(.in-view)')
      .forEach(el => el.classList.add('in-view'));
  }, 2500);

});
