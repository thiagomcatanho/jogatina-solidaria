const faqs = [
  {
    q: 'Preciso saber jogar jogos de tabuleiro para participar?',
    a: 'Não! Haverá monitores especializados no local para ensinar as regras de todos os jogos disponíveis, então iniciantes são muito bem-vindos.',
  },
  {
    q: 'Posso ir com crianças?',
    a: 'Sim! O evento é para toda a família, com jogos para diferentes idades e um ambiente seguro e acolhedor.',
  },
  {
    q: 'Como o dinheiro é repassado à APAE?',
    a: '<!-- TODO: preencher --> [PREENCHER: explicação sobre como a arrecadação é repassada e utilizada pela APAE Recife.]',
  },
  {
    q: 'Posso levar meus próprios jogos?',
    a: 'Sim! Trazer seus próprios jogos de tabuleiro para compartilhar com outros participantes é muito bem-vindo.',
  },
  {
    q: 'Haverá alimentação no local?',
    a: '<!-- TODO: preencher --> [PREENCHER: informações sobre praça de alimentação, food trucks ou lanches disponíveis.]',
  },
  {
    q: 'Como me inscrevo?',
    a: 'As inscrições são feitas exclusivamente pelo site oficial do evento. Acesse a seção "Vamos jogar juntos?" aqui na página para garantir o seu ingresso.',
  },
];

export function Faq() {
  const itemsHtml = faqs
    .map(
      (item, i) => `
      <div class="faq-item reveal">
        <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${i}" id="faq-question-${i}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="faq-answer-${i}" role="region" aria-labelledby="faq-question-${i}">
          <p>${item.a}</p>
        </div>
      </div>
    `
    )
    .join('');

  return `
    <section id="faq" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Tire suas dúvidas</span>
          <h2 class="section-title">Perguntas Frequentes</h2>
        </div>

        <div class="faq-list">
          ${itemsHtml}
        </div>
      </div>
    </section>
  `;
}
