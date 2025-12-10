export default function ProductList() {
    const products = [
      { name: "Laptop", price: "Rp 12.000.000", desc: "High-performance laptop" },
      { name: "Smartphone", price: "Rp 5.000.000", desc: "Latest smartphone" },
      { name: "Headphones", price: "Rp 800.000", desc: "Wireless headphones" },
      { name: "Keyboard", price: "Rp 600.000", desc: "Mechanical keyboard" },
      { name: "Mouse", price: "Rp 300.000", desc: "Gaming mouse" },
      { name: "Monitor", price: "Rp 2.500.000", desc: "27-inch monitor" },
    ];
  
    return (
      <div className="products-panel">
        <h2>Our Products</h2>
  
        <div className="product-grid">
          {products.map((p, i) => (
            <div className="product-card" key={i}>
              <h3>{p.name}</h3>
              <p className="desc">{p.desc}</p>
              <p className="price">{p.price}</p>
              <button className="btn-blue">Login to Buy</button>
            </div>
          ))}
        </div>
      </div>
    );
  }
  