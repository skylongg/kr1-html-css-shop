// Mobile menu: the button in the header opens and closes the site navigation.
// Without JavaScript the menu is always shown (see the "js" class in css).
const siteHeader = document.querySelector('.site-header');
const menuButton = document.querySelector('.site-header__toggle');

function setMenuOpen(isOpen) {
  siteHeader.classList.toggle('site-header--open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
}

if (siteHeader && menuButton) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  // A click on a link closes the menu (needed for links to sections of the same page).
  siteHeader.querySelectorAll('.site-nav__link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}

// "Наверх": the button appears after scrolling down and scrolls smoothly to the top.
const toTopButton = document.querySelector('.to-top');

if (toTopButton) {
  function updateToTop() {
    toTopButton.classList.toggle('to-top--visible', window.scrollY > 400);
  }

  window.addEventListener('scroll', updateToTop, { passive: true });
  updateToTop();

  toTopButton.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Focus goes to the logo, so keyboard users start from the top too
    document.querySelector('.site-header__logo').focus({ preventScroll: true });
  });
}
