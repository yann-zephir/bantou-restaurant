const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Filtrage des plats par catégorie
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    menuCards.forEach(card => {
      card.hidden = category !== 'tous' && card.dataset.category !== category;
    });
  });
});

function showToast(message) {
  const oldToast = document.querySelector('.toast');
  if (oldToast) oldToast.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2800);
}

// Une commande est préparée puis envoyée au restaurant via WhatsApp.
const orderNumbers = ['237695731199', '237677551293'];
document.querySelectorAll('.order-item').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.dataset.item;
    const price = Number(button.dataset.price).toLocaleString('fr-FR');
    const message = `Bonjour Bantou Restaurant, je souhaite commander : ${item} (${price} FCFA). Merci de me confirmer la disponibilité.`;
    const url = `https://wa.me/${orderNumbers[0]}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});

// Demande de réservation : elle reste à confirmer par l'équipe du restaurant.
const reservationForm = document.getElementById('reservation-form');
reservationForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('client-name').value.trim();
  const phone = document.getElementById('client-phone').value.trim();
  const date = document.getElementById('reservation-date').value;
  const time = document.getElementById('reservation-time').value;
  const guests = document.getElementById('number-guests').value;
  if (!name || !phone || !date || !time || !guests) {
    showToast('Veuillez remplir tous les champs.');
    return;
  }
  const selectedDate = new Date(`${date}T00:00:00`);
  const today = new Date(); today.setHours(0,0,0,0);
  if (selectedDate < today) {
    showToast('Choisissez une date à venir.');
    return;
  }
  const message = `Bonjour Bantou Restaurant ! Je souhaite demander une réservation.%0ANom : ${encodeURIComponent(name)}%0ATéléphone : ${encodeURIComponent(phone)}%0ADate : ${encodeURIComponent(date)}%0AHeure : ${encodeURIComponent(time)}%0ANombre de personnes : ${encodeURIComponent(guests)}%0AMerci de me confirmer la disponibilité.`;
  window.open(`https://wa.me/${orderNumbers[0]}?text=${message}`, '_blank', 'noopener,noreferrer');
});

document.getElementById('year').textContent = new Date().getFullYear();
