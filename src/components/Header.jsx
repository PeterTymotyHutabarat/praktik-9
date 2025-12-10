import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={`header ${theme}`}>
      <h1 className="title">Hasil</h1>

      <div className="topbar">
        <h2 className="logo">📘 MyShop</h2>

        <div className="right-info">
          <button className="mode-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>

          <span className="cart-info">Cart: 0 items</span>
          <span className="login-status">Please login</span>
        </div>
      </div>
    </header>
  );
}
