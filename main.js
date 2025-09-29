// Menu Hamburguer
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Loader de Carregamento
window.addEventListener('load', () => {
  document.getElementById('loader').style.display = 'none';
});

// Função de busca em tempo real
document.getElementById('search').addEventListener('input', function () {
  filterCards(this.value, '#car-cards');
});

document.getElementById('moto-search').addEventListener('input', function () {
  filterCards(this.value, '#moto-cards');
});

function filterCards(query, containerId) {
  const cards = document.querySelectorAll(`${containerId} .card`);
  cards.forEach(card => {
    const title = card.getAttribute('data-title').toLowerCase();
    if (title.includes(query.toLowerCase())) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}
