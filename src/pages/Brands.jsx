
import { useState } from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";

function Brands() {
  const brands = [...new Set(products.map((p) => p.brand))];

  const [selectedBrand, setSelectedBrand] = useState("All");

  const filteredProducts =
    selectedBrand === "All"
      ? products
      : products.filter((p) => p.brand === selectedBrand);

  return (
    <div className="filter-page">

      <h1>Shop By Brand</h1>
      <p>Choose your favourite brand</p>

      <div className="filter-buttons">
        <button onClick={() => setSelectedBrand("All")}>
          All Brands
        </button>

        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            className={selectedBrand === brand ? "active" : ""}
          >
            {brand}
          </button>
        ))}
      </div>

      <h3>
        {filteredProducts.length} Products Found
      </h3>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
}

export default Brands;
