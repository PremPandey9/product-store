
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onAdd }) {
  if (products.length === 0) {
    return <p className="no-products">No products match</p>;
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
