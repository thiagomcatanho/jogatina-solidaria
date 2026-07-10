const photos = [
  { edition: '3ª Edição — Recife 2024', color: 'E63946', text: 'Foto 1' },
  { edition: '3ª Edição — Recife 2024', color: '457B9D', text: 'Foto 2' },
  { edition: '2ª Edição — Recife 2023', color: 'F4A261', text: 'Foto 3' },
  { edition: '2ª Edição — Recife 2023', color: '1D3557', text: 'Foto 4' },
  { edition: '1ª Edição — Recife 2022', color: '2A9D8F', text: 'Foto 5' },
  { edition: '1ª Edição — Recife 2022', color: 'E76F51', text: 'Foto 6' },
];

export function Gallery() {
  const itemsHtml = photos
    .map(
      (photo) => `
      <figure class="gallery-item reveal">
        <img
          src="https://placehold.co/600x450/${photo.color}/FFFFFF?text=${encodeURIComponent(photo.text)}"
          alt="${photo.edition} — registro de participantes jogando na Jogatina Solidária"
          loading="lazy"
          width="600"
          height="450"
        />
        <figcaption class="gallery-caption">${photo.edition}</figcaption>
      </figure>
    `
    )
    .join('');

  return `
    <section id="galeria" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Galeria</span>
          <h2 class="section-title">Memórias das edições anteriores</h2>
        </div>

        <div class="gallery-grid">
          ${itemsHtml}
        </div>

        <div class="gallery-actions reveal">
          <!-- TODO: preencher link do álbum externo -->
          <a href="#" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Ver mais fotos</a>
        </div>
      </div>
    </section>
  `;
}
