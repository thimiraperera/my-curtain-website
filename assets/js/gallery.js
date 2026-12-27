/* Gallery pages: opens a photo large. The large photos stand in a row that slides. */

const photos = [...document.querySelectorAll('.photo')];
const lightbox = document.querySelector('.lightbox');
const track = lightbox.querySelector('.slider-track');
const photoText = lightbox.querySelector('.lightbox-text');
const photoTitle = lightbox.querySelector('.lightbox-title');
const photoCount = lightbox.querySelector('.lightbox-count');
let current = -1;


/* ---------- A place in the row for every large photo ---------- */

const largePhotos = photos.map((photo) => {
  const smallPhoto = photo.querySelector('img');
  const largePhoto = document.createElement('img');
  const slide = document.createElement('li');

  largePhoto.className = 'lightbox-photo';
  largePhoto.alt = smallPhoto.alt;
  largePhoto.style.setProperty('--ratio', smallPhoto.getAttribute('width') / smallPhoto.getAttribute('height'));

  slide.append(largePhoto);
  track.append(slide);
  return largePhoto;
});

/* Loads a photo and its neighbours, so the next one is ready before it slides in */
function loadPhotos(number) {
  [number, number + 1, number - 1].forEach((place) => {
    const photo = photos.at(place % photos.length);
    const largePhoto = largePhotos.at(place % photos.length);
    if (largePhoto.src) return;

    // The small photo shows until the large one is there
    largePhoto.style.backgroundImage = `url("${photo.querySelector('img').srcset}")`;
    largePhoto.src = photo.href;
  });
}

/* Title and number of the photo in view */
function showText(number) {
  if (number === current) return;

  current = number;
  photoTitle.textContent = photos[number].querySelector('.photo-title').textContent;
  photoCount.textContent = `${number + 1} / ${photos.length}`;
  photoText.animate({ opacity: [0, 1] }, 500);
}


/* ---------- Open, next and previous, close ---------- */

photos.forEach((photo, number) => {
  photo.addEventListener('click', (event) => {
    event.preventDefault();
    lightbox.showModal();
    lightbox.animate({ opacity: [0, 1] }, 400);
    loadPhotos(number);
    showText(number);
    track.scrollTo({ left: number * track.clientWidth, behavior: 'instant' });
  });
});

async function closeLightbox() {
  const fadeOut = lightbox.animate({ opacity: 0 }, { duration: 400, fill: 'forwards' });
  await fadeOut.finished;
  lightbox.close();
  fadeOut.cancel();
}

function movePhoto(direction) {
  // Goes round: after the last photo comes the first
  const next = (current + direction + photos.length) % photos.length;
  const isNeighbour = next === current + direction;

  // A neighbour slides in, going round it fades in
  loadPhotos(next);
  showText(next);
  track.scrollTo({ left: next * track.clientWidth, behavior: isNeighbour ? 'auto' : 'instant' });
  if (!isNeighbour) track.animate({ opacity: [0, 1] }, 500);
}

lightbox.querySelector('.lightbox-previous').addEventListener('click', () => movePhoto(-1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => movePhoto(1));
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

/* Arrow keys */
lightbox.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
});

/* A click beside the photo or the Escape key closes it */
lightbox.addEventListener('click', (event) => {
  if (event.target.matches('.lightbox, .lightbox li')) closeLightbox();
});

lightbox.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeLightbox();
});

/* Swiping moves the row by itself, the text follows when it stands still */
let standsStill;

track.addEventListener('scroll', () => {
  const number = Math.round(track.scrollLeft / track.clientWidth);

  loadPhotos(number);
  clearTimeout(standsStill);
  standsStill = setTimeout(() => showText(number), 100);
});
