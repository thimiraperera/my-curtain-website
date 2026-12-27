/* Used on every page: menu, scroll animation and footer year */


/* ---------- Mobile menu ---------- */

const header = document.querySelector('.site-header');
const menu = document.querySelector('.main-menu');
const menuButton = document.querySelector('.menu-button');

function toggleMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => {
  toggleMenu(!menu.classList.contains('is-open'));
});


/* ---------- Sub menus ---------- */

document.querySelectorAll('.submenu-button').forEach((button) => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isOpen);
  });
});

/* A click outside the header or the Escape key closes the menu */
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) toggleMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (menu.classList.contains('is-open')) menuButton.focus();
  toggleMenu(false);
});


/* ---------- Blocks rise into view while scrolling ---------- */

const revealBlocks = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealBlocks.unobserve(entry.target);
  });
}, { rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach((block) => revealBlocks.observe(block));


/* ---------- Current year in the footer ---------- */

document.querySelector('.footer-year').textContent = new Date().getFullYear();
