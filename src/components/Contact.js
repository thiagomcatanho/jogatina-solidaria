const WHATSAPP_NUMBER = '5581998129517';

const socialIcons = {
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
};

const socialHrefs = {
  instagram: 'https://www.instagram.com/jogatinasolidariaapae/',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
};

export function Contact() {
  return `
    <section id="contato" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Contato</span>
          <h2 class="section-title">Fale com a gente</h2>
          <p class="section-subtitle">
            Ficou com alguma dúvida? Chama a gente no WhatsApp ou segue lá no
            Instagram para acompanhar as novidades da Jogatina Solidária.
          </p>
        </div>

        <div class="contact-channels reveal">
          <a href="${socialHrefs.whatsapp}" class="contact-channel" target="_blank" rel="noopener noreferrer">
            <span class="contact-channel-icon" aria-hidden="true">${socialIcons.whatsapp}</span>
            <span>WhatsApp</span>
          </a>
          <!-- TODO: preencher link real do Instagram -->
          <a href="${socialHrefs.instagram}" class="contact-channel" target="_blank" rel="noopener noreferrer">
            <span class="contact-channel-icon" aria-hidden="true">${socialIcons.instagram}</span>
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

export { socialIcons, socialHrefs };
