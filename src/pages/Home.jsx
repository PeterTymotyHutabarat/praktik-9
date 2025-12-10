import ProductList from "../components/ProductList";
import Login from "../components/Login";
import CartBox from "../components/CartBox";

export default function Home() {
  return (
    <div className="page">
      <div className="content">

        {/* LEFT SIDE — PRODUCT LIST */}
        <div className="left">
          <ProductList />
        </div>

        {/* RIGHT SIDE — LOGIN + CART */}
        <div className="right">
          <Login />
          <CartBox />
        </div>

      </div>
    </div>
  );
}
