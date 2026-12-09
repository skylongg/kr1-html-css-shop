import { useState } from 'react';
import { useProducts } from '../../hooks/useProducts.js';
import { INITIAL_FILTERS, filterProducts, getCategories, sortProducts } from '../../utils/catalog.js';
import { plural } from '../../utils/format.js';
import CompareBar from '../compare/CompareBar.jsx';
import CatalogControls from './CatalogControls.jsx';
import ProductList from './ProductList.jsx';

// Catalog page: filters on the left, product list on the right.
export default function Catalog() {
  const { products, isLoading, error, retry } = useProducts();
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // The list is calculated on every render from the products and filters.
  const visibleProducts = sortProducts(filterProducts(products, filters), filters.sort);

  function resetFilters() {
    setFilters(INITIAL_FILTERS);
  }

  let content;
  if (isLoading) {
    content = <p className="catalog-message" role="status">Загрузка товаров…</p>;
  } else if (error) {
    content = (
      <div className="catalog-message catalog-message--error" role="alert">
        <p>{error}</p>
        <button className="button button--secondary" type="button" onClick={retry}>Повторить</button>
      </div>
    );
  } else if (visibleProducts.length === 0) {
    content = (
      <div className="catalog-message">
        <p>По вашему запросу ничего не найдено. Попробуйте изменить фильтры.</p>
        <button className="button button--secondary" type="button" onClick={resetFilters}>Сбросить фильтры</button>
      </div>
    );
  } else {
    content = <ProductList products={visibleProducts} withCompare />;
  }

  return (
    <>
      <aside className="catalog-filters">
        <h2 className="catalog-filters__title">Фильтры</h2>
        <CatalogControls
          filters={filters}
          categories={getCategories(products)}
          onChange={setFilters}
          onReset={resetFilters}
        />
      </aside>

      <section className="catalog-products">
        <div className="catalog-products__head">
          <h2 className="catalog-products__title">Список товаров</h2>
          {!isLoading && !error && (
            <p className="catalog-products__count" role="status">
              Найдено: {visibleProducts.length} {plural(visibleProducts.length, 'товар', 'товара', 'товаров')}
            </p>
          )}
        </div>
        <CompareBar products={products} />
        {content}
      </section>
    </>
  );
}
