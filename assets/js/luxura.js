// Helper to load HTML partials into elements that have data-include
function loadPartials() {
  const includes = document.querySelectorAll('[data-include]');
  const fetches = Array.from(includes).map(el => {
    const path = el.getAttribute('data-include');
    return fetch(path).then(res => {
      if (!res.ok) throw new Error(`Failed to load ${path}`);
      return res.text();
    }).then(html => { el.outerHTML = html; });
  });
  return Promise.all(fetches);
}

// Initialize interactive behaviors after partials are loaded
function initInteractive() {
  // Smooth scroll handled by CSS scroll-behavior

  // Fade-in animations on scroll
  const scrollElements = document.querySelectorAll('.hero-content, #about, .menu-item, .testimonial');
  const elementInView = (el, offset = 100) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight - offset);
  };
  const displayScrollElement = (element) => { element.classList.add('show'); };
  const handleScrollAnimation = () => {
    scrollElements.forEach(el => { if (elementInView(el, 100)) displayScrollElement(el); });
  };
  window.addEventListener('scroll', handleScrollAnimation);
  window.addEventListener('load', handleScrollAnimation);

  // Lightbox functionality
  const menuImages = document.querySelectorAll('.menu-item img');
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    menuImages.forEach(img => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('show');
      });
    });
    lightbox.addEventListener('click', () => { lightbox.classList.remove('show'); });
  }

  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const formMessage = document.getElementById('formMessage');
      if (formMessage) formMessage.textContent = `Thank you, ${name}! Your message has been sent.`;
      this.reset();
    });
  }
}

// Load partials first, then initialize interactive behavior
document.addEventListener('DOMContentLoaded', () => {
  loadPartials()
    .catch(err => console.error('Partial load error:', err))
    .then(() => {
      // Delay a tick to ensure elements are parsed into the DOM
      requestAnimationFrame(() => initInteractive());
    });
});
