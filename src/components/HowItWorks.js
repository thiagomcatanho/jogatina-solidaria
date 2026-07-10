const steps = [
  {
    title: 'Inscreva-se',
    text: 'Garanta seu ingresso exclusivamente pelo site oficial do evento.',
  },
  {
    title: 'Apareça',
    text: 'Venha ao evento na APAE Recife com disposição para jogar e se divertir.',
  },
  {
    title: 'Jogue',
    text: 'Escolha entre dezenas de jogos de tabuleiro para todos os gostos e idades.',
  },
  {
    title: 'Solidarize',
    text: 'Parte do valor do seu ingresso é doada diretamente à APAE Recife.',
  },
];

export function HowItWorks() {
  const stepsHtml = steps
    .map(
      (step, i) => `
      <div class="card step-card reveal">
        <div class="step-number">${i + 1}</div>
        <h3 class="step-title">${step.title}</h3>
        <p class="step-text">${step.text}</p>
      </div>
    `
    )
    .join('');

  return `
    <section id="como-funciona" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Passo a passo</span>
          <h2 class="section-title">Como funciona?</h2>
        </div>

        <div class="steps-grid">
          ${stepsHtml}
        </div>
      </div>
    </section>
  `;
}
