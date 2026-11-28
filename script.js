// Scissors follow scroll
const scissors = document.getElementById('scissors');
const track = document.querySelector('.scissors-track');

function updateScissors() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;
  const maxTop = window.innerHeight - 50;
  const top = progress * maxTop;
  scissors.style.top = `${top}px`;
}

window.addEventListener('scroll', updateScissors);
window.addEventListener('resize', updateScissors);
updateScissors();

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      navLinks.classList.remove('active');
    }
  });
});

// Booking form
const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  // Demo success
  message.textContent = `Köszönjük, ${data.name}! A foglalásod (${data.service}) elküldve. Hamarosan visszaigazoljuk.`;
  message.className = 'form-message success';
  form.reset();
  
  setTimeout(() => {
    message.style.display = 'none';
  }, 6000);
});

// Prefill service from buttons
document.querySelectorAll('.book-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const service = btn.dataset.service;
    document.getElementById('service-select').value = service;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });
});

// Gallery modal
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    modalImg.src = item.dataset.src;
    modal.classList.add('active');
  });
});

closeBtn.addEventListener('click', () => {
  modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

// Set min date to today
const dateInput = document.querySelector('input[type="date"]');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;