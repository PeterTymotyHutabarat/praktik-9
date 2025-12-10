import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ item }) {
  const { theme } = useContext(ThemeContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div className={`product-card ${theme}`}>
      <div className="product-info">
        <h3>{item.name}</h3>
        <p className="description">{item.description}</p>
        <p className="price">${item.price}</p>

        <button className="btn btn-primary" onClick={() => addToCart(item)}>
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}
