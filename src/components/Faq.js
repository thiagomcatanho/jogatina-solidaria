const faqs = [
  {
    q: 'Preciso saber jogar jogos de tabuleiro para participar?',
    a: 'Não! Haverá monitores especializados no local para ensinar as regras de todos os jogos disponíveis, então iniciantes são muito bem-vindos.',
  },
  {
    q: 'Posso levar meus próprios jogos?',
    a: 'Sim! Trazer jogos da sua coleção para compartilhar é muito bem-vindo — combine com os colegas antes. E lembre-se: cuide dos jogos dos outros como se fossem seus, sem rasgar ou perder peças.',
  },
  {
    q: 'Posso levar minha caneca ou copo?',
    a: 'Pode e é super bem-vindo! Vamos disponibilizar copos descartáveis, mas trazer o seu caneco ajuda a reduzir o desperdício. Só pedimos para não deixar copos em cima das mesas de jogo, para evitar acidentes.',
  },
  {
    q: 'Haverá alimentação e bebidas no local?',
    a: 'Teremos café e água à vontade durante todo o evento, além de um refeitório no andar inferior. Não é permitido consumo de bebidas alcoólicas no local.',
  },
  {
    q: 'Terá estacionamento no local?',
    a: 'Sim, temos 3 estacionamentos com vagas limitadas. Pedimos atenção ao estacionar para não atrapalhar o veículo dos colegas.',
  },
  {
    q: 'Qual a chave PIX para doação?',
    a: 'Você pode doar diretamente usando o CNPJ 11.024.940/0001-37 como chave PIX.',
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
