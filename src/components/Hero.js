export function Hero() {
  return `
    <section id="hero" class="hero">
      <div class="hero-content">
        <h1 class="hero-title">Jogatina Solidária</h1>
        <p class="hero-subtitle">Jogue, divirta-se e transforme vidas</p>
        <p class="hero-text">
          Um evento de jogos de tabuleiro feito com o coração: reunimos famílias,
          amigos e apaixonados por jogos em prol da APAE Recife. Já são 4 edições
          de diversão que viram solidariedade.
        </p>

        <div class="hero-highlights">
          <div class="hero-highlight">
            <span class="icon" aria-hidden="true">📅</span>
            <span>28 de agosto de 2026</span>
          </div>
          <div class="hero-highlight">
            <span class="icon" aria-hidden="true">📍</span>
            <span>APAE Recife, Recife – PE</span>
          </div>
        </div>

        <div class="hero-actions">
          <a href="#inscricoes" class="btn btn-primary">Quero Participar</a>
          <a href="#sobre" class="btn btn-outline-light">Saiba Mais</a>
        </div>
      </div>
    </section>
  `;
}
