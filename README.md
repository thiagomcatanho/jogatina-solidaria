# Jogatina Solidária — 4ª Edição

Site oficial do evento **Jogatina Solidária**, um encontro de jogos de tabuleiro com fins solidários, em prol da **APAE Recife**.

Projeto estático construído com **Vite.js** + HTML/CSS/JavaScript (ES Modules), sem back-end e sem frameworks CSS externos.

## Instalação e execução

Pré-requisitos: [Node.js](https://nodejs.org/) 18+ e npm.

```bash
npm install
npm run dev
```

O site abrirá em `http://localhost:5173`.

### Build de produção

```bash
npm run build
npm run preview   # serve o build de dist/ localmente para conferência
```

Os arquivos finais ficam em `dist/`.

## Estrutura do projeto

```
jogatina-solidaria/
├── index.html
├── public/
│   ├── favicon.ico
│   └── og-image.jpg
├── src/
│   ├── main.js            # monta os componentes e inicializa os scripts
│   ├── style.css           # design system e estilos globais
│   ├── components/         # uma função por seção, retornando HTML
│   └── js/                 # comportamentos: menu, header, accordion, scroll reveal, contador
```

## Deploy

### Netlify
1. Suba o repositório para o GitHub/GitLab.
2. No Netlify, "Add new site" → "Import an existing project".
3. Build command: `npm run build` — Publish directory: `dist`.

### Vercel
1. Suba o repositório.
2. Importe o projeto no Vercel — o framework Vite é detectado automaticamente.
3. Build command: `npm run build` — Output directory: `dist`.

## Conteúdo pendente de preenchimento

Todos os itens abaixo estão marcados no código com `<!-- TODO: preencher -->` e `[PREENCHER]`:

- [ ] **Texto institucional sobre a APAE Recife** — `src/components/About.js`
- [ ] **Percentual exato destinado à APAE** — `src/components/Donate.js`
- [ ] **Chave PIX e QR Code de doação** — `src/components/Donate.js`
- [ ] **Explicação sobre repasse do dinheiro à APAE** — `src/components/Faq.js`
- [ ] **Informações sobre alimentação no evento** — `src/components/Faq.js`
- [ ] **Link oficial de venda de ingressos** (botão "Comprar Ingresso") — `src/components/Contact.js`
- [ ] **Links reais das redes sociais** (Instagram e Facebook — o WhatsApp já está configurado) — `src/components/Contact.js` e `src/components/Footer.js`
- [ ] **Fotos reais das edições anteriores** (hoje usando `placehold.co`) — `src/components/Gallery.js`
- [ ] **Link do álbum externo "Ver mais fotos"** — `src/components/Gallery.js`
- [ ] **Logos de patrocinadores** — `src/components/Sponsors.js`
- [ ] **`favicon.ico` definitivo** (atual é um placeholder gerado) — `public/`
- [ ] **URL final do site** nas meta tags Open Graph — `index.html`

Já preenchidos: data do evento (28/08/2026), endereço da APAE Recife, número de WhatsApp, contagem de participantes, logo oficial (`src/assets/images/logo.png`, usado no header e footer) e `og-image.jpg` (gerado a partir do banner promocional já usado no site de ingressos). O formulário de contato por e-mail foi removido — a seção `#contato` agora foca em direcionar para o site oficial de ingressos, WhatsApp e redes sociais.

## Acessibilidade e performance

- HTML semântico, `aria-label`/`aria-expanded` no menu mobile e no accordion do FAQ.
- Contraste de cores testado para AA.
- `prefers-reduced-motion` respeitado (scroll reveal e contadores desativam animação).
- Imagens da galeria com `loading="lazy"` e `width`/`height` definidos.
