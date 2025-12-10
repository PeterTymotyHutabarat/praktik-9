import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";

export default function Cart() {
  const { cart, increase, decrease } = useContext(CartContext);
  const { theme } = useContext(ThemeContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`cart ${theme}`}>
      <div className="cart-header">
        <h2>Keranjang</h2>
        <p>Total: ${total}</p>
      </div>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>{item.name}</p>

          <div className="item-controls">
            <div className="quantity-controls">
              <button className="btn btn-sm" onClick={() => decrease(item.id)}>
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button className="btn btn-sm" onClick={() => increase(item.id)}>
                +
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
