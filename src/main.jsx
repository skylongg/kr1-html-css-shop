import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Account from './components/account/Account.jsx';
import Catalog from './components/catalog/Catalog.jsx';
import HeaderActions from './components/header/HeaderActions.jsx';

// The site stays multi-page. On every page React finds the
// containers for its components and renders them there.
function mount(selector, component) {
  const container = document.querySelector(selector);

  if (container) {
    createRoot(container).render(<StrictMode>{component}</StrictMode>);
  }
}

mount('#header-actions-root', <HeaderActions />);
mount('#catalog-root', <Catalog />);
mount('#account-root', <Account />);
