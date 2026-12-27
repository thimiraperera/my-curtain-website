/* Contact form: opens the visitor's email app with the answers filled in.
   It is done here because browsers show a warning when a form points to "mailto:". */

const form = document.querySelector('.contact-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  // One line for every field, for example "phone: 0400 000 000"
  const answers = [...new FormData(form)].map(([name, answer]) => `${name}: ${answer}`).join('\n');
  const body = encodeURIComponent(answers).replaceAll('%0A', '%0D%0A');

  location.href = `mailto:info@mycurtain.com.au?subject=Website%20enquiry&body=${body}`;
});
