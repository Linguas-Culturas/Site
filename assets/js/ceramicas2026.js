(() => {
  const gallery = document.getElementById('gallery');
  const count = document.getElementById('count');
  const search = document.getElementById('search');
  const emptyState = document.getElementById('empty-state');
  const lightbox = document.getElementById('art-lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');
  let renderedItems = [];

  function normalize(value) {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function render(items) {
    renderedItems = items;
    gallery.innerHTML = items.map((obra, index) => `
      <article class="art-card">
        <figure class="art-media">
          <button class="art-image-button" type="button" data-image-index="${index}" aria-label="Ampliar cerâmica de ${obra.autor}">
            <img src="${encodeURI(obra.imagem)}" alt="Peça cerâmica de ${obra.autor}${obra.turma ? `, turma ${obra.turma}` : ''}" loading="lazy">
          </button>
        </figure>
        <div class="art-copy">
          <h2 class="art-title">${obra.autor}</h2>
          ${obra.turma ? `<span class="class-chip">Turma: ${obra.turma}</span>` : ''}
        </div>
      </article>`).join('');

    count.textContent = `${items.length} ${items.length === 1 ? 'peça' : 'peças'} na exposição`;
    emptyState.classList.toggle('show', items.length === 0);
  }

  search.addEventListener('input', () => {
    const term = normalize(search.value.trim());
    render(ceramicas2026.filter((obra) => normalize(`${obra.autor} ${obra.turma}`).includes(term)));
  });

  gallery.addEventListener('click', (event) => {
    const button = event.target.closest('.art-image-button');
    if (!button) return;
    const obra = renderedItems[Number(button.dataset.imageIndex)];
    if (!obra) return;
    lightboxImage.src = encodeURI(obra.imagem);
    lightboxImage.alt = `Peça cerâmica de ${obra.autor}${obra.turma ? `, turma ${obra.turma}` : ''}`;
    lightboxTitle.textContent = obra.turma ? `${obra.autor} · Turma ${obra.turma}` : obra.autor;
    lightbox.showModal();
  });

  lightboxClose.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    lightboxImage.src = '';
    lightboxImage.alt = '';
    lightboxTitle.textContent = '';
  });

  render(ceramicas2026);
})();
