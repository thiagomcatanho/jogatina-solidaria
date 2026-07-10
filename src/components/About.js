export function About() {
  return `
    <section id="sobre" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Sobre o evento</span>
          <h2 class="section-title">O que é a Jogatina Solidária?</h2>
          <p class="section-subtitle">
            A Jogatina Solidária é um evento de jogos de tabuleiro que já está em sua
            <strong>4ª edição</strong> em Recife – PE, reunindo pessoas de todas as idades
            para jogar, se divertir e apoiar uma causa que transforma vidas.
          </p>
        </div>

        <div class="about-highlight-box reveal">
          🎲 Parte de toda a arrecadação do evento vai direto para a APAE Recife 💛
        </div>

        <div class="impact-grid">
          <div class="card impact-card reveal">
            <div class="impact-icon" aria-hidden="true">🎲</div>
            <span class="impact-number" data-counter data-target="50">0</span>
            <span class="impact-label">+ Jogos disponíveis</span>
          </div>
          <div class="card impact-card reveal">
            <div class="impact-icon" aria-hidden="true">👥</div>
            <span class="impact-number" data-counter data-target="50">0</span>
            <span class="impact-label">+ Participantes por edição</span>
          </div>
          <div class="card impact-card reveal">
            <div class="impact-icon" aria-hidden="true">❤️</div>
            <span class="impact-number" data-counter data-target="4">0</span>
            <span class="impact-label">Edições de solidariedade</span>
          </div>
        </div>

        <div class="apae-block reveal">
          <h3>Sobre a APAE Recife</h3>
          <p>
            <span class="placeholder-text">[PREENCHER: breve texto institucional sobre a
            APAE Recife, sua missão, história e o trabalho realizado com pessoas com
            deficiência intelectual e múltipla na cidade.]</span>
          </p>
        </div>
      </div>
    </section>
  `;
}
