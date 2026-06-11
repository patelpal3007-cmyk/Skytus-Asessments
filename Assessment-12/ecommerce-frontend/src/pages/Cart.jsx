import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * 83 * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <h2 className="center">Your cart is empty.</h2>;
  }

  return (
    <main className="container">
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div>
            <h3>{item.title}</h3>
            <p>₹ {Math.round(item.price * 83)}</p>

            <button onClick={() => decreaseQuantity(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQuantity(item.id)}>+</button>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>Total: ₹ {Math.round(total)}</h2>
    </main>
  );
}

export default Cart;