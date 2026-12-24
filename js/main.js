// Ismail Bohra Portfolio — interactivity: theme, nav, scrollspy, reveal, hire form
// Content (skills/experience/education) is rendered from js/data.js so it can be edited in one place.
(() => {
  const escapeHtml = (str) =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const renderSkills = () => {
    const parent = document.getElementById('skillsGrid');
    if (!parent || typeof skillCategories === 'undefined') return;
    parent.innerHTML = skillCategories
      .map(
        (category) => `
          <div class="row reveal">
            <h3>${category.title}</h3>
            <ul class="tags">
              ${category.skills.map((skill) => `<li>${skill}</li>`).join('')}
            </ul>
          </div>`
      )
      .join('');
  };

  const renderExperience = () => {
    const parent = document.getElementById('experienceTimeline');
    if (!parent || typeof experienceList === 'undefined') return;
    parent.innerHTML = experienceList
      .map(
        (job) => `
          <li class="row reveal">
            <p class="row-meta"><span>${job.duration}</span><span>${escapeHtml(job.location)}</span></p>
            <div>
              <h3>${escapeHtml(job.role)}</h3>
              <p class="job-company">${escapeHtml(job.company)}</p>
              <ul class="bullets">
                ${job.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}
              </ul>
            </div>
          </li>`
      )
      .join('');
  };

  const renderEducation = () => {
    const parent = document.getElementById('educationList');
    if (!parent || typeof qualifications === 'undefined') return;
    parent.innerHTML = qualifications
      .map(
        (quali) => `
          <div class="row reveal">
            <p class="row-meta">${escapeHtml(quali.duration)}</p>
            <div>
              <h3>${escapeHtml(quali.degree)}</h3>
              <p class="body-text">${escapeHtml(quali.institution.name)}</p>
            </div>
          </div>`
      )
      .join('');
  };

  renderSkills();
  renderExperience();
  renderEducation();

  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('navToggle');
  const navPanel = document.getElementById('navPanel');
  const navLinks = document.querySelectorAll('.nav-link');
  // Includes the id-less hero, so no link stays highlighted at the top of the page
  const sections = document.querySelectorAll('main section');

  // Theme toggle. The initial theme is set by the inline script in index.html.
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
  };
  applyTheme(root.dataset.theme);

  themeToggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  });

  // Hire form: reCAPTCHA gates the submit button. api.js loads after this script,
  // so these settings are in place before the widget renders.
  const submitButton = document.getElementById('submitRequest');
  const captcha = document.querySelector('.g-recaptcha');
  captcha.dataset.theme = root.dataset.theme;
  // The normal widget is 304px wide; phones have 20px padding on each side
  if (window.matchMedia('(max-width: 343px)').matches) captcha.dataset.size = 'compact';
  window.onCaptchaSuccess = () => {
    submitButton.disabled = false;
  };
  window.onCaptchaExpired = () => {
    submitButton.disabled = true;
  };

  // Header rule once the page is scrolled
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    const isOpen = navPanel.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navPanel.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Scrollspy: highlight active nav link based on section in view
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((section) => spyObserver.observe(section));

  // Scroll-reveal animations
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();
