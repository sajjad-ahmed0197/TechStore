
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <h1>
          Welcome to <span>TechStore</span>
        </h1>

        <p>
          Discover the latest technology and premium electronics.
        </p>

        <a href="#products" className="hero-btn">
          Explore Products
        </a>
      </section>

      <section className="products-section" id="products">

        <div className="section-heading">
          <h2>Our Products</h2>
          <p>Explore our latest collection</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </section>

    </div>
  );
}

export default Home;
