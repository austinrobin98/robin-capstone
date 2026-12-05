/* AI Assistance: I independently implemented, customized,
   and tested the responsive hamburger navigation menu.
   ChatGPT assisted with JavaScript concepts, examples,
   and troubleshooting during development. */
/* toggle the mobile navigation menu */
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');

menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});