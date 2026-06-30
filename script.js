const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    themeToggle.textContent = next === 'light' ? '☀' : '☾';
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('is-open'));
  });
}

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
revealItems.forEach((item) => observer.observe(item));

const carouselButtons = document.querySelectorAll('.carousel-btn');
const carouselTrack = document.querySelector('.carousel-track');
if (carouselTrack) {
  const cards = Array.from(carouselTrack.children);
  let index = 0;
  carouselButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const direction = button.getAttribute('data-direction') === 'next' ? 1 : -1;
      index = (index + direction + cards.length) % cards.length;
      const card = cards[index];
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    });
  });
}
