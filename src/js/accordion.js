export function initAccordion() {
  const questions = document.querySelectorAll('.faq-question');

  questions.forEach((question) => {
    question.addEventListener('click', () => {
      const answer = document.getElementById(question.getAttribute('aria-controls'));
      const isOpen = question.getAttribute('aria-expanded') === 'true';

      questions.forEach((q) => {
        q.setAttribute('aria-expanded', 'false');
        document.getElementById(q.getAttribute('aria-controls'))?.classList.remove('is-open');
      });

      if (!isOpen) {
        question.setAttribute('aria-expanded', 'true');
        answer?.classList.add('is-open');
      }
    });
  });
}
