import banner from '../assets/images/banner-web.jpg';

export function Tickets() {
  return `
    <section id="inscricoes" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Inscrições</span>
          <h2 class="section-title">Vamos jogar juntos?</h2>
          <p class="section-subtitle">
            As inscrições para a Jogatina Solidária são feitas exclusivamente pelo
            nosso site oficial de ingressos. Garanta o seu e nos vemos lá!
          </p>
        </div>

        <div class="contact-cta reveal">
          <img src="${banner}" alt="Jogatina Solidária — jogue e ajude quem precisa" class="contact-cta-image" width="1200" height="714" loading="lazy" />
          <div class="contact-cta-overlay">
            <p>Ingressos limitados para a 4ª edição — 28 de agosto de 2026.</p>
            <!-- TODO: preencher link oficial de venda de ingressos -->
            <a href="#" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Comprar Ingresso</a>
          </div>
        </div>

        <div class="card contact-info-block address-block reveal">
          <h3>Onde fica</h3>
          <p>
            APAE Recife<br />
            Estr. do Arraial, 4754 — Casa Amarela<br />
            Recife – PE, CEP 52070-230
          </p>
        </div>
      </div>
    </section>
  `;
}
