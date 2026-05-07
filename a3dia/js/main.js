/* =========================================================
   A3DIA — Scripts
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Activate reveal-on-scroll only when JS is present
  document.documentElement.classList.add('js-reveal');
  initMobileNav();
  initCarousel();
  initForms();
  initReveal();
  initActiveLink();
});

/* -------- Mobile nav toggle -------- */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });
}

/* -------- Set active nav link based on URL -------- */
function initActiveLink() {
  const links = document.querySelectorAll('.nav-link');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* -------- Carousel for actualités -------- */
function initCarousel() {
  const track = document.querySelector('.carousel-track');
  const prev = document.querySelector('.carousel-nav.prev');
  const next = document.querySelector('.carousel-nav.next');
  if (!track || !prev || !next) return;

  const scrollAmount = () => {
    const card = track.querySelector('.actu-card');
    if (!card) return 300;
    const style = getComputedStyle(track);
    const gap = parseInt(style.columnGap || style.gap || 20);
    return card.offsetWidth + gap;
  };

  prev.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
  });
  next.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
  });
}

/* -------- Forms : validation simple + toast -------- */
function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formType = form.dataset.form;
      // simple HTML5 check
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // success behaviour
      form.reset();
      const messages = {
        newsletter: 'Merci ! Vous êtes inscrit·e à notre newsletter.',
        contact: 'Votre message a bien été envoyé. Nous vous répondrons rapidement.',
        adhesion: 'Votre demande d\'adhésion a été enregistrée. Suivez les instructions reçues par email.'
      };
      showToast(messages[formType] || 'Envoyé avec succès', 'success');
    });
  });
}

function showToast(message, type = '') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = 'toast' + (type ? ' ' + type : '');
  // force reflow
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* -------- Reveal on scroll -------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}
