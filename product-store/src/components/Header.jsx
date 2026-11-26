
export default function Header({ itemCount, onOpenCart }) {
  return (
    <header className="header">
      <h1>My Product Store</h1>

      <button onClick={onOpenCart}>
        🛒 Cart ({itemCount})
      </button>
    </header>
  );
}
