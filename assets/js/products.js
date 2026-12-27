/* Products page: filter buttons */

const filterButtons = document.querySelectorAll('.filter-buttons .button');
const productItems = document.querySelectorAll('.product-cards > li');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const chosen = button.dataset.filter;

    filterButtons.forEach((item) => item.setAttribute('aria-pressed', item === button));

    productItems.forEach((item) => {
      item.hidden = chosen !== 'all' && item.dataset.type !== chosen;
      item.classList.add('is-visible');
    });
  });
});
