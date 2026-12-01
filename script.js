// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll progress bar
const bar = document.getElementById('scroll-bar');
window.addEventListener(
  'scroll',
  () => {
    const scrolled = document.documentElement.scrollTop;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progress = total > 0 ? (scrolled / total) * 100 : 0;
    bar.style.width = `${progress}%`;
  },
  { passive: true }
);

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// PR toggle
function togglePR(id) {
  const card = document.getElementById(id);
  if (card) {
    card.classList.toggle('open');
  }
}

// Intersection Observer — fade-in
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
