import './style.css';

import { Header } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { HowItWorks } from './components/HowItWorks.js';
import { Games } from './components/Games.js';
import { Gallery } from './components/Gallery.js';
import { Donate } from './components/Donate.js';
import { Sponsors } from './components/Sponsors.js';
import { Faq } from './components/Faq.js';
import { Tickets } from './components/Tickets.js';
import { Contact } from './components/Contact.js';
import { Footer } from './components/Footer.js';

import { initMobileMenu } from './js/mobileMenu.js';
import { initHeaderScroll } from './js/headerScroll.js';
import { initAccordion } from './js/accordion.js';
import { initScrollReveal } from './js/scrollReveal.js';
import { initCounters } from './js/counter.js';

const app = document.getElementById('app');

app.innerHTML = `
  ${Header()}
  <main>
    ${Hero()}
    ${About()}
    ${HowItWorks()}
    ${Games()}
    ${Gallery()}
    ${Donate()}
    ${Sponsors()}
    ${Faq()}
    ${Tickets()}
    ${Contact()}
  </main>
  ${Footer()}
`;

initMobileMenu();
initHeaderScroll();
initAccordion();
initScrollReveal();
initCounters();
