// Filters form. It does not keep its own state:
// values come from Catalog, changes go back through onChange.
export default function CatalogControls({ filters, categories, favoritesCount, onChange, onReset }) {
  // One handler for all fields: the field name is the filter name.
  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    onChange({ ...filters, [name]: type === 'checkbox' ? checked : value });
  }

  // Filters work at once, Enter must not reload the page.
  function handleSubmit(event) {
    event.preventDefault();
  }

  // The filters are reset through the state. Without preventDefault the browser
  // would also return the fields to their first values (?favorites=1 checks a box).
  function handleReset(event) {
    event.preventDefault();
    onReset();
  }

  return (
    <form className="filters-form" onSubmit={handleSubmit} onReset={handleReset}>
      <div className="filters-form__group">
        <label className="filters-form__legend" htmlFor="catalog-search">Поиск</label>
        <input
          className="filters-form__input"
          id="catalog-search"
          name="search"
          type="search"
          placeholder="Название товара"
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      <div className="filters-form__group">
        <label className="filters-form__legend" htmlFor="catalog-category">Категория</label>
        <select
          className="filters-form__input"
          id="catalog-category"
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="all">Все категории</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <fieldset className="filters-form__group">
        <legend className="filters-form__legend">Цена, руб.</legend>
        <div className="filters-form__range">
          <label className="filters-form__label">
            От
            <input
              className="filters-form__input"
              name="minPrice"
              type="number"
              min="0"
              step="100"
              placeholder="0"
              value={filters.minPrice}
              onChange={handleChange}
            />
          </label>
          <label className="filters-form__label">
            До
            <input
              className="filters-form__input"
              name="maxPrice"
              type="number"
              min="0"
              step="100"
              placeholder="5000"
              value={filters.maxPrice}
              onChange={handleChange}
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="filters-form__group">
        <legend className="filters-form__legend">Показать</legend>
        <label className="filters-form__label">
          <input name="onlyAvailable" type="checkbox" checked={filters.onlyAvailable} onChange={handleChange} />
          {' '}Только в наличии
        </label>
        <label className="filters-form__label">
          <input name="onlySale" type="checkbox" checked={filters.onlySale} onChange={handleChange} />
          {' '}Только со скидкой
        </label>
        <label className="filters-form__label">
          <input name="onlyFavorites" type="checkbox" checked={filters.onlyFavorites} onChange={handleChange} />
          {' '}Только избранное ({favoritesCount})
        </label>
      </fieldset>

      <div className="filters-form__group">
        <label className="filters-form__legend" htmlFor="catalog-sort">Сортировка</label>
        <select
          className="filters-form__input"
          id="catalog-sort"
          name="sort"
          value={filters.sort}
          onChange={handleChange}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешёвые</option>
          <option value="price-desc">Сначала дорогие</option>
          <option value="title">По названию</option>
          <option value="rating">По рейтингу</option>
        </select>
      </div>

      <button className="button button--secondary filters-form__submit" type="reset">Сбросить фильтры</button>
    </form>
  );
}
