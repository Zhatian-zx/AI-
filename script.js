const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const observed = document.querySelectorAll('[data-animate]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.18 });
  observed.forEach((el) => observer.observe(el));
} else {
  observed.forEach((el) => el.classList.add('visible'));
}

if (!prefersReducedMotion) {
  document.querySelectorAll('.floating-frame, .art-card, .hall-card, .stats div').forEach((card, index) => {
    card.style.animation = `floaty 10s ease-in-out ${index * 90}ms infinite alternate`;
  });
}

const modal = document.querySelector('[data-modal]');
const modalImg = modal?.querySelector('[data-modal-image]');
const modalTitle = modal?.querySelector('[data-modal-title]');
const modalText = modal?.querySelector('[data-modal-text]');
const modalMeta = modal?.querySelector('[data-modal-meta]');
const closeButton = modal?.querySelector('[data-modal-close]');

const artworks = document.querySelectorAll('[data-artwork]');
artworks.forEach((card) => {
  card.addEventListener('click', () => {
    if (!modal || !modalImg || !modalTitle || !modalText || !modalMeta) return;
    modalImg.src = card.dataset.image || '';
    modalImg.alt = card.dataset.alt || '';
    modalTitle.textContent = card.dataset.title || '';
    modalText.textContent = card.dataset.description || '';
    modalMeta.textContent = card.dataset.meta || '';
    modal.classList.add('open');
  });
});

closeButton?.addEventListener('click', () => modal?.classList.remove('open'));
modal?.addEventListener('click', (event) => {
  if (event.target === modal) modal.classList.remove('open');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') modal?.classList.remove('open');
});
