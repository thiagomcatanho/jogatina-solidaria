import { socialIcons, socialHrefs } from './Contact.js';
import logo from '../assets/images/logo.png';

export function Footer() {
  return `
    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="footer-brand">
            <img src="${logo}" alt="Jogatina Solidária" class="footer-logo" width="640" height="267" />
          </div>
          <p>Jogue, divirta-se e transforme vidas. 4ª edição em Recife – PE.</p>
        </div>

        <div class="footer-col">
          <h4>Navegação</h4>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#como-funciona">Como Funciona</a></li>
            <li><a href="#jogos">Jogos</a></li>
            <li><a href="#galeria">Galeria</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Participe</h4>
          <ul>
            <li><a href="#doe">Doe</a></li>
            <li><a href="#patrocinadores">Patrocinadores</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Redes sociais</h4>
          <div class="footer-social">
            <a href="${socialHrefs.instagram}" class="social-link" aria-label="Instagram da Jogatina Solidária" target="_blank" rel="noopener noreferrer">${socialIcons.instagram}</a>
            <a href="${socialHrefs.facebook}" class="social-link" aria-label="Facebook da Jogatina Solidária" target="_blank" rel="noopener noreferrer">${socialIcons.facebook}</a>
            <a href="${socialHrefs.whatsapp}" class="social-link" aria-label="WhatsApp da Jogatina Solidária" target="_blank" rel="noopener noreferrer">${socialIcons.whatsapp}</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>Realizado com ❤️ em Recife – PE | APAE Recife</p>
        <p>© 2025 Jogatina Solidária. Todos os direitos reservados.</p>
      </div>
    </footer>
  `;
}
