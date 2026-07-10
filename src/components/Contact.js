import banner from '../assets/images/banner-web.jpg';

const WHATSAPP_NUMBER = '5581998129517';
const WHATSAPP_DISPLAY = '(81) 99812-9517';

const socialIcons = {
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  facebook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
  whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
};

const socialHrefs = {
  instagram: '#', // TODO: preencher link real do Instagram
  facebook: '#', // TODO: preencher link real do Facebook
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
};

function socialLinksHtml() {
  return `
    <a href="${socialHrefs.instagram}" class="social-link" aria-label="Instagram da Jogatina Solidária" target="_blank" rel="noopener noreferrer">${socialIcons.instagram}</a>
    <a href="${socialHrefs.facebook}" class="social-link" aria-label="Facebook da Jogatina Solidária" target="_blank" rel="noopener noreferrer">${socialIcons.facebook}</a>
    <a href="${socialHrefs.whatsapp}" class="social-link" aria-label="WhatsApp da Jogatina Solidária" target="_blank" rel="noopener noreferrer">${socialIcons.whatsapp}</a>
  `;
}

export function Contact() {
  return `
    <section id="contato" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Inscrições e contato</span>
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

        <div class="contact-info-grid">
          <div class="card contact-info-block reveal">
            <h3>Onde fica</h3>
            <p>
              APAE Recife<br />
              Estr. do Arraial, 4754 — Casa Amarela<br />
              Recife – PE, CEP 52070-230
            </p>
          </div>

          <div class="card contact-info-block reveal">
            <h3>Fale pelo WhatsApp</h3>
            <p>
              <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer">
                ${WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>

          <div class="card contact-info-block reveal">
            <h3>Redes sociais</h3>
            <div class="social-links">
              ${socialLinksHtml()}
            </div>
            <!-- TODO: preencher links reais do Instagram e Facebook -->
          </div>
        </div>
      </div>
    </section>
  `;
}

export { socialIcons, socialHrefs };
