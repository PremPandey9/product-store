
export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>⭐ {product.rating}</p>

      <p className="price">${product.price}</p>

      <button onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </div>
  );
}
