
import { useState } from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";

function Categories() {
  const categories = [
    ...new Set(products.map((p) => p.category))
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) => p.category === selectedCategory
        );

  return (
    <div className="filter-page">

      <h1>Shop By Category</h1>
      <p>Explore products by category</p>

      <div className="filter-buttons">

        <button onClick={() => setSelectedCategory("All")}>
          All Categories
        </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={
              selectedCategory === category ? "active" : ""
            }
          >
            {category}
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

export default Categories;
