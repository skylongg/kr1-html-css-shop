// Filters of the catalog before the user changes anything.
export const INITIAL_FILTERS = {
  search: '',
  category: 'all',
  minPrice: '',
  maxPrice: '',
  onlyAvailable: false,
  onlySale: false,
  onlyFavorites: false,
  sort: 'default',
};

// List of categories without repeats.
export function getCategories(products) {
  return [...new Set(products.map((product) => product.category))];
}

// Keep only the products that match all filters.
// favorites: ids of the favorite products, for the "Только избранное" filter.
export function filterProducts(products, filters, favorites = []) {
  const query = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(query);
    const matchesCategory = filters.category === 'all' || product.category === filters.category;
    const matchesMin = filters.minPrice === '' || product.price >= Number(filters.minPrice);
    const matchesMax = filters.maxPrice === '' || product.price <= Number(filters.maxPrice);
    const matchesStock = !filters.onlyAvailable || product.isAvailable;
    const matchesSale = !filters.onlySale || product.oldPrice !== null;
    const matchesFavorite = !filters.onlyFavorites || favorites.includes(product.id);

    return matchesSearch && matchesCategory && matchesMin && matchesMax && matchesStock && matchesSale && matchesFavorite;
  });
}

// Sort a copy: sort() changes the array it is called on.
export function sortProducts(products, sort) {
  const sorted = [...products];

  if (sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sort === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  } else if (sort === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}
