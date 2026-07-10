function logoGrid(count) {
  return Array.from({ length: count })
    .map(() => `<div class="sponsor-logo reveal">[Logo Parceiro]</div>`)
    .join('');
}

export function Sponsors() {
  return `
    <section id="patrocinadores" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Parceiros</span>
          <h2 class="section-title">Quem torna tudo isso possível</h2>
        </div>

        <div class="sponsor-tier">
          <p class="sponsor-tier-title">Realização</p>
          <div class="sponsor-grid">${logoGrid(2)}</div>
        </div>

        <div class="sponsor-tier">
          <p class="sponsor-tier-title">Apoio</p>
          <div class="sponsor-grid">${logoGrid(3)}</div>
        </div>

        <div class="sponsor-tier">
          <p class="sponsor-tier-title">Parceiros</p>
          <div class="sponsor-grid">${logoGrid(4)}</div>
        </div>

        <div class="sponsors-cta reveal">
          <a href="#contato" class="btn btn-primary">Quero ser parceiro</a>
        </div>
      </div>
    </section>
  `;
}
