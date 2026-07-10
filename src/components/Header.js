import logo from '../assets/images/logo.png';

export function Header() {
  return `
    <header class="site-header" id="site-header">
      <div class="container">
        <a href="#hero" class="brand">
          <img src="${logo}" alt="Jogatina Solidária" class="brand-logo" width="640" height="267" />
        </a>

        <nav class="main-nav" role="navigation" aria-label="Navegação principal">
          <ul class="nav-list">
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#como-funciona">Como Funciona</a></li>
            <li><a href="#jogos">Jogos</a></li>
            <li><a href="#galeria">Galeria</a></li>
            <li><a href="#doe">Doe</a></li>
            <li><a href="#patrocinadores">Patrocinadores</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#inscricoes">Inscrições</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
          <a href="#inscricoes" class="btn btn-primary nav-cta">Quero Participar</a>
        </nav>

        <button class="hamburger" id="hamburger-btn" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-nav">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>

    <nav class="mobile-nav" id="mobile-nav" role="navigation" aria-label="Navegação mobile">
      <a href="#sobre">Sobre</a>
      <a href="#como-funciona">Como Funciona</a>
      <a href="#jogos">Jogos</a>
      <a href="#galeria">Galeria</a>
      <a href="#doe">Doe</a>
      <a href="#patrocinadores">Patrocinadores</a>
      <a href="#faq">FAQ</a>
      <a href="#inscricoes">Inscrições</a>
      <a href="#contato">Contato</a>
      <a href="#inscricoes" class="btn btn-primary">Quero Participar</a>
    </nav>
  `;
}
