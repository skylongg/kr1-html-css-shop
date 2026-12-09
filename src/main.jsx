import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Catalog from './components/catalog/Catalog.jsx';

// The site stays multi-page. On every page React finds the
// containers for its components and renders them there.
function mount(selector, component) {
  const container = document.querySelector(selector);

  if (container) {
    createRoot(container).render(<StrictMode>{component}</StrictMode>);
  }
}

mount('#catalog-root', <Catalog />);
