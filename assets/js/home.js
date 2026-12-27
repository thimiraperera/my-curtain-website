/* Home page: product switcher, sliders and questions */


/* ---------- Hero: click a small photo to see it large ---------- */

const switcherButtons = document.querySelectorAll('.switcher-button');
const switcherPhotos = document.querySelectorAll('.switcher-photo');

switcherButtons.forEach((button, number) => {
  button.addEventListener('click', () => {
    switcherButtons.forEach((item, index) => item.setAttribute('aria-pressed', index === number));
    switcherPhotos.forEach((photo, index) => photo.classList.toggle('is-active', index === number));
  });
});


/* ---------- Sliders: arrows move one slide, swiping works too ---------- */

document.querySelectorAll('.slider').forEach((slider) => {
  const track = slider.querySelector('.slider-track');

  function move(direction) {
    const [first, second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    const lastPosition = track.scrollWidth - track.clientWidth;
    let position = track.scrollLeft + direction * step;

    // After the last slide start again, before the first slide go to the end
    if (direction > 0 && track.scrollLeft >= lastPosition - 5) position = 0;
    if (direction < 0 && track.scrollLeft <= 5) position = lastPosition;

    track.scrollLeft = position;
  }

  slider.querySelector('.slider-previous').addEventListener('click', () => move(-1));
  slider.querySelector('.slider-next').addEventListener('click', () => move(1));
});


/* ---------- Questions: one answer open at a time ---------- */

const questions = document.querySelectorAll('.faq-question');

questions.forEach((question) => {
  question.addEventListener('click', () => {
    const isOpen = question.getAttribute('aria-expanded') === 'true';
    questions.forEach((item) => item.setAttribute('aria-expanded', item === question && !isOpen));
  });
});
