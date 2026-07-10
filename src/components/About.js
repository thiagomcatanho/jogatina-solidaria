export function About() {
  return `
    <section id="sobre" class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="eyebrow">Sobre o evento</span>
          <h2 class="section-title">O que é a Jogatina Solidária?</h2>
          <p class="section-subtitle">
            A Jogatina Solidária é um evento de jogos de tabuleiro que já está em sua
            <strong>4ª edição</strong> em Recife – PE, reunindo pessoas de todas as idades
            para jogar, se divertir e apoiar uma causa que transforma vidas.
          </p>
        </div>

        <div class="about-highlight-box reveal">
          🎲 Parte de toda a arrecadação do evento vai direto para a APAE Recife 💛
        </div>

        <div class="impact-grid">
          <div class="card impact-card reveal">
            <div class="impact-icon" aria-hidden="true">🎲</div>
            <span class="impact-number" data-counter data-target="50">0</span>
            <span class="impact-label">+ Jogos disponíveis</span>
          </div>
          <div class="card impact-card reveal">
            <div class="impact-icon" aria-hidden="true">👥</div>
            <span class="impact-number" data-counter data-target="50">0</span>
            <span class="impact-label">+ Participantes por edição</span>
          </div>
          <div class="card impact-card reveal">
            <div class="impact-icon" aria-hidden="true">❤️</div>
            <span class="impact-number" data-counter data-target="4">0</span>
            <span class="impact-label">Edições de solidariedade</span>
          </div>
        </div>

        <div class="apae-block reveal">
          <h3>APAE Recife – Transformando vidas por meio da inclusão</h3>
          <p>
            A APAE Recife é uma instituição filantrópica, sem fins lucrativos, que há décadas
            dedica seu trabalho ao acolhimento, desenvolvimento e defesa dos direitos das
            pessoas com deficiência intelectual e múltipla, promovendo dignidade, autonomia
            e inclusão social.
          </p>
          <p>
            Nossa atuação reúne serviços nas áreas de assistência social, saúde, educação e
            defesa de direitos, oferecendo atendimento humanizado e especializado às pessoas
            assistidas e às suas famílias. Cada ação é realizada com respeito às
            individualidades, acreditando no potencial de cada pessoa para aprender, evoluir
            e conquistar seu espaço na sociedade.
          </p>

          <h4>Missão</h4>
          <p>
            Promover e articular ações de defesa e garantia de direitos, oferecendo
            atendimento, orientação, apoio às famílias e serviços especializados que
            contribuam para a melhoria da qualidade de vida das pessoas com deficiência e
            para a construção de uma sociedade mais justa, inclusiva e solidária.
          </p>

          <h4>Visão</h4>
          <p>
            Ser referência em excelência no atendimento, na inclusão social e na defesa dos
            direitos das pessoas com deficiência, inspirando uma sociedade que valorize a
            diversidade e a igualdade de oportunidades.
          </p>

          <h4>Valores</h4>
          <ul class="apae-values">
            <li>Amor ao próximo e acolhimento</li>
            <li>Respeito à dignidade humana</li>
            <li>Inclusão e valorização da diversidade</li>
            <li>Ética e transparência</li>
            <li>Compromisso e responsabilidade social</li>
            <li>Humanização no atendimento</li>
            <li>Excelência na prestação de serviços</li>
            <li>Trabalho em equipe e inovação</li>
          </ul>

          <p>
            Na APAE Recife, acreditamos que incluir é transformar vidas. Cada atendimento,
            cada conquista e cada gesto de solidariedade fortalecem a construção de uma
            sociedade mais humana, onde todas as pessoas tenham oportunidades de desenvolver
            seu potencial e viver com dignidade.
          </p>

          <p class="apae-tagline">APAE Recife: Cuidando, acolhendo, incluindo e transformando vidas.</p>
        </div>
      </div>
    </section>
  `;
}
