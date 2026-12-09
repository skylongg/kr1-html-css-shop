import ProductCard from './ProductCard.jsx';

// Grid of product cards. key helps React find each card in the list.
export default function ProductList({ products, withCompare }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} withCompare={withCompare} />
      ))}
    </div>
  );
}
