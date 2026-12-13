document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.project-item');
  const searchBox = document.getElementById('projectSearch');
  const buttons = document.querySelectorAll('[data-filter]');
  let category = 'all';

  function updateCards() {
    const query = searchBox.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(function (card) {
      const matchesCategory = category === 'all' || card.dataset.category === category;
      const matchesText = card.dataset.search.includes(query);
      const visible = matchesCategory && matchesText;
      card.classList.toggle('d-none', !visible);
      if (visible) shown++;
    });
    document.getElementById('resultCount').textContent = 'Showing ' + shown + ' projects';
    document.getElementById('noResults').classList.toggle('d-none', shown !== 0);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      category = button.dataset.filter;
      buttons.forEach(function (otherButton) {
        const active = otherButton === button;
        otherButton.classList.toggle('active', active);
        otherButton.setAttribute('aria-pressed', String(active));
      });
      updateCards();
    });
  });

  searchBox.addEventListener('input', updateCards);
  updateCards();

  const modal = document.getElementById('projectModal');
  modal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('projectModalTitle').textContent = button.dataset.title;
    document.getElementById('projectModalYear').textContent = button.dataset.year;
    document.getElementById('projectModalDescription').textContent = button.dataset.description;
  });

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const feedback = document.getElementById('formSuccess');
    feedback.classList.add('d-none');
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const values = new FormData(form);
    const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
    feedback.textContent = 'Thanks, ' + firstName + '! Your message passed validation. No email was sent.';
    feedback.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
    feedback.focus();
  });

  
  const hobbyModal = document.getElementById('hobbyModal');
  hobbyModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('hobbyModalTitle').textContent = button.dataset.title;
    document.getElementById('hobbyModalDescription').textContent = button.dataset.description;
    const image = document.getElementById('hobbyModalImage');
    image.src = button.dataset.image;
    image.alt = button.dataset.alt;
  });
});
