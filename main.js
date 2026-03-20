// ECFESA Website — main.js

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Smooth anchor scroll (offset for fixed nav)
document.querySelectorAll('a[href*="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;
    const hash = href.slice(hashIndex);
    const isSamePage = href.slice(0, hashIndex) === '' || href.slice(0, hashIndex) === window.location.pathname.split('/').pop();
    if (isSamePage && hash.length > 1) {
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});

// Scroll-reveal on cards and sections
const revealEls = document.querySelectorAll('.card, .impact-item, .timeline-item, .event-card-preview, .event-full, .involvement-block, .sidebar-card');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Bylaws sticky TOC active highlight
if (document.querySelector('.bylaws-toc')) {
  const sections = document.querySelectorAll('.bylaws-body section[id]');
  const tocLinks = document.querySelectorAll('.bylaws-toc a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    tocLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--fire)' : '';
      a.style.borderLeftColor = a.getAttribute('href') === '#' + current ? 'var(--fire)' : 'transparent';
    });
  });
}
