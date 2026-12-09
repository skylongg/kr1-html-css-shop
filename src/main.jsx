import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Account from './components/account/Account.jsx';
import Catalog from './components/catalog/Catalog.jsx';
import FavoriteButton from './components/favorites/FavoriteButton.jsx';
import HeaderActions from './components/header/HeaderActions.jsx';

// The site stays multi-page. On every page React finds the
// containers for its components and renders them there.
function mount(selector, component) {
  const container = document.querySelector(selector);

  if (container) {
    createRoot(container).render(<StrictMode>{component}</StrictMode>);
  }
}

// Same as mount, but for every element that matches the selector.
// The component gets the settings from data-* attributes of the element.
function mountAll(selector, getComponent) {
  document.querySelectorAll(selector).forEach((container) => {
    createRoot(container).render(<StrictMode>{getComponent(container)}</StrictMode>);
  });
}

mount('#header-actions-root', <HeaderActions />);
mount('#catalog-root', <Catalog />);
mount('#account-root', <Account />);

// Hearts on the static product cards: <div data-favorite="3"></div>.
mountAll('[data-favorite]', (container) => (
  <FavoriteButton productId={Number(container.dataset.favorite)} withText={'withText' in container.dataset} />
));
