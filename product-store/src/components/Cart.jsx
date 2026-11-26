
export default function Cart({
  items,
  total,
  onChangeQuantity,
  onRemove,
  onClose
}) {
  return (
    <div className="cart-overlay">
      <div className="cart-panel">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          items.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />

              <div>
                <h3>{item.title}</h3>
                <p>${item.price}</p>

                <button onClick={() => onChangeQuantity(item.id, -1)}>
                  -
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => onChangeQuantity(item.id, 1)}>
                  +
                </button>

                <button onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))
        )}

        <h3>Total: ${total.toFixed(2)}</h3>
      </div>
    </div>
  );
}
