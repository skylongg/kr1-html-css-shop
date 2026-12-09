// API layer: every request for products goes through this file.
// Now the data is a static JSON file. When the backend is ready,
// only API_URL has to be changed, the components stay the same.
const API_URL = 'data/products.json';

// One request per page: the promise is saved and reused.
let productsRequest = null;

// Get all products.
export function getProducts() {
  if (!productsRequest) {
    productsRequest = fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Сервер ответил с ошибкой ' + response.status);
        }
        return response.json();
      })
      .catch((error) => {
        // Forget the failed request, so "Повторить" sends a new one.
        productsRequest = null;
        throw error;
      });
  }

  return productsRequest;
}

// Get one product by id.
export async function getProductById(id) {
  const products = await getProducts();
  return products.find((product) => product.id === id);
}
