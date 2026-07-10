export function Donate() {
  return `
    <section id="doe" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Apoie a causa</span>
          <h2 class="section-title">Faça parte dessa história</h2>
        </div>

        <div class="support-grid">
          <div class="card support-card reveal">
            <div class="support-icon" aria-hidden="true">🎟️</div>
            <h3>Compre um ingresso</h3>
            <p>Participe do evento e, ao garantir sua entrada, já estará contribuindo diretamente com a causa.</p>
            <a href="#contato" class="btn btn-primary btn-block">Quero Participar</a>
          </div>
          <div class="card support-card reveal">
            <div class="support-icon" aria-hidden="true">💝</div>
            <h3>Doe diretamente</h3>
            <p>Faça uma doação direta via PIX para a APAE Recife e ajude mesmo sem ir ao evento.</p>
            <a href="#pix" class="btn btn-secondary btn-block">Ver chave PIX</a>
          </div>
          <div class="card support-card reveal">
            <div class="support-icon" aria-hidden="true">🤝</div>
            <h3>Seja patrocinador</h3>
            <p>Sua empresa pode apoiar a Jogatina Solidária e ganhar visibilidade em um evento cheio de propósito.</p>
            <a href="#contato" class="btn btn-secondary btn-block">Quero ser patrocinador</a>
          </div>
        </div>

        <div class="donation-percentage reveal">
          <span class="percentage"><!-- TODO: preencher -->[30%]</span>
          <span>da arrecadação do evento vai direto para a APAE Recife</span>
        </div>

        <div class="pix-block reveal" id="pix">
          <h3 class="section-title" style="font-size: 1.5rem;">Doe via PIX</h3>
          <p>Escaneie o QR Code ou copie a chave abaixo para doar diretamente à APAE Recife.</p>
          <div class="pix-qr" aria-hidden="true">[QR Code PIX — PREENCHER]</div>
          <span class="pix-key"><!-- TODO: preencher chave PIX -->[chave-pix@apaerecife.org.br]</span>
        </div>
      </div>
    </section>
  `;
}
