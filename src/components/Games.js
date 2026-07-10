const categories = [
  { icon: '🏰', title: 'Estratégia', examples: 'Catan, Pandemic' },
  { icon: '🎭', title: 'Party Games', examples: 'Dixit, Just One' },
  { icon: '🗺️', title: 'Aventura', examples: 'Gloomhaven lite, Ticket to Ride' },
  { icon: '🧩', title: 'Família', examples: 'Dobble, Coup' },
  { icon: '♟️', title: 'Clássicos', examples: 'Xadrez, Damas, Uno' },
];

export function Games() {
  const cardsHtml = categories
    .map(
      (cat) => `
      <div class="card game-category-card reveal">
        <div class="game-category-icon" aria-hidden="true">${cat.icon}</div>
        <h3 class="game-category-title">${cat.title}</h3>
        <p class="game-category-examples">${cat.examples}</p>
      </div>
    `
    )
    .join('');

  return `
    <section id="jogos" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Biblioteca de jogos</span>
          <h2 class="section-title">Uma biblioteca de jogos para todo mundo</h2>
        </div>

        <div class="games-grid">
          ${cardsHtml}
        </div>

        <p class="games-note reveal">
          Você também pode trazer seus próprios jogos para compartilhar!
        </p>
      </div>
    </section>
  `;
}
